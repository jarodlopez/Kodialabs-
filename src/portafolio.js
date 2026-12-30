// Portafolio de /jarod: configuración y lectura de las galerías.
// Usa el mismo proyecto de Firebase y la misma cuenta de ImgBB (plan gratuito) que Kodiashop.
// La configuración web de Firebase es pública por diseño. Las galerías se guardan en el documento
// `settings/store` (campo `portafolio`), el mismo que ya escribe el panel de Kodiashop, así que no
// hacen falta reglas nuevas.
export const FB = { apiKey: "AIzaSyDZxtwqBOpiJjMrRlF5tgfVl7uEPpACfoE", authDomain: "kodiashop-5f927.firebaseapp.com", projectId: "kodiashop-5f927" };
export const IMGBB_KEY = "B922654effe3a1ab5ac85cc4c23f97b8";
export const DOC = "settings/store";

// Foto liviana para carruseles y tarjetas: la versión mediana que da ImgBB (f.m). Las fotos viejas solo tienen f.u, que ya es
// mediana (640 px). Antes pasaban por wsrv.nl, que devolvía 404 en algunas y dejaba cuadros vacíos.
export const mini = (f) => f.m || f.u;

// Proyectos que se muestran mientras no haya ninguno guardado en Firestore (desde /jarod/admin).
// En cuanto guardes el primero desde el panel, estos dejan de mostrarse y manda lo del panel.
// Solo datos reales (sin cifras inventadas). Las portadas están en public/proyectos/.
const f1 = (n) => [{ u: `/proyectos/${n}.jpg`, m: `/proyectos/${n}-m.webp`, t: "", w: 1280, h: 800 }];
export const PROYECTOS_BASE = [
  { id: "kura", nombre: "Kura Studio", tipo: "Tienda online", dest: true, seg: ["digital"], url: "https://kura-studionic.vercel.app", icono: "/proyectos/kura-icon.png", fotos: f1("kura"),
    resumen: "Tienda de ropa streetwear con colecciones, checkout y panel de administración.",
    tools: ["React", "Firebase Firestore", "Tailwind", "Vercel"],
    reto: "Una tienda con identidad de marca fuerte (streetwear, anime) y lanzamientos por colección.",
    hice: ["Diseño visual propio: neón, tipografía condensada y colecciones por filtro.", "Búsqueda, carrito y checkout con página de producto.", "Panel de administración y página «Cómo comprar».", "Chat de ayuda en la tienda."],
    resultado: "Tienda en línea funcionando, con checkout y panel propio." },
  { id: "kodiashop", nombre: "Kodiashop", tipo: "Tienda online", dest: true, seg: ["digital"], url: "https://kodiashopnicaragua.vercel.app/", icono: "/proyectos/kodiashop-icon.png", fotos: f1("kodiashop"),
    resumen: "Tienda de tecnología y hogar con carrito, envíos a toda Nicaragua y pedido por WhatsApp.",
    tools: ["Firebase Firestore", "Vercel", "ImgBB", "WhatsApp"],
    reto: "Vender productos variados sin pasarela de pago, confirmando cada pedido con el cliente antes de cobrar.",
    hice: ["Catálogo con categorías, banner de novedades y carrito.", "Panel de administración para productos y ajustes de la tienda.", "Pedido que llega armado a WhatsApp con el detalle del carrito.", "Fotos subidas desde el panel."],
    resultado: "Tienda funcionando en producción con panel propio." },
  { id: "kodialabs", nombre: "kodialabs", tipo: "Sitio web", dest: true, seg: ["digital"], url: "https://kodialabs-chi.vercel.app", icono: "/proyectos/kodialabs-icon.svg", fotos: f1("kodialabs"),
    resumen: "Agencia creativa con servicios, quiz de diagnóstico y SEO local para Nicaragua.",
    tools: ["Astro", "Vercel", "Google Analytics 4", "Google Sheets"],
    reto: "Presentar fotografía, video y tecnología en un solo sitio claro y que convierta visitas en conversaciones de WhatsApp.",
    hice: ["Diseño y desarrollo del sitio estático en Astro, con contenido en español.", "Quiz de diagnóstico que recomienda un paquete y genera un PDF.", "Captura de leads a Google Sheets y medición de eventos con GA4.", "SEO local: datos estructurados, sitemap y páginas por servicio."],
    resultado: "En línea, midiendo clics a WhatsApp y leads." },
];

const fromValue = (v) => {
  if (!v) return null;
  if ("stringValue" in v) return v.stringValue;
  if ("integerValue" in v) return Number(v.integerValue);
  if ("doubleValue" in v) return v.doubleValue;
  if ("booleanValue" in v) return v.booleanValue;
  if ("timestampValue" in v) return v.timestampValue;
  if ("arrayValue" in v) return (v.arrayValue.values || []).map(fromValue);
  if ("mapValue" in v) return fromFields(v.mapValue.fields || {});
  return null;
};
const fromFields = (f) => { const o = {}; for (const k in f) o[k] = fromValue(f[k]); return o; };

// Lee el documento (lectura pública, sin SDK) y devuelve { galerias, proyectos }.
//  galerias:  [{ id, nombre, desc, cat, seg: ["empresas"|"personas"|"digital"], fotos: [{ u, m, t, w, h }] }]
//  proyectos: [{ id, nombre, tipo, resumen, url, icono (favicon, opcional), seg: ["empresas"|"personas"|"digital"], tools: [texto], reto, hice: [texto], resultado, dest, fotos: [{ u, m, t, w, h }] }]
// Los dos arreglos conservan el orden guardado. La primera foto de un proyecto es su portada.
export async function leer() {
  const url = `https://firestore.googleapis.com/v1/projects/${FB.projectId}/databases/(default)/documents/${DOC}?key=${FB.apiKey}`;
  const r = await fetch(url);
  if (r.status === 404) return { galerias: [], proyectos: PROYECTOS_BASE };
  if (!r.ok) throw new Error("portafolio " + r.status);
  const j = await r.json();
  const d = fromFields(j.fields || {});
  return { galerias: Array.isArray(d.portafolio) ? d.portafolio : [], proyectos: Array.isArray(d.proyectos) && d.proyectos.length ? d.proyectos : PROYECTOS_BASE };
}

export async function galerias() { return (await leer()).galerias; }
