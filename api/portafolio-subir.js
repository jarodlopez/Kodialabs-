// Sube una foto del portafolio a ImgBB. Solo responde a la(s) cuenta(s) de Google autorizadas.
//
// Por qué existe: la clave de ImgBB no debe ir en el código del navegador (este repositorio es público).
// El navegador (/jarod/admin) manda la foto ya comprimida con el token de Google de la sesión; aquí se
// comprueba ese token y se sube a ImgBB con la clave guardada en Vercel.
//
// Variables de entorno en Vercel (ver docs/PORTAFOLIO.md):
//   IMGBB_API_KEY  clave de ImgBB.
//   ADMIN_EMAIL    correo(s) de Google autorizados; varios separados por coma.
import { FB } from "../src/portafolio.js";

const MAX = 4_000_000; // Vercel limita el cuerpo de una función a ~4,5 MB.

const leer = (req) =>
  new Promise((ok, mal) => {
    const partes = [];
    let n = 0;
    req.on("data", (c) => {
      n += c.length;
      if (n > MAX) { mal(Object.assign(new Error("grande"), { code: 413 })); req.destroy(); return; }
      partes.push(c);
    });
    req.on("end", () => ok(Buffer.concat(partes)));
    req.on("error", mal);
  });

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") return res.status(405).json({ error: "Método no permitido" });

  const key = process.env.IMGBB_API_KEY;
  const permitidos = (process.env.ADMIN_EMAIL || "").toLowerCase().split(",").map((s) => s.trim()).filter(Boolean);
  if (!key || !permitidos.length) return res.status(500).json({ error: "Falta configurar IMGBB_API_KEY y ADMIN_EMAIL en Vercel" });

  // 1) Verificar quién es: el token de Google de la sesión.
  const token = (req.headers.authorization || "").replace(/^Bearer\s+/i, "");
  if (!token) return res.status(401).json({ error: "Inicia sesión" });
  let usuario;
  try {
    const r = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${FB.apiKey}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ idToken: token }),
    });
    const j = await r.json();
    usuario = j.users && j.users[0];
  } catch (e) {
    return res.status(502).json({ error: "No se pudo verificar la sesión" });
  }
  if (!usuario || !usuario.email || !usuario.emailVerified || !permitidos.includes(usuario.email.toLowerCase())) {
    return res.status(403).json({ error: "Esta cuenta no tiene permiso" });
  }

  // 2) Leer la imagen y validar que sea una foto.
  let buf;
  try { buf = await leer(req); } catch (e) { return res.status(e.code === 413 ? 413 : 400).json({ error: e.code === 413 ? "La foto pesa demasiado (máx. 4 MB)" : "No se pudo leer la foto" }); }
  const tipo = String(req.headers["content-type"] || "");
  if (!/^image\/(jpeg|png|webp)$/.test(tipo) || buf.length < 100) return res.status(400).json({ error: "Solo JPG, PNG o WebP" });

  // 3) Subir a ImgBB.
  try {
    const r = await fetch(`https://api.imgbb.com/1/upload?key=${encodeURIComponent(key)}`, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ image: buf.toString("base64") }),
    });
    const j = await r.json();
    if (!j || !j.success) return res.status(502).json({ error: (j && j.error && j.error.message) || "ImgBB rechazó la foto" });
    const d = j.data;
    return res.status(200).json({ u: d.display_url || d.url, w: Number(d.width) || 0, h: Number(d.height) || 0 });
  } catch (e) {
    return res.status(502).json({ error: "No se pudo subir a ImgBB" });
  }
}
