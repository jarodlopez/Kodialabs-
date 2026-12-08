// Portafolio de /jarod: configuración y lectura de las galerías.
// Usa el mismo proyecto de Firebase y la misma cuenta de ImgBB (plan gratuito) que Kodiashop.
// La configuración web de Firebase es pública por diseño. Las galerías se guardan en el documento
// `settings/store` (campo `portafolio`), el mismo que ya escribe el panel de Kodiashop, así que no
// hacen falta reglas nuevas.
export const FB = { apiKey: "AIzaSyDZxtwqBOpiJjMrRlF5tgfVl7uEPpACfoE", authDomain: "kodiashop-5f927.firebaseapp.com", projectId: "kodiashop-5f927" };
export const IMGBB_KEY = "B922654effe3a1ab5ac85cc4c23f97b8";
export const DOC = "settings/store";

// Miniatura optimizada (WebP) vía wsrv.nl, como en Kodiashop. Si falla, la página usa la URL original.
export const thumb = (u, w) => `https://wsrv.nl/?url=${encodeURIComponent(u)}&w=${w}&output=webp&q=82`;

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
//  galerias:  [{ id, nombre, desc, fotos: [{ u, t, w, h }] }]
//  proyectos: [{ id, nombre, tipo, resumen, url, tools: [texto], reto, hice: [texto], resultado, dest, fotos: [{ u, t, w, h }] }]
// Los dos arreglos conservan el orden guardado. La primera foto de un proyecto es su portada.
export async function leer() {
  const url = `https://firestore.googleapis.com/v1/projects/${FB.projectId}/databases/(default)/documents/${DOC}?key=${FB.apiKey}`;
  const r = await fetch(url);
  if (r.status === 404) return { galerias: [], proyectos: [] };
  if (!r.ok) throw new Error("portafolio " + r.status);
  const j = await r.json();
  const d = fromFields(j.fields || {});
  return { galerias: Array.isArray(d.portafolio) ? d.portafolio : [], proyectos: Array.isArray(d.proyectos) ? d.proyectos : [] };
}

export async function galerias() { return (await leer()).galerias; }
