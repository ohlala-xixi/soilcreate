import { productPageHtml } from './productPageHtml.js'

const applyReplacements = (html, replacements) =>
  replacements.reduce((next, [from, to]) => next.split(from).join(to), html || '')

const commonReplacements = [
  ['Home', 'Inicio'],
  ['Products', 'Productos'],
  ['<a href="/">Inicio</a>', '<a href="/es/">Inicio</a>'],
  ['<a href="/products/">Productos</a>', '<a href="/es/products/">Productos</a>'],
  ['Wiring', 'Cableado'],
  ['Signal &amp; addressing', 'Señal y direccionamiento'],
  ['Signal & addressing', 'Señal y direccionamiento'],
  ['Rod weight', 'Peso de la varilla'],
  ['Offline resilience', 'Funcionamiento sin conexión'],
  ['Overview', 'Descripcion general'],
  ['Applications', 'Aplicaciones'],
  ['Technical Specifications', 'Especificaciones tecnicas'],
  ['Full Technical Specifications', 'Especificaciones tecnicas completas'],
  ['Frequently Asked Questions', 'Preguntas frecuentes'],
  ['FAQ', 'Preguntas frecuentes'],
  ['Case Studies', 'Casos de estudio'],
  ['Track record', 'Historial de proyectos'],
  ['Engineering comparison', 'Comparacion tecnica'],
  ['Measurement principle', 'Principio de medicion'],
  ['Core features', 'Caracteristicas clave'],
  ['Selection guide', 'Guia de seleccion'],
  ['Installation', 'Instalacion'],
  ['Dimension', 'Criterio'],
  ['On-site assembly', 'Montaje en obra'],
  ['Recovery &amp; reuse', 'Recuperacion y reutilizacion'],
  ['Recovery & reuse', 'Recuperacion y reutilizacion'],
  ['Protection', 'Proteccion'],
  ['Data access', 'Acceso a datos'],
  ['Weight', 'Peso'],
  ['Commercial model', 'Modelo comercial'],
  ['Commercial Model', 'Modelo comercial'],
  ['Readout device', 'Unidad de lectura'],
  ['Reference Instrument', 'Instrumento de referencia'],
  ['Operators', 'Operadores'],
  ['Time per borehole', 'Tiempo por sondeo'],
  ['Data transfer', 'Transferencia de datos'],
  ['System weight', 'Peso del sistema'],
  ['Accuracy validation', 'Validacion de precision'],
  ['Operating temperature', 'Temperatura de operacion'],
  ['Measurement Accuracy', 'Precision de medicion'],
  ['Displacement Resolution', 'Resolucion de desplazamiento'],
  ['Communication interface', 'Interfaz de comunicacion'],
  ['Ingress Protection', 'Proteccion IP'],
  ['Battery Life', 'Duracion de bateria'],
  ['System Accuracy / 30 m', 'Precision del sistema / 30 m'],
  ['Resolution / 500 mm', 'Resolucion / 500 mm'],
  ['View cases', 'Ver casos'],
  ['View Details', 'Ver detalles']
]

const slidingReplacements = [
  ['Sliding Inclinometer', 'Inclinometro deslizante portatil'],
  ['SCIS SERIES · CLASS A / CLASS B', 'SCIS SERIES · MEDICION A0 / A180'],
  [
    'A smart, Bluetooth-enabled portable deep-displacement monitoring system. One operator surveys a 30&nbsp;m borehole in 5 minutes — international-grade accuracy in a 7.5&nbsp;kg package.',
    'Sistema portatil Bluetooth para monitoreo manual de desplazamiento profundo. Un operador puede medir un sondeo de 30&nbsp;m en pocos minutos, con datos listos para revision de campo.'
  ],
  [
    'Measure deep horizontal displacement, distributed by depth',
    'Medir desplazamiento horizontal profundo, distribuido por profundidad'
  ],
  [
    'The SCIS sliding inclinometer measures how the horizontal displacement of subsurface soil or structures is distributed with depth. A proprietary auto-measurement mode, smart Bluetooth-app interaction and real-time cloud sync completely reinvent the traditional two-person survey workflow.',
    'El inclinometro deslizante SCIS mide como se distribuye el desplazamiento horizontal del suelo o de la estructura con la profundidad. El modo de medicion automatica, la app Bluetooth y la sincronizacion con la nube reducen el flujo tradicional de dos operadores.'
  ],
  ['Single-operator surveys', 'Mediciones con un solo operador'],
  [
    'Proprietary auto-measurement mode: a 30 m borehole in 5 minutes.',
    'Modo de medicion automatica: un sondeo de 30 m puede completarse en pocos minutos.'
  ],
  ['Bluetooth app + cloud sync', 'App Bluetooth + sincronizacion en la nube'],
  [
    'Data flows from field to cloud in real time — zero manual handling.',
    'Los datos fluyen del campo a la nube en tiempo real, con menos trabajo manual.'
  ],
  ['Built for harsh sites', 'Construido para sitios exigentes'],
  [
    'IP68 stainless-steel probe rated to 3 MPa (300 m water depth).',
    'Sonda de acero inoxidable IP68, apta para ambientes humedos y trabajo geotecnico exigente.'
  ],
  ['How a Inclinometro deslizante portatil Works', 'Como funciona un inclinometro deslizante portatil'],
  ['How a Sliding Inclinometer Works', 'Como funciona un inclinometro deslizante portatil'],
  ['Curves You Can Act On', 'Curvas listas para decision tecnica'],
  ['Data output', 'Salida de datos'],
  ['Two Classes, One Standard of Quality', 'Dos clases, un mismo estandar de calidad'],
  ['Four Components — Carried in One Hand', 'Cuatro componentes, operacion portatil'],
  ['Auto-Measurement Mode: Just Pull the Probe', 'Modo automatico: solo tire de la sonda'],
  ['The Complete A0 + A180 Survey, Step by Step', 'Levantamiento A0 + A180 paso a paso'],
  ['Five Checks Before Every Survey', 'Cinco comprobaciones antes de cada medicion'],
  ['Head-to-Head with the Industry Benchmark', 'Comparacion con referencias del sector'],
  ['Proven Across Benchmark Projects', 'Validado en proyectos de referencia'],
  ['Inclinometro deslizante portatil Preguntas frecuentes', 'Preguntas frecuentes del inclinometro deslizante'],
  ['Proprietary technology', 'Tecnologia propietaria'],
  ['PROPRIETARY TECHNOLOGY', 'TECNOLOGIA PROPIETARIA'],
  ['Field workflow &amp; quality control', 'Flujo de campo y control de calidad'],
  ['FIELD WORKFLOW &amp; QUALITY CONTROL', 'FLUJO DE CAMPO Y CONTROL DE CALIDAD'],
  [
    'The traditional workflow needs two people and 15-20 minutes per borehole. SoilCreate reinvents it — start the app once, then never touch the phone again.',
    'El flujo tradicional requiere dos personas y 15-20 minutos por sondeo. SoilCreate lo simplifica: inicie la app una vez y no vuelva a tocar el telefono durante la medicion.'
  ],
  [
    'The traditional workflow needs two people and 15–20 minutes per borehole. SoilCreate reinvents it — start the app once, then never touch the phone again.',
    'El flujo tradicional requiere dos personas y 15-20 minutos por sondeo. SoilCreate lo simplifica: inicie la app una vez y no vuelva a tocar el telefono durante la medicion.'
  ],
  ['Launch auto-measurement in the app', 'Inicie la medicion automatica en la app'],
  ['One tap on an Android phone starts the session.', 'Un toque en el terminal Android inicia la sesion.'],
  ['Software auto-detects stability', 'El software detecta automaticamente la estabilidad'],
  [
    'Lower the probe to depth; stability confirmed when 3 consecutive readings differ by <0.02 mm.',
    'Baje la sonda hasta la profundidad; la estabilidad se confirma cuando 3 lecturas consecutivas difieren menos de 0.02 mm.'
  ],
  [
    'Lower the probe to depth; stability confirmed when 3 consecutive readings differ by &lt;0.02 mm.',
    'Baje la sonda hasta la profundidad; la estabilidad se confirma cuando 3 lecturas consecutivas difieren menos de 0.02 mm.'
  ],
  ['Auto-record + voice prompt', 'Registro automatico + aviso por voz'],
  [
    'Once stable, data records automatically and the voice prompt says "Pull now."',
    'Una vez estable, los datos se registran automaticamente y el aviso de voz indica "Tire ahora".'
  ],
  ['Pull detection', 'Deteccion de tiron'],
  [
    'Raise the probe 0.5 m — a >0.1 mm change is auto-recognized as a pull, and the next point begins.',
    'Eleve la sonda 0.5 m; un cambio >0.1 mm se reconoce automaticamente como tiron y comienza el siguiente punto.'
  ],
  [
    'Raise the probe 0.5 m — a &gt;0.1 mm change is auto-recognized as a pull, and the next point begins.',
    'Eleve la sonda 0.5 m; un cambio >0.1 mm se reconoce automaticamente como tiron y comienza el siguiente punto.'
  ],
  ['Repeat to the top — hands-free', 'Repita hasta la superficie, sin tocar el telefono'],
  ['The operator never touches the phone until the survey is complete.', 'El operador no vuelve a tocar el telefono hasta completar la medicion.'],
  [
    'Both passes are mandatory on the first, baseline survey — and the app walks the operator through every step, from Bluetooth pairing to the on-screen checksum.',
    'Ambas pasadas son obligatorias en la primera medicion de referencia, y la app guia al operador paso a paso, desde el emparejamiento Bluetooth hasta la verificacion en pantalla.'
  ],
  ['Power on &amp; pair', 'Encender y emparejar'],
  [
    'Switch on the reel (green power indicator), launch the app on the Android terminal and select your reel from the list of Bluetooth devices — a steady blue light means connected.',
    'Encienda el carrete (indicador verde), abra la app en el terminal Android y seleccione su carrete en la lista de dispositivos Bluetooth; una luz azul fija indica conexion.'
  ],
  ['Open the project, enter the A0 groove', 'Abra el proyecto e introduzca la ranura A0'],
  [
    'Tap Measure to open or create the project. Slide the A-axis positive guide wheels into the A0 groove and lower the probe to the starting depth — the cable marking must match the depth shown in the app.',
    'Toque Measure para abrir o crear el proyecto. Coloque las ruedas guia positivas del eje A en la ranura A0 y baje la sonda hasta la profundidad inicial; la marca del cable debe coincidir con la profundidad mostrada en la app.'
  ],
  ['Survey the A0 pass, bottom-up', 'Mida la pasada A0, de abajo hacia arriba'],
  [
    'At each 0.5 m station, wait for the reading to stabilize, record, then pull to the next depth until the probe reaches the top. In auto mode the software detects stability and each pull for you.',
    'En cada estacion de 0.5 m, espere a que la lectura se estabilice, registre y luego tire hasta la siguiente profundidad hasta que la sonda llegue a la superficie. En modo automatico, el software detecta la estabilidad y cada tiron.'
  ],
  ['Rotate 180°', 'Gire 180°'],
  [
    'Withdraw the probe and rotate it 180° about its axis so the A-axis positive wheels enter the A180 groove; lower it back to the starting depth.',
    'Extraiga la sonda y girela 180° sobre su eje para que las ruedas positivas del eje A entren en la ranura A180; bajela nuevamente hasta la profundidad inicial.'
  ],
  ['Survey the A180 pass', 'Mida la pasada A180'],
  [
    'Start the 180° series. The app now shows the live checksum — the A0 + A180 sum, ideally ≈ 0 — beneath each reading as you repeat the pass to the top.',
    'Inicie la serie de 180°. La app muestra la verificacion en vivo, la suma A0 + A180, idealmente ≈ 0, debajo de cada lectura mientras repite la pasada hasta la superficie.'
  ],
  ['Review plots before leaving site', 'Revise las graficas antes de salir de obra'],
  [
    'The app jumps straight to the plots-and-data screen. Check the checksum distribution and profile curves on site; the survey syncs to the cloud automatically.',
    'La app pasa directamente a la pantalla de graficas y datos. Revise en obra la distribucion de verificacion y las curvas de perfil; la medicion se sincroniza automaticamente con la nube.'
  ],
  ['Serial-number match', 'Coincidencia de numeros de serie'],
  [
    'Probe and Bluetooth-reel serial numbers must correspond one-to-one — never mix sets.',
    'Los numeros de serie de la sonda y del carrete Bluetooth deben corresponder uno a uno; no mezcle conjuntos.'
  ],
  ['Top screw', 'Tornillo superior'],
  [
    "Don't over-tighten the probe's top screw — it damages the cable connector and shortens O-ring life.",
    'No apriete en exceso el tornillo superior de la sonda; puede danar el conector del cable y acortar la vida de la junta torica.'
  ],
  ['Guided in &amp; out', 'Guiar al entrar y salir'],
  [
    "Use a hand to guide the positioning wheels as they slide into and out of the casing grooves.",
    'Guie manualmente las ruedas de posicionamiento al entrar y salir de las ranuras de la tuberia.'
  ],
  ['Gentle to the bottom', 'Bajar suavemente hasta el fondo'],
  ['Lower with care so the probe never strikes the casing bottom.', 'Baje con cuidado para que la sonda no golpee el fondo de la tuberia.'],
  ['Temperature window', 'Rango de temperatura'],
  ['Keep the ambient temperature within −20 to 70 °C.', 'Mantenga la temperatura ambiente entre −20 y 70 °C.'],
  ['Quality gates', 'Controles de calidad'],
  [
    'Checksum |A0+A180| < 0.5 mm/m; same-depth repeatability < 0.3 mm/m; cumulative curve smooth with no jumps.',
    'Verificacion |A0+A180| < 0.5 mm/m; repetibilidad a la misma profundidad < 0.3 mm/m; curva acumulada suave, sin saltos.'
  ],
  [
    'Checksum |A0+A180| &lt; 0.5 mm/m; same-depth repeatability &lt; 0.3 mm/m; cumulative curve smooth with no jumps.',
    'Verificacion |A0+A180| < 0.5 mm/m; repetibilidad a la misma profundidad < 0.3 mm/m; curva acumulada suave, sin saltos.'
  ],
  [
    'Bluetooth control reel (built-in lithium battery) with the probe docked on top.',
    'Carrete de control Bluetooth con bateria de litio integrada y la sonda acoplada en la parte superior.'
  ],
  [
    'Bluetooth control reel with built-in lithium battery and docked probe',
    'Carrete de control Bluetooth con bateria de litio integrada y sonda acoplada'
  ],
  [
    "Stainless-steel guide-wheel carriage — the wheels ride in the casing's orthogonal grooves.",
    'Carro de ruedas guia de acero inoxidable; las ruedas se desplazan por las ranuras ortogonales de la tuberia.'
  ],
  [
    'Stainless-steel spring-loaded guide-wheel carriage of the probe',
    'Carro de ruedas guia con resorte de acero inoxidable de la sonda'
  ],
  [
    'Stainless-steel probe bodies; positioning-wheel centre spacing 500 mm.',
    'Cuerpos de sonda de acero inoxidable; separacion entre centros de ruedas de posicionamiento de 500 mm.'
  ],
  [
    'Stainless-steel probe bodies; positioning-wheel centre spacing 500&nbsp;mm.',
    'Cuerpos de sonda de acero inoxidable; separacion entre centros de ruedas de posicionamiento de 500&nbsp;mm.'
  ],
  [
    'Stainless-steel probe bodies with positioning wheels',
    'Cuerpos de sonda de acero inoxidable con ruedas de posicionamiento'
  ],
  ['Class A High-Precision (SCIS Series)', 'Clase A de alta precisión (serie SCIS)'],
  ['Class B Standard', 'Clase B estándar'],
  ['Class A serves high-accuracy rail-transit and major energy projects; Class B provides a high-value configuration for routine foundation-pit and slope monitoring.',
    'La Clase A se orienta a proyectos ferroviarios y energeticos de alta precision; la Clase B ofrece una configuracion de alto valor para excavaciones y taludes de rutina.'],
  ['MEMS-sensor probe handles data acquisition in a stainless-steel body.', 'La sonda MEMS realiza la adquisicion de datos dentro de un cuerpo de acero inoxidable.'],
  ['0.5 m positioning rings provide precise, repeatable depth positioning.', 'Los anillos de posicionamiento de 0.5 m ayudan a repetir la profundidad de lectura.'],
  ['Built-in 7.4 V lithium battery enables fully wireless transmission.', 'La bateria de litio integrada permite transmision inalambrica.'],
  ['Android app for processing, on-site plotting and cloud sync.', 'La app Android permite procesamiento, graficas en campo y sincronizacion en la nube.'],
  [
    "The casing is permanently installed in a vertical borehole through the zone of expected movement, with its bottom keyed into a stable stratum as the datum. The probe's gravity-referenced MEMS accelerometer reads the inclination θ at every 0.5&nbsp;m step; summing each segment's horizontal component from the bottom up rebuilds the full displacement profile.",
    'La tuberia inclinometrica se instala permanentemente en un sondeo vertical a traves de la zona donde se espera movimiento, con la base fijada en un estrato estable como referencia. El acelerometro MEMS de la sonda, referenciado por gravedad, mide la inclinacion θ cada 0.5&nbsp;m; al sumar el componente horizontal de cada tramo desde el fondo hacia arriba se reconstruye el perfil completo de desplazamiento.'
  ],
  ['Representative cumulative displacement versus depth profile', 'Perfil acumulado representativo de desplazamiento frente a profundidad'],
  ['Ground surface', 'Superficie del terreno'],
  ['70 mm grooved casing', 'Tuberia ranurada de 70 mm'],
  ['Probe (MEMS)', 'Sonda (MEMS)'],
  ['Vertical reference (gravity)', 'Referencia vertical (gravedad)'],
  ['Bottom keyed into stable stratum (datum)', 'Base fijada en estrato estable (referencia)'],
  ['Cumulative profile D(z)', 'Perfil acumulado D(z)'],
  ['Horizontal offsets summed', 'Desplazamientos horizontales'],
  ['upward from the bottom datum.', 'sumados desde la referencia inferior.'],
  ['Later surveys minus the first', 'Mediciones posteriores menos la primera'],
  ['baseline = displacement change.', 'linea base = cambio de desplazamiento.'],
  [
    'The probe slides up the grooved casing in 0.5&nbsp;m steps; each segment contributes a horizontal offset L·sin&nbsp;θ, summed from the bottom datum into the profile D(z). Probe tilt exaggerated for clarity.',
    'La sonda asciende por la tuberia ranurada en pasos de 0.5&nbsp;m; cada tramo aporta un desplazamiento horizontal L·sin&nbsp;θ, acumulado desde la referencia inferior para formar el perfil D(z). La inclinacion de la sonda se exagera para mayor claridad.'
  ],
  ['Pass 1 — A0 direction', 'Pasada 1 - direccion A0'],
  [
    "The A-axis positive guide wheels run in the A0 groove; reading bottom-up at every 0.5&nbsp;m records R<sub>A0</sub> = sin&nbsp;θ + b, where b is the sensor's zero offset — from residual assembly stress, circuit bias and temperature drift.",
    'Las ruedas guia positivas del eje A se desplazan por la ranura A0; la lectura desde el fondo hacia arriba cada 0.5&nbsp;m registra R<sub>A0</sub> = sin&nbsp;θ + b, donde b es el desfase de cero del sensor causado por tension residual de ensamble, sesgo del circuito o deriva termica.'
  ],
  ['Pass 2 — rotate 180°', 'Pasada 2 - girar 180°'],
  [
    'The probe is withdrawn, rotated 180° about its axis so the same wheels run in the A180 groove, and the survey is repeated: R<sub>A180</sub> = −sin&nbsp;θ + b.',
    'La sonda se retira y se gira 180° sobre su eje para que las mismas ruedas recorran la ranura A180; luego se repite la medicion: R<sub>A180</sub> = -sin&nbsp;θ + b.'
  ],
  ['Subtraction cancels the zero offset', 'La resta cancela el desfase de cero'],
  [
    '(R<sub>A0</sub> − R<sub>A180</sub>) / 2 = the true sin&nbsp;θ — the zero offset b cancels exactly. That is why both passes are mandatory on the first, baseline survey: a missed reverse pass locks the drift into every later result.',
    '(R<sub>A0</sub> - R<sub>A180</sub>) / 2 = el sin&nbsp;θ real; el desfase de cero b se cancela. Por eso ambas pasadas son obligatorias en la primera medicion de linea base: si falta la pasada inversa, la deriva queda incorporada en todos los resultados posteriores.'
  ],
  ['Addition yields the checksum', 'La suma genera la verificacion'],
  [
    'R<sub>A0</sub> + R<sub>A180</sub> = 2b ≈ 0. The checksum distribution is reviewed before data is delivered: |checksum| &lt; 0.5&nbsp;mm/m passes; values persistently above the threshold flag instrument zero drift — recalibrate the probe rather than trust the curve.',
    'R<sub>A0</sub> + R<sub>A180</sub> = 2b aprox. 0. La distribucion de verificacion se revisa antes de entregar los datos: |verificacion| &lt; 0.5&nbsp;mm/m es aceptable; valores persistentes por encima del umbral indican deriva de cero del instrumento y requieren recalibrar la sonda antes de confiar en la curva.'
  ],
  [
    'After each survey the app jumps straight to plots and data: the casing profile, change versus the baseline and the previous survey, and the checksum distribution — all reviewed on site before the data ships to the cloud.',
    'Despues de cada medicion, la app muestra directamente graficas y datos: el perfil de la tuberia, el cambio frente a la linea base y la medicion anterior, y la distribucion de verificacion; todo se revisa en obra antes de enviar los datos a la nube.'
  ],
  ['Displacement (mm)', 'Desplazamiento (mm)'],
  ['Depth (m)', 'Profundidad (m)'],
  ['Max deformation', 'Deformacion maxima'],
  ['at mid-depth', 'a profundidad media'],
  ['Initial survey (baseline)', 'Medicion inicial (linea base)'],
  ['Successive surveys', 'Mediciones sucesivas'],
  [
    'Representative cumulative-displacement profile of the kind produced in the Xinghu Street CX34 same-borehole validation (37&nbsp;m borehole, half a month of surveys). Axes are unitless for illustration.',
    'Perfil representativo de desplazamiento acumulado similar al generado en la validacion de mismo sondeo de Xinghu Street CX34 (sondeo de 37&nbsp;m, medio mes de mediciones). Los ejes son ilustrativos.'
  ],
  ['Casing profile', 'Perfil de la tuberia'],
  [
    'Cumulative offset (mm) against depth (m). First check: is the overall shape smooth, with no sudden jumps? A jump usually means a depth was recorded wrongly — check the cable depth markings.',
    'Desplazamiento acumulado (mm) frente a profundidad (m). Primera comprobacion: la forma general debe ser suave, sin saltos repentinos. Un salto suele indicar que una profundidad se registro mal; revise las marcas de profundidad del cable.'
  ],
  ['Cumulative &amp; incremental change', 'Cambio acumulado e incremental'],
  [
    'Offset change relative to the first survey reveals displacement trends; change versus the previous survey shows the short-term rate. Overlaying successive surveys shows whether movement is still growing — the key call for early warning, and a way to locate the sliding surface.',
    'El cambio respecto a la primera medicion muestra la tendencia de desplazamiento; el cambio frente a la medicion anterior muestra la velocidad a corto plazo. Superponer mediciones sucesivas permite ver si el movimiento sigue creciendo, clave para alerta temprana y para localizar la superficie de deslizamiento.'
  ],
  ['Checksum distribution', 'Distribucion de verificacion'],
  [
    'Checksum (mm/m) against depth. Before any report is delivered the whole hole should sit within ±0.5&nbsp;mm/m — the checksum identifies instrument anomalies before they contaminate the displacement record.',
    'Verificacion (mm/m) frente a profundidad. Antes de entregar cualquier informe, todo el sondeo debe mantenerse dentro de ±0.5&nbsp;mm/m; esta verificacion identifica anomalias del instrumento antes de contaminar el registro de desplazamiento.'
  ],
  ['Benchmarked', 'Comparado'],
  ['Head-to-Head with the Industry Benchmark', 'Comparacion con referencias del sector'],
  [
    "In a same-borehole comparison at Xinghu Street CX34 (37 m borehole, half a month of testing), SoilCreate's cumulative-change curve closely matched the reference instrument throughout the test period.",
    'En una comparacion dentro del mismo sondeo en Xinghu Street CX34 (sondeo de 37 m, medio mes de pruebas), la curva de cambio acumulado de SoilCreate coincidio estrechamente con el instrumento de referencia durante todo el periodo de ensayo.'
  ],
  ['Dimension', 'Criterio'],
  ['Reference Instrument', 'Instrumento de referencia'],
  ['Readout device', 'Unidad de lectura'],
  ['Smartphone app', 'App de smartphone'],
  ['Dedicated readout unit', 'Unidad de lectura dedicada'],
  ['Operators', 'Operadores'],
  ['1 person', '1 persona'],
  ['2 people', '2 personas'],
  ['Time per borehole', 'Tiempo por sondeo'],
  ['15–20 min', '15-20 min'],
  ['Data transfer', 'Transferencia de datos'],
  ['Bluetooth → cloud, real-time', 'Bluetooth -> nube, en tiempo real'],
  ['Manual export', 'Exportacion manual'],
  ['System weight', 'Peso del sistema'],
  ['Accuracy validation', 'Validacion de precision'],
  ['Xinghu St. CX34 same-borehole match', 'Coincidencia en el mismo sondeo de Xinghu St. CX34'],
  ['Industry benchmark', 'Referencia del sector'],
  ['Labor Cost', 'Costo de mano de obra'],
  ['One operator replaces a two-person crew.', 'Un operador reemplaza a un equipo de dos personas.'],
  ['Survey Efficiency', 'Eficiencia de medicion'],
  ['5 minutes vs. 15–20 minutes per 30 m borehole.', '5 minutos frente a 15-20 minutos por sondeo de 30 m.'],
  ['5 minutes vs. 15-20 minutes per 30 m borehole.', '5 minutos frente a 15-20 minutos por sondeo de 30 m.'],
  ['Manual Data Handling', 'Gestion manual de datos'],
  ['Field → cloud with zero touch, eliminating transcription errors.', 'Del campo a la nube sin manipulacion manual, reduciendo errores de transcripcion.'],
  ['Field Validation', 'Validacion en campo'],
  ['Same-borehole field comparison with closely aligned curves.', 'Comparacion de campo en el mismo sondeo con curvas estrechamente alineadas.'],
  ['Sliding Inclinometer FAQ', 'Preguntas frecuentes del inclinometro deslizante'],
  [
    'Is the SCIS compatible with inclinometer casing I already have installed?',
    'El SCIS es compatible con la tuberia inclinometrica que ya tengo instalada?'
  ],
  [
    'Yes. The SCIS runs in any standard 70&nbsp;mm internal-diameter, four-groove PVC/ABS inclinometer casing. The 70&nbsp;mm casing with four orthogonal grooves and 500&nbsp;mm wheel spacing is an international common specification — not a vendor-proprietary format — so probes and casings from different manufacturers are interchangeable.',
    'Si. El SCIS funciona en cualquier tuberia inclinometrica estandar de PVC/ABS, con diametro interior de 70&nbsp;mm y cuatro ranuras. La tuberia de 70&nbsp;mm con cuatro ranuras ortogonales y separacion de ruedas de 500&nbsp;mm es una especificacion internacional comun, no un formato propietario; por eso sondas y tuberias de distintos fabricantes pueden ser compatibles.'
  ],
  [
    'How do I choose the control-cable length for deep boreholes?',
    'Como elijo la longitud del cable de control para sondeos profundos?'
  ],
  [
    'The standard configuration ships with a 50&nbsp;m cable, suited to routine foundation pits. We recommend 80&nbsp;m for deep pits and retaining walls and 100&nbsp;m for dams and slopes; longer lengths are custom-built — up to a 180&nbsp;m cable proven in a 180&nbsp;m-deep hydropower borehole. For deep holes and long-term programmes, also stock spares: a backup reel, two guide-wheel kits (wheels wear faster in deep holes), O-rings and cable connectors.',
    'La configuracion estandar incluye un cable de 50&nbsp;m, adecuado para excavaciones habituales. Recomendamos 80&nbsp;m para excavaciones profundas y muros de contencion, y 100&nbsp;m para presas y taludes; longitudes mayores se fabrican a medida, con cable de hasta 180&nbsp;m probado en un sondeo hidroenergetico de 180&nbsp;m. Para sondeos profundos y programas de largo plazo, conviene preparar repuestos: carrete de respaldo, dos juegos de ruedas guia, juntas toricas y conectores de cable.'
  ],
  ['What should I do when the checksum is abnormal?', 'Que debo hacer si la verificacion es anormal?'],
  [
    "The checksum (A0&nbsp;+&nbsp;A180) should stay within ±0.5&nbsp;mm/m. If most points in a hole exceed it, the probe's zero position has drifted — the instrument needs calibration or service, and persistent exceedance means a metrology-institute recalibration before further reporting. If repeated readings at the same depth differ by more than 0.3&nbsp;mm/m, also check the guide wheels, springs and cable contacts. A sudden jump in the cumulative curve usually points to a wrongly recorded depth — verify the cable depth markings.",
    'La verificacion (A0&nbsp;+&nbsp;A180) debe mantenerse dentro de ±0.5&nbsp;mm/m. Si la mayoria de los puntos del sondeo la superan, la posicion cero de la sonda puede haberse desplazado: el instrumento necesita calibracion o servicio, y una desviacion persistente requiere recalibracion metrologica antes de emitir nuevos informes. Si lecturas repetidas a la misma profundidad difieren mas de 0.3&nbsp;mm/m, revise tambien ruedas guia, resortes y contactos del cable. Un salto repentino en la curva acumulada suele indicar una profundidad registrada de forma incorrecta; verifique las marcas de profundidad del cable.'
  ],
  [
    'Readings take a long time to stabilize, or auto mode saves points by mistake — how do I fix it?',
    'Las lecturas tardan en estabilizarse o el modo automatico guarda puntos por error: como lo corrijo?'
  ],
  [
    "Both are threshold settings in the app's measurement-control menu. If readings won't stabilize (an over-strict threshold or probe disturbance), relax the measurement-precision parameter from the default 0.02&nbsp;mm to 0.05&nbsp;mm. If auto mode mis-saves during normal stabilization, the auto-measurement change threshold (default 0.2&nbsp;mm) is set too small — increase it to a moderate value.",
    'Ambos casos dependen de umbrales en el menu de control de medicion de la app. Si las lecturas no se estabilizan, por un umbral demasiado estricto o por movimiento de la sonda, relaje el parametro de precision de medicion de 0.02&nbsp;mm a 0.05&nbsp;mm. Si el modo automatico guarda puntos durante la estabilizacion normal, el umbral de cambio de medicion automatica (0.2&nbsp;mm por defecto) es demasiado bajo; aumentelo a un valor moderado.'
  ],
  [
    "How long does the battery last, and what if Bluetooth won't connect?",
    'Cuanto dura la bateria y que hago si Bluetooth no se conecta?'
  ],
  [
    "The Bluetooth reel's built-in lithium battery supports 80 hours of continuous operation; charge it through the charging port on the reel panel, and charge whenever the red battery indicator lights. If Bluetooth won't connect: confirm you selected the Bluetooth device for your reel, move closer, check the reel's battery, and re-pair — a steady blue indicator means connected.",
    'La bateria de litio integrada en el carrete Bluetooth permite hasta 80 horas de operacion continua. Carguela desde el puerto del panel del carrete y recargue cuando se encienda el indicador rojo de bateria. Si Bluetooth no se conecta, confirme que seleccionó el dispositivo Bluetooth de su carrete, acérquese al carrete, revise la bateria del carrete y vuelva a emparejar; un indicador azul fijo significa conexion activa.'
  ],
  [
    'How should the probe and cable be maintained — and when must the probe go back for recalibration?',
    'Como se mantienen la sonda y el cable, y cuando debe enviarse la sonda a recalibracion?'
  ],
  [
    'After the last survey of the day, wipe the probe and cable dry and keep the cable connector dry; lubricate the positioning wheels with a few drops of light machine oil (never chlorine-containing solvents), grease the connector O-rings, clean contacts with an alcohol swab rather than electrical contact cleaner, and store the system in a dry place. Send the probe for metrology-institute calibration when the checksum persistently exceeds 0.5&nbsp;mm/m. On a water-ingress alarm, stop using the probe immediately, replace the O-ring and have the unit inspected after drying — never just wipe it dry and continue.',
    'Despues de la ultima medicion del dia, seque la sonda y el cable y mantenga seco el conector; lubrique las ruedas de posicionamiento con unas gotas de aceite ligero para maquinaria, nunca solventes con cloro; engrase las juntas toricas del conector, limpie los contactos con alcohol en vez de limpiador electrico y guarde el sistema en un lugar seco. Envie la sonda a calibracion metrologica cuando la verificacion supere de forma persistente 0.5&nbsp;mm/m. Si aparece una alarma de entrada de agua, deje de usar la sonda de inmediato, sustituya la junta torica y haga revisar la unidad despues del secado; no basta con secarla y continuar.'
  ]
]

const ipiReplacements = [
  ['In-Place Inclinometer', 'Inclinometro fijo IPI'],
  ['SCIS-IPI-03 · RS485 ×128 · CARBON FIBER', 'SCIS-IPI-03 · RS485 x128 · FIBRA DE CARBONO'],
  ['Real-time data that manual surveys can never capture', 'Datos en tiempo real que las mediciones manuales no pueden capturar'],
  ['Carbon-fiber rod, 120 g/m', 'Varilla de fibra de carbono, 120 g/m'],
  ['One RS485 cable, 128 nodes, AutoID', 'Un cable RS485, 128 nodos, AutoID'],
  ['Electrolytic-solution sensor option', 'Opcion de sensor electrolitico'],
  ['Sensors on One RS485 Bus', 'Sensores en un solo bus RS485'],
  ['A Permanent Sensor String Inside the Casing', 'Una cadena permanente de sensores dentro del casing'],
  ['Permanent, not periodic', 'Permanente, no periodico'],
  ['Segment number ↔ depth, on record', 'Numero de segmento y profundidad registrados'],
  ['Cloud-managed alarms, automatically', 'Alarmas automaticas gestionadas en la nube'],
  ['What the Data Looks Like', 'Como se presentan los datos'],
  ['Built for Unattended, Long-Term Duty', 'Disenado para monitoreo continuo sin supervision'],
  ['Structure &amp; core advantages', 'Estructura y ventajas principales'],
  ['"Light yet Strong" — the Design Philosophy', '"Ligero pero resistente": filosofia de diseno'],
  ['Installation: 12 Steps, Bottom-Up', 'Instalacion en 12 pasos, desde el fondo hacia arriba'],
  ['The Three Gates', 'Tres puntos criticos de control'],
  ['Hardware Up Close', 'Detalle del hardware'],
  ['World-Leading Accuracy · High-Value Pricing', 'Alta precision con valor practico para proyectos'],
  ['Where Real-Time Data Proved Its Worth', 'Donde los datos en tiempo real demostraron su valor'],
  [
    'One-fifth the weight of a traditional metal rod — light yet high-strength (≥5.5 kN).',
    'Aproximadamente una quinta parte del peso de una varilla metalica tradicional, con alta resistencia para instalacion profunda.'
  ],
  [
    'A single bus chains 128 segments; AutoID auto-addressing means no per-unit configuration.',
    'Un solo bus conecta hasta 128 segmentos; AutoID reduce la configuracion manual de cada unidad.'
  ],
  [
    'Proprietary sensing element with 1×10⁻⁸-level long-term stability for multi-year projects.',
    'Elemento sensor propietario con estabilidad a largo plazo para proyectos multianuales.'
  ],
  [
    'Two figures stand out: 0.05 W per segment means the system runs stably on solar power alone, and 5.5 kN tensile strength keeps deep-borehole installation structurally safe.',
    'Dos datos son clave: bajo consumo por segmento para operacion con energia solar y alta resistencia a traccion para instalaciones profundas.'
  ],
  ['Centralizing wheel set', 'Conjunto de ruedas de centrado'],
  ['Rod — carbon fiber / aluminum alloy', 'Varilla de fibra de carbono / aleacion de aluminio'],
  ['High-precision tilt sensor', 'Sensor de inclinacion de alta precision'],
  ['Universal joint connection', 'Conexion con junta universal'],
  ['Positioning cable + casing-mouth fixture', 'Cable de posicionamiento y fijacion en boca de casing']
]

const flexibleReplacements = [
  ['Flexible Inclinometer', 'Inclinómetro flexible'],
  ['Flexible Inclinometer', 'Inclinometro flexible'],
  ['SCIS-FI-02 · 3-AXIS · SEGMENTED &amp; RECOVERABLE', 'SCIS-FI-02 · 3 EJES · SEGMENTADO Y RECUPERABLE'],
  ['3D deformation, segmented &amp; recoverable, multi-mode layout', 'Deformacion 3D, estructura segmentada y recuperable, multiples modos de instalacion'],
  ['3-axis measurement, 0–360° coverage', 'Medicion de 3 ejes, cobertura 0-360 grados'],
  ['±0.002° repeatability', 'Repetibilidad de +/-0.002 grados'],
  ['180° maximum bending', 'Flexion maxima de 180 grados'],
  ['IP68 · 5 MPa protection', 'Proteccion IP68 · 5 MPa'],
  ['A Spine of Rigid Segments and Flexible Joints', 'Una columna de segmentos rigidos y juntas flexibles'],
  ['A Continuous Profile, One Point per Segment', 'Perfil continuo, un punto por segmento'],
  ['Designed for Reuse, Integration and Field Service', 'Disenado para reutilizacion, integracion y servicio en campo'],
  ['Three Deployment Modes, One Product', 'Tres modos de despliegue, un solo producto'],
  ['Built around two core capabilities', 'Construido sobre dos capacidades clave'],
  ['Installation: Vertical &amp; Horizontal Paths', 'Instalacion vertical y horizontal'],
  ['After Burial: Remote Inspection for Horizontal Layouts', 'Despues del enterramiento: inspeccion remota en trazados horizontales'],
  ['Assembly &amp; Structure in Detail', 'Ensamble y estructura en detalle'],
  ['Every Segment Is a Reusable Asset', 'Cada segmento es un activo reutilizable'],
  ['Shaoxing Metro Line 2: validated against the sliding inclinometer', 'Metro de Shaoxing Linea 2: validado frente a inclinometro deslizante'],
  ['Flexible Inclinometer or In-Place Inclinometer — Which to Choose?', 'Inclinómetro flexible o IPI: cual elegir'],
  ['Four Benchmark Case Studies', 'Cuatro casos de referencia'],
  [
    'Full all-direction sensing with no blind spots — hard to exceed range even in large deformation.',
    'Medicion en todas las direcciones, sin puntos ciegos, adecuada para deformaciones grandes.'
  ],
  [
    'Three-axis measurement with 0.01 mm/m displacement resolution at a 1 m gauge length for continuous shape reconstruction.',
    'Medicion en tres ejes con resolucion de desplazamiento de 0.01 mm/m para una longitud de referencia de 1 m y reconstruccion continua de la forma.'
  ],
  [
    'Flexible hinges naturally adapt to curved layouts — tunnels, ring sections, uneven trenches.',
    'Las juntas flexibles se adaptan a geometria curva, tuneles, secciones anulares y zanjas irregulares.'
  ],
  [
    'Outputs: 3D shape curves, a per-segment orientation matrix and per-segment temperature records — synced automatically to the monitoring cloud.',
    'Entrega curvas de forma 3D, orientacion por segmento y temperatura por segmento, sincronizadas con la nube de monitoreo.'
  ],
  ['Recoverable &amp; Reusable', 'Recuperable y reutilizable'],
  ['All-Direction Deployment', 'Instalacion en multiples direcciones'],
  ['Vertical · Inclinometry', 'Vertical · Inclinometria'],
  ['Horizontal · Settlement', 'Horizontal · Asentamiento']
]

// Long-form product copy is translated before the shorter label mappings below.
// Keeping these in the same data file preserves the shared product template.
const ipiExtendedReplacements = [
  ['7×24 automated deep-displacement monitoring. One RS485 cable chains up to 128 sensors, and a 120 g/m carbon-fiber rod lets a single operator install by hand — even in 60–100 m boreholes.', 'Monitoreo automatizado de desplazamiento profundo 7×24. Un cable RS485 conecta hasta 128 sensores y una varilla de fibra de carbono de 120 g/m permite la instalacion manual por un solo operador, incluso en sondeos de 60–100 m.'],
  ['If the sliding inclinometer solves manual-survey efficiency, the in-place inclinometer answers the need for 7×24 automated monitoring. It samples continuously at minute-level frequency — as fast as one reading per minute — capturing the instantaneous changes a daily site visit could never detect.', 'Si el inclinometro deslizante mejora la eficiencia de las mediciones manuales, el inclinometro fijo responde a la necesidad de monitoreo automatizado 7×24. Mide continuamente con frecuencia de minutos, hasta una lectura por minuto, y captura cambios instantaneos que una visita diaria no podria detectar.'],
  ['If the sliding inclinometer is a stethoscope lowered into the borehole for each visit, the in-place inclinometer is a permanently implanted ECG: it seals the entire manual-survey process inside the grooved casing and runs it automatically, around the clock.', 'Si el inclinometro deslizante es un estetoscopio que se baja al sondeo en cada visita, el inclinometro fijo es un ECG implantado de forma permanente: integra todo el proceso de medicion manual dentro del casing ranurado y trabaja automaticamente las 24 horas.'],
  ['System composition: sensor segments, connecting rods, steel wire rope, casing-mouth protector and the data-service system (controller + power + collector box). Numbering runs bottom-up — segment #1 sits deepest.', 'Composicion del sistema: segmentos sensores, varillas de conexion, cable de acero, protector de boca de casing y sistema de servicio de datos (controlador, alimentacion y caja colectora). La numeracion se realiza desde el fondo hacia arriba; el segmento 1 queda a mayor profundidad.'],
  ['A sliding system competes on flexibility — one probe surveys many boreholes weekly or monthly during construction. The in-place type competes on permanence: installed once, it samples automatically at minute-level frequency with no site visits. Projects running three years or longer, or sites needing remote access, are IPI territory; sub-one-year construction monitoring usually favors the sliding type.', 'El sistema deslizante destaca por su flexibilidad: una sonda puede medir muchos sondeos semanal o mensualmente durante la construccion. El tipo fijo destaca por su permanencia: se instala una vez y mide automaticamente sin visitas al sitio. Los proyectos de tres anos o mas, o los que necesitan acceso remoto, suelen ser adecuados para IPI; el monitoreo de construccion menor a un ano suele favorecer al tipo deslizante.'],
  ['Segments are installed bottom-up, and each one is logged into a segment-number-to-depth table as it goes in. Any later anomaly in the remote data maps straight back to a specific segment at a specific depth — so maintenance targets one node instead of guessing.', 'Los segmentos se instalan desde el fondo y cada uno se registra en una tabla de numero de segmento y profundidad. Cualquier anomalia posterior en los datos remotos puede asociarse con un segmento y una profundidad concretos, de modo que el mantenimiento se dirige al nodo correcto.'],
  ['Devices are bound to the cloud platform at the factory; on site, the controller registers and comes online by itself. Engineers then set rate and cumulative alarm thresholds per measuring point — when a reading exceeds them, the platform pushes SMS alerts, with multi-account views for owner, contractor, supervisor and third parties.', 'Los dispositivos se vinculan a la plataforma en la nube en fabrica; en campo, el controlador se registra y se conecta automaticamente. Los ingenieros configuran umbrales de alarma de velocidad y acumulacion por punto de medicion; cuando se superan, la plataforma envia alertas SMS y ofrece vistas separadas para propietario, contratista, supervisor y terceros.'],
  ['Each segment continuously measures tilt over its gauge length; the platform converts the chain of readings into a displacement-vs-depth profile. Because sampling is automatic — as fast as one reading per minute — the profile is redrawn continuously, revealing how deflection develops over time instead of waiting for the next manual survey.', 'Cada segmento mide continuamente la inclinacion en su longitud de referencia; la plataforma convierte la cadena de lecturas en un perfil de desplazamiento frente a profundidad. Como el muestreo es automatico, hasta una lectura por minuto, el perfil se actualiza continuamente y muestra como evoluciona la deformacion sin esperar a la siguiente medicion manual.'],
  ['On network loss, each string buffers data in 16 GB of onboard storage — over a year of history — and resumes upload automatically once the connection recovers.', 'Cuando se pierde la red, cada cadena almacena los datos en 16 GB de memoria local, con mas de un ano de historico, y reanuda la carga automaticamente al recuperar la conexion.'],
  ['While holding 5.5 kN tensile strength, the carbon-fiber rod cuts weight to one-fifth of a traditional metal rod — so operators install in 60–100 m deep boreholes by hand, with no hoisting equipment.', 'Con una resistencia a traccion de 5.5 kN, la varilla de fibra de carbono reduce el peso a una quinta parte del de una varilla metalica tradicional. Por eso los operadores pueden instalarla manualmente en sondeos de 60–100 m, sin equipos de izaje.'],
  ['One RS485 cable chains 128 segments. Each sensor ships with a factory-unique long address; AutoID assigns short addresses on site — plug-and-play, no per-unit configuration.', 'Un cable RS485 conecta 128 segmentos. Cada sensor sale de fabrica con una direccion larga unica y AutoID asigna direcciones cortas en campo: conexion directa sin configurar cada unidad.'],
  ['Scheduled sampling configurable from 1 min to 24 h; ultra-low-power sleep mode; breakpoint-resume on network loss with 16 GB local storage; remote configuration and firmware upgrades.', 'Muestreo programable de 1 minuto a 24 horas; modo de suspension de ultra bajo consumo; reanudacion tras perdida de red con al menos 16 GB de almacenamiento local; configuracion y actualizaciones de firmware remotas.'],
  ['Even the best MEMS accelerometers drift at the 1×10⁻⁵ level over the years; SoilCreate\'s proprietary electrolytic-solution sensor holds 1×10⁻⁸ — three orders of magnitude less drift, ideal for 5-year-plus monitoring.', 'Incluso los mejores acelerometros MEMS presentan deriva del orden de 1×10⁻⁵ con los anos; el sensor electrolitico propietario de SoilCreate mantiene 1×10⁻⁸, tres ordenes de magnitud menos deriva, ideal para monitoreos de mas de cinco anos.'],
  ['Before starting: identify the string\'s top (the segment with the aviation-plug cable) and bottom (no plug), and clamp the steel wire rope to the bottom segment. Three checkpoints gate the whole procedure — fixed-wheel orientation, connecting-rod engagement, and steel-wire-rope lock-off.', 'Antes de comenzar: identifique la parte superior de la cadena (segmento con cable y conector aviation) y la inferior (sin conector), y fije el cable de acero al segmento inferior. Tres puntos controlan todo el procedimiento: orientacion de ruedas fijas, acoplamiento de varillas y bloqueo del cable de acero.'],
  ['Field rule: no matter how tight the schedule, if any of the three checkpoints — fixed-wheel orientation, rod engagement, wire-rope lock-off — is wrong, stop and redo it. Continuing and patching later always costs more than redoing now.', 'Regla de campo: por ajustado que sea el calendario, si falla cualquiera de los tres puntos de control, detenga el trabajo y repitalo. Continuar y corregir despues siempre cuesta mas que rehacerlo ahora.'],
  ['In-place + sliding, better together:\nthe in-place type captures instantaneous changes in real time (such as tidal fluctuations); the sliding type cancels zero drift with forward-and-reverse runs. Combined, they form the most complete deep-displacement monitoring solution.', 'IPI y deslizante, mejor juntos:\nel tipo fijo captura cambios instantaneos en tiempo real, como fluctuaciones de marea; el tipo deslizante cancela la deriva de cero mediante pasadas de ida y vuelta. Combinados forman una solucion completa para monitoreo de desplazamiento profundo.'],
  ['Major energy project', 'Proyecto energetico de gran escala'],
  ['Coastal Energy Site — the "Ocean Breathing" of a 107 m Borehole', 'Sitio energetico costero: la "respiracion del oceano" en un sondeo de 107 m'],
  ['In reclaimed soft soil 23 m from the sea, automated monitoring recorded an approximately 12-hour periodic casing-top movement with an amplitude near 100 mm. The continuous series provided clear evidence for identifying the influence of Ocean Tide Loading.', 'En suelo blando ganado al mar, a 23 m de la costa, el monitoreo automatizado registro un movimiento periodico de unas 12 horas en la parte superior del casing, con una amplitud cercana a 100 mm. La serie continua permitio identificar claramente la influencia de la marea oceanica.'],
  ['Foundation pit', 'Excavacion profunda'],
  ['Suzhou Xiangcheng Foundation Pit', 'Excavacion profunda de Suzhou Xiangcheng'],
  ['Long-term automated monitoring captured twice-daily periodic displacement of the retaining structure, closely matching the tides — deformation that once-a-day manual surveys could never reveal.', 'El monitoreo automatizado a largo plazo registro desplazamientos periodicos dos veces al dia en la estructura de contencion, coincidentes con las mareas; una deformacion que las mediciones manuales diarias no podian revelar.'],
  ['Metro', 'Metro'],
  ['Suzhou Metro Line 5', 'Metro de Suzhou Linea 5'],
  ['A deformation-rate exceedance triggered a Level III alert — pushed by SMS and app to the responsible parties before the construction team had noticed anything abnormal. The system is faster, and more accurate, than people.', 'Un exceso de velocidad de deformacion activo una alerta de Nivel III, enviada por SMS y la aplicacion a los responsables antes de que el equipo de construccion detectara algo anormal. El sistema es mas rapido y preciso que una revision manual.'],
  ['What kind of casing does the in-place inclinometer require?', 'Que tipo de casing necesita el inclinometro fijo?'],
  ['No data is coming through after power-up — what should we check first?', 'No llegan datos despues de encender el sistema: que debemos revisar primero?'],
  ['The data keeps trending to one side — is the sensor drifting?', 'Los datos siguen tendiendo hacia un lado: el sensor esta derivando?'],
  ['Who sets the alarm thresholds, and can they be changed later?', 'Quien configura los umbrales de alarma y pueden cambiarse despues?'],
  ['MEMS or electrolytic-solution sensor — which should a multi-year project choose?', 'Sensor MEMS o electrolitico: cual conviene para un proyecto multianual?'],
  ['If remote data turns anomalous, how do you locate the problem segment?', 'Si los datos remotos son anomalos, como se localiza el segmento problematico?']
]

const flexibleExtendedReplacements = [
  ['A spine-structure 3D deformation monitoring array for large deformation and complex conditions. Segmented like building blocks, it can be assembled on site, dismantled at project end and redeployed on the next project.', 'Una matriz de monitoreo de deformacion 3D con estructura tipo columna para grandes deformaciones y condiciones complejas. Sus segmentos se ensamblan como bloques, se desmontan al terminar el proyecto y pueden reutilizarse en el siguiente.'],
  ['The SCIS-FI-02 measures displacement in X, Y and Z simultaneously through a spine-structure array of rigid sensing segments and flexible hinges. AutoID + RS485 chain up to 128 segments on a single cable — vertical in a borehole, horizontal in a trench, or ring-laid around a tunnel section.', 'El SCIS-FI-02 mide simultaneamente el desplazamiento en X, Y y Z mediante una matriz de segmentos sensores rigidos y juntas flexibles. AutoID y RS485 conectan hasta 128 segmentos con un solo cable: vertical en un sondeo, horizontal en una zanja o en anillo alrededor de una seccion de tunel.'],
  ['For deep or high-water-pressure sites, 8 MPa protection is available by project configuration.', 'Para emplazamientos profundos o con alta presion de agua, la proteccion de 8 MPa esta disponible segun la configuracion del proyecto.'],
  ['Rigid sensing tubes alternate with flexible joints — the tubes measure, the joints take the deformation. Each rigid segment carries a 3-axis MEMS sensor that measures its own orientation in space across 0–360°; chaining every segment\'s vector end-to-end reconstructs the full 3D deformation shape of the borehole or structure.', 'Los tubos sensores rigidos se alternan con juntas flexibles: los tubos miden y las juntas absorben la deformacion. Cada segmento rigido incorpora un sensor MEMS de 3 ejes que mide su orientacion espacial de 0 a 360 grados; al encadenar los vectores se reconstruye la forma completa de deformacion 3D del sondeo o la estructura.'],
  ['Segment vectors are chained head-to-tail rebuild the shape', 'Los vectores de los segmentos se encadenan para reconstruir la forma'],
  ['Torsion correction better than 0.5° · Per-segment real-time temperature recording', 'Correccion de torsion mejor que 0.5 grados · Registro de temperatura en tiempo real por segmento'],
  ['Every rigid segment measures its 3-axis orientation across 0–360° and logs its own temperature in real time.', 'Cada segmento rigido mide su orientacion de 3 ejes de 0 a 360 grados y registra su temperatura en tiempo real.'],
  ['Flexible joints between segments take the bending, so measurement and deformation are cleanly separated.', 'Las juntas flexibles entre segmentos absorben la flexion, separando claramente la medicion de la deformacion.'],
  ['Segment vectors are chained into the 3D shape curve; torsion correction aligns all segments to one coordinate system, better than 0.5°.', 'Los vectores se encadenan en una curva de forma 3D; la correccion de torsion alinea todos los segmentos en un sistema de coordenadas comun, con precision mejor que 0.5 grados.'],
  ['Every rigid segment is a measurement point, so the array returns a continuous displacement profile with no blind spots — and because acquisition is automated, the deformation trajectory can be replayed in real time as it develops.', 'Cada segmento rigido es un punto de medicion, por lo que la matriz entrega un perfil continuo sin puntos ciegos. Como la adquisicion es automatica, la trayectoria de deformacion puede reproducirse en tiempo real mientras evoluciona.'],
  ['SCIS-FI-02 uses field-assembled segments, so system length can follow each project and individual sections can be inspected, replaced or redeployed. This reduces transport, installation and lifecycle constraints common to fixed-length arrays.', 'El SCIS-FI-02 utiliza segmentos ensamblados en campo, por lo que la longitud se adapta a cada proyecto y las secciones pueden inspeccionarse, sustituirse o reutilizarse. Esto reduce las limitaciones de transporte, instalacion y ciclo de vida de las matrices de longitud fija.'],
  ['Vertical for inclinometry, horizontal for settlement, ring for convergence — the flexible structure adapts wherever rigid probes cannot go.', 'Vertical para inclinometria, horizontal para asentamiento y en anillo para convergencia: la estructura flexible se adapta donde las sondas rigidas no pueden instalarse.'],
  ['Segmented design → flexible on-site assembly → dismantled &amp; recovered at project end → transported to the next project → lower hardware amortization cost.', 'Diseno segmentado → ensamblaje flexible en campo → desmontaje y recuperacion al finalizar → transporte al siguiente proyecto → menor coste de amortizacion del hardware.'],
  ['One cable chains up to 128 segments with automatic addressing — simple wiring, open protocol, ready for any logger or platform.', 'Un cable conecta hasta 128 segmentos con direccionamiento automatico: cableado sencillo, protocolo abierto y preparado para cualquier registrador o plataforma.'],
  ['The deployment modes above tell you where the array goes — this is how it gets there. Vertical (chained in casing) and horizontal (trench-laid) follow two entirely different procedures that are not interchangeable: confirm which one applies before work starts.', 'Los modos de despliegue indican donde se instala la matriz; esta es la forma de hacerlo. La instalacion vertical dentro del casing y la horizontal en zanja siguen procedimientos distintos y no intercambiables: confirme cual corresponde antes de comenzar.'],
  ['A horizontal run leaves nothing visible at the surface — periodic inspection happens remotely on the cloud platform.', 'Un trazado horizontal no deja elementos visibles en superficie; la inspeccion periodica se realiza de forma remota en la plataforma en la nube.'],
  ['At project end the array is dismantled and recovered segment by segment, inspected, shipped to the next site and re-assembled to the length required by the new project. Modular assembly takes 2 people about 30 minutes, and each qualified reuse reduces lifecycle hardware cost.', 'Al finalizar el proyecto, la matriz se desmonta y recupera segmento a segmento, se inspecciona, se envia al siguiente sitio y se vuelve a ensamblar con la longitud requerida. El montaje modular requiere unas dos personas durante 30 minutos y cada reutilizacion reduce el coste de hardware del ciclo de vida.'],
  ['Same-borehole validation', 'Validacion en el mismo sondeo'],
  ['At Paojiang Lianghu Station, a flexible and a sliding inclinometer were installed just 20 cm apart in the same borehole. Over six months, A-axis displacement trends matched closely — proving automated FI monitoring can fully replace manual sliding surveys with equally reliable data.', 'En la estacion Paojiang Lianghu se instalaron un inclinometro flexible y uno deslizante a solo 20 cm de distancia en el mismo sondeo. Durante seis meses, las tendencias de desplazamiento del eje A coincidieron estrechamente, demostrando que el monitoreo FI automatizado puede sustituir las mediciones manuales con datos igual de fiables.'],
  ['A simple rule: complex large deformation, settlement or convergence — choose the flexible FI. Vertical deep boreholes where small displacements matter — choose the in-place inclinometer. Combining the two delivers the best results.', 'Una regla sencilla: para grandes deformaciones, asentamientos o convergencia compleja, elija FI flexible. Para sondeos verticales profundos donde importan pequeños desplazamientos, elija el inclinometro fijo. Combinar ambos ofrece los mejores resultados.'],
  ['Horizontal settlement profiles or tunnel convergence rings — flexible array or in-place inclinometer?', 'Perfiles de asentamiento horizontal o anillos de convergencia de tunel: matriz flexible o inclinometro fijo?'],
  ['Does vertical installation need inclinometer casing with guide grooves?', 'La instalacion vertical necesita casing de inclinometro con ranuras guia?'],
  ['What is the minimum bend radius?', 'Cual es el radio minimo de curvatura?'],
  ['Can I push the array into the conduit on a horizontal run?', 'Puedo empujar la matriz dentro del conducto en un trazado horizontal?'],
  ['How does recovery and reuse work between projects?', 'Como funciona la recuperacion y reutilizacion entre proyectos?'],
  ['How is axial torsion handled?', 'Como se gestiona la torsion axial?'],
  ['How do I inspect and maintain a horizontal layout once it is buried?', 'Como inspecciono y mantengo un trazado horizontal una vez enterrado?'],
  ['The whole curve jumped — or has drifted slowly for months. What does each signature mean?', 'Toda la curva salto o se desplazo lentamente durante meses. Que significa cada patron?']
]

const ipiResidualReplacements = [
  ['Gauge length (wheelbase) 0.5–1 m', 'Longitud de medicion (distancia entre ruedas) 0.5-1 m'],
  ['Collector box (IP65)', 'Caja colectora (IP65)'],
  ['Controller · Power supply', 'Controlador · Fuente de alimentacion'],
  ['SoilCreate Monitoring', 'Monitoreo SoilCreate'],
  ['Casing-mouth protector', 'Protector de boca de casing'],
  ['Grooved inclinometer casing', 'Casing ranurado para inclinometro'],
  ['Steel-wire-rope clamp, bottom segment', 'Abrazadera de cable de acero, segmento inferior'],
  ['Sensor segment — MEMS or', 'Segmento sensor: MEMS o'],
  ['electrolytic-solution tilt sensor', 'sensor de inclinacion electrolitico'],
  ['测斜仪节段——MEMS 或电解质溶液传感器', 'Segmento de inclinometro: MEMS o sensor electrolitico'],
  ['One RS485 bus cable', 'Un cable de bus RS485'],
  ['Representative continuous-monitoring profile shape: successive automated readings reveal progressive deflection with depth. Illustrative curve shape only — not project data.', 'Forma representativa de un perfil de monitoreo continuo: las lecturas automaticas sucesivas revelan deflexion progresiva con la profundidad. Curva ilustrativa; no son datos de proyecto.'],
  ['SCIS-IPI-03 Specification', 'Especificaciones SCIS-IPI-03'],
  ['Displacement Resolution · 1 m Gauge', 'Resolucion de desplazamiento · referencia de 1 m'],
  ['Resolucion de desplazamiento · 1 m Gauge', 'Resolucion de desplazamiento · referencia de 1 m'],
  ['Displacement resolution', 'Resolucion de desplazamiento'],
  ['0.005 mm/m at 1 m gauge length', '0.005 mm/m con longitud de referencia de 1 m'],
  ['Repeatability', 'Repetibilidad'],
  ['Protection Rating', 'Clasificacion de proteccion'],
  ['Proteccion Rating', 'Clasificacion de proteccion'],
  ['Carbon-Fiber Rod', 'Varilla de fibra de carbono'],
  ['Waterproof rating', 'Clasificacion de proteccion'],
  ['Power consumption', 'Consumo de energia'],
  ['Tensile strength', 'Resistencia a traccion'],
  ['Rod length', 'Longitud de varilla'],
  ['Net weight', 'Peso neto'],
  ['MEMS accelerometer / electrolytic-solution sensor (optional)', 'Acelerometro MEMS / sensor electrolitico opcional'],
  ['Long-term stability', 'Estabilidad a largo plazo'],
  ['Long-Term Stability', 'Estabilidad a largo plazo'],
  ['Fixed wheels plus spring-loaded wheels keep the sensor precisely aligned in the casing.', 'Ruedas fijas y ruedas con resorte mantienen el sensor alineado con precision dentro del casing.'],
  ['120 g/m, one-fifth the weight of a traditional metal rod, with deep anodized corrosion protection.', '120 g/m, una quinta parte del peso de una varilla metalica tradicional, con proteccion anticorrosiva anodizada.'],
  ['The core measuring element: MEMS, or the proprietary electrolytic-solution sensor for ultimate long-term stability.', 'El elemento principal de medicion: MEMS o sensor electrolitico propietario para maxima estabilidad a largo plazo.'],
  ['Flexibly links the segments to accommodate a degree of casing bend.', 'Une los segmentos de forma flexible para adaptarse a cierta curvatura del casing.'],
  ['Anchors and protects the entire sensor string.', 'Ancla y protege toda la cadena de sensores.'],
  ['In-place + sliding, better together:', 'IPI fijo + inclinometro deslizante, mejor juntos:'],
  ['the in-place type captures instantaneous changes in real time (such as tidal fluctuations); the sliding type cancels zero drift with forward-and-reverse runs. Combined, they form the most complete deep-displacement monitoring solution.', 'el tipo fijo captura cambios instantaneos en tiempo real, como fluctuaciones de marea; el tipo deslizante cancela la deriva de cero con recorridos de ida y vuelta. Combinados forman una solucion mas completa para monitoreo de desplazamiento profundo.'],
  ['Compress the spring-loaded wheels', 'Comprima las ruedas con resorte'],
  ['Press the moving-wheel springs on the segment firmly before it enters the casing.', 'Presione firmemente los resortes de las ruedas moviles antes de introducir el segmento en el casing.'],
  ['Slide the wheel set into the guide grooves — checkpoint', 'Deslice el conjunto de ruedas dentro de las ranuras guia: punto de control'],
  ['The fixed wheels must face the expected deformation direction of the excavation. Wrong orientation distorts all subsequent data.', 'Las ruedas fijas deben orientarse hacia la direccion esperada de deformacion de la excavacion. Una orientacion incorrecta distorsiona todos los datos posteriores.'],
  ['Mate the connecting rod — checkpoint', 'Acople la varilla de conexion: punto de control'],
  ['Carefully insert the quick-connect port of the rod above the segment onto the metal connecting rod — fully seated, no gap. Any gap is an error source.', 'Inserte cuidadosamente el puerto de conexion rapida de la varilla superior en la varilla metalica de conexion: completamente asentado, sin holgura. Cualquier separacion es una fuente de error.'],
  ['Tension and lock the steel wire rope — checkpoint', 'Tense y bloquee el cable de acero: punto de control'],
  ['Pull the wire rope through the rod fully taut, then lock the segment\'s rope clamp. An untensioned rope leaves segments unloaded and lets them drop out of position.', 'Tire del cable de acero hasta dejarlo completamente tenso y despues bloquee la abrazadera del segmento. Un cable sin tension deja los segmentos sin carga y puede hacer que pierdan posicion.'],
  ['Secure the spare cable', 'Fije el cable sobrante'],
  ['Wind excess cable around the connecting rod and fasten with cable clips, so it cannot rub against the casing wall.', 'Enrolle el cable sobrante alrededor de la varilla de conexion y fijelo con clips para evitar rozamiento contra la pared del casing.'],
  ['Lower and connect the next segment', 'Baje y conecte el siguiente segmento'],
  ['Push the rod down, then insert the next segment\'s bottom metal rod into the quick-connect port — again with no gap.', 'Empuje la varilla hacia abajo e inserte la varilla metalica inferior del siguiente segmento en el puerto de conexion rapida, nuevamente sin holgura.'],
  ['Repeat for every segment', 'Repita el proceso para cada segmento'],
  ['Repeat steps 1–5 segment by segment, bottom-up, until the string is complete.', 'Repita los pasos 1-5 segmento por segmento, de abajo hacia arriba, hasta completar la cadena.'],
  ['Lead out the top cable', 'Saque el cable superior'],
  ['Bring the top segment\'s cable and aviation plug out through the side slot of the casing-mouth protector.', 'Saque el cable y el conector aviation del segmento superior por la ranura lateral del protector de boca del casing.'],
  ['Seat the casing-mouth protector', 'Coloque el protector de boca del casing'],
  ['Place the protector into the casing with its rim pressed onto the casing mouth.', 'Coloque el protector en el casing con el borde apoyado sobre la boca.'],
  ['Tension the top wire, tighten the screws', 'Tense el cable superior y apriete los tornillos'],
  ['Pull the wire rope above the protector until fully fixed, then tighten the butterfly screws on the protector.', 'Tire del cable de acero por encima del protector hasta fijarlo completamente y apriete los tornillos mariposa.'],
  ['Stability check before power', 'Verificacion de estabilidad antes de energizar'],
  ['Visually confirm the whole system sits firmly in the casing before energizing anything.', 'Confirme visualmente que todo el sistema esta firme dentro del casing antes de energizarlo.'],
  ['Power up and go online', 'Energice y conecte a la plataforma'],
  ['Connect power and the controller, then bring the string online on the cloud platform — and verify the first remote reading before leaving site.', 'Conecte la alimentacion y el controlador, ponga la cadena en linea en la plataforma en la nube y verifique la primera lectura remota antes de salir del sitio.'],
  ['1 · Fixed-wheel orientation', '1 · Orientacion de ruedas fijas'],
  ['The fixed wheels must face the excavation\'s expected deformation direction. Installed the wrong way, readings persistently trend to one side — and the only remedy is re-installing with the correct orientation.', 'Las ruedas fijas deben orientarse hacia la direccion esperada de deformacion de la excavacion. Si se instalan al reves, las lecturas tenderan de forma persistente hacia un lado; la unica solucion es reinstalar con la orientacion correcta.'],
  ['2 · Connecting-rod engagement', '2 · Acoplamiento de varillas'],
  ['Every metal connecting rod must be fully seated in its quick-connect port with no gap. A loose segment-to-segment joint is a permanent error source.', 'Cada varilla metalica de conexion debe quedar completamente asentada en su puerto de conexion rapida, sin holgura. Una union floja entre segmentos es una fuente permanente de error.'],
  ['3 · Steel-wire-rope lock-off', '3 · Bloqueo del cable de acero'],
  ['Tension first, then lock the rope clamp. If the rope will not pull through, the previous segment\'s clamp is still locked — open it before pulling. An untensioned rope leaves segments unloaded and out of position.', 'Primero tense y despues bloquee la abrazadera del cable. Si el cable no corre, la abrazadera del segmento anterior sigue cerrada; abrala antes de tirar. Un cable sin tension deja los segmentos sin carga y fuera de posicion.'],
  ['Lightweight SCIS-IPI-03 sensor string — slim rods, top connectors and one RS485 bus for long-depth automated monitoring.', 'Cadena ligera de sensores SCIS-IPI-03: varillas delgadas, conectores superiores y un bus RS485 para monitoreo automatizado en profundidad.'],
  ['Chained segments deform with the casing; the double wheel sets keep each rod centered in the casing.', 'Los segmentos encadenados deforman con el casing; los conjuntos dobles de ruedas mantienen cada varilla centrada.'],
  ['SCIS-IPI-03 combines a 128-node RS485 bus, AutoID addressing and a 120 g/m carbon-fiber rod. The result is less field wiring, simpler deep-borehole installation and a system designed for long-term automated monitoring.', 'SCIS-IPI-03 combina un bus RS485 de 128 nodos, direccionamiento AutoID y varilla de fibra de carbono de 120 g/m. El resultado es menos cableado en campo, instalacion mas sencilla en sondeos profundos y un sistema disenado para monitoreo automatizado a largo plazo.'],
  ['SoilCreate SCIS-IPI-03', 'SoilCreate SCIS-IPI-03'],
  ['Conventional Multi-Cable Systems', 'Sistemas convencionales multicable'],
  ['One RS485 cable for 128 segments', 'Un cable RS485 para 128 segmentos'],
  ['Multi-core cable, one run per sensor', 'Cable multiconductor, una linea por sensor'],
  ['Signal & addressing', 'Senal y direccionamiento'],
  ['Digital bus + AutoID auto-addressing', 'Bus digital + direccionamiento automatico AutoID'],
  ['Analog signal, per-unit configuration', 'Senal analogica, configuracion por unidad'],
  ['Carbon fiber, 120 g/m', 'Fibra de carbono, 120 g/m'],
  ['Metal rod, ~5× the weight', 'Varilla metalica, aprox. 5 veces mas pesada'],
  ['Deep-borehole install', 'Instalacion en sondeos profundos'],
  ['Single person, by hand, 60–100 m', 'Una persona, manualmente, 60-100 m'],
  ['Heavier string, hoisting often needed', 'Cadena mas pesada, normalmente requiere izaje'],
  ['16 GB storage, breakpoint-resume, remote upgrade', '16 GB de almacenamiento, reanudacion tras interrupcion y actualizacion remota'],
  ['Depends on external logger', 'Depende de registrador externo'],
  ['High-value project pricing', 'Precio de alto valor para proyectos'],
  ['Varies by system and service scope', 'Varia segun sistema y alcance del servicio'],
  ['Carbon fiber vs. a traditional metal rod.', 'Fibra de carbono frente a una varilla metalica tradicional.'],
  ['One RS485 line replaces 128 cable runs.', 'Una linea RS485 sustituye 128 tendidos de cable.'],
  ['Electrolytic-solution option vs. ~1×10⁻⁵ for the best MEMS.', 'Opcion electrolitica frente a aprox. 1×10⁻⁵ de los mejores MEMS.'],
  ['World-leading accuracy in a project-ready system.', 'Precision de alto nivel en un sistema listo para proyecto.'],
  ['7×24 automated deep-displacement monitoring. One RS485 cable chains up to 128 sensors, and a 120 g/m carbon-fiber rod lets a single operator install by hand — even in 60–100 m boreholes.', 'Monitoreo automatizado de desplazamiento profundo 7×24. Un cable RS485 conecta hasta 128 sensores y una varilla de fibra de carbono de 120 g/m permite la instalacion manual por un solo operador, incluso en sondeos de 60-100 m.'],
  ['mouth -> collector box -->', 'boca -> caja colectora -->'],
  ['no matter how tight the schedule, if any of the three checkpoints — fixed-wheel orientation, rod engagement, wire-rope lock-off — is wrong, stop and redo it. Continuing and patching later always costs more than redoing now.', 'por ajustado que sea el calendario, si cualquiera de los tres puntos de control — orientacion de ruedas fijas, acoplamiento de varillas o bloqueo del cable de acero — esta mal, detenga el trabajo y repitalo. Continuar y corregir despues siempre cuesta mas que rehacerlo ahora.'],
  ['SoilCreate in-place inclinometers have supported long-term deep-displacement monitoring at major energy, foundation-pit and rail-transit projects. Minute-level automated sampling preserves changes that periodic manual surveys can miss.', 'Los inclinometros fijos de SoilCreate se han usado en monitoreo de desplazamiento profundo a largo plazo en proyectos energeticos, excavaciones profundas y ferrocarriles urbanos. El muestreo automatizado a nivel de minutos conserva cambios que las mediciones manuales periodicas pueden pasar por alto.'],
  ['A standard grooved inclinometer casing. Each segment\'s spring-loaded wheels engage the casing\'s guide grooves, and the fixed wheels must be oriented toward the expected deformation direction. If a segment will not slide in during installation, the usual causes are a spring wheel that is not fully compressed or misalignment with the grooves — press the spring again and rotate the segment 90° to find the groove position.', 'Un casing ranurado estandar para inclinometro. Las ruedas con resorte de cada segmento encajan en las ranuras guia del casing, y las ruedas fijas deben orientarse hacia la direccion esperada de deformacion. Si un segmento no entra durante la instalacion, las causas habituales son una rueda con resorte no comprimida por completo o desalineacion con las ranuras; presione de nuevo el resorte y gire el segmento 90 grados para encontrar la ranura.'],
  ['Check remotely before dismantling anything on site: first the 4G SIM card (including balance), then the APN configuration, then the controller\'s 12 V DC supply. Note that a network outage alone does not lose data — each string buffers over a year of history in 16 GB of onboard storage and resumes uploading automatically when the connection recovers.', 'Revise de forma remota antes de desmontar cualquier elemento en campo: primero la tarjeta SIM 4G, incluido el saldo; despues la configuracion APN; y luego la alimentacion de 12 V DC del controlador. Una interrupcion de red no implica perdida de datos: cada cadena almacena mas de un ano de historial en 16 GB de memoria local y reanuda la carga automaticamente cuando vuelve la conexion.'],
  ['Persistent one-sided readings usually point to a fixed-wheel orientation installed the wrong way, not sensor drift. The remedy is to re-install the affected string with the correct orientation — which is exactly why orientation is treated as a hard checkpoint during installation: with the wrong orientation, all alarms based on that borehole lose their meaning.', 'Las lecturas persistentes hacia un solo lado suelen indicar que las ruedas fijas se instalaron con orientacion incorrecta, no deriva del sensor. La solucion es reinstalar la cadena afectada con la orientacion correcta. Por eso la orientacion se trata como un punto de control obligatorio: con orientacion incorrecta, todas las alarmas de ese sondeo pierden significado.'],
  ['After the controller registers on the cloud platform, engineers configure per-point thresholds — both rate-of-change and cumulative values. When a reading exceeds them, the platform pushes SMS alerts. Thresholds can be revised, but every change should carry a version record; without that audit trail, a post-event review of "why did the alarm not fire" cannot be traced. The platform supports separate accounts for owner, contractor, supervisor and third-party users.', 'Despues de que el controlador se registra en la plataforma en la nube, los ingenieros configuran umbrales por punto, tanto de velocidad de cambio como acumulados. Cuando una lectura los supera, la plataforma envia alertas SMS. Los umbrales pueden revisarse, pero cada cambio debe conservar un registro de version; sin esa trazabilidad, no se puede revisar despues por que una alarma no se activo. La plataforma admite cuentas separadas para propietario, contratista, supervisor y terceros.'],
  ['MEMS accelerometers use metal measuring elements that fatigue over time (S Liu et al 2020, J. Phys.: Conf. Ser. 1520 012009); even the best hold roughly 1×10⁻⁵ long-term stability and need periodic recalibration. SoilCreate\'s proprietary electrolytic-solution sensor reaches the 1×10⁻⁸ level — its drift is more than an order of magnitude smaller than the ADC\'s own error — and needs almost no recalibration. For monitoring of five years or longer, choose the electrolytic-solution option.', 'Los acelerometros MEMS usan elementos de medicion metalicos que se fatigan con el tiempo (S Liu et al 2020, J. Phys.: Conf. Ser. 1520 012009); incluso los mejores mantienen una estabilidad a largo plazo cercana a 1×10⁻⁵ y requieren recalibracion periodica. El sensor electrolitico propietario de SoilCreate alcanza el nivel 1×10⁻⁸; su deriva es mas de un orden de magnitud menor que el propio error del ADC y casi no requiere recalibracion. Para monitoreo de cinco anos o mas, elija la opcion electrolitica.'],
  ['Through the installation archive. As each segment goes in, its number, depth, fixed-wheel orientation and wire-rope lock state are recorded, and every borehole is delivered with an installation archive, a segment-number-to-depth table, an initial-values table and a remote-online certificate. Any remote anomaly is first matched against this archive to identify the exact segment and depth before deciding whether site maintenance is needed. Also note the two end cables are factory-fitted and waterproof-tested — never loosen them on site.', 'Mediante el archivo de instalacion. A medida que se instala cada segmento se registra su numero, profundidad, orientacion de ruedas fijas y estado de bloqueo del cable de acero. Cada sondeo se entrega con archivo de instalacion, tabla numero de segmento-profundidad, tabla de valores iniciales y certificado de conexion remota. Cualquier anomalia remota se contrasta primero con este archivo para identificar el segmento y la profundidad exactos antes de decidir si hace falta mantenimiento en campo. Los dos cables extremos vienen montados y probados contra agua en fabrica: nunca los afloje en campo.']
]

const flexibleResidualReplacements = [
  ['Array in deformed casing', 'Matriz dentro de casing deformado'],
  ['Single segment (magnified)', 'Segmento individual ampliado'],
  ['3D shape reconstruction', 'Reconstruccion de forma 3D'],
  ['Rigid tubes measure · joints bend', 'Los tubos rigidos miden · las juntas se flexionan'],
  ['Rigid segment · 3-axis MEMS · 0–360°', 'Segmento rigido · MEMS de 3 ejes · 0-360 grados'],
  ['硬管测量节段 · 三轴 MEMS · 0~360°', 'Segmento rigido de medicion · MEMS de 3 ejes · 0-360 grados'],
  ['Segment length = joint center to joint center · 0.3 / 0.5 / 1 m', 'Longitud de segmento = centro a centro de junta · 0.3 / 0.5 / 1 m'],
  ['单节长度＝软管中心到软管中心 · 0.3 / 0.5 / 1 m', 'Longitud de segmento = centro a centro de junta · 0.3 / 0.5 / 1 m'],
  ['Head-to-tail vectors rebuild the shape', 'Vectores encadenados reconstruyen la forma'],
  ['扭转校正优于 0.5° · 每节实时温度记录', 'Correccion de torsion mejor que 0.5 grados · temperatura en tiempo real por segmento'],
  ['Each point = one sensing segment', 'Cada punto = un segmento sensor'],
  ['Profile rebuilt segment by segment — continuous, no blind spots', 'Perfil reconstruido segmento por segmento: continuo, sin puntos ciegos'],
  ['Initial survey (baseline)', 'Medicion inicial (linea base)'],
  ['Successive automated readings', 'Lecturas automaticas sucesivas'],
  ['Representative flexible-array output: the displacement profile along a horizontally buried array, rebuilt segment by segment; successive automated readings trace the deformation as it develops. Axes are unitless for illustration.', 'Salida representativa de una matriz de forma: perfil de desplazamiento a lo largo de una matriz enterrada horizontalmente, reconstruido segmento por segmento; las lecturas automaticas sucesivas trazan la deformacion mientras se desarrolla. Los ejes son ilustrativos.'],
  ['Segment lengths of 0.3 m, 0.5 m or 1 m to match your measurement-density requirements, with sampling up to 10 kHz for dynamic events.', 'Longitudes de segmento de 0.3 m, 0.5 m o 1 m para ajustar la densidad de medicion, con muestreo de hasta 10 kHz para eventos dinamicos.'],
  ['Specification (SCIS-FI-02)', 'Especificaciones (SCIS-FI-02)'],
  ['Measurement dimensions', 'Dimensiones de medicion'],
  ['Repeatability', 'Repetibilidad'],
  ['Displacement resolution', 'Resolucion de desplazamiento'],
  ['0.01 mm/m at 1m gauge length', '0.01 mm/m con longitud de referencia de 1 m'],
  ['Resolution · 1m Gauge', 'Resolucion · referencia de 1 m'],
  ['Standard / Project Option', 'Estandar / opcion de proyecto'],
  ['0.3 m / 0.5 m / 1 m options', 'Opciones de 0.3 m / 0.5 m / 1 m'],
  ['Up to 128 (AutoID auto-addressing)', 'Hasta 128 (direccionamiento automatico AutoID)'],
  ['RS-485 (Modbus RTU)', 'RS-485 (Modbus RTU)'],
  ['IP68 / 5 MPa; 8 MPa available by project configuration', 'IP68 / 5 MPa; 8 MPa disponibles segun la configuracion del proyecto'],
  ['SoilCreate SCIS-FI-02', 'SoilCreate SCIS-FI-02'],
  ['Conventional Fixed-Length FI', 'FI convencional de longitud fija'],
  ['MEMS / high-end electrolytic-solution sensor', 'MEMS / sensor electrolitico de alta gama'],
  ['Segment-based field assembly; length adjusted on site', 'Ensamble por segmentos en campo; longitud ajustable en sitio'],
  ['Factory-defined length; adjustment depends on supplier', 'Longitud definida en fabrica; el ajuste depende del proveedor'],
  ['Designed for segment recovery and project-to-project redeployment', 'Disenado para recuperar segmentos y reutilizarlos entre proyectos'],
  ['Depends on installation method and product configuration', 'Depende del metodo de instalacion y la configuracion del producto'],
  ['Centered installation in inclinometer casing', 'Instalacion centrada en casing de inclinometro'],
  ['5 MPa standard; 8 MPa available by project configuration', '5 MPa estandar; 8 MPa disponibles segun la configuracion del proyecto'],
  ['Direct raw-data interface for system integration', 'Interfaz directa de datos brutos para integracion de sistemas'],
  ['Depends on the vendor software ecosystem', 'Depende del ecosistema de software del proveedor'],
  ['High-value project pricing with reusable hardware', 'Precio de alto valor con hardware reutilizable'],
  ['Imported-system pricing and service model', 'Precio y modelo de servicio de sistemas importados'],
  ['Lower transport, hoisting and on-site handling effort.', 'Menor esfuerzo de transporte, izaje y manipulacion en campo.'],
  ['World-leading accuracy with pricing designed for engineering deployment.', 'Alta precision con precio pensado para despliegue de ingenieria.'],
  ['Dismantle, inspect and redeploy the array after project completion.', 'Desmonte, inspeccione y reutilice la matriz al finalizar el proyecto.'],
  ['Vertical, horizontal and ring layouts from one product.', 'Disenos verticales, horizontales y en anillo con un solo producto.'],
  ['Deep displacement of foundation pits and slopes. Drops straight into the inclinometer casing — no guide wheels needed. The most common scenario.', 'Desplazamiento profundo en excavaciones y taludes. Se introduce directamente en el casing de inclinometro, sin ruedas guia. Es el escenario mas comun.'],
  ['Settlement of subgrades and rockfill dams — buried in a trench inside a PVC conduit, pulled in by wire rope from one end.', 'Asentamiento de subrasantes y presas de escollera: enterrada en una zanja dentro de conducto PVC y traccionada con cable de acero desde un extremo.'],
  ['Tunnel cross-section convergence — laid circumferentially along the wall or lining segments; the flexible structure naturally follows the curve.', 'Convergencia de secciones de tunel: instalada circunferencialmente sobre la pared o dovelas; la estructura flexible sigue naturalmente la curva.'],
  ['Segmented & recoverable', 'Segmentada y recuperable'],
  ['Built-in algorithm detects axial torsion → auto-computes azimuth → aligns to a unified coordinate system → correction accuracy better than 0.5°.', 'El algoritmo integrado detecta torsion axial, calcula el azimut y alinea todo en un sistema de coordenadas unificado, con precision de correccion mejor que 0.5 grados.'],
  ['Vertical — chained inside the casing', 'Vertical: encadenada dentro del casing'],
  ['Seal the casing bottom and fill the casing with clean water.', 'Selle el fondo del casing y llenelo con agua limpia.'],
  ['Connect the controller', 'Conecte el controlador'],
  ['The lead-out cable at the top of the array connects to the controller.', 'El cable de salida en la parte superior de la matriz se conecta al controlador.'],
  ['Lower the array into the casing from the top; slight bending is allowed at each flexible joint.', 'Baje la matriz desde la parte superior del casing; se permite una ligera flexion en cada junta.'],
  ['Fix the array at the top and fit a protective device on the casing mouth.', 'Fije la matriz en la parte superior y coloque un protector en la boca del casing.'],
  ['Casing twist self-corrects', 'La torsion del casing se corrige automaticamente'],
  ['If the casing twists during monitoring, the rotation it imparts to the array is corrected automatically by the torsion-correction algorithm.', 'Si el casing gira durante el monitoreo, la rotacion transmitida a la matriz se corrige automaticamente mediante el algoritmo de torsion.'],
  ['Horizontal — trench + PVC conduit', 'Horizontal: zanja + conducto PVC'],
  ['Ships as a kit: PVC conduit matched to the run, end caps and mouth fittings, traction wire rope and marker posts.', 'Se entrega como kit: conducto PVC ajustado al trazado, tapas, accesorios de boca, cable de traccion y postes de marca.'],
  ['Excavate the trench', 'Excave la zanja'],
  ['Trench bottom flat and level, length matched — avoid local dips.', 'Fondo de zanja plano y nivelado, longitud correcta; evite depresiones locales.'],
  ['Every PVC conduit seam must be sealed with PVC primer + cement — otherwise water gets in later.', 'Cada union del conducto PVC debe sellarse con primer y cemento PVC; de lo contrario entrara agua despues.'],
  ['Pull in — never push', 'Tire de la matriz; nunca la empuje'],
  ['Pull the array into the conduit with the wire rope from one end. Pushing destabilizes the flexible joints and damages the hinges.', 'Introduzca la matriz tirando con cable de acero desde un extremo. Empujarla desestabiliza las juntas flexibles y dana las bisagras.'],
  ['Check every bend radius', 'Revise cada radio de curvatura'],
  ['At any curve the bend radius must stay ≥ R', 'En cualquier curva el radio de curvatura debe mantenerse ≥ R'],
  ['(about 0.3 m); any section below the limit is re-laid.', '(aprox. 0.3 m); cualquier tramo por debajo del limite debe reinstalarse.'],
  ['Waterproof the lead-out end and seal the end caps.', 'Impermeabilice el extremo de salida y selle las tapas.'],
  ['Review the overall displacement-curve shape remotely every week.', 'Revise remotamente cada semana la forma general de la curva de desplazamiento.'],
  ['Temperature Comparison', 'Comparacion de temperatura'],
  ['Compare readings against same-period per-segment temperature records.', 'Compare las lecturas con los registros de temperatura por segmento del mismo periodo.'],
  ['Verify benchmark stability to separate true displacement from foundation movement.', 'Verifique la estabilidad de referencia para separar desplazamiento real de movimiento de la cimentacion.'],
  ['Metrology Spot Test', 'Prueba puntual metrologica'],
  ['Send for a metrology-institute spot calibration every year.', 'Envie una muestra a calibracion metrologica cada ano.'],
  ['Rigid sensing tubes alternate with flexible joints — the array folds flat for transport and recovery.', 'Los tubos sensores rigidos se alternan con juntas flexibles; la matriz se pliega para transporte y recuperacion.'],
  ['Ring installation around a tunnel section — the flexible array tracks convergence along the lining curve.', 'Instalacion en anillo alrededor de una seccion de tunel; la matriz flexible sigue la convergencia sobre la curva del revestimiento.'],
  ['Assembled array folded on its deployment stand, ready to pay out on site.', 'Matriz ensamblada y plegada en su soporte de despliegue, lista para instalar en campo.'],
  ['Recovered segments can be inspected and configured for a new project, allowing the same hardware investment to serve multiple deployments and reducing lifecycle cost with each reuse.', 'Los segmentos recuperados pueden inspeccionarse y configurarse para un nuevo proyecto, permitiendo que el mismo hardware sirva en multiples despliegues y reduzca el coste de ciclo de vida con cada reutilizacion.'],
  ['Modular assembly — installed by 2 people in 30 minutes.', 'Ensamble modular: instalado por 2 personas en 30 minutos.'],
  ['Automated acquisition, zero manual effort.', 'Adquisicion automatica, sin esfuerzo manual.'],
  ['Dismantled and recovered segment by segment.', 'Desmontada y recuperada segmento por segmento.'],
  ['Multi-Project Amortization', 'Amortizacion multiproyecto'],
  ['Hardware cost falls with each reuse.', 'El coste de hardware disminuye con cada reutilizacion.'],
  ['Real monitoring output: cumulative deep-displacement profiles — depth on the vertical axis, displacement on the horizontal; successive automated readings trace the deformation history.', 'Salida real de monitoreo: perfiles acumulados de desplazamiento profundo, profundidad en el eje vertical y desplazamiento en el horizontal; las lecturas automaticas sucesivas trazan el historial de deformacion.'],
  ['Two sensor types buried 20 cm apart in the same borehole.', 'Dos tipos de sensor instalados a 20 cm de distancia en el mismo sondeo.'],
  ['6+ months of continuous monitoring.', 'Mas de 6 meses de monitoreo continuo.'],
  ['A-axis trends matched closely; the two datasets mutually verified.', 'Las tendencias del eje A coincidieron estrechamente; ambos conjuntos de datos se verificaron mutuamente.'],
  ['In-Place Inclinometer (IPI)', 'Inclinometro fijo (IPI)'],
  ['Flexible joints, bendable', 'Juntas flexibles, estructura curvable'],
  ['Rigid rod, must stay straight', 'Varilla rigida, debe permanecer recta'],
  ['Measurement density', 'Densidad de medicion'],
  ['Continuous, no blind spots', 'Continua, sin puntos ciegos'],
  ['Discrete (1–3 m spacing)', 'Discreta (espaciado de 1-3 m)'],
  ['0–360°, hard to exceed range', '0-360 grados, dificil superar el rango'],
  ['Vertical / horizontal / ring', 'Vertical / horizontal / anillo'],
  ['Carbon fiber 0.12 kg/m (lighter)', 'Fibra de carbono 0.12 kg/m (mas ligera)'],
  ['Complex large deformation / settlement / convergence', 'Grandes deformaciones complejas / asentamiento / convergencia'],
  ['Small displacements in vertical deep boreholes', 'Pequenos desplazamientos en sondeos verticales profundos'],
  ['Monitoring a vertical deep borehole with small displacements?', 'Monitoreo de un sondeo vertical profundo con pequenos desplazamientos?'],
  ['Explore the In-Place Inclinometer →', 'Ver el inclinometro fijo IPI →'],
  ['From same-borehole validation to a tidal pattern no human survey could ever catch — each case proves a different capability.', 'Desde validacion en el mismo sondeo hasta patrones de marea imposibles de detectar manualmente: cada caso demuestra una capacidad distinta.'],
  ['Same-borehole · 2022', 'Mismo sondeo · 2022'],
  ['Shaoxing Metro Line 2 · Paojiang Lianghu Station', 'Metro de Shaoxing Linea 2 · Estacion Paojiang Lianghu'],
  ['Flexible and sliding inclinometers installed 20 cm apart in the same borehole. Six months of monitoring: A-axis trends matched closely — automation reliably replaces manual surveys.', 'Inclinometros flexible y deslizante instalados a 20 cm de distancia en el mismo sondeo. Seis meses de monitoreo: las tendencias del eje A coincidieron estrechamente; la automatizacion puede sustituir mediciones manuales.'],
  ['Alert validation · 2020', 'Validacion de alarma · 2020'],
  ['Suzhou Metro Line 5 · Jinchu Street Station', 'Metro de Suzhou Linea 5 · Estacion Jinchu Street'],
  ['Automated monitoring triggered a displacement-rate alert, catching sudden displacement from delayed strut installation — proof of high-frequency response to sudden conditions.', 'El monitoreo automatico activo una alarma por velocidad de desplazamiento y detecto un cambio repentino asociado a instalacion tardia de puntales.'],
  ['Tidal finding · 2023', 'Hallazgo de marea · 2023'],
  ['Suzhou Xiangcheng Foundation Pit', 'Excavacion profunda Suzhou Xiangcheng'],
  ['High-frequency sampling revealed twice-daily periodic fluctuation of the retaining structure — a tidal deformation pattern undetectable by manual surveys, linking groundwater level to structural deformation.', 'El muestreo de alta frecuencia revelo fluctuaciones periodicas dos veces al dia en la estructura de contencion, un patron de deformacion por marea no detectable con mediciones manuales.'],
  ['300 m borehole · 2022', 'Sondeo de 300 m · 2022'],
  ['Baihetan Hydropower Station · Ultra-Deep Borehole', 'Central hidroelectrica Baihetan · Sondeo ultraprofunddo'],
  ['High-precision monitoring in a 300 m-class ultra-deep borehole, operating stably long-term in harsh conditions — product reliability proven under extreme conditions.', 'Monitoreo de alta precision en un sondeo ultraprofunddo de clase 300 m, con operacion estable a largo plazo en condiciones severas.'],
  ['More deployments: Hangzhou Metro Line 3 · Qingdao Jiaozhou Bay Tunnel (65 units) · Shanghai Metro Line 18 · Nanning CNPC pipeline geohazard monitoring', 'Mas despliegues: Metro de Hangzhou Linea 3 · Tunel Qingdao Jiaozhou Bay (65 unidades) · Metro de Shanghai Linea 18 · Monitoreo geologico de ducto CNPC en Nanning'],
  ['Varies by configuration', 'Varia segun configuracion'],
  ['Segmented & recoverable', 'Segmentada y recuperable'],
  ['Choose the flexible array. The in-place inclinometer (IPI) is a rigid-rod string deployed mainly vertically, while the flexible array installs vertically, horizontally or in curved/ring layouts. For subgrade and rockfill-dam settlement it is trench-buried horizontally; for tunnel cross-section convergence it is laid circumferentially along the wall or lining segments. The rule works both ways: in a vertical deep borehole where small displacements dominate, the IPI is the better fit — and combining the two delivers the best results.', 'Elija la matriz flexible. El inclinometro fijo (IPI) es una cadena de varillas rigidas desplegada principalmente en vertical, mientras que la matriz flexible puede instalarse vertical, horizontalmente o en trazados curvos/anulares. Para asentamiento de subrasante y presas de escollera se entierra horizontalmente en zanja; para convergencia de secciones de tunel se coloca de forma circunferencial sobre el muro o los segmentos de revestimiento. La regla tambien funciona al reves: en un sondeo vertical profundo donde dominan pequenos desplazamientos, el IPI es mas adecuado; combinar ambos ofrece mejores resultados.'],
  ['No. The array drops straight into the casing with no guide wheels, and no casing guide grooves are needed. Forced centering inside the casing keeps the array tightly fitted against the casing wall.', 'No. La matriz se introduce directamente en el casing sin ruedas guia y no necesita ranuras guia. El centrado forzado dentro del casing mantiene la matriz ajustada contra la pared.'],
  ['Flexible does not mean "bend freely": at any curve the bend radius must stay at or above R', 'Flexible no significa "doblar libremente": en cualquier curva el radio de flexion debe mantenerse igual o superior a R'],
  [', about 0.3 m. Bending below that limit sharply shortens the array\'s design life, so any non-conforming section is re-laid rather than delivered.', ', aproximadamente 0.3 m. Doblar por debajo de ese limite reduce drasticamente la vida util de la matriz, por lo que cualquier tramo no conforme debe reinstalarse.'],
  ['Never. Pushing destabilizes the flexible joints and can damage the hinges. The array is always pulled into the PVC conduit with a wire rope from the far end.', 'Nunca. Empujar desestabiliza las juntas flexibles y puede danar las bisagras. La matriz siempre se tira dentro del conducto de PVC mediante un cable de acero desde el extremo opuesto.'],
  ['A built-in algorithm detects axial torsion, computes the azimuth and aligns all segments to a unified coordinate system, with correction accuracy better than 0.5°. In vertical installs, twist imparted by the casing during monitoring is corrected automatically.', 'Un algoritmo integrado detecta la torsion axial, calcula el acimut y alinea todos los segmentos en un sistema de coordenadas unificado, con precision de correccion mejor que 0.5 grados. En instalaciones verticales, la torsion inducida por el casing durante el monitoreo se corrige automaticamente.'],
  ['Remotely, on the cloud platform: check the overall curve shape weekly, compare temperature records monthly if optional temperature sensors are installed, verify benchmark stability quarterly, and send for a metrology-institute spot test yearly. A single drifting segment can be located remotely and just that segment lifted; data-uplink interruptions (controller power, 4G link, SIM) are diagnosed remotely first.', 'De forma remota, en la plataforma en la nube: revise semanalmente la forma general de la curva, compare mensualmente los registros de temperatura si se instalaron los sensores opcionales, verifique trimestralmente la estabilidad del punto de referencia y envie una muestra anual a prueba metrologica. Un segmento con deriva puede localizarse remotamente y levantar solo ese segmento; las interrupciones de enlace de datos (alimentacion del controlador, enlace 4G, SIM) se diagnostican primero de forma remota.'],
  ['A sudden jump across the entire curve indicates a broken flexible joint: the full array is lifted and re-laid. Long-term slow drift usually means the trench itself is settling and dragging the array — reconcile readings against the benchmark point to separate true displacement from foundation movement. A drift surge on one single segment points instead to sensor damage or water ingress in that segment; it is located remotely so only that segment needs lifting.', 'Un salto repentino en toda la curva indica una junta flexible rota: se levanta y reinstala toda la matriz. Una deriva lenta a largo plazo suele significar que la zanja se esta asentando y arrastra la matriz; compare las lecturas con el punto de referencia para separar desplazamiento real de movimiento de cimentacion. Un aumento de deriva en un solo segmento apunta a dano del sensor o entrada de agua; se localiza remotamente para levantar solo ese segmento.']
]

const ipiReviewedReplacements = [
  ['Automated trend data between manual surveys', 'Datos de tendencias automatizados entre mediciones manuales'],
  ['If the sliding inclinometer solves manual-survey efficiency, the in-place inclinometer answers the need for 7×24 automated monitoring. With a configured sampling interval as fast as one reading per minute, it records short-term deformation trends that daily or weekly manual site visits may miss.', 'El inclinómetro deslizante mejora la eficiencia de las mediciones manuales; los inclinómetros in situ (inclinómetro fijo IPI) responden a la necesidad de monitoreo automatizado 7×24. Con un intervalo configurado de hasta una lectura por minuto, registran tendencias de deformación a corto plazo que las visitas diarias o semanales pueden pasar por alto.'],
  ['Optional electrolytic-solution sensing element for projects where long-term drift control is a selection priority; confirm the applicable model, range, unit and test conditions before specification.', 'Sensor electrolítico opcional para proyectos que priorizan el control de deriva a largo plazo; confirme el modelo, rango, unidad y condiciones de ensayo antes de especificarlo.'],
  ['A sliding system competes on flexibility: one probe can survey many boreholes during periodic construction checks. The in-place type is selected when the risk level, required sampling frequency, remote access needs, or project workflow justify a fixed automated sensor chain.', 'Un sistema deslizante permite medir varios sondeos en las inspecciones periódicas de obra. El tipo fijo se selecciona cuando el nivel de riesgo, la frecuencia de muestreo, el acceso remoto o el flujo de trabajo justifican una cadena automatizada de sensores.'],
  ['Each segment measures tilt over its gauge length; the platform converts the chain of readings into a displacement-vs-depth profile. With automatic scheduled sampling, the profile can be refreshed at configured intervals, showing how deflection develops over time instead of waiting for the next manual survey.', 'Cada segmento mide la inclinación a lo largo de su longitud de referencia; la plataforma convierte las lecturas en un perfil de desplazamiento por profundidad. El muestreo programado actualiza el perfil a intervalos configurados y muestra la evolución de la deformación entre mediciones manuales.'],
  ['On network loss, the paired controller or data logger can buffer readings in at least 16 GB of local storage and resume upload automatically once the connection recovers; storage duration depends on configuration and sampling interval.', 'Si se pierde la conexión, el controlador o registrador asociado puede almacenar lecturas en al menos 16 GB de memoria local y reanudar la carga al recuperar la red. La retención depende de la configuración y del intervalo de muestreo.'],
  ['The core measuring element is a MEMS or optional electrolytic-solution sensor; confirm stability and calibration requirements for the selected model.', 'El elemento de medición es un sensor MEMS o electrolítico opcional; confirme los requisitos de estabilidad y calibración del modelo seleccionado.'],
  ['Scheduled sampling configurable from 1 min to 24 h; ultra-low-power sleep mode; network-loss buffering in the paired controller or data logger with 16 GB local storage; remote configuration and firmware upgrades.', 'Muestreo programable de 1 min a 24 h; modo de reposo de muy bajo consumo; almacenamiento durante interrupciones de red en el controlador o registrador asociado con 16 GB de memoria local; configuración y actualizaciones de firmware remotas.'],
  ['For long-term deployments, compare the selected MEMS or electrolytic-solution sensing option under the same range, unit, temperature and duration conditions. SoilCreate can confirm the applicable stability data and recalibration plan for the specified configuration.', 'Para instalaciones a largo plazo, compare las opciones MEMS y electrolítica bajo las mismas condiciones de rango, unidad, temperatura y duración. SoilCreate puede confirmar los datos de estabilidad y el plan de recalibración de la configuración especificada.'],
  ['<b>In-place + sliding, better together:</b> the in-place type records frequent automated trend data, while the sliding type supports manual A0/A180 checks and baseline comparison. Used together, they provide a stronger deep-displacement monitoring workflow.', '<b>IPI y deslizante, mejor juntos:</b> el tipo fijo registra tendencias mediante muestreo automatizado frecuente; el deslizante permite comprobaciones manuales A0/A180 y comparación con la referencia inicial. Juntos refuerzan el seguimiento del desplazamiento profundo.'],
  ['Paired controller/logger: 16 GB storage, breakpoint-resume, remote upgrade', 'Controlador/registrador asociado: memoria de 16 GB, reanudación de carga y actualización remota'],
  ['Sensor Options', 'Opciones de sensor'],
  ['Confirm model-specific stability data and test conditions before selection.', 'Confirme los datos de estabilidad y las condiciones de ensayo del modelo antes de seleccionarlo.'],
  ["Check remotely before dismantling anything on site: first the 4G SIM card (including balance), then the APN configuration, then the controller's 12 V DC supply. With the paired controller or data logger configured for 16 GB local storage, readings can be buffered during a network outage and uploaded after reconnection. Retention depends on sampling interval, channel count and configuration; confirm these with the supplied system.", 'Antes de desmontar equipos, revise de forma remota la tarjeta SIM 4G y su saldo, la configuración APN y la alimentación de 12 V CC del controlador. Con el controlador o registrador asociado configurado con 16 GB de memoria local, las lecturas pueden almacenarse durante una interrupción de red y cargarse al reconectar. La retención depende del intervalo de muestreo, número de canales y configuración; confírmela para el sistema suministrado.'],
  ["Compare the selected MEMS and electrolytic-solution models using documented drift, temperature, range and calibration conditions. The suitable option depends on the project's measurement requirements and maintenance plan, not duration alone. Ask SoilCreate for the applicable test report and recalibration requirements before specification.", 'Compare los modelos MEMS y electrolíticos con datos documentados de deriva, temperatura, rango y condiciones de calibración. La opción adecuada depende de los requisitos de medición y del plan de mantenimiento, además de la duración del proyecto. Solicite a SoilCreate el informe de ensayo y los requisitos de recalibración antes de especificar el equipo.'],
  ['Confirm the selected model, measurement range, units, temperature range, test duration and calibration conditions before using the specifications below for procurement. Storage specifications apply to the paired controller or data logger.', 'Confirme el modelo, rango de medición, unidades, rango de temperatura, duración del ensayo y condiciones de calibración antes de utilizar estas especificaciones para compras. Las especificaciones de almacenamiento corresponden al controlador o registrador asociado.']
]

const wave2aSpanishReplacements = [
  ['Flexible Inclinometer or In-Place Inclinometer — Which to Choose?', 'Inclinómetro flexible o inclinómetros in situ (IPI): ¿cuál elegir?'],
  ['Full Technical Specifications', 'Especificaciones técnicas completas'],
  ['Installation: Vertical &amp; Horizontal Paths', 'Instalación: trazados verticales y horizontales'],
  ['Four Benchmark Case Studies', 'Cuatro casos de referencia'],
  // IPI Wave 2A additions
  ['Automated in-place inclinometer (IPI) data between manual surveys', 'Datos automatizados de inclinómetro fijo (IPI) entre mediciones manuales'],
  ['Procurement &amp; integration checklist', 'Lista de verificación de compras e integración'],
  ['What to Confirm Before Ordering SCIS-IPI-03', 'Qué confirmar antes de pedir SCIS-IPI-03'],
  [
    'Prepare these six project inputs to receive an accurate configuration, cable length, logger recommendation, and acceptance plan. Review our <a href="/solutions/ipi-factory-site-acceptance-test-evidence">IPI acceptance testing guide</a> or <a href="/solutions/inclinometer-monitoring-total-cost-ownership-worksheet">monitoring cost comparison worksheet</a> before finalizing your RFQ.',
    'Prepare estos seis datos del proyecto para recibir una configuración precisa, longitud de cable, recomendación de registrador y plan de aceptación. Consulte nuestra <a href="/es/solutions/pruebas-aceptacion-ipi-fat-sat-antes-envio">guía de pruebas de aceptación IPI</a> o la <a href="/es/solutions/costos-monitoreo-inclinometro-comparar-cotizaciones">hoja de comparación de costos de monitoreo</a> antes de cerrar su solicitud de cotización.'
  ],
  ['aria-label="IPI procurement configuration checklist"', 'aria-label="Lista de configuración de compra IPI"'],
  ['Configuration item', 'Elemento de configuración'],
  ['Engineering &amp; procurement input', 'Datos de ingeniería y compra'],
  ['Borehole &amp; casing geometry', 'Geometría del sondeo y tubería'],
  ['Total borehole depth, grooved casing internal diameter, expected shear zone depth, and target displacement axis.', 'Profundidad total del sondeo, diámetro interior de la tubería ranurada, profundidad esperada de la zona de corte y eje principal de desplazamiento.'],
  ['Sensor spacing &amp; count', 'Espaciamiento y cantidad de sensores'],
  ['Required segment gauge length (0.79 m / 1 m rod options), total active nodes per borehole, and stable bottom reference depth.', 'Longitud de referencia por segmento (opciones de varilla de 0.79 m / 1 m), número total de nodos activos por sondeo y profundidad de referencia estable en el fondo.'],
  ['RS-485 bus &amp; protocol', 'Bus RS-485 y protocolo'],
  [
    'Choice of Modbus RTU or SoilCreate RS-485 protocol, cable lead-out length, and third-party logger model (see <a href="/solutions/rs485-modbus-inclinometer-register-map-compatibility">RS-485 integration checklist</a>).',
    'Elección de protocolo Modbus RTU o RS-485 SoilCreate, longitud del cable de salida y modelo de registrador de terceros (ver <a href="/es/solutions/integracion-inclinometro-rs485-modbus-mapa-registros">lista de integración RS-485</a>).'
  ],
  ['Sampling &amp; power budget', 'Muestreo y presupuesto de energía'],
  ['Target reading interval, upload schedule, and AC or solar-battery supply sizing including logger and cellular modem draw.', 'Intervalo de lectura objetivo, frecuencia de carga y dimensionamiento de alimentación CA o solar con batería, incluyendo registrador y módem celular.'],
  ['Installation archive', 'Archivo de instalación'],
  ['Segment-number-to-depth map, fixed-wheel orientation record, baseline date, and alarm escalation thresholds.', 'Mapa de número de segmento a profundidad, registro de orientación de ruedas fijas, fecha de línea base y umbrales de alarma.'],
  ['Delivery &amp; handover package', 'Paquete de entrega y recepción'],
  [
    'Factory calibration records by serial number, protocol manual revision, and required FAT/SAT deliverables (<a href="#quote-form">request a project quotation</a>).',
    'Registros de calibración de fábrica por número de serie, revisión del manual de protocolo y entregables FAT/SAT acordados (<a href="#quote-form">solicitar cotización del proyecto</a>).'
  ],
  ['What details should we share to quote SCIS-IPI-03 for excavation or slope monitoring?', '¿Qué datos debemos enviar para cotizar SCIS-IPI-03 en excavaciones o taludes?'],
  [
    'Share borehole depth, grooved casing size, target sensor spacing, monitoring objective, required reading interval, and whether you will use the SoilCreate logger or connect via RS-485 to an existing data logger. For a real deep-excavation example, see the <a href="/solutions/deep-excavation-monitoring-huajiachi-station">Huajiachi Station IPI field note</a>, or <a href="#quote-form">submit your borehole parameters below</a> for a configuration proposal.',
    'Indique profundidad del sondeo, tamaño de tubería ranurada, espaciamiento objetivo de sensores, objetivo del monitoreo, intervalo de lectura y si usará el registrador SoilCreate o conexión RS-485 a un registrador existente. Para un caso real en excavación profunda, vea la <a href="/es/solutions/deep-excavation-monitoring-huajiachi-station-es">nota de campo IPI de la Estación Huajiachi</a> o <a href="#quote-form">envíe los parámetros de su sondeo abajo</a>.'
  ],
  ['When should a project choose an in-place inclinometer (IPI) over a flexible inclinometer array or manual probe?', '¿Cuándo conviene elegir inclinómetros in situ (inclinómetro fijo IPI) frente a un inclinómetro flexible o una sonda manual?'],
  [
    'Choose an in-place inclinometer when you need continuous automated monitoring inside a vertical grooved casing with high resolution for small-to-moderate lateral displacements. Choose a <a href="/products/deformation-monitoring/flexible-inclinometer">flexible inclinometer array</a> for horizontal settlement lines, tunnel convergence rings, or large curved deformations. For a deeper technical breakdown, read our <a href="/solutions/what-is-an-in-place-inclinometer-ipi-a-practical-guide-for-geotechnical-monitoring">IPI practical guide</a> and <a href="/solutions/inclinometer-selection-guide-deep-excavation-slope-dam-tunnel">inclinometer selection guide</a>.',
    'Elija un inclinómetro fijo cuando necesite monitoreo automatizado continuo dentro de una tubería vertical ranurada con alta resolución para desplazamientos laterales pequeños a moderados. Elija un <a href="/es/products/deformation-monitoring/flexible-inclinometer">inclinómetro flexible</a> para líneas de asentamiento horizontal, anillos de convergencia en túneles o grandes deformaciones curvas. Consulte nuestra <a href="/es/solutions/que-es-un-inclinometro-fijo-ipi-guia-practica">guía práctica de IPI</a> y la comparativa <a href="/es/solutions/inclinometro-flexible-vs-inclinometro-tradicional">FI vs inclinómetro tradicional</a>.'
  ],
  ['What factory and site acceptance documents can be agreed before shipment?', '¿Qué documentos de aceptación en fábrica y en sitio pueden acordarse antes del envío?'],
  [
    'You can specify serial-number-matched calibration records, applicable RS-485 / Modbus protocol documentation, a bench decoding sample, and the post-installation segment-to-depth handover package. Use our <a href="/solutions/ipi-factory-site-acceptance-test-evidence">IPI acceptance testing guide</a> to align FAT/SAT scope before ordering.',
    'Puede especificar registros de calibración asociados al número de serie, documentación aplicable del protocolo RS-485 / Modbus, una muestra de decodificación en banco y el archivo postinstalación de segmento a profundidad. Use nuestra <a href="/es/solutions/pruebas-aceptacion-ipi-fat-sat-antes-envio">guía de pruebas de aceptación IPI</a> para acordar el alcance FAT/SAT antes de ordenar.'
  ],
  // FI Wave 2A additions
  ['3D flexible inclinometer: segmented, recoverable &amp; multi-mode', 'Inclinómetro flexible 3D: segmentado, recuperable y multimodo'],
  ['Procurement configuration', 'Configuración de compra'],
  ['Project Inputs to Specify SCIS-FI-02', 'Datos del proyecto para especificar SCIS-FI-02'],
  [
    'Share these six items with our engineering team to size array length, segment spacing, conduit hardware, and logger integration. Comparing options? Read <a href="/solutions/flexible-inclinometer-vs-traditional-inclinometer">Flexible Inclinometer vs Traditional Inclinometer</a> or the <a href="/solutions/inclinometer-selection-guide-deep-excavation-slope-dam-tunnel">inclinometer selection guide</a>.',
    'Comparta estos seis datos con nuestro equipo de ingeniería para definir la longitud de la matriz, el espaciamiento de segmentos, los conductos y la integración del registrador. ¿Está comparando opciones? Lea <a href="/es/solutions/inclinometro-flexible-vs-inclinometro-tradicional">Inclinómetro flexible vs inclinómetro tradicional</a> o la <a href="/es/solutions/que-es-un-inclinometro-fijo-ipi-guia-practica">guía práctica de IPI</a>.'
  ],
  ['aria-label="FI procurement configuration checklist"', 'aria-label="Lista de configuración de compra FI"'],
  ['Selection item', 'Elemento de selección'],
  ['Confirm before ordering', 'Confirmar antes de pedir'],
  ['Layout &amp; reference point', 'Trazado y punto de referencia'],
  ['Vertical borehole, horizontal settlement trench, or tunnel convergence ring; define the stable reference end and survey datum.', 'Sondeo vertical, zanja de asentamiento horizontal o anillo de convergencia de túnel; defina el extremo de referencia estable y el datum topográfico.'],
  ['Active length &amp; segment spacing', 'Longitud activa y espaciamiento de segmentos'],
  ['Total monitored length and preferred segment length (0.3 m, 0.5 m, or 1 m) based on spatial resolution and expected bending curve.', 'Longitud total monitoreada y longitud de segmento deseada (0.3 m, 0.5 m o 1 m) según la resolución espacial y la curvatura esperada.'],
  ['Conduit &amp; installation method', 'Conducto y método de instalación'],
  ['Casing internal diameter for vertical installs or PVC conduit kit and pulling access for horizontal runs (minimum bend radius ≥ 0.3 m).', 'Diámetro interior del casing para instalación vertical, o kit de conducto PVC y acceso de tracción para trazados horizontales (radio mínimo de curvatura ≥ 0.3 m).'],
  ['RS-485 &amp; Modbus RTU integration', 'Integración RS-485 y Modbus RTU'],
  [
    'SoilCreate controller/cloud or third-party data logger connection, lead-out cable length, and register-map check (see <a href="/solutions/rs485-modbus-inclinometer-register-map-compatibility">RS-485 integration guide</a>).',
    'Controlador/nube SoilCreate o conexión a registrador de terceros, longitud del cable de salida y revisión del mapa de registros (ver <a href="/es/solutions/integracion-inclinometro-rs485-modbus-mapa-registros">guía de integración RS-485</a>).'
  ],
  ['Water-pressure protection', 'Protección contra presión de agua'],
  ['Standard IP68 / 5 MPa rating or 8 MPa project configuration for deep boreholes and high groundwater head.', 'Protección estándar IP68 / 5 MPa o configuración de proyecto de 8 MPa para sondeos profundos y alta carga hidráulica.'],
  ['Recovery &amp; redeployment plan', 'Plan de recuperación y reutilización'],
  [
    'Confirm casing/conduit accessibility and end-of-project retrieval requirements (<a href="#quote-form">request a tailored FI quotation</a>).',
    'Confirme el acceso al casing o conducto y los requisitos de recuperación al final del proyecto (<a href="#quote-form">solicitar cotización personalizada de FI</a>).'
  ],
  ['What information should I send to configure a flexible inclinometer (SCIS-FI-02)?', '¿Qué información debo enviar para configurar un inclinómetro flexible (SCIS-FI-02)?'],
  [
    'Provide the deployment mode (vertical borehole, horizontal settlement line, or tunnel ring), total active length, desired segment spacing (0.3 m, 0.5 m, or 1 m), casing or conduit size, expected water depth/pressure, and whether you need a SoilCreate data logger or RS-485 integration into your own SCADA/logger. <a href="#quote-form">Send these inputs via the inquiry form below</a> for a project bill of materials.',
    'Indique el modo de despliegue (sondeo vertical, línea de asentamiento horizontal o anillo de túnel), longitud activa total, espaciamiento deseado (0.3 m, 0.5 m o 1 m), diámetro de casing o conducto, presión de agua esperada y si requiere registrador SoilCreate o integración RS-485 en su SCADA/registrador. <a href="#quote-form">Envíe estos datos en el formulario inferior</a> para recibir la lista de materiales del proyecto.'
  ],
  ['How does SCIS-FI-02 connect to third-party data loggers via RS-485 / Modbus RTU?', '¿Cómo se conecta SCIS-FI-02 a registradores de terceros mediante RS-485 / Modbus RTU?'],
  [
    'SCIS-FI-02 communicates over an RS-485 bus with Modbus RTU or documented SoilCreate protocol support. Find the protocol manuals in the <a href="/downloads/#communication-protocols">Download Center</a> and review our <a href="/solutions/rs485-modbus-inclinometer-register-map-compatibility">RS-485 inclinometer integration guide</a> to confirm register maps, float decoding, and logger settings before deployment.',
    'SCIS-FI-02 se comunica mediante bus RS-485 con soporte Modbus RTU o protocolo documentado de SoilCreate. Consulte los manuales en el <a href="/es/downloads/#communication-protocols">centro de descargas</a> y consulte nuestra <a href="/es/solutions/integracion-inclinometro-rs485-modbus-mapa-registros">guía de integración RS-485</a> para confirmar mapas de registros, decodificación flotante y ajustes antes del despliegue.'
  ],
  ['How does a flexible inclinometer compare with a traditional sliding inclinometer?', '¿Cómo se compara un inclinómetro flexible con un inclinómetro deslizante tradicional?'],
  [
    'A flexible inclinometer remains installed for continuous automated 3D profile reconstruction and works vertically, horizontally, or around curved tunnel rings, whereas a traditional sliding inclinometer requires periodic manual borehole surveys. See our detailed comparison in <a href="/solutions/flexible-inclinometer-vs-traditional-inclinometer">Flexible Inclinometer vs Traditional Inclinometer</a>.',
    'Un inclinómetro flexible permanece instalado para reconstruir perfiles 3D de forma continua y funciona en vertical, horizontal o alrededor de anillos de túnel, mientras que el inclinómetro deslizante tradicional requiere campañas manuales periódicas en sondeo. Vea la comparativa detallada en <a href="/es/solutions/inclinometro-flexible-vs-inclinometro-tradicional">Inclinómetro flexible vs inclinómetro tradicional</a>.'
  ]
]

const sharedLabels = [
  ['Instalacion: 12 Steps, Bottom-Up', 'Instalación en 12 pasos desde el fondo'],
  ['Instalación: 12 Steps, Bottom-Up', 'Instalación en 12 pasos desde el fondo'],
  ['Instalacion method varies by project', 'El método de instalación depende del proyecto'],
  ['Scrollable technical table 2', 'Tabla técnica desplazable 2'],
  ['Opcion de sensor electrolitico', 'Opción de sensor electrolítico'],
  ['Inclinometro', 'Inclinómetro'],
  ['ultraprofunddo', 'ultraprofundo'],
  ["Descripcion general", "Descripción general"],
  ["How it works", "Cómo funciona"],
  ["Displacement (mm)", "Desplazamiento (mm)"],
  ["Specifications", "Especificaciones"],
  ["Comparacion tecnica", "Comparación técnica"],
  ["Instalacion", "Instalación"],
  ["Guia de seleccion", "Guía de selección"],
  ["VALUE", "VALOR"],
  ["High-Value Pricing", "Relación calidad-precio"]
]

const slidingPageUpdates = [
  ['Sliding inclinometer measurement principle diagram', 'Esquema de medición del inclinómetro deslizante'],
  ['SCIS sliding inclinometer probe, control cable and Bluetooth reel for auto-measurement', 'Sonda deslizante SCIS, cable de control y carrete Bluetooth para medición automática'],
  ['Como funciona un inclinometro deslizante portatil', 'Cómo funciona un inclinómetro deslizante portátil'],
  ["Use one digital inclinometer probe to survey multiple grooved boreholes. The SCIS-SI-01 portable inclinometer system pairs a sliding probe with a Bluetooth reel for repeatable A0 and A180 readings. Compare each survey with the original profile to locate lateral movement.", "Con una sola sonda digital puede medir varios sondeos con tubería ranurada. El SCIS-SI-01 combina una sonda deslizante con un carrete Bluetooth para registrar lecturas A0 y A180. Compare cada campaña con el perfil inicial para localizar los desplazamientos laterales."],
  ["At each 0.5&nbsp;m station, wait for the reading to stabilize, record, then pull to the next depth until the probe reaches the top. In auto mode the software detects stability and each pull for you.", "En cada punto de medición, a intervalos de 0,5&nbsp;m, espere a que la lectura se estabilice, regístrela y suba la sonda al siguiente punto hasta llegar a la superficie. En modo automático, el software detecta la estabilidad y cada movimiento de la sonda."],
  ["Checksum |A0+A180| &lt; 0.5&nbsp;mm/m; same-depth repeatability &lt; 0.3&nbsp;mm/m; cumulative curve smooth with no jumps.", "Suma de control |A0+A180| &lt; 0,5&nbsp;mm/m y repetibilidad a la misma profundidad &lt; 0,3&nbsp;mm/m. La curva acumulada debe ser continua y sin saltos."],
  ["Same-borehole comparison with a reference instrument, with closely aligned data over half a month.", "Comparación en el mismo sondeo con un instrumento de referencia. Los resultados coincidieron estrechamente durante dos semanas."],
  ["Deep-displacement measurement of surrounding hillsides at a 300 m-class world-scale project.", "Medición de desplazamientos profundos en las laderas de un proyecto de unos 300 m de altura."],
  ["Shangyong Park Station — foundation-pit monitoring, cross-validated against in-place data.", "Estación Shangyong Park — monitoreo de la excavación con verificación mediante inclinómetros fijos."],
  ["Chaowang Road Station — emergency-response monitoring with automated verification.", "Estación Chaowang Road — monitoreo de emergencia con verificación automática."],
  ["Jinchu Street Station — wall inclinometer monitoring with manual comparison.", "Estación Jinchu Street — monitoreo de muros con mediciones manuales de contraste."],
  ["Geohazard landslide-body monitoring along an operating pipeline corridor.", "Monitoreo de un deslizamiento junto a una tubería en servicio."],
  ["How the digital inclinometer probe measures lateral movement", "Cómo mide la sonda digital el desplazamiento lateral"],
  ["Keep the ambient temperature within −20 to 70&nbsp;°C.", "Mantenga la temperatura ambiente entre −20 y 70&nbsp;°C."],
  ["Inclinometro deslizante portatil", "Inclinómetro deslizante portátil"],
  ["Portable Inclinometer System", "Inclinómetro deslizante portátil"],
  ["PetroChina Pipeline, Nanning", "Tubería de PetroChina, Nanning"],
  ["Baihetan Hydropower Station", "Central hidroeléctrica de Baihetan"],
  ["Guangzhou Metro Line 13", "Línea 13 del metro de Guangzhou"],
  ["Hangzhou Metro Line 3", "Línea 3 del metro de Hangzhou"],
  ["Suzhou Metro Line 6", "Línea 6 del metro de Suzhou"],
  ["Ingress Proteccion", "Grado de protección"],
  ["3 · Bluetooth Reel", "3 · Carrete Bluetooth"],
  ["2 · Control Cable", "2 · Cable de control"],
  ["4 · Mobile App", "4 · Aplicación móvil"],
  ["Benchmark test", "Prueba comparativa"],
  ["step interval", "intervalo"],
  ["Hydropower", "Energía hidroeléctrica"],
  ["1 · Probe", "1 · Sonda"],
  ["Geohazard", "Riesgos geológicos"]
]

const ipiPageUpdates = [
  ['SCIS-IPI-03 lightweight in-place inclinometer sensor string with carbon-fiber rods and RS485 bus cabling', 'Cadena SCIS-IPI-03 con varillas de fibra de carbono y cableado RS485'],
  ['In-place inclinometer system diagram: chained sensor segments in a grooved casing, one RS485 bus cable rising to a collector box and on to the cloud', 'Cadena de sensores en tubería ranurada conectada por RS485 al colector y a la nube'],
  ['Representative displacement versus depth profile evolving over successive automated readings', 'Evolución del perfil de desplazamiento en profundidad a lo largo de varias lecturas automáticas'],
  ['Schematic showing chained in-place inclinometer segments inside deformed inclinometer casing', 'Cadena de inclinómetros fijos en una tubería deformada'],
  ['SCIS-IPI-03 lightweight in-place inclinometer string with slim rods and top connectors', 'Cadena SCIS-IPI-03 con varillas ligeras y conectores superiores'],
  ['Schematic of chained inclinometer segments conforming to casing deformation, and a single segment with wheel sets', 'Cadena que sigue la deformación de la tubería y detalle de un tramo con ruedas'],
  ["A Campbell Scientific CR1000X or another RS-485 logger can act as a Modbus client when the supplied SCIS-IPI-03 chain is configured for Modbus RTU. Verify the order-specific wiring diagram and firmware map before connecting the chain. A proprietary RS-485 configuration needs its own driver.", "El Campbell Scientific CR1000X u otro registrador RS-485 puede actuar como cliente Modbus si la cadena SCIS-IPI-03 está configurada para Modbus RTU. Antes de conectarla, compruebe el esquema de cableado del pedido y el mapa de registros de la versión de firmware suministrada. El protocolo propietario RS-485 requiere su propio controlador."],
  ["The SCIS-IPI-03 in-place inclinometer records lateral movement at selected borehole depths between site visits. Choose sensor positions around the expected movement zone, then confirm whether your RS-485 logger supports the specified Modbus RTU or proprietary protocol.", "El SCIS-IPI-03 registra el desplazamiento lateral a profundidades seleccionadas entre visitas a la obra. Sitúe los sensores alrededor de la zona de movimiento prevista y confirme si su registrador RS-485 admite el protocolo especificado, ya sea Modbus RTU o el protocolo propietario."],
  ["identifies the flexible model. These worked examples explain the address format. Use the SCIS-IPI-03 register list supplied with your chain for live polling.", "corresponde al modelo flexible. Estos ejemplos ilustran el formato de las direcciones. Para consultar el equipo, utilice la lista de registros SCIS-IPI-03 suministrada con su cadena."],
  ["Match the documented negative and positive data terminals by polarity. Verify the cable pinout independently of wire colour.", "Respete la polaridad indicada para los terminales de datos. Compruebe la asignación de pines independientemente del color de los cables."],
  ["Request X/Y channel offsets, units and scale for this firmware. Compare a known reading against the logger export.", "Solicite los desplazamientos de dirección de los canales X/Y, las unidades y la escala de esta versión de firmware. Compare una lectura conocida con los datos exportados por el registrador."],
  ["12 V DC nominal supply. Check chain demand, cable voltage drop, shield and reference connections.", "Alimentación nominal de 12 V CC. Compruebe el consumo de la cadena, la caída de tensión en el cable y las conexiones de blindaje y referencia."],
  ["Confirm protocol mode, baud rate, parity, stop bits and the mapping from sensor ID to depth.", "Confirme el protocolo, la velocidad en baudios, la paridad, los bits de parada y la profundidad de cada ID de sensor."],
  ["Use ModbusClient with the confirmed device ID, serial settings and read function.", "Use ModbusClient con el ID de dispositivo, la configuración serie y la función de lectura confirmados."],
  ["Keep power separate from the data pair. Follow the approved grounding diagram.", "Mantenga la alimentación separada del par de datos. Siga el esquema de puesta a tierra aprobado."],
  ["Check the logger’s start-address convention, number format and word order.", "Compruebe cómo define el registrador la dirección inicial, el formato numérico y el orden de las palabras."],
  ["ComC5 in transparent half-duplex RS-485 mode. C5 is A− and C6 is B+.", "ComC5 en modo RS-485 transparente semidúplex. C5 corresponde a A− y C6 a B+."],
  ["RS-485 wiring and Modbus RTU for an in-place inclinometer", "Cableado RS-485 y Modbus RTU para el inclinómetro fijo"],
  ["Request the matching IPI wiring diagram and register map", "Solicite el esquema de cableado y el mapa de registros de su IPI"],
  ["How an in-place inclinometer measures movement at depth", "Cómo mide el inclinómetro fijo el movimiento en profundidad"],
  ["Reference example only · flexible model, function 03", "Solo como referencia · modelo flexible, función 03"],
  ["with your logger model and chain length.", "e indique el modelo de registrador y la longitud de la cadena."],
  ["Campbell Scientific CR1000X example", "Ejemplo con Campbell Scientific CR1000X"],
  ["Inclinometro fijo IPI (IPI) System", "Inclinómetro fijo (IPI) para sondeos"],
  ["Campbell Scientific references ·", "Referencias de Campbell Scientific ·"],
  ["Float32, mm, high word first", "Float32, mm, palabra más significativa primero"],
  ["Logger connection checklist", "Lista de comprobación para conectar el registrador"],
  ["Float32, V, high word first", "Float32, V, palabra más significativa primero"],
  ["Check on the supplied IPI", "Qué verificar en el IPI suministrado"],
  ["Modbus RTU manual, v1.0", "manual de Modbus RTU, v1.0"],
  ["Reading a register map", "Cómo leer un mapa de registros"],
  ["Inclinometro fijo IPI", "Inclinómetro fijo (IPI)"],
  ["RS-485 port settings", "Configuración del puerto RS-485"],
  ["Power and reference", "Alimentación y referencia"],
  ["Register decoding", "Decodificación de registros"],
  ["Zero-based offset", "Desplazamiento desde cero"],
  ["Holding register", "Registro de retención"],
  ["Smart Automation", "Automatización inteligente"],
  ["Cable to Sensors", "Cable a los sensores"],
  ["Initial reading", "Lectura inicial"],
  ["Interim reading", "Lectura intermedia"],
  ["Connecting rod", "Varilla de conexión"],
  ["Latest reading", "Última lectura"],
  ["Supply voltage", "Tensión de alimentación"],
  ["Bus Connection", "Conexión al bus"],
  ["The published", "El"],
  ["Field rule:", "En obra"],
  ["Axis A (X)", "Eje A (X)"],
  ["Axis B (Y)", "Eje B (Y)"],
  ["Depth (m)", "Profundidad (m)"],
  ["Interface", "Interfaz"],
  ["Data pair", "Par de datos"],
  ["In detail", "En detalle"],
  ["Rod Peso", "Peso de la varilla"],
  ["Polling", "Consulta de datos"],
  ["Channel", "Canal"],
  ["Format", "Formato"]
]

const flexiblePageUpdates = [
  ['SCIS-FI-02 flexible inclinometer: rigid segments joined by flexible hinges, folded for transport', 'Inclinómetro flexible SCIS-FI-02 con tramos rígidos y juntas flexibles, plegado para el transporte'],
  ['Working principle of the flexible inclinometer flexible array', 'Principio de funcionamiento del inclinómetro flexible'],
  ['Representative flexible-array output: displacement profile along the array position', 'Perfil de desplazamiento a lo largo de la matriz flexible'],
  ['Rack of assembled SCIS-FI-02 stainless-steel sensing segments with flexible hinges', 'Tramos sensores de acero inoxidable SCIS-FI-02 ensamblados con juntas flexibles'],
  ['CAD rendering of the flexible inclinometer array: rigid sensing tubes alternating with flexible joints, folded flat', 'Modelo CAD de los tubos sensores rígidos y las juntas flexibles de la matriz plegada'],
  ['FI flexible array installed around a tunnel section for convergence monitoring', 'Matriz flexible instalada alrededor de una sección de túnel para medir la convergencia'],
  ['CAD rendering of the assembled array folded on its deployment stand', 'Modelo CAD de la matriz plegada sobre el soporte de instalación'],
  ['Cumulative deep-displacement profile curves recorded by automated flexible inclinometer monitoring', 'Perfiles de desplazamiento acumulado registrados por el inclinómetro flexible'],
  ["Use the expected width of the movement zone and the curvature of the installation path to compare 0.3, 0.5 and 1 m segments. Shorter segments provide more measuring points over the same length. Confirm the bend radius, reference points and cable route with your project engineer.", "Compare tramos de 0,3, 0,5 y 1 m según la anchura prevista de la zona de movimiento y la curvatura del trazado. Los tramos más cortos ofrecen más puntos de medición para la misma longitud. Confirme el radio de curvatura, los puntos de referencia y el recorrido del cable con el responsable de ingeniería."],
  ["Track 3D movement along a borehole, a settlement line or a tunnel ring with the SCIS-FI-02 flexible inclinometer. Choose 0.3, 0.5 or 1 m segments to suit the measurement zone. For reuse, check the extraction path before installation.", "El SCIS-FI-02 mide el movimiento a lo largo de un sondeo, una línea horizontal de asentamiento o un anillo de túnel. Elija la longitud de los tramos según la zona que necesite medir. Si la instalación permite extraerlos, podrá recuperarlos y reutilizarlos."],
  ["Choose by the shape of the measurement path and the depths you need to observe. Both standard models have the same displacement resolution.", "Elija según la geometría del trazado y las profundidades que necesite observar. Ambos modelos de serie ofrecen la misma resolución de desplazamiento."],
  ["Monitoreo de un sondeo vertical profundo con pequenos desplazamientos?", "¿Necesita medir pequeños desplazamientos en un sondeo vertical profundo?"],
  ["Casing dimensions, movement zone, sensor depths and logger protocol", "Dimensiones de la tubería, zona de movimiento, profundidad de los sensores y protocolo del registrador"],
  ["What segment length should I choose for a shape array inclinometer?", "¿Qué longitud de tramo debo elegir para el inclinómetro flexible?"],
  ["href=\"/products/deformation-monitoring/in-place-inclinometer\"", "href=\"/es/products/deformation-monitoring/in-place-inclinometer\""],
  ["How a shape array inclinometer tracks movement along a line", "Cómo se mide el movimiento a lo largo de la línea"],
  ["Line geometry, joints, reference points and recovery access", "Geometría del trazado, juntas, puntos de referencia y acceso para la recuperación"],
  ["Instrument selection by geometry and measurement interval", "Selección del instrumento según la geometría y el intervalo de medición"],
  ["Inclinómetro flexible for 3D Deformation Monitoring", "Inclinómetro flexible para monitoreo de deformaciones en 3D"],
  ["Borehole, horizontal settlement line or tunnel ring", "Sondeo, línea horizontal de asentamiento o anillo de túnel"],
  ["X/Y displacement and inclination at selected depths", "Desplazamiento en X/Y e inclinación a profundidades seleccionadas"],
  ["0.79 or 1 m rods with a 0.5–1 m wheelbase", "Varillas de 0,79 o 1 m con una distancia entre ruedas de 0,5 a 1 m"],
  ["3D deformation along connected segments", "Deformación en 3D a lo largo de los tramos conectados"],
  ["Shape array inclinometer or fixed IPI?", "¿Inclinómetro flexible o fijo (IPI)?"],
  ["In-place inclinometer · SCIS-IPI-03", "Inclinómetro fijo · SCIS-IPI-03"],
  ["Flexible inclinometer · SCIS-FI-02", "Inclinómetro flexible · SCIS-FI-02"],
  ["Ver el inclinometro fijo IPI →", "Ver el inclinómetro fijo (IPI) →"],
  ["Resolucion de desplazamiento", "Resolución de desplazamiento"],
  ["Segmented &amp; recoverable", "Modular y recuperable"],
  ["Grooved vertical borehole", "Sondeo vertical con tubería ranurada"],
  ["0.3, 0.5 or 1 m segments", "Tramos de 0,3, 0,5 o 1 m"],
  ["Standard configuration", "Configuración de serie"],
  ["Array position (m)", "Posición (m)"],
  ["Ring · Convergence", "Anillo · Convergencia"],
  ["Torsion correction", "Corrección de torsión"],
  ["AutoID + RS485 bus", "AutoID y bus RS485"],
  ["Prepare the casing", "Prepare la tubería"],
  ["Initial Deployment", "Instalación inicial"],
  ["0.01 mm/m standard", "0,01 mm/m de serie"],
  ["Lightweight Array", "Matriz ligera"],
  ["Finish &amp; seal", "Termine y selle la instalación"],
  ["Curve-Shape Check", "Revisión de la curva"],
  ["03 · Reconstruct", "03 · Reconstrucción"],
  ["Selection factor", "Criterio de selección"],
  ["Varies by model", "Varía según el modelo"],
  ["Fix and protect", "Fije y proteja la matriz"],
  ["Lay the conduit", "Coloque el conducto"],
  ["Benchmark Check", "Control de referencia"],
  ["Lifecycle value", "Valor durante la vida útil"],
  ["What to specify", "Datos que debe especificar"],
  ["Flexible joint", "Junta flexible"],
  ["Lower top-down", "Baje la matriz desde arriba"],
  ["Typical layout", "Instalación habitual"],
  ["Segment node", "Nodo del tramo"],
  ["Max Bending", "Flexión máxima"],
  ["Data output", "Salida de datos"],
  ["MEMS sensor", "Sensor MEMS"],
  ["Project End", "Fin del proyecto"],
  ["Measurement", "Medición"],
  ["01 · Sense", "01 · Medición"],
  ["Deployment", "Instalación"],
  ["Monitoring", "Monitoreo"],
  ["02 · Flex", "02 · Flexión"],
  ["Duration", "Duración"],
  ["Gallery", "Galería"],
  ["1×/qtr", "Trimestral"],
  ["Method", "Método"],
  ["Result", "Resultado"],
  ["REUSE", "REUTILIZACIÓN"]
]

export const spanishProductPageHtml = {
  'sliding-inclinometer': applyReplacements(productPageHtml['sliding-inclinometer'], [
    ['SCIS sliding inclinometer probe on its blue Bluetooth cable reel', 'Sonda del inclinómetro deslizante SCIS sobre su carrete Bluetooth azul'],
    ["0.005 mm/m</div><div class=\"name\">Class A Resolution","0,005 mm/m</div><div class=\"name\">Resolución de Clase A"],
    ["Class A System Accuracy / 30 m","Exactitud del sistema en 30 m · Clase A"],
    ["80 h</div><div class=\"name\">Class A Battery Life · Up to","80 h</div><div class=\"name\">Autonomía de Clase A · Hasta"],
    ["The Bluetooth reel supports up to 80 h of continuous operation for Class A and 60–80 h for Class B. Charge through the port on the reel panel when the red battery indicator lights. If Bluetooth fails to connect, select your reel from the list of Bluetooth devices, move closer, check the reel battery, and pair again. A steady blue indicator means the reel is connected.","El carrete Bluetooth permite hasta 80 h de operación continua en Clase A y de 60 a 80 h en Clase B. Cargue el carrete por el puerto del panel cuando se encienda el indicador rojo. Si Bluetooth no se conecta, seleccione su carrete en la lista de dispositivos Bluetooth, acérquese, revise la batería y vuelva a emparejarlo. El indicador azul fijo señala que el carrete está conectado."],
    ["Both models use four-groove PVC or ABS inclinometer casing with a 70&nbsp;mm internal diameter. For existing casing, confirm groove geometry and check that the probe passes through the joints before surveying.","Ambos modelos utilizan tubería inclinométrica de PVC o ABS de cuatro ranuras y 70&nbsp;mm de diámetro interior. Si la tubería ya está instalada, confirme la geometría de las ranuras y que la sonda atraviese las uniones antes de medir."],
    ...commonReplacements,
    ...slidingReplacements,
    ...slidingPageUpdates,
    ...sharedLabels
  ]),
  'in-place-inclinometer': applyReplacements(productPageHtml['in-place-inclinometer'], [
    ["0.01 mm/m</div><div class=\"name\">Standard Displacement Resolution","0,01 mm/m</div><div class=\"name\">Resolución de desplazamiento de serie"],
    ["Full carbon-fiber rod</b><p>The rod weighs 120 g/m. Confirm the full installation load for the assembled string.","Varilla íntegra de fibra de carbono</b><p>La varilla pesa 120 g/m. Confirme la carga de instalación de toda la cadena montada."],
    ["The standard SCIS-IPI-03 uses MEMS sensors and draws up to 0.05 W per segment. For solar power, size the supply for the full chain, logger and site conditions.","El SCIS-IPI-03 de serie utiliza sensores MEMS y consume hasta 0,05 W por tramo. Para alimentación solar, dimensione la fuente según la cadena completa, el registrador y las condiciones de obra."],
    ...wave2aSpanishReplacements,
    ...ipiReviewedReplacements,
    ...commonReplacements,
    ...ipiExtendedReplacements,
    ...ipiResidualReplacements,
    ...ipiReplacements,
    ...ipiPageUpdates,
    ...sharedLabels
  ]),
  'flexible-inclinometer': applyReplacements(productPageHtml['flexible-inclinometer'], [
    ["SCIS-FI-02 / SCIS-FI-02-H · 3-AXIS","SCIS-FI-02 / SCIS-FI-02-H · 3 EJES"],
    ["Three-axis measurement with 0.01 mm/m standard displacement resolution. A custom 0.005 mm/m configuration is available.","Medición en tres ejes con resolución de desplazamiento de 0,01 mm/m de serie. Hay una configuración a medida de 0,005 mm/m."],
    ["0.01 mm/m</div><div class=\"name\">Standard Displacement Resolution","0,01 mm/m</div><div class=\"name\">Resolución de desplazamiento de serie"],
    ["Torsion correction &lt;0.5° · Optional temperature sensing","Corrección de torsión &lt;0,5° · Temperatura opcional"],
    ["扭转校正优于 0.5° · 温度传感器选配","Corrección de torsión &lt;0,5° · Temperatura opcional"],
    ["Outputs include 3D shape curves and per-segment orientation. Temperature records are available when the optional sensors are installed.","El sistema entrega curvas de forma 3D y orientación por tramo. Los registros de temperatura están disponibles con los sensores opcionales."],
    ["Each rigid segment measures three-axis orientation across 0–360°. Temperature sensing is optional.","Cada tramo rígido mide la orientación en tres ejes de 0 a 360°. La medición de temperatura es opcional."],
    ["Available with 0.3 m, 0.5 m or 1 m segments. Internal sensor sampling is up to 10 kHz. Online data transmission is up to 1 Hz.","Disponible con tramos de 0,3 m, 0,5 m o 1 m. El muestreo interno del sensor llega a 10 kHz. La transmisión de datos en línea llega a 1 Hz."],
    ["If optional temperature sensors are installed, compare readings with temperature records from the same period.","Si se instalaron sensores de temperatura opcionales, compare las lecturas con los registros de temperatura del mismo periodo."],
    ["One MEMS accelerometer per segment","Un acelerómetro MEMS por tramo"],
    ...wave2aSpanishReplacements,
    ...commonReplacements,
    ...flexibleExtendedReplacements,
    ...flexibleResidualReplacements,
    ...flexibleReplacements,
    ...flexiblePageUpdates,
    ...sharedLabels
  ])
}
