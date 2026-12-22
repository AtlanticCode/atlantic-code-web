import { SITE } from '../../config/site';
import type { LegalDocument } from '../types';

// The analytics paragraph only appears once the beacon is actually installed.
const analytics =
  String(SITE.webAnalyticsToken) === ''
    ? []
    : [
        'Para medir las visitas uso Cloudflare Web Analytics, que no usa cookies ni te sigue por otros sitios. La base es mi interés legítimo en saber cómo se usa la web.',
      ];
const updated = 'Última actualización: diciembre de 2026';

export const legalEs: { notice: LegalDocument; privacy: LegalDocument } = {
  notice: {
    title: 'Aviso legal',
    description: 'Titular, condiciones de uso y legislación aplicable de atlanticcode.dev.',
    updated,
    sections: [
      {
        heading: 'Titular del sitio',
        paragraphs: [
          'Titular: Mario Monzón Delgado, con NIF 42210834S, que opera con la marca Atlantic Code.',
          'Domicilio: Calle Diego de Alcalá, 49, Local, 35110 Vecindario, Las Palmas (Gran Canaria).',
          `Contacto: ${SITE.email}.`,
        ],
      },
      {
        heading: 'Condiciones de uso',
        paragraphs: [
          'Este sitio informa sobre los servicios de desarrollo de software de Atlantic Code y permite enviar una consulta. Usarlo es gratuito y no requiere registro.',
          'Te comprometes a usarlo de forma lícita, sin intentar dañarlo ni enviar contenidos ilegales, ofensivos o publicidad no solicitada.',
          'La información publicada no es una oferta vinculante. Cada encargo se acuerda por escrito.',
        ],
      },
      {
        heading: 'Auditorías web gratuitas',
        paragraphs: [
          'Hay un máximo de 5 auditorías gratuitas al mes, por orden de llegada. Las solicitudes que superen el cupo pasan a los meses siguientes, en un plazo de 6 meses contando el actual.',
          'Solo puedes tener una solicitud pendiente por correo. Cada web puede pedirla una sola vez, y debe solicitarla su titular o alguien autorizado. Solo se revisan páginas públicas, sin pruebas intrusivas.',
          'El informe se entrega en PDF en un máximo de 72 horas laborables desde que empieza tu turno. No te obliga a contratar nada.',
          'Puedo rechazar solicitudes que no sean de un negocio o cuya web tenga contenido ilícito.',
        ],
      },
      {
        heading: 'Propiedad intelectual',
        paragraphs: [
          'Los textos, el diseño, el logotipo, las ilustraciones y el código de este sitio pertenecen a su titular o se usan con permiso. No puedes reproducirlos sin autorización.',
          'Los nombres de tecnologías de terceros pertenecen a sus propietarios y se citan solo para describir los servicios.',
        ],
      },
      {
        heading: 'Legislación aplicable',
        paragraphs: [
          'Este aviso legal se rige por la legislación española. Para cualquier conflicto se aplicarán los juzgados y tribunales que correspondan según la ley.',
        ],
      },
    ],
  },
  privacy: {
    title: 'Política de privacidad',
    description: 'Qué datos se tratan en atlanticcode.dev, para qué y cómo ejercer tus derechos.',
    updated,
    sections: [
      {
        heading: 'Responsable del tratamiento',
        paragraphs: [
          `Mario Monzón Delgado, con NIF 42210834S y domicilio en Calle Diego de Alcalá, 49, Local, 35110 Vecindario, Las Palmas (Gran Canaria). Contacto: ${SITE.email}.`,
        ],
      },
      {
        heading: 'Qué datos trato y para qué',
        paragraphs: [
          `Si me escribes desde el formulario, trato tu nombre, tu correo, tu mensaje, el idioma de la página y la fecha de envío. Si me escribes directamente a ${SITE.email}, trato los datos que incluyas en tu correo. En los dos casos los uso solo para responder a tu consulta.`,
          'El nombre, el correo y el mensaje son necesarios para responderte: sin ellos no puedo atender tu consulta. En una auditoría son necesarios el nombre, el correo, la empresa y la web; el mensaje es opcional.',
          'Para evitar envíos automáticos, al acercarte al formulario se carga Cloudflare Turnstile, que trata tu dirección IP y datos técnicos de tu navegador y de tu conexión. Cloudflare lo hace por encargo mío para proteger este sitio, y como responsable propio cuando usa esas señales para mejorar su detección de robots. Más información en cloudflare.com/turnstile-privacy-policy.',
          'El servidor guarda registros técnicos de las peticiones al formulario, incluida tu dirección IP, para detectar errores y abusos.',
          'Si pides una auditoría gratuita, trato además el nombre de tu empresa y la dirección de tu web. La solicitud se guarda en una base de datos para ordenar la cola por meses. Si marcas que quieres novedades, uso tu correo para enviártelas.',
        ],
      },
      {
        heading: 'Base jurídica',
        paragraphs: [
          'Consultas enviadas desde el formulario: tu consentimiento, que das al marcar la casilla. Puedes retirarlo cuando quieras, sin que afecte a lo ya tratado.',
          'Consultas enviadas por correo: la aplicación de medidas previas a un contrato que me pides o, si no se trata de un encargo, mi interés legítimo en responderte.',
          'Protección contra robots y registros técnicos: mi interés legítimo en mantener el sitio seguro y en funcionamiento.',
          'Si llegamos a trabajar juntos: la ejecución del contrato y el cumplimiento de las obligaciones legales.',
          'Auditorías gratuitas: la aplicación de medidas que me pides antes de un posible contrato. Envío de novedades: tu consentimiento, que puedes retirar en cualquier momento escribiéndome.',
        ],
      },
      {
        heading: 'Conservación',
        paragraphs: [
          'Las consultas que no acaban en un encargo las borro un año después del último mensaje.',
          'Si trabajamos juntos, conservo los datos mientras dure la relación y, después, durante los plazos que exija la ley.',
          'Los registros técnicos del formulario se borran en un máximo de 7 días.',
          'Los datos de una auditoría los borro un año después de entregar el informe. Si aceptaste recibir novedades, conservo tu nombre, tu correo y la web auditada hasta que retires el consentimiento.',
        ],
      },
      {
        heading: 'Quién más puede acceder',
        paragraphs: [
          'No vendo ni cedo tus datos. Los tratan por encargo mío Cloudflare (alojamiento, base de datos, envío del formulario y protección contra robots) y Google Workspace (mi proveedor de correo).',
          `Cloudflare, Inc. y Google LLC están en Estados Unidos y se acogen al Marco de Privacidad de Datos UE-EE. UU. Sus condiciones de tratamiento prevén además las cláusulas contractuales tipo de la Comisión Europea. Puedes pedirme más información sobre estas garantías en ${SITE.email}.`,
        ],
      },
      {
        heading: 'Tus derechos',
        paragraphs: [
          `Puedes pedir el acceso, la rectificación, la supresión, la oposición, la limitación del tratamiento y la portabilidad de tus datos escribiendo a ${SITE.email}.`,
          'Si crees que no he atendido bien tus derechos, puedes reclamar ante la Agencia Española de Protección de Datos (www.aepd.es).',
        ],
      },
      {
        heading: 'Cookies y analítica',
        paragraphs: ['Esta web no instala cookies publicitarias ni de seguimiento.', ...analytics],
      },
    ],
  },
};
