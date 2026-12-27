import { SITE } from '../config/site';
import { legalEs } from './legal/es';

export const es = {
  meta: {
    title: 'Apps y webs a medida en Canarias · Atlantic Code',
    description:
      'Desarrollo apps móviles, webs y backends a medida para pymes y autónomos de Canarias. Hablas directamente conmigo, con precio y plazo claros.',
  },
  common: {
    skipToContent: 'Saltar al contenido',
    tagline: 'Software hecho en Canarias',
    homeLink: 'Atlantic Code, ir al inicio',
  },
  nav: {
    label: 'Principal',
    menu: 'Menú',
    services: 'Servicios',
    projects: 'Proyectos',
    process: 'Cómo trabajo',
    stack: 'Tecnologías',
    contact: 'Contacto',
  },
  languageSwitch: { label: 'Idioma', names: { es: 'Español', en: 'English' } },
  hero: {
    eyebrow: 'Software hecho en Canarias',
    title: 'Apps y webs a medida para pymes y autónomos',
    titleAccent: 'a medida',
    subtitle:
      'Hablas directamente conmigo, acordamos precio y plazo antes de empezar y ves los avances cada semana.',
    cta: 'Hablemos de tu proyecto',
    secondaryCta: 'Ver servicios',
    imageAlt: 'Volcán geométrico que sale del océano, con una brasa naranja sobre la cima',
  },
  services: {
    title: 'Servicios',
    items: [
      {
        title: 'Apps móviles',
        text: 'Llega a clientes con Android y iPhone con una sola app. La desarrollo con Flutter para ambas plataformas.',
        imageAlt: 'Dos móviles unidos por una línea en zigzag',
      },
      {
        title: 'Webs a medida',
        text: 'Una web rápida y segura, pensada para tu negocio y fácil de actualizar. Sin plantillas que te limiten.',
        imageAlt: 'Ventanas de navegador formadas por bloques geométricos',
      },
      {
        title: 'Backends y APIs',
        text: 'Conecta tu web o app con usuarios, datos y otros sistemas para que las herramientas de tu negocio trabajen juntas.',
        imageAlt: 'Red de hexágonos conectados',
      },
    ],
    included: {
      title: 'En todos los proyectos',
      items: [
        { title: 'Trato directo', text: 'Hablas siempre conmigo, sin intermediarios.' },
        { title: 'Todo por escrito', text: 'Precio, plazo y alcance, antes de empezar.' },
        { title: 'Ayuda tras la entrega', text: 'Mantenimiento cuando lo necesites.' },
      ],
    },
  },
  projects: {
    title: 'Proyectos',
    workTitle: 'Qué hice',
    cta: 'Ver la web',
    casita: {
      client: 'Pastelería y cafetería en Cruce de Arinaga, Gran Canaria',
      text: 'Una web para que sus clientes consulten la carta con precios, busquen un producto y sepan cómo llegar y encargar.',
      work: ['Diseño de la web', 'Desarrollo y publicación', 'Textos y carta', 'Mantenimiento'],
      desktopAlt:
        'Portada de la web en un ordenador: logotipo, titular «Roscones de Reyes» y foto de un roscón relleno de crema',
      mobileAlt: 'La misma portada en un móvil, con el menú y los botones centrados',
    },
  },
  process: {
    title: 'Cómo trabajo',
    steps: [
      {
        title: 'Entiendo lo que necesitas',
        text: 'Me cuentas cómo funciona tu negocio y qué quieres resolver. Sin tecnicismos.',
      },
      {
        title: 'Acordamos el plan',
        text: 'Recibes precio, plazo y alcance por escrito antes de empezar.',
      },
      {
        title: 'Revisamos avances',
        text: 'Cada semana ves lo que llevo hecho y decidimos juntos los siguientes pasos.',
      },
      {
        title: 'Entrega y mantenimiento',
        text: 'Pongo el proyecto en marcha y puedo ayudarte con el mantenimiento cuando lo necesites.',
      },
    ],
  },
  stack: { title: 'Tecnologías' },
  auditBanner: {
    title: '¿Tu web te ayuda a vender?',
    offer: 'Te\u00a0la\u00a0reviso gratis',
    text: 'Recibes un informe PDF con lo que he encontrado en cinco áreas:',
    areas: ['Velocidad', 'Versión móvil', 'SEO local', 'Accesibilidad', 'Seguridad'],
    cta: 'Pedir mi auditoría gratis',
    reassurance: 'Sin compromiso',
    slotsDefault: '{total} auditorías gratis al mes',
    slots: 'Plazas libres este mes: {free} de {total}',
    slotsFull: 'Mes completo: entras en la cola',
    imageAlt: 'Informe con varias áreas revisadas bajo una lupa',
  },
  contact: {
    title: 'Cuéntame qué quieres mejorar',
    intro: 'Explícame qué necesita tu negocio. Te responderé en un día laborable.',
    emailLead: 'Si lo prefieres, escríbeme a',
    location: 'Islas Canarias',
    form: {
      name: 'Nombre',
      email: 'Correo',
      message: 'Mensaje',
      messageHint: 'Cuéntame brevemente qué necesitas (entre 10 y 3000 caracteres).',
      consent: 'He leído y acepto la',
      privacySummary: `Responsable: ${SITE.owner}. Uso tus datos para responder a tu consulta o hacer tu auditoría, y para enviarte novedades solo si lo marcas. Puedes ejercer tus derechos en ${SITE.email}.`,
      consentLink: 'política de privacidad',
      honeypot: 'No rellenes este campo',
      submit: 'Enviar consulta',
      sending: 'Enviando…',
      noscript: 'El formulario necesita JavaScript para comprobar que no eres un robot.',
      choice: {
        legend: '¿Qué necesitas?',
        project: 'Contarte un proyecto',
        audit: 'Una auditoría web gratuita',
      },
      audit: {
        submit: 'Pedir auditoría',
        company: 'Nombre de la empresa',
        siteUrl: 'Dirección de tu web',
        owner: 'La web es mía o tengo autorización para pedir su auditoría.',
        marketing: 'Quiero recibir novedades de Atlantic Code por correo (opcional).',
        slots: 'Auditorías libres este mes: {free} de {total}.',
        slotsFull: 'Este mes está completo: tu solicitud entra en la cola.',
        success:
          'Solicitud recibida. Tu auditoría es para {month}: recibirás el informe en un máximo de 72 horas laborables desde que empiece tu turno.',
      },
      errors: {
        company: 'Escribe el nombre de la empresa (entre 2 y 80 caracteres).',
        siteUrl: 'Escribe la dirección de tu web, por ejemplo mitienda.es.',
        owner: 'Marca la casilla para confirmar que puedes pedir la auditoría.',
        duplicate: `Ya hay una solicitud con esa web o ese correo. Si crees que es un error, escríbeme a ${SITE.email}.`,
        full: 'La cola de auditorías está completa. Vuelve a intentarlo dentro de un mes.',
        name: 'Escribe tu nombre (entre 2 y 80 caracteres).',
        email: 'Escribe un correo válido, por ejemplo nombre@dominio.es.',
        message: 'Escribe un mensaje de entre 10 y 3000 caracteres.',
        consent: 'Marca la casilla para aceptar la política de privacidad.',
        turnstile: `No he podido comprobar que no eres un robot. Vuelve a intentarlo o escríbeme a ${SITE.email}.`,
        pending: `Todavía estoy comprobando que no eres un robot. Espera unos segundos y vuelve a enviar, o escríbeme a ${SITE.email}.`,
        timeout: `No he podido confirmar si tu mensaje se ha enviado. Si no recibes respuesta, escríbeme a ${SITE.email}.`,
        server: 'No se ha podido enviar. Inténtalo de nuevo o escríbeme por correo.',
      },
      success: 'Gracias, te respondo en un día laborable.',
    },
  },
  footer: { legalNavLabel: 'Legal', legalNotice: 'Aviso legal', privacy: 'Política de privacidad' },
  notFound: {
    title: 'Esta página no existe',
    text: 'Puede que el enlace esté mal escrito o que la página se haya movido.',
    cta: 'Volver al inicio',
  },
  mail: {
    auditSubject: 'Auditoría web de',
    company: 'Empresa',
    website: 'Web',
    auditMonth: 'Mes asignado',
    marketing: 'Quiere novedades',
    yes: 'sí',
    no: 'no',
    subject: 'Consulta web de',
    name: 'Nombre',
    email: 'Correo',
    language: 'Idioma de la página',
    date: 'Enviado',
  },
  legal: legalEs,
};
