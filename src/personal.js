// Contenido de la página personal /jarod (landing tipo linktree de Jarod López).
// Objetivo: dar confianza. Que quien llegue sepa quién es Jarod, qué hace y cómo puede ayudarle.
// Solo datos reales (CV y sitio). Sin precios ni paquetes: eso vive en kodialabs. Edita solo este archivo.
import { wa } from "./data.js";

export const YO = {
  nombre: "Jarod López",
  nombreCompleto: "Jarod Manuel López Sánchez",
  rol: "Fundador de kodialabs",
  sub: "Estratega digital · Emprendedor tecnológico",
  resumen: "Más de cinco años en ventas digitales, e-commerce y desarrollo de negocios.",
  ubicacion: "Managua, Nicaragua",
  foto: "/jarod.jpg",
  og: "/og-jarod.jpg",
};

// Enlaces de la página. Los que tengan url vacía no se muestran.
// Pega aquí tu perfil de LinkedIn e Instagram personal cuando quieras mostrarlos.
export const ENLACES = [
  { n: "Hablemos", url: wa("Hola Jarod, vi tu página y quiero hablar contigo"), ext: true, ico: "whatsapp" },
  { n: "Conocer kodialabs", url: "/" },
  { n: "LinkedIn", url: "https://www.linkedin.com/in/jarodlopezz", ext: true, ico: "linkedin" },
  { n: "Instagram", url: "", ext: true, ico: "instagram" },
  { n: "Instagram de kodialabs", url: "https://instagram.com/kodialabs", ext: true, ico: "instagram" },
];

// Quién soy
export const HISTORIA = [
  "Soy un estratega digital y emprendedor tecnológico con más de cinco años de experiencia en ventas digitales, e-commerce, desarrollo de negocios y gestión de clientes.",
  "Mi enfoque combina visión comercial, pensamiento estratégico y tecnología para identificar oportunidades, optimizar procesos y construir soluciones digitales que impulsen el crecimiento empresarial.",
  "Fundé Kodialabs con una visión clara: ayudar a las empresas a fortalecer su presencia digital y convertirla en resultados de negocio. Integramos fotografía, video, desarrollo web, e-commerce, catálogos digitales y CRM en soluciones que conectan marcas con clientes, mejoran la experiencia de compra y hacen más eficientes sus operaciones.",
];
export const FRASE = "Creo en construir negocios con visión, tecnología y ejecución estratégica.";
export const DATOS = [
  ["Ubicación", "Managua, Nicaragua"],
  ["Experiencia", "Más de 5 años en ventas digitales y e-commerce"],
  ["Canales", "WhatsApp, redes sociales y llamadas"],
];

// Qué hago
export const AREAS = [
  { t: "Ventas", d: "Desarrollo y ejecuto estrategias comerciales para adquirir, convertir y fidelizar clientes. Gestiono el ciclo de ventas de principio a fin, desde la prospección hasta el cierre y el seguimiento postventa, con comunicación multicanal y relaciones comerciales sostenibles.", p: ["Ventas consultivas", "Desarrollo de negocios", "Prospección de leads", "Gestión de pipeline", "Negociación", "Manejo de objeciones", "Cierre de ventas", "Fidelización de clientes"] },
  { t: "Imagen", d: "Desarrollo comunicación visual para fortalecer la identidad de marca, elevar la percepción de valor y conectar con las audiencias. Integro dirección creativa, fotografía y producción audiovisual para crear contenido estratégico que potencia la presencia digital de cada marca.", p: ["Dirección creativa", "Fotografía comercial", "Producción audiovisual", "Retrato", "Contenido para marcas", "Storytelling visual", "Contenido para redes", "Producción para campañas"] },
  { t: "Tecnología", d: "Diseño y desarrollo soluciones tecnológicas para digitalizar operaciones, optimizar procesos comerciales y escalar negocios. Integro desarrollo web, e-commerce y CRM para construir ecosistemas digitales a medida, donde cada empresa centraliza su presencia, gestiona oportunidades y convierte interacciones en ventas.", p: ["Desarrollo web", "E-commerce", "Catálogos interactivos", "CRM personalizado", "Automatización de procesos", "Integración de herramientas", "Optimización de flujos comerciales"] },
];
export const HERRAMIENTAS = [
  { n: "HubSpot", logo: "hubspot.svg" },
  { n: "Atomchat", logo: "chat.svg" },
  { n: "Ucontac", logo: "phone.svg" },
  { n: "WhatsApp", logo: "whatsapp.svg" },
  { n: "WhatsApp Business", logo: "whatsapp.svg" },
  { n: "Slack", logo: "slack.svg" },
  { n: "AppSheet", logo: "app.svg" },
  { n: "Google Analytics", logo: "googleanalytics.svg" },
  { n: "Astro", logo: "astro.svg" },
  { n: "Firebase", logo: "firebase.svg" },
  { n: "Vercel", logo: "vercel.svg" },
  { n: "GitHub", logo: "github.svg" },
  { n: "Lightroom", logo: "lightroom.svg" },
  { n: "Photoshop", logo: "photoshop.svg" },
  { n: "Claude", logo: "claude.svg" },
  { n: "ChatGPT", logo: "chatgpt.svg" },
];

// Cómo puedo ayudarte
export const AYUDA = [
  { si: "Tienes un negocio y tus fotos no te hacen justicia", como: "Te ayudo con fotografía y video para tu catálogo, tus redes o una campaña.", href: "/empresas" },
  { si: "Quieres vender online o dejar de perder clientes", como: "Armamos una página, una tienda o un CRM para que nadie se quede sin respuesta.", href: "/digital" },
  { si: "Necesitas fotos tuyas, de tu familia o de tu marca personal", como: "Te guío en cada pose para que no tengas que improvisar.", href: "/personas" },
  { si: "No sabes por dónde empezar", como: "Escríbeme y lo vemos juntos. Sin compromiso.", href: "" },
];
export const PASOS = [["Cuéntame tu caso", "Por WhatsApp, con calma."], ["Recibe una propuesta", "Pensada para lo que necesitas."], ["Trabajamos juntos", "Hablas directo conmigo."]];

export const FLOTANTES = ["astro.svg", "firebase.svg", "vercel.svg", "github.svg", "hubspot.svg", "googleanalytics.svg", "lightroom.svg"];

// Tarjeta digital /jarod/tarjeta (tipo linktree). El QR lleva a /qr, que vercel.json redirige: se puede cambiar el destino sin reimprimir.
export const TARJETA = {
  rol: "Estratega digital",
  sub: "Fundador de kodialabs",
  datos: [["+5 años", "en ventas digitales"], ["Managua", "Nicaragua"]],
  temas: [["Ventas", "ventas"], ["Fotografía", "foto"], ["Video", "video"], ["Páginas web", "web"], ["Tiendas en línea", "tienda"], ["CRM", "crm"]], // [texto, ícono de ICO en tarjeta.astro]
  historia: ["Ayudo a negocios a verse bien y vender en internet.", "Fundé kodialabs para unir en un solo lugar las fotos, los videos y la tecnología que una marca necesita."],
};
