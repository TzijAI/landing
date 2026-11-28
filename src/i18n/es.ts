// Textos de la página en español. Los campos con HTML (<br>, <strong>, <span>) se pintan con set:html.
const mail = 'soporte@connectaia.com';

export const es = {
  lang: 'es',
  title: 'Tzij: el primer LLM maya, con datos propios',
  description:
    'Tzij es una iniciativa que reúne datos en idiomas mayas, junto con las comunidades, para crear modelos de lenguaje y sus aplicaciones.',
  mail,
  mailHref: `mailto:${mail}`,
  nav: {
    label: 'Principal',
    menu: 'Menú',
    cta: 'Contactar al equipo',
    links: [
      { href: '#objetivo', text: 'Objetivo' },
      { href: '#metodo', text: 'Método' },
      { href: '#ruta', text: 'Ruta' },
      { href: '#sumarse', text: 'Participar' },
    ],
  },
  rail: {
    label: 'Índice de la página',
    items: [
      { id: 'objetivo', text: 'Objetivo' },
      { id: 'metodo', text: 'Método' },
      { id: 'ruta', text: 'Ruta' },
      { id: 'sumarse', text: 'Participar' },
      { id: 'contact', text: 'Contacto' },
    ],
  },
  hero: {
    title: 'El primer LLM maya,<br>con datos propios',
    lead: 'Iniciativa que reúne datos en idiomas mayas, junto con las comunidades, para crear modelos de lenguaje y sus aplicaciones.',
    cta: 'Contactar al equipo',
    secondary: 'Ver cómo trabajamos',
    mapAlt:
      'Mapa de Mesoamérica trazado con una línea: la costa, del centro de México a Honduras, y dos curvas de nivel que marcan las tierras altas',
    mapTitle: 'Todos los idiomas mayas, en un mismo modelo',
    mapSub: '31 idiomas de México, Guatemala y Belice.',
    langs: [
      'Kʼicheʼ', 'Achiʼ', 'Akateko', 'Awakateko', 'Chʼortiʼ', 'Chuj', 'Itzaʼ', 'Ixil', 'Poptiʼ', 'Kaqchikel',
      'Mam', 'Mopan', 'Poqomam', 'Poqomchiʼ', 'Qʼanjobʼal', 'Qʼeqchiʼ', 'Sakapulteco', 'Sipakapense', 'Tektiteko',
      'Tzʼutujil', 'Uspanteko', 'Chalchiteko', 'Tseltal', 'Tsotsil', 'Chʼol', 'Huasteco', 'Tojolabʼal', 'Lacandón',
      'Qatoʼk', 'Maayatʼaan', 'Chontal de Tabasco',
    ],
    keyCoast: 'Costa',
    keyContours: '1000 m y 2000 m',
    credit: 'Relieve: Terrain Tiles (Mapzen, AWS Open Data), con datos de SRTM, GMTED2010 y ETOPO1.',
  },
  objetivo: {
    label: 'El objetivo',
    text: 'Los modelos de IA se crean lejos, sin casi información de los idiomas mayas, en <strong translate="no">Tzij</strong> trabajamos en comunidad, para acercar el poder de decisión al pueblo, a las organizaciones y las comunidades.',
  },
  metodo: {
    title: 'Método en tres pasos. <span class="muted">Primero recolectamos, después construimos y al final devolvemos.</span>',
    steps: [
      { n: '01', h: 'Recolectar', p: 'Cada recolección empieza con el consentimiento libre e informado de la comunidad.' },
      { n: '02', h: 'Construir la tecnología', p: 'Desarrollamos los modelos y sus aplicaciones junto con las comunidades, que conservan la propiedad de sus datos.' },
      { n: '03', h: 'Devolver valor', p: 'Con los modelos desarrollados daremos acceso a miles de personas a desarrollar nuevas soluciones, a la vez que beneficiamos a las comunidades con su licenciamiento.' },
    ],
    win: {
      alt: 'Ventana de ejemplo: acuerdo de datos con los usos permitidos por la comunidad',
      title: 'Acuerdo de datos',
      firstLang: 'Kʼicheʼ',
      label: 'Usos permitidos por la comunidad',
      uses: [
        { text: 'Entrenar modelos', on: true },
        { text: 'Publicar los datos', on: true },
        { text: 'Uso comercial', on: true },
      ],
      note: 'Consentimiento libre e informado',
      small: 'Las comunidades podrán controlar cómo se utilizan sus datos.',
    },
  },
  ruta: {
    title: 'Cuatro etapas hasta el primer LLM Maya.',
    diagram: {
      layout: 'bowtie',
      ground: 'glow',
      alt: 'Voces, textos y acuerdos de las comunidades entran a Tzij, que se evalúa con hablantes y alimenta productos.',
      sources: [
        { label: 'Voces', icon: 'ui:mic' },
        { label: 'Textos', icon: 'ui:file-text' },
        { label: 'Acuerdos', icon: 'ui:shield-check' },
      ],
      core: { label: 'Tzij', icon: 'file:tzij-core' },
      targets: [
        { label: 'Evaluación', icon: 'ui:users' },
        { label: 'Productos', icon: 'ui:box' },
      ],
    },
    now: 'ahora',
    stages: [
      { h: '1. Iniciar el proyecto', now: true, p: 'Definimos el marco de gobernanza, el equipo y los primeros socios.' },
      { h: '2. Reunir y gobernar los datos', p: 'Acordamos con las comunidades qué se recoge, cómo se guarda y quién decide.' },
      { h: '3. Entrenar los primeros modelos', p: 'Entrenamos modelos con los datos reunidos y los evaluamos con hablantes.' },
      { h: '4. Construir productos sobre ellos', p: 'Creamos herramientas útiles para quienes hablan estos idiomas.' },
    ],
  },
  sumarse: {
    title: 'Quién puede sumarse. <span class="muted"><span translate="no">Tzij</span> se construye en comunidad.</span>',
    cards: [
      { k: 'a', viewBox: '20 60 300 200', tag: 'Decidir', h: 'Comunidades y organizaciones', p: 'Decidirán qué datos se utilizan y hacia dónde se dirige el desarrollo, para solucionar problemas reales.' },
      { k: 'b', viewBox: '300 150 280 220', tag: 'Validar', h: 'Hablantes, lingüistas y docentes', p: 'Su conocimiento hace que los datos sean correctos y que los modelos sirvan de verdad.' },
      { k: 'c', viewBox: '140 330 280 220', tag: 'Sostener', h: 'Instituciones y financiadores', p: 'Apoyo para sostener a largo plazo un proyecto con gobernanza clara.' },
      { k: 'd', viewBox: '260 380 320 230', tag: 'Construir', h: 'Equipos técnicos', p: 'Ingeniería y ciencia de datos para entrenar y evaluar modelos con datos gobernados.' },
    ],
  },
  footer: {
    title: 'Escríbenos',
    lead: `Cuéntanos quién eres y qué te interesa de Tzij. Te respondemos por correo a ${mail}.`,
    cta: 'Contactar al equipo',
    lede: 'Iniciativa maya de investigación y desarrollo de IA.',
    cols: [
      { h: 'Proyecto', links: [{ href: '#objetivo', text: 'Objetivo' }, { href: '#metodo', text: 'Método' }] },
      { h: 'Avance', links: [{ href: '#ruta', text: 'Ruta' }, { href: '#sumarse', text: 'Participar' }] },
      { h: 'Contacto', links: [{ href: `mailto:${mail}`, text: 'Correo' }] },
    ],
    copy: '© 2026 Tzij',
    // Texto de atribución que piden las licencias de Copernicus y de Terrain Tiles (Tilezen).
    credits:
      'Relieve: produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved. Mapa del hero: Terrain Tiles (AWS Open Data). SRTM y GMTED2010 cortesía del U.S. Geological Survey; ETOPO1 de la NOAA; México: INEGI, Relieve continental, 2016.',
  },
};
