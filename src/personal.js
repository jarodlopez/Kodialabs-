// Contenido de la página personal /jarod (landing tipo linktree de Jarod López).
// Objetivo: dar confianza. Que quien llegue sepa quién es Jarod, qué hace y cómo puede ayudarle.
// Solo datos reales (CV y sitio). Sin precios ni paquetes: eso vive en kodialabs. Edita solo este archivo.
import { wa } from "./data.js";

export const YO = {
  nombre: "Jarod López",
  nombreCompleto: "Jarod Manuel López Sánchez",
  rol: "Fundador de kodialabs",
  sub: "Ventas · Imagen · Tecnología",
  resumen: "Trabajo desde Managua uniendo ventas, fotografía, video y tecnología. Tengo más de cinco años en ventas digitales y e-commerce, y hoy ayudo a personas y negocios a verse mejor, atender mejor a sus clientes y vender más.",
  ubicacion: "Managua, Nicaragua",
  foto: "/jarod.jpg",
  og: "/og-jarod.jpg",
};

// Enlaces de la página. Los que tengan url vacía no se muestran.
// Pega aquí tu perfil de LinkedIn e Instagram personal cuando quieras mostrarlos.
export const ENLACES = [
  { n: "Hablemos", url: wa("Hola Jarod, vi tu página y quiero hablar contigo"), ext: true },
  { n: "Conocer kodialabs", url: "/" },
  { n: "LinkedIn", url: "", ext: true },
  { n: "Instagram", url: "", ext: true },
  { n: "Instagram de kodialabs", url: "https://instagram.com/kodialabs", ext: true },
];

// Quién soy
export const HISTORIA = [
  "Llevo más de cinco años en ventas digitales y e-commerce. Empecé atendiendo clientes y fui creciendo hasta las ventas consultivas y el rol de ejecutivo de cuentas, hablando todos los días con personas que querían comprar, y con otras que dudaban.",
  "En ese camino vi lo mismo una y otra vez: negocios con buenos productos que pierden clientes por fotos que no los muestran bien y por no tener un lugar propio donde vender. Por eso fundé kodialabs, en Managua: para unir fotografía y video bien dirigidos con tecnología (páginas web, tiendas, catálogos y CRM) y que ningún cliente se quede sin respuesta.",
];
export const DATOS = [
  ["Ubicación", "Managua, Nicaragua"],
  ["Experiencia", "Más de 5 años en ventas digitales y e-commerce"],
  ["Canales", "WhatsApp, redes sociales y llamadas"],
  ["Idiomas", "Español (nativo) · Inglés (básico)"],
];

// Qué hago
export const AREAS = [
  { t: "Ventas", d: "Prospecto, califico y doy seguimiento a clientes. Manejo objeciones y cierro ventas por WhatsApp, redes y llamadas, y cuido la relación después de la venta.", p: ["Ventas consultivas", "Prospección de leads", "Manejo de objeciones", "Cierre de ventas", "Atención postventa"] },
  { t: "Imagen", d: "Fotografía y video bien dirigidos: retratos para personas y contenido para marcas, redes y campañas.", p: ["Fotografía", "Video", "Retratos", "Contenido para marcas"] },
  { t: "Tecnología", d: "Páginas web, tiendas online, catálogos y CRM a medida para que tu negocio tenga un lugar propio donde vender y dar seguimiento a sus clientes.", p: ["Páginas web", "Tiendas online", "Catálogos", "CRM a medida"] },
];
export const HERRAMIENTAS = ["HubSpot", "Atomchat", "Ucontac", "WhatsApp", "Astro", "Firebase", "Vercel", "GitHub"];

// Cómo puedo ayudarte
export const AYUDA = [
  { si: "Tienes un negocio y tus fotos no te hacen justicia", como: "Te ayudo con fotografía y video para tu catálogo, tus redes o una campaña.", href: "/empresas" },
  { si: "Quieres vender online o dejar de perder clientes", como: "Armamos una página, una tienda o un CRM para que nadie se quede sin respuesta.", href: "/digital" },
  { si: "Necesitas fotos tuyas, de tu familia o de tu marca personal", como: "Te guío en cada pose para que no tengas que improvisar.", href: "/personas" },
  { si: "No sabes por dónde empezar", como: "Escríbeme y lo vemos juntos. Sin compromiso.", href: "" },
];
export const PASOS = [["Cuéntame tu caso", "Por WhatsApp, con calma."], ["Recibe una propuesta", "Pensada para lo que necesitas."], ["Trabajamos juntos", "Hablas directo conmigo."]];

// Trayectoria (del CV)
export const TRAYECTORIA = [
  { rol: "Fundador", donde: "kodialabs", cuando: "Actualidad", puntos: ["Agencia creativa en Managua: fotografía, video y desarrollo web para personas y negocios."] },
  { rol: "Ejecutivo de Cuentas", donde: "MultiMoney", cuando: "Ene – Jul 2026", puntos: ["Prospección y cierre de ventas por WhatsApp, redes y llamadas; manejo de cartera de clientes y postventa."] },
  { rol: "Ventas digitales y e-commerce", donde: "SINSA", cuando: "2022 – 2024", puntos: ["De atención al cliente a ventas consultivas como agente outbound."] },
];

export const FLOTANTES = ["astro.svg", "firebase.svg", "vercel.svg", "github.svg"];
