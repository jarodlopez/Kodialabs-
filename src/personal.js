// Contenido de la página personal /jarod (landing tipo linktree de Jarod López, fundador de kodialabs).
// Posicionamiento: fundador y líder comercial de una agencia creativa-tecnológica, no un CV.
// Todo sale de lo ya publicado en el sitio y del CV. Para cambiar textos o enlaces, edita solo este archivo.
import { wa, S, ORDER, HERRAMIENTAS } from "./data.js";

export const YO = {
  nombre: "Jarod López",
  nombreCompleto: "Jarod Manuel López Sánchez",
  rol: "Fundador de kodialabs",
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
  { n: "kodialabs", t: "Fotografía, video y tecnología", url: "/", logo: true },
  { n: "LinkedIn", t: "Mi perfil profesional", url: "", ext: true },
  { n: "Instagram", t: "Mi Instagram personal", url: "", ext: true },
  { n: "Instagram de kodialabs", t: "@kodialabs", url: "https://instagram.com/kodialabs", ext: true },
];

// Líneas de servicio de kodialabs (se leen de data.js: precios y textos se actualizan solos).
export const LINEAS = ORDER.map((k) => ({ href: "/" + k, n: S[k].label, t: S[k].short, desde: Math.min(...S[k].pk.map((x) => x.p)) }));

// Misma historia y principios que el sitio, en primera persona.
export const VISION = [
  "kodialabs nació en Managua. Tras más de cinco años en ventas digitales y e-commerce vi lo mismo una y otra vez: negocios con buenos productos que pierden clientes por fotos que no los muestran bien y por no tener un lugar propio donde vender.",
  "Por eso uní dos cosas: fotografía y video bien dirigidos, y tecnología (landing pages, tiendas, catálogos y CRM) para que esas imágenes trabajen y ningún cliente se quede sin respuesta.",
];
export const PRINCIPIOS = [
  ["Te guiamos", "No necesitas saber posar ni qué pedir."],
  ["Fecha de entrega acordada", "Lo dejamos por escrito antes de empezar."],
  ["Precio cerrado", "Sabes cuánto pagas antes de reservar."],
  ["Trato directo", "Hablas con quien hace tu sesión o tu sitio."],
];

// Respaldo comercial (del CV).
export const TRAYECTORIA = [
  ["SINSA · 2022 – 2024", "De atención al cliente en e-commerce a ventas consultivas como agente outbound. Tres veces Colaborador destacado del mes por cumplimiento de metas."],
  ["MultiMoney · 2026", "Ejecutivo de cuentas: prospección y calificación de leads, manejo de objeciones, cierre de ventas y cartera de clientes."],
];

export const STACK = HERRAMIENTAS.filter((h) => ["Astro", "Firebase", "Vercel", "GitHub", "Google Analytics"].includes(h.n)).map((h) => h.n);
