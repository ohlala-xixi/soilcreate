import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import path from 'node:path'
import vm from 'node:vm'
import { fileURLToPath } from 'node:url'
import { test } from 'node:test'
import { parse, compileScript } from '@vue/compiler-sfc'
import { computed, ref, watch } from 'vue'
// Actual compiled SFC handlers; every email/analytics call is an in-memory mock.
// The VM has no native fetch. No sockets, email, or external analytics are used.
const root = process.env.SITE_ROOT || fileURLToPath(new URL('..', import.meta.url))
const theme = path.join(root, 'docs/.vitepress/theme')
const trackingCode = readFileSync(path.join(theme, 'utils/tracking.js'), 'utf8').replace('export const trackEvent', 'const trackEvent')
const fixtures = {
  'InquiryForm.vue': { formName: 'product_inquiry', data: { name:'Test only', company:'Fixture', email:'fixture@example.invalid', country:'Canada', need:'Mock request only' } },
  'ContactInquiryForm.vue': { formName: 'contact_form', data: { name:'Test only', company:'Fixture', email:'fixture@example.invalid', phone:'test-only', message:'Mock request only' } }
}
function fixture(name, { outcome = 'ok', analyticsFailure = '', pending = false } = {}) {
  const events=[], analytics=[], requests=[]
  const route={path:'/products/deformation-monitoring/in-place-inclinometer?private=value#fragment'}
  const props={productName:'SCIS-IPI-03',locale:'en',compact:false}
  let resolve
  const response=pending ? new Promise(r=>{resolve=r}) : outcome==='network' ? Promise.reject(Error('mock network failure')) : Promise.resolve({ok:outcome==='ok',status:outcome==='ok'?200:422})
  const window={
    gtag:(...args)=>{analytics.push(['ga',...args]);if(analyticsFailure==='ga')throw Error('mock GA failure')},
    umami:{track:(...args)=>{analytics.push(['umami',...args]);if(analyticsFailure==='umami')throw Error('mock Umami failure');if(analyticsFailure==='async')return Promise.reject(Error('mock async failure'))}}
  }
  const context=vm.createContext({computed,ref,watch,useRoute:()=>route,window,contactEmail:'sales@example.invalid',formspreeEndpoint:'https://formspree.invalid/mock',fetch:(url,options)=>{
    assert.equal(url,'https://formspree.invalid/mock');assert.equal(options.method,'POST');requests.push(JSON.parse(options.body));return response
  }})
  const {descriptor}=parse(readFileSync(path.join(theme,'components',name),'utf8'))
  const script=compileScript(descriptor,{id:'mock-inquiry'}).content.replace(/^import .*\n/gm,'').replace('export default','globalThis.component =')
  vm.runInContext(trackingCode+'\n'+script,context)
  const state=context.component.setup(props,{expose:()=>{},emit:(...args)=>events.push(args)})
  state.form.value={...fixtures[name].data}
  return {state,events,analytics,requests,route,props,resolve}
}
for(const [name,info] of Object.entries(fixtures)){
  test(`${name}: accepted request emits one lead per sink and includes only expected analytics fields`,async()=>{
    const f=fixture(name);await f.state.submit()
    assert.equal(f.requests.length,1);assert.equal(f.state.statusType.value,'success');assert.equal(f.state.submitting.value,false)
    assert.equal(f.requests[0].form_name,info.formName);assert.equal(f.requests[0].page_path,'/products/deformation-monitoring/in-place-inclinometer');assert.equal(f.requests[0].form_locale,'en')
    assert.equal(f.analytics.length,2)
    for(const event of f.analytics){const params=event.at(-1);assert.equal(params.form_name,info.formName);assert.equal(params.product_name,'SCIS-IPI-03');assert.equal(event.includes('generate_lead'),true)
      for(const key of ['name','company','email','phone','need','message','recipient'])assert.equal(params[key],undefined)
    }
    if(name==='InquiryForm.vue')assert.equal(f.events.filter(e=>e[0]==='submitted').length,1)
  })
  for(const outcome of ['http','network'])test(`${name}: ${outcome} failure emits no lead and retains input`,async()=>{
    const f=fixture(name,{outcome});await f.state.submit();assert.equal(f.analytics.length,0);assert.equal(f.state.statusType.value,'error');assert.equal(f.state.submitting.value,false);assert.deepEqual({...f.state.form.value},info.data);assert.equal(f.events.length,0)
  })
  for(const analyticsFailure of ['ga','umami','async'])test(`${name}: ${analyticsFailure} analytics failure cannot negate accepted submission`,async()=>{
    const f=fixture(name,{analyticsFailure});await f.state.submit();await new Promise(r=>setImmediate(r))
    assert.equal(f.requests.length,1);assert.equal(f.state.statusType.value,'success');assert.equal(f.state.form.value.email,'');assert.equal(f.analytics.length,2,'both sinks attempted exactly once')
    if(name==='InquiryForm.vue')assert.equal(f.events.filter(e=>e[0]==='submitted').length,1)
  })
  test(`${name}: pending re-entry ignored; event context matches submitted payload`,async()=>{
    const f=fixture(name,{pending:true});const first=f.state.submit();const second=f.state.submit()
    assert.equal(f.requests.length,1);await second
    f.props.productName='Different product';f.props.locale='es';f.route.path='/contact';f.state.form.value.country='Changed'
    f.resolve({ok:true,status:200});await first
    assert.equal(f.analytics[0].at(-1).product_name,f.requests[0].product);assert.equal(f.analytics[0].at(-1).page_path,f.requests[0].page_path);assert.equal(f.analytics[0].at(-1).form_locale,'en')
    if(name==='InquiryForm.vue')assert.equal(f.analytics[0].at(-1).destination_country,'Canada')
  })
}
test('tracking: SSR, fallback queue, broken queue, and inquiry dispatch',()=>{
  vm.runInContext(trackingCode+"\ntrackEvent('generate_lead')",vm.createContext({}))
  const c=vm.createContext({window:{},CustomEvent:class{constructor(type,options){this.type=type;this.detail=options.detail}}})
  vm.runInContext(trackingCode+"\ntrackEvent('email_click',{location:'test'})",c);assert.equal(c.window.dataLayer[0].event,'email_click')
  let attempts=0,opened=0;c.window.dataLayer={push:()=>{throw Error('mock queue')}};c.window.umami={track:()=>{attempts++}}
  vm.runInContext("trackEvent('whatsapp_click')",c);assert.equal(attempts,1)
  c.window.gtag=()=>{throw Error('mock gtag')};c.window.dispatchEvent=()=>{opened++}
  const inquiry=readFileSync(path.join(theme,'utils/inquiry.js'),'utf8').replace(/^import .*\n/gm,'').replace('export const openInquiry','const openInquiry')
  vm.runInContext(inquiry+"\nopenInquiry('SCIS-IPI-03')",c);assert.equal(opened,1)
})
