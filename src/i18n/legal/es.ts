import { SITE } from '../../config/site';
import type { LegalDocument } from '../types';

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
          'Si me escribes desde el formulario, trato tu nombre, tu correo, tu mensaje, el idioma de la página y la fecha de envío. Los uso solo para responder a tu consulta.',
          'Para evitar envíos automáticos, Cloudflare Turnstile analiza datos técnicos de tu navegador y tu dirección IP.',
        ],
      },
      {
        heading: 'Base jurídica',
        paragraphs: [
          'Tu consentimiento, que das al marcar la casilla antes de enviar. Puedes retirarlo cuando quieras, sin que afecte a lo ya tratado.',
        ],
      },
      {
        heading: 'Conservación',
        paragraphs: [
          'Conservo tus datos mientras atiendo la consulta y, después, solo el tiempo necesario para cumplir obligaciones legales.',
        ],
      },
      {
        heading: 'Quién más puede acceder',
        paragraphs: [
          'No vendo ni cedo tus datos. Los tratan por encargo mío Cloudflare (alojamiento, envío del formulario, protección contra robots y analítica) y Google Workspace (mi proveedor de correo).',
          'Estos proveedores pueden tratar datos fuera del Espacio Económico Europeo. En ese caso se aplican las garantías que prevé el Reglamento General de Protección de Datos.',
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
        paragraphs: [
          'Para medir las visitas uso Cloudflare Web Analytics, que no usa cookies ni te sigue por otros sitios. Esta web no instala cookies publicitarias ni de seguimiento.',
        ],
      },
    ],
  },
};
