// Calcula el estimado de «Arma tu proyecto» y arma el mensaje de WhatsApp.
import { wa } from "../data.js";
const esc = (t) => t.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const ev = (n, p) => { try { window.gtag && window.gtag("event", n, p); } catch (e) {} };

document.querySelectorAll("form.ar").forEach((f) => {
  const pinta = () => {
    const b = f.querySelector("input[name=base]:checked"), i = b.value;
    // Extras que no aplican a la base elegida: se ocultan y se desmarcan.
    f.querySelectorAll(".ar-x").forEach((l) => {
      const c = l.querySelector("input"), si = !c.dataset.b || c.dataset.b.split(",").includes(i);
      l.hidden = !si; c.disabled = !si; if (!si) c.checked = false;
    });
    f.querySelectorAll(".ar-g").forEach((g) => { g.hidden = !g.querySelector(".ar-x:not([hidden])"); });
    const xs = [...f.querySelectorAll(".ar-x input:checked")].map((c) => ({ n: c.value, p: c.dataset.p }));
    const base = { n: b.dataset.n, p: b.dataset.p, desde: !!b.dataset.desde };
    const txt = (x, mas) => (x.p === "" ? "A cotizar" : (x.desde ? "Desde " : mas ? "+" : "") + "$" + x.p);
    const suma = [base, ...xs].reduce((t, x) => t + (+x.p || 0), 0), faltan = xs.filter((x) => x.p === "").length;
    const total = base.p === "" ? "A cotizar" : (base.desde || faltan ? "Desde " : "") + "$" + suma;
    f.querySelector("[data-lista]").innerHTML = [`<li><span>${esc(base.n)}</span><b>${txt(base)}</b></li>`, ...xs.map((x) => `<li><span>${esc(x.n)}</span><b>${txt(x, 1)}</b></li>`)].join("");
    f.querySelector("[data-total]").textContent = total;
    f.querySelector("[data-ir]").href = wa(`Hola kodialabs, quiero cotizar ${f.dataset.label.toLowerCase()}.\n• Base: ${base.n} (${txt(base)})` + xs.map((x) => `\n• ${x.n} (${txt(x, 1)})`).join("") + `\nEstimado: ${total}`);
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
