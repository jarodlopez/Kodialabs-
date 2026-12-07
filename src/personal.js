// Contenido de la página personal /jarod (landing tipo linktree de Jarod López, fundador de kodialabs).
// Posicionamiento: fundador y líder comercial de una agencia creativa-tecnológica. Solo datos reales:
// lo ya publicado en el sitio y el CV. Para cambiar textos, cifras o enlaces, edita solo este archivo.
import { wa, S, ORDER, HERRAMIENTAS } from "./data.js";

export const YO = {
  nombre: "Jarod López",
  nombreCompleto: "Jarod Manuel López Sánchez",
  rol: "Fundador de kodialabs",
  sub: "Fotografía · Video · Tecnología",
  lema: "Ideas que se convierten en experiencias digitales.",
  resumen: "Lidero kodialabs, una agencia creativa en Managua que une fotografía, video y tecnología para que las marcas se vean bien y vendan más. Vengo de más de cinco años en ventas digitales y e-commerce, y ahí aprendí qué hace que un negocio gane clientes.",
  ubicacion: "Managua, Nicaragua",
  foto: "/jarod.jpg",
  og: "/og-jarod.jpg",
};

// Enlaces de la página. Los que tengan url vacía no se muestran.
// Pega aquí tu perfil de LinkedIn e Instagram personal cuando quieras mostrarlos.
export const ENLACES = [
  { n: "Hablemos", t: "Escríbeme por WhatsApp", url: wa("Hola Jarod, vi tu página y quiero hablar contigo"), principal: true, ext: true },
  { n: "Conocer kodialabs", t: "Fotografía, video y tecnología", url: "/" },
  { n: "LinkedIn", t: "Mi perfil profesional", url: "", ext: true },
  { n: "Instagram", t: "Mi Instagram personal", url: "", ext: true },
  { n: "Instagram de kodialabs", t: "@kodialabs", url: "https://instagram.com/kodialabs", ext: true },
];

export const CIFRAS = [
  ["5+", "años en ventas digitales y e-commerce"],
  ["3×", "Colaborador destacado del mes"],
  [String(ORDER.length), "líneas de servicio en kodialabs"],
];

export const DATOS = [
  ["Ubicación", "Managua, Nicaragua"],
  ["Idiomas", "Español (nativo) · Inglés (básico)"],
  ["Cotizaciones", "Por WhatsApp, con precio cerrado"],
  ["Trato", "Directo, sin intermediarios"],
];

// Historia y principios: los mismos del sitio, en primera persona.
export const VISION = [
  "kodialabs nació en Managua. Tras más de cinco años en ventas digitales y e-commerce vi lo mismo una y otra vez: negocios con buenos productos que pierden clientes por fotos que no los muestran bien y por no tener un lugar propio donde vender.",
  "Por eso uní dos cosas: fotografía y video bien dirigidos, y tecnología (landing pages, tiendas, catálogos y CRM) para que esas imágenes trabajen y ningún cliente se quede sin respuesta.",
];
export const PRINCIPIOS = ["Te guiamos: no necesitas saber posar ni qué pedir", "Fecha de entrega acordada por escrito", "Precio cerrado: sabes cuánto pagas antes de reservar", "Trato directo con quien hace tu sesión o tu sitio"];

export const HAB_COMERCIAL = ["Ventas consultivas", "Prospección de leads", "Manejo de objeciones", "Cierre de ventas", "Gestión de cartera", "Atención postventa"];
export const HAB_CREATIVA = ["Fotografía", "Video", "Desarrollo web", "Tiendas online", "CRM a medida"];
export const TECNOLOGIA = HERRAMIENTAS.filter((h) => ["HTML", "CSS", "JavaScript", "Java", "Astro", "Firebase", "GitHub", "Vercel"].includes(h.n));
export const FLOTANTES = HERRAMIENTAS.filter((h) => ["Astro", "Firebase", "Vercel", "GitHub"].includes(h.n));

// Servicios de kodialabs (se leen de data.js: precios y paquetes se actualizan solos).
export const SERVICIOS = ORDER.map((k) => ({ k, href: "/" + k, n: S[k].label, t: S[k].short, lead: S[k].lead, pk: S[k].pk.map((x) => [x.n, x.p]) }));

export const TRAYECTORIA = [
  { rol: "Fundador", donde: "kodialabs", cuando: "Actualidad", puntos: ["Dirijo la agencia: estrategia, ventas, fotografía, video y desarrollo web para personas y negocios en Nicaragua."] },
  { rol: "Ejecutivo de Cuentas", donde: "MultiMoney", cuando: "Ene – Jul 2026", puntos: ["Prospección y calificación de leads, manejo de objeciones y cierre de ventas por WhatsApp, redes y llamadas.", "Cartera de clientes y postventa."] },
  { rol: "Ventas digitales y e-commerce", donde: "SINSA", cuando: "2022 – 2024", puntos: ["De atención al cliente a ventas consultivas como agente outbound.", "Tres veces Colaborador destacado del mes por cumplimiento de metas."] },
];
