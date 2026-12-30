  import { leer, mini, PROYECTOS_BASE } from "../portafolio.js";

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const root = document.getElementById("portafolio");
  const ev = (n, p) => { try { window.gtag && window.gtag("event", n, p); } catch (_) {} };
  const ico = (p) => (p.icono ? `<img class="pt-fv" src="${esc(p.icono)}" alt="" width="22" height="22" />` : "");
  const seguro = (u) => (/^https?:\/\//i.test(u || "") ? u : "");

  async function init() {
    if (!root) return;
    const completo = root.dataset.modo === "completo";
    let gs = [], ps = [];
    try { const d = await leer(); gs = d.galerias; ps = d.proyectos; } catch (e) { ps = PROYECTOS_BASE; }
    // Segmento: en las páginas de servicio (data-seg) solo lo marcado para ese segmento; en el portafolio completo, ?seg=empresas|personas|digital.
    const NOM = { empresas: "Empresas", personas: "Personas", digital: "Web y sistemas" };
    const seg = root.dataset.seg || (completo ? new URLSearchParams(location.search).get("seg") || "" : "");
    const delSeg = (x) => !seg || (Array.isArray(x.seg) && x.seg.includes(seg));
    // En el carrusel de /jarod y la home (vista sin segmento) se omiten las galerías con «inicio» en false (se ven igual en el portafolio completo y en su segmento).
    gs = gs.filter((g) => g && Array.isArray(g.fotos) && g.fotos.length && delSeg(g) && (completo || seg || g.inicio !== false));
    ps = ps.filter((p) => p && p.nombre && delSeg(p));
    if (completo && seg && NOM[seg]) {
      const nota = root.querySelector(".pt-nota");
      nota.innerHTML = `Mostrando trabajos de <b>${esc(NOM[seg])}</b>.<a href="${esc(root.dataset.todo)}">Ver todo</a>`;
      nota.hidden = false;
    }
    if (!gs.length && !ps.length) {
      if (completo) root.querySelector(".pt-vacio").hidden = false; else root.hidden = true;
      return;
    }
    // Si la versión mediana falla, usa la foto original.
    root.addEventListener("error", (e) => {
      const im = e.target;
      if (im && im.tagName === "IMG" && im.dataset.o && im.src !== im.dataset.o) im.src = im.dataset.o;
    }, true);
    const io = "IntersectionObserver" in window
      ? new IntersectionObserver((es) => es.forEach((x) => { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }), { threshold: 0.12 })
      : null;
    const reveal = (el) => (io ? io.observe(el) : el.classList.add("in"));

    let abrirP = () => {};
    if (ps.length) proyectos(ps);
    if (gs.length || (!completo && ps.length)) fotos(gs);

    // Sitios web y sistemas: en /jarod arriba y siempre visibles; en el portafolio completo plegados bajo un botón (si hay fotos).
    const sw = root.querySelector(".pt-sw"), tgw = root.querySelector(".pt-tgw");
    if (gs.length) root.querySelector(".pt-fo").hidden = false;
    if (ps.length && gs.length) root.querySelectorAll(".pt-sub").forEach((h) => { h.hidden = false; });
    if (ps.length) {
      // En /jarod las dos filas se ven siempre; en el portafolio completo los sitios van plegados bajo un botón.
      if (gs.length && completo) {
        tgw.hidden = false;
        const btn = tgw.querySelector("button");
        btn.addEventListener("click", () => {
          const abrir = sw.hidden;
          sw.hidden = !abrir;
          btn.setAttribute("aria-expanded", String(abrir));
          btn.textContent = abrir ? "Ocultar sitios web y sistemas" : "Ver sitios web y sistemas";
          if (abrir) ev("ver_sitios", { modo: completo ? "completo" : "vista" });
        });
      } else sw.hidden = false;
    }

    root.hidden = false;
    root.classList.remove("espera");
    const cta = root.querySelector(".pt-cta");
    if (cta) {
      cta.hidden = false;
      const a = cta.querySelector("a");
      if (root.dataset.seg) a.href = root.dataset.todo + "?seg=" + encodeURIComponent(root.dataset.seg);
      a.addEventListener("click", () => ev("click_portafolio_completo", { desde: root.dataset.seg || "jarod" }));
    }

    // ---------- Proyectos ----------
    function proyectos(todos) {
      // Vista corta: 3 destacados (los marcados; si no hay, los primeros).
      let lista = todos;
      if (!completo) {
        const dest = todos.filter((p) => p.dest);
        lista = (dest.length ? dest : todos).slice(0, 3);
      }
      const box = root.querySelector(".pt-proj");
      const tipos = [...new Set(todos.map((p) => (p.tipo || "").trim()).filter(Boolean))];
      if (completo) {
        const ch = root.querySelector(".pt-tchips");
        if (tipos.length > 1) {
          ch.innerHTML = ["Todos", ...tipos].map((t, i) => `<button type="button" class="${i ? "" : "on"}" data-t="${i ? esc(t) : ""}">${esc(t)}</button>`).join("");
          ch.hidden = false;
          ch.addEventListener("click", (e) => {
            const b = e.target.closest("button");
            if (!b) return;
            ch.querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b));
            box.querySelectorAll(".pt-pc").forEach((c) => { c.hidden = !!b.dataset.t && c.dataset.t !== b.dataset.t; });
            ev("filtro_portafolio", { tipo: b.dataset.t || "todos" });
          });
        }
      }
      box.innerHTML = lista.map((p) => {
        const f = (p.fotos || [])[0];
        return `<button type="button" class="pt-pc" data-p="${todos.indexOf(p)}" data-t="${esc((p.tipo || "").trim())}">` +
          (f ? `<img class="pt-cv" src="${esc(mini(f))}" data-o="${esc(f.u)}" alt="${esc(p.nombre)}" loading="lazy" decoding="async" />` : `<span class="pt-ph">${esc(p.nombre.charAt(0))}</span>`) +
          `<span class="pt-bd">${p.tipo ? `<span class="pt-tp">${esc(p.tipo)}</span>` : ""}<b>${ico(p)}${esc(p.nombre)}</b>${p.resumen ? `<span class="pt-rs">${esc(p.resumen)}</span>` : ""}</span></button>`;
      }).join("");
      box.hidden = !completo;
      if (!completo) box.innerHTML = "";
      if (completo) box.querySelectorAll(".pt-pc").forEach(reveal);

      const fi = root.querySelector(".pt-fi"), fb = fi.querySelector(".pt-fb");
      const lis = (a) => (Array.isArray(a) ? a : []).filter(Boolean);
      const abrir = abrirP = (p) => {
        const fs = lis(p.fotos), url = seguro(p.url), hice = lis(p.hice), tools = lis(p.tools);
        fb.innerHTML =
          (fs.length ? `<img class="pt-mi" src="${esc(fs[0].u)}" data-o="${esc(fs[0].u)}" alt="${esc(p.nombre)}" />` : "") +
          (fs.length > 1 ? `<div class="pt-th">${fs.map((f, i) => `<button type="button" class="${i ? "" : "on"}" data-k="${i}" aria-label="Captura ${i + 1}"><img src="${esc(mini(f))}" data-o="${esc(f.u)}" alt="" /></button>`).join("")}</div>` : "") +
          `<div class="pt-bf">${p.tipo ? `<span class="pt-tp">${esc(p.tipo)}</span>` : ""}<h3>${ico(p)}${esc(p.nombre)}</h3>` +
          (p.resumen ? `<p>${esc(p.resumen)}</p>` : "") +
          (tools.length ? `<div class="pt-tools" style="margin-top:12px">${tools.map((t) => `<span>${esc(t)}</span>`).join("")}</div>` : "") +
          (p.reto ? `<h4>Reto</h4><p>${esc(p.reto)}</p>` : "") +
          (hice.length ? `<h4>${root.dataset.voz === "nosotros" ? "Lo que hicimos" : "Lo que hice"}</h4><ul>${hice.map((h) => `<li>${esc(h)}</li>`).join("")}</ul>` : "") +
          (p.resultado ? `<h4>Resultado</h4><p>${esc(p.resultado)}</p>` : "") +
          (url ? `<a class="btn" href="${esc(url)}" target="_blank" rel="noopener" data-sitio>Ver el sitio ↗</a>` : "") + `</div>`;
        fb.querySelectorAll(".pt-th button").forEach((b) => b.addEventListener("click", () => {
          const f = fs[+b.dataset.k], mi = fb.querySelector(".pt-mi");
          mi.dataset.o = f.u; mi.src = f.u;
          fb.querySelectorAll(".pt-th button").forEach((x) => x.classList.toggle("on", x === b));
        }));
        const a = fb.querySelector("[data-sitio]");
        if (a) a.addEventListener("click", () => ev("click_sitio_proyecto", { proyecto: p.nombre }));
        fi.scrollTop = 0;
        if (!fi.open) fi.showModal();
        ev("ver_proyecto", { proyecto: p.nombre, tipo: p.tipo || "" });
      };
      box.addEventListener("click", (e) => {
        const c = e.target.closest(".pt-pc");
        if (c) abrir(todos[+c.dataset.p]);
      });
      fi.querySelector(".pt-x").addEventListener("click", () => fi.close());
      fi.addEventListener("click", (e) => { if (e.target === fi) fi.close(); });

    }

    // ---------- Galerías de fotos ----------
    function fotos(gl) {
      let gs = gl;
      // Vista corta: la fila de los 3 sitios destacados y la fila de fotos (máx. 12), cada una en su espacio.
      if (!completo) {
        const fot = [];
        for (let r = 0; fot.length < 12 && gs.some((g) => g.fotos[r]); r++) {
          gs.forEach((g) => { if (g.fotos[r] && fot.length < 12) fot.push({ ...g.fotos[r], g: g.nombre }); });
        }
        const dest = ps.filter((p) => p.dest);
        const sitios = (dest.length ? dest : ps).slice(0, 3).map((p) => ({ pi: ps.indexOf(p), p }));
        gs = [];
        if (fot.length) gs.push({ nombre: "Portafolio", fotos: fot, vista: true });
        if (sitios.length) gs.push({ nombre: "Sitios", fotos: sitios, vista: true, s: true });
      }

      const item = (f, gi, i, dup) => {
        const a = dup ? ' tabindex="-1" aria-hidden="true"' : "";
        if (f.p) {
          const q = f.p, c = (q.fotos || [])[0];
          return `<button type="button" class="pt-i pt-ip${dup ? " pt-dup" : ""}" data-pr="${f.pi}"${a}>` +
            (c ? `<img src="${esc(mini(c))}" data-o="${esc(c.u)}" alt="${dup ? "" : esc(q.nombre)}" loading="lazy" decoding="async" />` : "") +
            `<span class="pt-ib">${ico(q)}${esc(q.nombre)}${q.tipo ? `<em>${esc(q.tipo)}</em>` : ""}</span></button>`;
        }
        return `<button type="button" class="pt-i${dup ? " pt-dup" : ""}" data-g="${gi}" data-i="${f._k ?? i}"${a}>` +
          `<img src="${esc(mini(f))}" data-o="${esc(f.u)}" alt="${dup ? "" : esc(f.t || f.g || gs[gi].nombre)}" loading="lazy" decoding="async"` +
          (f.w && f.h ? ` width="${+f.w}" height="${+f.h}" style="aspect-ratio:${+f.w}/${+f.h}"` : "") + " /></button>";
      };

      const fila = (g, gi) => {
        const n = g.fotos.length;
        const reps = Math.max(1, Math.ceil(8 / n));
        const base = [];
        for (let r = 0; r < reps; r++) g.fotos.forEach((f, i) => base.push([f, i]));
        const half = base.map(([f, i]) => item(f, gi, i, false)).join("");
        const copy = base.map(([f, i]) => item(f, gi, i, true)).join("");
        const dur = Math.max(28, base.length * 4.5);
        return `<article class="pt-g" data-c="${esc((g.cat || "").trim())}">` +
          (g.vista ? "" : `<div class="pt-gh"><h3>${esc(g.nombre)}</h3><span>${n} ${n === 1 ? "foto" : "fotos"}</span></div>`) +
          (g.desc ? `<p class="pt-d">${esc(g.desc)}</p>` : "") +
          `<div class="pt-row${gi % 2 ? " rev" : ""}"><div class="pt-track" style="--d:${dur}s">${half}${copy}</div></div></article>`;
      };
      root.querySelector(".pt-list").innerHTML = gs.map((g, gi) => (g.s ? "" : fila(g, gi))).join("");
      root.querySelector(".pt-sites").innerHTML = gs.map((g, gi) => (g.s ? fila(g, gi) : "")).join("");
      // Filtro por categoría de las galerías (página completa)
      const cats = [...new Set(gs.map((g) => (g.cat || "").trim()).filter(Boolean))];
      if (completo && cats.length > 1) {
        const fc = root.querySelector(".pt-fchips");
        fc.innerHTML = ["Todas", ...cats].map((t, i) => `<button type="button" class="${i ? "" : "on"}" data-t="${i ? esc(t) : ""}">${esc(t)}</button>`).join("");
        fc.hidden = false;
        fc.addEventListener("click", (e) => {
          const b = e.target.closest("button");
          if (!b) return;
          fc.querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b));
          root.querySelectorAll(".pt-list .pt-g").forEach((a) => { a.hidden = !!b.dataset.t && a.dataset.c !== b.dataset.t; });
          ev("filtro_galeria", { categoria: b.dataset.t || "todas" });
        });
      }
      root.querySelectorAll(".pt-g").forEach(reveal);

      // Visor
      const lb = root.querySelector(".pt-lb");
      const im = lb.querySelector("img");
      const cap = lb.querySelector(".pt-cap");
      let cg = 0, ci = 0;
      const show = (gi, i) => {
        const fs = gs[gi].fotos.filter((x) => !x.p);
        cg = gi; ci = (i + fs.length) % fs.length;
        const f = fs[ci], nom = f.g || gs[gi].nombre;
        im.dataset.o = f.u;
        im.src = f.u;
        im.alt = f.t || nom;
        cap.textContent = (f.t ? f.t + " · " : "") + nom + " · " + (ci + 1) + " / " + fs.length;
        [ci + 1, ci - 1].forEach((k) => { const g = fs[(k + fs.length) % fs.length]; if (g) new Image().src = g.u; });
      };
      root.addEventListener("click", (e) => {
        const b = e.target.closest(".pt-i");
        if (!b) return;
        if (b.dataset.pr !== undefined) { abrirP(ps[+b.dataset.pr]); return; }
        show(+b.dataset.g, +b.dataset.i);
        if (!lb.open) lb.showModal();
        ev("ver_galeria", { galeria: gs[+b.dataset.g].fotos[+b.dataset.i].g || gs[+b.dataset.g].nombre });
      });
      lb.querySelector(".pt-x").addEventListener("click", () => lb.close());
      lb.querySelector(".pt-p").addEventListener("click", () => show(cg, ci - 1));
      lb.querySelector(".pt-n").addEventListener("click", () => show(cg, ci + 1));
      lb.addEventListener("click", (e) => { if (e.target === lb) lb.close(); });
      lb.addEventListener("keydown", (e) => {
        if (e.key === "ArrowLeft") show(cg, ci - 1);
        if (e.key === "ArrowRight") show(cg, ci + 1);
      });
      let x0 = null;
      lb.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
      lb.addEventListener("touchend", (e) => {
        if (x0 === null) return;
        const dx = e.changedTouches[0].clientX - x0; x0 = null;
        if (Math.abs(dx) > 50) show(cg, ci + (dx < 0 ? 1 : -1));
      });
    }
  }
  init();
