import { S, ORDER, WHEN, ADD, PT, RUSH, EARLY, wa, WA, COTIZAR, LEAD_URL } from "./data.js";

const esc = (t) => String(t == null ? "" : t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
// Números de Nicaragua: 8 dígitos (se antepone 505). Otros: con código de país, 10 a 15 dígitos.
const normWa = (v) => { const d = String(v).replace(/\D/g, ""); if (d.length === 8) return "505" + d; return d.length >= 10 && d.length <= 15 ? d : ""; };
const send = (url, p) => {
  const b = JSON.stringify(p);
  try { fetch(url, { method: "POST", mode: "no-cors", body: b, keepalive: true }); return; } catch (e) {}
  try { navigator.sendBeacon(url, b); } catch (e) {}
};

// Logo real (public/logo.png) para el PDF. Si no carga, el PDF usa el nombre en texto.
let logoData;
const cargarLogo = async () => {
  if (logoData !== undefined) return logoData;
  try {
    const r = await fetch("/logo.png");
    if (!r.ok) throw new Error("logo");
    const b = await r.blob();
    logoData = await new Promise((ok, no) => { const f = new FileReader(); f.onload = () => ok(f.result); f.onerror = no; f.readAsDataURL(b); });
  } catch (e) { logoData = null; }
  return logoData;
};

const newOrder = () => {
  const c = "ABCDEFGHJKMNPQRSTUVWXYZ23456789", r = new Uint8Array(4);
  crypto.getRandomValues(r);
  const t = new Date(), p = (n) => String(n).padStart(2, "0");
  return "KL-" + String(t.getFullYear()).slice(2) + p(t.getMonth() + 1) + p(t.getDate()) + "-" + [...r].map((v) => c[v % c.length]).join("");
};

// Origen del visitante (UTM y referencia), guardado por Base.astro. Sin datos personales.
const atr = () => { try { const o = JSON.parse(localStorage.getItem("kl_attr")) || {}; return { fuente: o.utm_source || "", medio: o.utm_medium || "", campana: o.utm_campaign || "", contenido: o.utm_content || "", origen: o.ref || "", entrada: o.entrada || "" }; } catch (e) { return {}; } };
const desdeTxt = (x) => (x.r && /^desde/i.test(x.r) ? "Desde " : "");
// Precio en texto. Sin precio publicado (p: null) = «Te cotizamos».
const usd = (x, n) => (n == null ? COTIZAR : desdeTxt(x) + "$" + n);
// La última opción de tamaño siempre es «No lo sé todavía».
const noSabe = (s, a) => a.sc === s.sc.length - 1;

export function result(Q) {
  const s = S[Q.seg], a = Q.a;
  const i = noSabe(s, a) ? PT[Q.seg][a.pain] : a.sc;
  const x = s.pk[i];
  // Extra sugerido según la preocupación: se ofrece sin marcar y solo suma si el cliente lo elige (Q.extra).
  let sug = ADD[Q.seg][a.pain];
  if (sug && (x.mes || i > sug[2])) sug = null;
  const ad = Q.extra ? sug : null;
  let adj = 0, al = "";
  if (a.when === 0 && x.p != null && !x.mes) {
    adj = Math.max(RUSH.min, Math.round(x.p * RUSH.pct)); al = "Urgencia (menos de 2 semanas)";
    // La urgencia nunca debe dejar el total igual o por encima del paquete siguiente
    const nx = s.pk[i + 1];
    if (nx && nx.p > x.p) adj = Math.min(adj, nx.p - 1 - x.p);
    if (!adj) al = "";
  }
  // Reserva anticipada: se informa cuánto ahorra, no se resta hasta que pague el anticipo.
  const pronto = a.when === 2 && !x.mes && x.p >= EARLY.minPrice ? Math.round(x.p * EARLY.pct) : 0;
  const tot = x.p == null ? null : x.p + (ad ? ad[1] : 0) + adj;
  return { s, a, i, x, sug, ad, adj, al, pronto, tot, seg: Q.seg };
}

const prontoTxt = (n) => `Si reservas con ${EARLY.dias} días o más de anticipación y pagas el 50%, te descontamos $${n}.`;

export function pdf(J, R, logo) {
  const d = new J({ unit: "mm", format: "a4" }), W = 210, s = R.s, x = R.x, a = R.a, pv = R.i ? s.pk[R.i - 1] : null;
  let y = 0;
  const G = [125, 125, 128], K = [20, 20, 20], T = [40, 40, 40], L = [199, 253, 28];
  const star = (cx, cy, r) => { const k = r * 0.2, p = [[cx, cy - r], [cx + k, cy - k], [cx + r, cy], [cx + k, cy + k], [cx, cy + r], [cx - k, cy + k], [cx - r, cy], [cx - k, cy - k]]; d.setFillColor(L[0], L[1], L[2]); d.lines(p.slice(1).map((q, n) => [q[0] - p[n][0], q[1] - p[n][1]]), p[0][0], p[0][1], [1, 1], "F", true); };
  const ens = (h) => { if (y + h > 276) { d.addPage(); y = 20; } };
  const tx = (t, X, sz, col, b, o) => { d.setFont("helvetica", b ? "bold" : "normal"); d.setFontSize(sz); d.setTextColor(col[0], col[1], col[2]); d.text(t, X, y, o || {}); };
  const f = (t) => new Date(t).toLocaleDateString("es", { day: "numeric", month: "long", year: "numeric" });
  const pair = (l1, v1, l2, v2) => { tx(l1, 15, 8, G, 1); tx(l2, 110, 8, G, 1); y += 6; tx(v1, 15, 11, K, 0); tx(v2, 110, 11, K, 0); };
  d.setFillColor(5, 5, 5); d.rect(0, 0, W, 38, "F");
  if (logo) d.addImage(logo, "PNG", 15, 13, 47, 10); // proporción real del logo: 470 x 100
  else { y = 23; tx("kodialabs", 15, 22, [255, 255, 255], 1); star(15 + d.getTextWidth("kodialabs") + 3, 15.5, 2.6); }
  y = 16; tx("COTIZACIÓN", W - 15, 10, [200, 190, 184], 0, { align: "right" });
  y = 24; tx(R.ord, W - 15, 14, L, 1, { align: "right" });
  y = 52;
  if (R.lead) { pair("CLIENTE", (R.lead.nombre + (R.lead.empresa ? " · " + R.lead.empresa : "")).slice(0, 40), "WHATSAPP", "+" + R.lead.wa); y += 11; }
  pair("SERVICIO", s.label, "PARA", s.uso[a.uso]);
  y += 11; pair("TAMAÑO", s.sc[a.sc], "PLAZO", WHEN[a.when]);
  y += 11; pair("FECHA", f(R.ts), "VÁLIDA HASTA", f(R.ts + 7 * 864e5));
  y += 12; d.setDrawColor(L[0], L[1], L[2]); d.setLineWidth(0.9); d.line(15, y, W - 15, y);
  y += 7; tx("CONCEPTO", 15, 8, G, 1); tx("IMPORTE", W - 15, 8, G, 1, { align: "right" });
  const rows = [[s.label + " · " + (s.extras ? "" : "Paquete ") + x.n + " (" + x.u + ")", x.p]];
  if (R.ad) rows.push([R.ad[0], R.ad[1]]);
  if (R.adj) rows.push([R.al, R.adj]);
  rows.forEach((r) => { y += 8; ens(8); tx(r[0], 15, 11, K, 0); tx(r[1] == null ? COTIZAR : (r[1] < 0 ? "–" : "") + (r === rows[0] ? desdeTxt(x) : "") + "$" + Math.abs(r[1]), W - 15, 11, K, 0, { align: "right" }); });
  y += 5; d.setDrawColor(210, 205, 200); d.setLineWidth(0.2); d.line(15, y, W - 15, y);
  y += 9; d.setFillColor(L[0], L[1], L[2]); d.roundedRect(W - 15 - 44, y - 8.5, 44, 12.5, 3, 3, "F"); tx("TOTAL", 15, 12, K, 1); tx(usd(x, R.tot) + (x.mes ? "/mes" : ""), W - 15 - 4, R.tot == null ? 13 : 18, K, 1, { align: "right" });
  y += 14; ens(14); tx("QUÉ INCLUYE", 15, 8, G, 1);
  const inc = [];
  if (pv && x.extra) inc.push("Todo lo del paquete " + pv.n + ", y además:");
  (x.items || x.extra).forEach((t) => inc.push("• " + t));
  if (R.ad) inc.push("• Extra: " + R.ad[0]);
  const paso = inc.length > 5 ? 5.4 : 6.5; // listas largas más juntas: la cotización cabe en una hoja
  inc.forEach((t) => { y += paso; ens(7); tx(t, 15, 11, T, 0); });
  y += 12; ens(26); tx("LO QUE NOS CONTASTE", 15, 8, G, 1);
  y += 6; tx(s.pain[a.pain][0], 15, 11, K, 1);
  d.splitTextToSize("Cómo lo resolvemos: " + s.pain[a.pain][1], 180).forEach((l) => { y += 6; ens(7); tx(l, 15, 11, T, 0); });
  const cond = [
    "Cotización válida por 7 días. La fecha se reserva con un anticipo del 50%.",
    "Pago en dólares o en córdobas al tipo de cambio oficial del BCN del día. No incluye viáticos fuera de Managua.",
    x.p == null ? "Te enviamos el precio cerrado por escrito antes de empezar. Pago único; licencias aparte."
      : x.r ? "Precio inicial: el precio cerrado se confirma por escrito. Licencias aparte." : "",
    R.pronto ? prontoTxt(R.pronto) : "",
    "Para confirmar, comparte tu número de orden por WhatsApp.",
    "Términos y condiciones completos: " + location.host + "/terminos",
  ].filter(Boolean);
  const alto = 11 + cond.length * 5;
  y += 11; ens(alto - 8); d.setFillColor(244, 244, 242); d.roundedRect(15, y - 5, W - 30, alto, 2, 2, "F");
  y += 2; tx("Condiciones", 20, 10, K, 1);
  cond.forEach((c, n) => { y += n ? 5 : 5.5; tx(c, 20, 9, [70, 70, 70], 0); });
  d.setPage(d.getNumberOfPages()); y = 285;
  tx("kodialabs · WhatsApp +" + WA.split("/").pop() + " · Instagram @kodialabs", W / 2, 9, G, 0, { align: "center" });
  return d.output("blob");
}

export function initQuiz(el) {
  const pre = el.dataset.seg || "";
  const Q = { seg: pre, a: {}, i: 0, ord: "", ts: 0, sent: "", lead: null, extra: false };
  const steps = () => (pre ? ["uso", "pain", "sc", "when"] : ["seg", "uso", "pain", "sc", "when"]);

  function view() {
    const st = steps();
    if (Q.i >= st.length) return Q.lead ? resultView() : leadView();
    const c = st[Q.i], s = S[Q.seg];
    let t, o;
    if (c === "seg") { t = "¿Qué necesitas?"; o = ORDER.map((k) => S[k].q || S[k].label); }
    if (c === "uso") { t = "¿Para qué lo quieres?"; o = s.uso; }
    if (c === "pain") { t = "¿Qué es lo que más te preocupa?"; o = s.pain.map((p) => p[0]); }
    if (c === "sc") { t = "¿Cuál se parece más a lo que buscas?"; o = s.sc; }
    if (c === "when") { t = "¿Para cuándo lo necesitas?"; o = WHEN; }
    return `<button class="linkbtn" data-back>← Atrás</button><div class="prog"><i style="width:${Math.round(((Q.i + 1) / st.length) * 100)}%"></i></div><span class="note">Pregunta ${Q.i + 1} de ${st.length}</span><h2>${t}</h2><div class="opts">${o.map((x, j) => `<button class="opt" data-j="${j}">${x}</button>`).join("")}</div>`;
  }

  function leadView() {
    const campo = (n, t, label, extra) => `<label><span>${label}</span><input name="${n}" type="${t}" ${extra}></label>`;
    return `<button class="linkbtn" data-back>← Atrás</button><div class="prog"><i style="width:100%"></i></div><span class="note">Último paso</span><h2>¿A quién le enviamos la cotización?</h2><form class="lf" id="lf" novalidate>${campo("nombre", "text", "Nombre", 'autocomplete="name" maxlength="80" required')}${campo("wa", "tel", "WhatsApp", 'inputmode="tel" autocomplete="tel" maxlength="20" placeholder="8401 6969" required')}${campo("correo", "email", "Correo <small>(opcional)</small>", 'autocomplete="email" maxlength="120"')}${campo("empresa", "text", "Empresa o negocio <small>(opcional)</small>", 'autocomplete="organization" maxlength="80"')}<input class="hp" name="contacto_alt" type="text" tabindex="-1" autocomplete="off" aria-hidden="true"><p class="err" id="lferr" role="alert"></p><button class="btn" type="submit">Ver mi cotización</button><p class="sm">Al enviar, aceptas que guardemos tus datos para enviarte la cotización y darte seguimiento. Sin compromiso. <a href="/privacidad" target="_blank" rel="noopener" style="text-decoration:underline">Política de privacidad</a> · <a href="/terminos" target="_blank" rel="noopener" style="text-decoration:underline">Términos</a></p></form>`;
  }

  function resultView() {
    if (!Q.ord) { Q.ord = newOrder(); Q.ts = Date.now(); }
    const R = result(Q); R.ord = Q.ord; R.ts = Q.ts; R.lead = Q.lead; Q.R = R;
    const { s, a, x, sug, ad, adj, al, pronto, tot, i } = R;
    const L = Q.lead;
    const m = `Hola kodialabs, soy ${L.nombre}${L.empresa ? " (" + L.empresa + ")" : ""}. Quiero cotizar ${s.label.toLowerCase()}. Uso: ${s.uso[a.uso]}. Mi mayor preocupación: ${s.pain[a.pain][0]}. Tamaño: ${s.sc[a.sc]}. Lo necesito: ${WHEN[a.when].toLowerCase()}. Opción: ${x.n}${ad ? " + " + ad[0] : ""}${tot == null ? "" : " = " + usd(x, tot) + (x.mes ? " al mes" : "")}. Cotización N.º ${Q.ord}.`;
    if (Q.sent !== Q.ord) {
      Q.sent = Q.ord;
      if (LEAD_URL && !L.spam) {
        send(LEAD_URL, {
          fecha: new Date(Q.ts).toISOString(), orden: Q.ord, estado: "Nuevo",
          nombre: L.nombre, whatsapp: "+" + L.wa, correo: L.correo, empresa: L.empresa,
          servicio: s.label, uso: s.uso[a.uso], preocupacion: s.pain[a.pain][0], tamano: s.sc[a.sc], plazo: WHEN[a.when],
          paquete: x.n + (tot == null ? " (a cotizar)" : ""), extra: sug ? "Sugerido: " + sug[0] : "", ajuste: adj, total: tot ?? "", urgente: a.when === 0, pagina: location.pathname,
          ...atr(),
        });
      }
      // Evento de conversión en Google Analytics (sin datos personales)
      try { if (window.gtag) window.gtag("event", "generate_lead", { ...(tot == null ? {} : { value: tot, currency: "USD" }), servicio: s.label, fuente: atr().fuente || atr().origen || "directo", campana: atr().campana || "" }); } catch (e) {}
    }
    const bd = tot == null || (!ad && !adj) ? "" : `<div class="bd"><div><span>${s.extras ? "" : "Paquete "}${x.n}</span><span>${usd(x, x.p)}</span></div>${ad ? `<div><span>${ad[0]}</span><span>+$${ad[1]}</span></div>` : ""}${adj ? `<div><span>${al}</span><span>${adj > 0 ? "+" : "–"}$${Math.abs(adj)}</span></div>` : ""}<div class="tot"><span>Total</span><span>${usd(x, tot)}</span></div></div>`;
    const li = (x.items || x.extra).map((t) => `<li${x.extra ? ' class="new"' : ""}>${t}</li>`).join("");
    return `<button class="linkbtn" data-back>← Cambiar respuestas</button><h2 style="margin-top:18px">Tu cotización</h2><p class="lead" style="margin-top:16px">${noSabe(s, a) ? "Como aún no lo tienes claro, te recomendamos esto según lo que más te preocupa." : "Según lo que nos contaste, esto es lo que te conviene."}</p><div class="res"><article class="card feat"><h3>${x.n}</h3><div class="price">${usd(x, tot)}<small>${tot == null ? "gratis, en menos de 24 horas" : x.u}</small></div>${bd}${pronto ? `<p class="sm" style="text-align:left">${prontoTxt(pronto)}</p>` : ""}<p class="sub">${x.extra ? "Todo lo de " + s.pk[i - 1].n.toLowerCase() + ", y además:" : "Incluye:"}</p><ul>${li}</ul>${sug ? `<label class="sug"><input type="checkbox" data-extra${ad ? " checked" : ""}><span>¿Le sumas ${sug[0].charAt(0).toLowerCase() + sug[0].slice(1)}? <small>Opcional, +$${sug[1]}</small></span></label>` : ""}<a class="btn" href="${wa(m)}">${tot == null ? "Pedir mi precio por WhatsApp" : "Reservar por WhatsApp"}</a><button class="btn line" style="width:100%;margin-top:12px;cursor:pointer" data-dl>Descargar cotización en PDF</button><p class="sm" id="dlmsg" role="status">Cotización N.º ${Q.ord} para ${esc(L.nombre)} · válida por 7 días. Sin compromiso.</p></article><p class="why"><b style="font-weight:500">Para lo que te preocupa:</b> ${s.pain[a.pain][1]}</p><div class="cta-row"><a class="btn line" href="/${Q.seg}#paquetes">Ver las otras opciones</a></div></div>`;
  }

  const draw = () => { el.innerHTML = view(); window.scrollTo(0, 0); };

  async function download() {
    const m = document.getElementById("dlmsg"), R = Q.R;
    try {
      m.textContent = "Generando PDF…";
      const { jsPDF } = await import("jspdf");
      const u = URL.createObjectURL(pdf(jsPDF, R, await cargarLogo()));
      const link = document.createElement("a");
      link.href = u; link.download = "Cotizacion-" + R.ord + ".pdf";
      document.body.appendChild(link); link.click(); link.remove();
      setTimeout(() => URL.revokeObjectURL(u), 5000);
      m.textContent = "Listo. Guarda tu número de orden: " + R.ord;
    } catch (e) {
      m.textContent = "No pudimos generar el PDF. Escríbenos por WhatsApp y te lo enviamos.";
    }
  }

  el.addEventListener("submit", (e) => {
    const form = e.target.closest("#lf");
    if (!form) return;
    e.preventDefault();
    const v = Object.fromEntries(new FormData(form));
    const nombre = String(v.nombre || "").trim().replace(/\s+/g, " ");
    const wa = normWa(v.wa || "");
    const correo = String(v.correo || "").trim();
    const empresa = String(v.empresa || "").trim().replace(/\s+/g, " ");
    const fail = (t, n) => { document.getElementById("lferr").textContent = t; form.elements[n].focus(); };
    if (nombre.length < 2) return fail("Escribe tu nombre.", "nombre");
    if (!wa) return fail("Escribe un WhatsApp válido: 8 dígitos de Nicaragua o con código de país.", "wa");
    if (correo && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) return fail("Revisa tu correo.", "correo");
    Q.lead = { nombre, wa, correo, empresa, spam: !!v.contacto_alt };
    Q.extra = false;
    Q.ord = "";
    draw();
  });

  // Extra opcional en el resultado: recalcula sin perder la posición ni crear otra orden.
  el.addEventListener("change", (e) => {
    if (!e.target.matches("[data-extra]")) return;
    Q.extra = e.target.checked;
    el.innerHTML = view();
    el.querySelector("[data-extra]").focus({ preventScroll: true });
  });

  el.addEventListener("click", (e) => {
    const b = e.target.closest("[data-j]");
    if (b) {
      const c = steps()[Q.i], j = +b.dataset.j;
      if (c === "seg") Q.seg = ORDER[j]; else Q.a[c] = j;
      try { if (window.gtag) window.gtag("event", Q.i === 0 ? "quiz_inicio" : "quiz_respuesta", { paso: Q.i + 1, servicio: Q.seg || pre || "" }); } catch (e) {}
      Q.i++; Q.ord = ""; Q.extra = false; draw(); return;
    }
    if (e.target.closest("[data-back]")) {
      if (Q.i > 0) { Q.i--; Q.ord = ""; draw(); } else location.href = pre ? "/" + pre : "/";
      return;
    }
    if (e.target.closest("[data-dl]")) download();
  });
  draw();
}
