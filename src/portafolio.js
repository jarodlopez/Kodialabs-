// Portafolio de /jarod: configuración pública de Firebase y lectura de las galerías.
// La configuración web de Firebase es pública por diseño (identifica el proyecto, no da acceso):
// lo que protege los datos son las reglas de Firestore (ver docs/PORTAFOLIO.md).
// La clave de ImgBB NO va aquí: vive en una variable de entorno de Vercel (api/portafolio-subir.js).
export const FB = { apiKey: "AIzaSyDZxtwqBOpiJjMrRlF5tgfVl7uEPpACfoE", authDomain: "kodiashop-5f927.firebaseapp.com", projectId: "kodiashop-5f927" };
export const COL = "portafolio";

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

// Lee las galerías (lectura pública, sin SDK). Devuelve [{ id, nombre, desc, orden, fotos: [{ u, t, w, h }] }].
export async function galerias() {
  const url = `https://firestore.googleapis.com/v1/projects/${FB.projectId}/databases/(default)/documents/${COL}?pageSize=100&key=${FB.apiKey}`;
  const r = await fetch(url);
  if (!r.ok) throw new Error("portafolio " + r.status);
  const j = await r.json();
  return (j.documents || []).map((d) => ({ id: d.name.split("/").pop(), ...fromFields(d.fields || {}) }));
}
