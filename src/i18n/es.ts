import { SITE } from '../config/site';
import { legalEs } from './legal/es';

export const es = {
  meta: {
    title: 'Atlantic Code · Apps y webs a medida en Canarias',
    description:
      'Apps móviles, webs y backends a medida para pymes y autónomos de Canarias. Trato directo y lenguaje claro.',
  },
  common: {
    skipToContent: 'Saltar al contenido',
    tagline: 'Software hecho en Canarias',
    homeLink: 'Atlantic Code, ir al inicio',
  },
  nav: {
    label: 'Principal',
    services: 'Servicios',
    process: 'Cómo trabajo',
    stack: 'Tecnologías',
    contact: 'Contacto',
  },
  languageSwitch: { label: 'Idioma', names: { es: 'Español', en: 'English' } },
  hero: {
    eyebrow: 'Software hecho en Canarias',
    title: 'Tu negocio, bien conectado.',
    subtitle:
      'Apps y webs a medida para pymes y autónomos de Canarias, con trato directo y lenguaje claro.',
    cta: 'Cuéntame tu proyecto',
    imageAlt: 'Volcán geométrico que sale del océano, con una brasa naranja sobre la cima',
  },
  services: {
    title: 'Servicios',
    items: [
      {
        title: 'Apps móviles',
        text: 'Tu app para Android y iPhone, hecha con Flutter: un solo proyecto para los dos.',
        imageAlt: 'Dos móviles unidos por una línea en zigzag',
      },
      {
        title: 'Webs a medida',
        text: 'Rápidas, seguras y fáciles de actualizar, sin depender de plantillas.',
        imageAlt: 'Ventanas de navegador formadas por bloques geométricos',
      },
      {
        title: 'Backends y APIs',
        text: 'Cuando el proyecto necesita usuarios, datos o integraciones con otros sistemas.',
        imageAlt: 'Red de hexágonos conectados',
      },
    ],
  },
  process: {
    title: 'Cómo trabajo',
    steps: [
      { title: 'Hablamos', text: 'Me cuentas qué necesitas, sin tecnicismos.' },
      { title: 'Propuesta clara', text: 'Precio, plazo y alcance por escrito antes de empezar.' },
      { title: 'Avances semanales', text: 'Ves lo que llevo hecho y ajustamos juntos.' },
      {
        title: 'Entrega y mantenimiento',
        text: 'La dejo funcionando y me quedo por si me necesitas.',
      },
    ],
  },
  stack: { title: 'Tecnologías' },
  auditBanner: {
    title: 'Auditoría web gratuita',
    text: 'Cada mes reviso gratis 5 webs: velocidad y móvil, SEO local, accesibilidad y seguridad. Recibes un informe en PDF.',
    cta: 'Pedir mi auditoría',
  },
  contact: {
    title: 'Cuéntame qué necesitas',
    intro: 'Te respondo en un día laborable.',
    emailLead: 'Si lo prefieres, escríbeme a',
    location: 'Islas Canarias',
    form: {
      name: 'Nombre',
      email: 'Correo',
      message: 'Mensaje',
      messageHint: 'Entre 10 y 3000 caracteres.',
      consent: 'He leído y acepto la',
      privacySummary: `Responsable: ${SITE.owner}. Uso tus datos para responder a tu consulta o hacer tu auditoría, y para enviarte novedades solo si lo marcas. Puedes ejercer tus derechos en ${SITE.email}.`,
      consentLink: 'política de privacidad',
      honeypot: 'No rellenes este campo',
      submit: 'Enviar mensaje',
      sending: 'Enviando…',
      noscript: 'El formulario necesita JavaScript para comprobar que no eres un robot.',
      audit: {
        toggle: 'Quiero una de las auditorías web gratuitas',
        company: 'Nombre de la empresa',
        siteUrl: 'Dirección de tu web',
        owner: 'La web es mía o tengo autorización para pedir su auditoría.',
        marketing: 'Quiero recibir novedades de Atlantic Code por correo (opcional).',
        messageHint: 'Opcional en la auditoría: cuéntame qué te preocupa.',
        slots: 'Auditorías libres este mes: {free} de {total}.',
        slotsFull: 'Este mes está completo: tu solicitud entra en la cola.',
        success:
          'Solicitud recibida. Tu auditoría es para {month}: recibirás el informe en un máximo de 72 horas laborables desde que empiece tu turno.',
      },
      errors: {
        company: 'Escribe el nombre de la empresa (entre 2 y 80 caracteres).',
        siteUrl: 'Escribe la dirección de tu web, por ejemplo mitienda.es.',
        owner: 'Marca la casilla para confirmar que puedes pedir la auditoría.',
        pendingAudit: 'Ya tienes una auditoría pendiente con ese correo.',
        duplicate: 'Esa web ya tiene una auditoría solicitada.',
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
