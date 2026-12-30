// Suma el estimado de «Arma tu proyecto» y arma el mensaje de WhatsApp.
import { wa, COTIZAR } from "../data.js";
const ev = (n, p) => { try { window.gtag && window.gtag("event", n, p); } catch (e) {} };

document.querySelectorAll("form.ar").forEach((f) => {
  const pinta = () => {
    const b = f.querySelector("input[name=base]:checked");
    // Extras que no aplican al paquete elegido: se ocultan y se desmarcan.
    f.querySelectorAll("input[type=checkbox]").forEach((c) => {
      const si = !c.dataset.b || c.dataset.b.split(",").includes(b.value);
      c.closest("label").hidden = !si; c.disabled = !si; if (!si) c.checked = false;
    });
    f.querySelectorAll(".ar-g").forEach((g) => { g.hidden = !g.querySelector("label:not([hidden])"); });
    const sin = f.querySelector("[data-extras]"); if (sin) sin.hidden = !f.querySelector(".ar-g:not([hidden])");
    const xs = [...f.querySelectorAll("input[type=checkbox]:checked")];
    const suma = [b, ...xs].reduce((t, x) => t + (+x.dataset.p || 0), 0);
    const abierto = b.dataset.desde || xs.some((x) => x.dataset.p === "");
    const total = b.dataset.p === "" ? COTIZAR : (abierto ? "Desde " : "Total ") + "$" + suma + (b.dataset.mes ? " al mes" : "");
    f.querySelector("[data-lista]").textContent = b.dataset.n + (xs.length ? ` + ${xs.length} ${xs.length === 1 ? "extra" : "extras"}` : "");
    f.querySelector("[data-total]").textContent = total;
    f.querySelector("[data-ir]").href = wa(`Hola kodialabs, me interesa: ${b.dataset.n}.` + (xs.length ? "\nQuiero sumarle:" + xs.map((x) => `\n• ${x.value}${x.dataset.t ? ` (${x.dataset.t})` : x.dataset.p ? ` (+$${x.dataset.p})` : ""}`).join("") : "") + (total === COTIZAR ? "\n¿Me pasan el precio?" : `\nEstimado: ${total}`));
  };
  f.addEventListener("submit", (e) => e.preventDefault());
  f.addEventListener("change", (e) => {
    pinta();
    const t = e.target;
    if (t.name === "base") ev("armador_base", { servicio: f.dataset.seg, plan: t.dataset.n });
    else if (t.checked) ev("armador_extra", { servicio: f.dataset.seg, extra: t.value });
  });
  pinta(); // el navegador puede restaurar lo marcado al volver atrás
});
