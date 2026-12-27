import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import vm from 'node:vm'

const page = route => fs.readFileSync(new URL('../docs/.vitepress/dist/' + route + '.html', import.meta.url), 'utf8')

test('tunnel cases have reciprocal language links, translated body text and links to the right guide', () => {
  for (const prefix of ['', 'es/']) {
    const route = prefix + 'cases/tunnel-convergence'
    const html = page(route)
    assert.ok(html.includes('rel="canonical" href="https://soilcreate.com/' + route + '"'))
    for (const [lang, base] of [['en', ''], ['es', 'es/'], ['x-default', '']]) {
      assert.ok(html.includes('hreflang="' + lang + '" href="https://soilcreate.com/' + base + 'cases/tunnel-convergence"'))
    }
    if (prefix) {
      assert.match(html, /Pozo Yunling/)
      assert.match(html, /href="\/es\/solutions\/sistema-monitoreo-tuneles/)
      assert.doesNotMatch(html, /Tunnel convergence is different|Cross-Section Layout|Independent Distance Check/)
    } else {
      assert.match(html, /href="\/solutions\/tunnel-monitoring-system-/)
    }
  }
})

test('instrument selection and product links are present before interaction', () => {
  for (const prefix of ['', 'es/']) {
    const fi = page(prefix + 'products/deformation-monitoring/flexible-inclinometer')
    assert.ok(fi.includes('href="/' + prefix + 'cases/tunnel-convergence"'))
    if (!prefix) assert.match(fi, /-procurement#rfq-worksheet/)
    const selector = page(prefix + 'products/inclinometer-selector')
    assert.ok(selector.includes('id="selector-examples"'))
    for (const slug of ['flexible','sliding','in-place']) {
      const route = prefix + 'products/deformation-monitoring/' + slug + '-inclinometer'
      assert.ok(selector.includes('href="/' + route + '"'))
      if (prefix) assert.match(page(route), /<h1[^>]*>Inclinómetro [^<]+<\/h1>/)
    }
  }
})

test('local preview sessions cannot load trackers, normal external referrals remain measurable', () => {
  const snippet = [...page('contact').matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].find(m => m[1].includes('sc-local-preview'))[1]
  const storage = new Map()
  const sessionStorage = { getItem:k => storage.get(k), setItem:(k,v)=>storage.set(k,v), removeItem:k=>storage.delete(k) }
  function scripts(hostname,referrer) {
    const urls = []
    const document = {referrer,createElement:()=>({setAttribute(){}}),head:{appendChild:s=>urls.push(s.src)}}
    vm.runInNewContext(snippet, {window:{},location:{hostname},sessionStorage,URL,document})
    return urls
  }
  assert.deepEqual(scripts('127.0.0.1',''),[])
  assert.deepEqual(scripts('soilcreate.com','http://127.0.0.1:5200/'),[])
  assert.deepEqual(scripts('soilcreate.com','https://soilcreate.com/'),[])
  assert.ok(scripts('soilcreate.com','https://www.google.com/').some(url=>url.includes('gtag/')))
  assert.ok(scripts('www.soilcreate.com','https://localhost.example.org/').some(url=>url.includes('gtm.js')))
  assert.deepEqual(scripts('www.soilcreate.com','http://localhost:5175/'),[])
})
