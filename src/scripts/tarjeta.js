// Tarjeta digital: compartir (menú del teléfono o copiar el enlace) y eventos sin datos personales.
const ev = (accion) => { try { window.gtag && window.gtag("event", "tarjeta_accion", { accion }); } catch {} };
const b = document.querySelector("[data-compartir]"), aviso = document.querySelector("[data-aviso]");
const decir = (t) => { aviso.textContent = t; clearTimeout(decir.t); decir.t = setTimeout(() => (aviso.textContent = ""), 3500); };
b.addEventListener("click", async () => {
  ev("compartir");
  const url = location.origin + location.pathname;
  if (navigator.share) {
    try { await navigator.share({ title: document.title, url }); return; } catch (e) { if (e.name === "AbortError") return; }
  }
  try { await navigator.clipboard.writeText(url); decir("Enlace copiado"); } catch { decir(url); }
});
document.querySelectorAll("[data-ev]").forEach((a) => a.addEventListener("click", () => ev(a.dataset.ev)));
// «Mi historia»: abre y cierra el texto.
const h = document.querySelector("[data-historia]"), caja = document.getElementById("historia");
h.addEventListener("click", () => { caja.hidden = !caja.hidden; h.setAttribute("aria-expanded", String(!caja.hidden)); });
