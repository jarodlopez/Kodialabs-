/**
 * kodialabs: recibe los leads del quiz y los guarda en esta hoja de cálculo.
 * Instalación paso a paso: docs/LEADS.md
 */
const HOJA = "Leads";
// Correo que recibe el aviso de cada nueva cotización. Escríbelo entre las comillas.
// Para varios, sepáralos con coma: "uno@correo.com,otro@correo.com". Vacío = no se envía aviso.
const NOTIFICAR = "";

// Personalización del correo (puedes editar estos valores):
const COLOR = "#C7FD1C"; // color de acento (verde lima de la marca)
const LOGO = "https://kodialabs-chi.vercel.app/logo.png";
// Mensaje que se precarga en el botón de WhatsApp. Puedes usar {nombre}, {orden}, {paquete}, {total} y {servicio}.
const MENSAJE_WA = "Hola {nombre}, te escribimos de kodialabs. Recibimos tu cotización {orden} ({paquete}, ${total} USD). ¿Te ayudamos a reservar fecha?";

// [clave que envía el sitio, encabezado de la columna, tipo: "t" texto | "n" número]
const COL = [
  ["fecha", "Fecha", "t"],
  ["orden", "Orden", "t"],
  ["estado", "Estado", "t"],
  ["nombre", "Nombre", "t"],
  ["whatsapp", "WhatsApp", "t"],
  ["correo", "Correo", "t"],
  ["empresa", "Empresa", "t"],
  ["servicio", "Servicio", "t"],
  ["uso", "Uso", "t"],
  ["preocupacion", "Preocupación", "t"],
  ["tamano", "Tamaño", "t"],
  ["plazo", "Plazo", "t"],
  ["paquete", "Paquete", "t"],
  ["extra", "Extra", "t"],
  ["ajuste", "Ajuste USD", "n"],
  ["total", "Total USD", "n"],
  ["pagina", "Página", "t"],
  ["notas", "Notas (seguimiento)", "t"],
  ["fuente", "Fuente (utm_source)", "t"],
  ["medio", "Medio (utm_medium)", "t"],
  ["campana", "Campaña (utm_campaign)", "t"],
  ["contenido", "Contenido (utm_content)", "t"],
  ["origen", "Referencia", "t"],
  ["entrada", "Página de entrada", "t"],
];

function doGet() {
  return ContentService.createTextOutput("kodialabs leads: activo");
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    const d = JSON.parse(e.postData.contents);
    if (!d || !d.orden || !d.nombre || !d.whatsapp) return salida("datos incompletos");

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sh = ss.getSheetByName(HOJA) || ss.insertSheet(HOJA);
    if (sh.getLastRow() === 0) {
      sh.getRange(1, 1, 1, COL.length).setValues([COL.map((c) => c[1])]).setFontWeight("bold");
      sh.setFrozenRows(1);
    }

    // Evita duplicados si el navegador reintenta el envío.
    const yaEsta = sh.getRange(2, 2, Math.max(sh.getLastRow() - 1, 1), 1).createTextFinder(String(d.orden)).matchEntireCell(true).findNext();
    if (yaEsta) return salida("duplicado");

    const fila = sh.getLastRow() + 1;
    COL.forEach((c, i) => {
      const celda = sh.getRange(fila, i + 1);
      if (c[2] === "n") { celda.setValue(Number(d[c[0]]) || 0); return; }
      celda.setNumberFormat("@"); // texto plano: nada se interpreta como fórmula
      let v = c[0] === "fecha"
        ? Utilities.formatDate(new Date(d.fecha), Session.getScriptTimeZone(), "yyyy-MM-dd HH:mm")
        : String(d[c[0]] == null ? "" : d[c[0]]).slice(0, 300);
      celda.setValue(v);
    });

    avisar(d, ss.getUrl());
    return salida("ok");
  } catch (err) {
    return salida("error: " + err);
  } finally {
    lock.releaseLock();
  }
}

// Envía el aviso por correo. Si falla, el lead ya quedó guardado en la hoja.
function avisar(d, urlHoja) {
  if (!NOTIFICAR) return;
  try {
    const m = plantillaCorreo(d, urlHoja);
    const opciones = { name: "kodialabs · leads", htmlBody: m.html };
    if (correoValido(d.correo)) opciones.replyTo = String(d.correo); // al responder, escribes al cliente
    MailApp.sendEmail(NOTIFICAR, m.asunto, m.texto, opciones);
  } catch (err) {
    console.error("No se pudo enviar el aviso: " + err);
  }
}

function esc(t) {
  return String(t == null ? "" : t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}
function una(t) {
  return String(t == null ? "" : t).replace(/[\r\n]+/g, " ").trim();
}
function correoValido(c) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(c || ""));
}

// Arma el correo: asunto, texto plano (respaldo) y HTML con la marca.
// Es dinámico: solo muestra lo que el cliente indicó, marca los leads urgentes y ajusta los botones.
function plantillaCorreo(d, urlHoja) {
  const nombre = una(d.nombre), empresa = una(d.empresa), servicio = una(d.servicio), paquete = una(d.paquete);
  const tel = una(d.whatsapp).replace(/\D/g, "");
  const correo = correoValido(d.correo) ? String(d.correo) : "";
  const total = Number(d.total) || 0, totalTxt = total ? "$" + total : "A cotizar", ajuste = Number(d.ajuste) || 0, urgente = d.urgente === true;
  let fecha = "";
  try { fecha = Utilities.formatDate(new Date(d.fecha), Session.getScriptTimeZone(), "dd/MM/yyyy HH:mm"); } catch (e) {}
  const ajusteTxt = ajuste > 0 ? "+$" + ajuste + " · prioridad de agenda" : ajuste < 0 ? "–$" + Math.abs(ajuste) + " · descuento por anticipación" : "";
  const extra = una(d.extra);

  const asunto = (urgente ? "⚡ Urgente · " : "") + "Nueva cotización: " + nombre + " · " + totalTxt + " · " + servicio;

  const rellenar = (t) => t
    .replace("{nombre}", () => nombre.split(" ")[0])
    .replace("{orden}", () => una(d.orden))
    .replace("{paquete}", () => paquete)
    .replace("{servicio}", () => servicio.toLowerCase())
    .replace("${total} USD", () => (total ? "$" + total + " USD" : "a cotizar")).replace("{total}", () => String(total));
  const urlWa = tel ? "https://wa.me/" + tel + "?text=" + encodeURIComponent(rellenar(MENSAJE_WA)) : "";

  // ---- Texto plano (respaldo) ----
  const texto = [
    (urgente ? "⚡ URGENTE: lo necesita en menos de 2 semanas\n" : "") + "Nueva cotización generada en el sitio.",
    "",
    "CLIENTE",
    "Nombre: " + nombre,
    "WhatsApp: " + una(d.whatsapp) + (tel ? "  →  https://wa.me/" + tel : ""),
    "Correo: " + (correo || "(no indicó)"),
    "Empresa: " + (empresa || "(no indicó)"),
    "",
    "COTIZACIÓN " + una(d.orden) + (fecha ? " · " + fecha : ""),
    "Servicio: " + servicio,
    "Paquete: " + paquete + (extra ? " + " + extra : ""),
    ...(ajusteTxt ? ["Ajuste: " + ajusteTxt] : []),
    "Total: " + (total ? totalTxt + " USD" : totalTxt),
    "",
    "RESPUESTAS DEL QUIZ",
    "Uso: " + una(d.uso),
    "Preocupación: " + una(d.preocupacion),
    "Tamaño: " + una(d.tamano),
    "Plazo: " + una(d.plazo),
    "",
    "Página: " + una(d.pagina),
    "Todos los leads: " + urlHoja,
  ].join("\n");

  // ---- HTML ----
  const fila = (etiqueta, valorHtml) => valorHtml
    ? '<tr><td style="padding:9px 12px 9px 0;color:#7A7A7E;font-size:13px;width:36%;vertical-align:top">' + esc(etiqueta) + '</td><td style="padding:9px 0;color:#141414;font-size:15px;font-weight:600;vertical-align:top">' + valorHtml + "</td></tr>"
    : "";
  const seccion = (titulo, filas) => {
    const c = filas.join("");
    return c ? '<tr><td style="padding:24px 32px 0"><div style="font-size:11px;letter-spacing:1.6px;color:#7A7A7E;font-weight:700">' + titulo + '</div><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:2px solid ' + COLOR + ';margin-top:8px">' + c + "</table></td></tr>" : "";
  };
  const boton = (txt, url, lleno) => '<a href="' + esc(url) + '" style="display:inline-block;padding:13px 24px;border-radius:999px;font-size:15px;font-weight:700;text-decoration:none;margin:0 8px 10px 0;' + (lleno ? "background:" + COLOR + ";color:#0A0F00" : "border:1px solid #C9C9C4;color:#141414") + '">' + esc(txt) + "</a>";

  const botones = (urlWa ? boton("Escribir por WhatsApp", urlWa, true) : "") + (correo ? boton("Enviar correo", "mailto:" + correo + "?subject=" + encodeURIComponent("Tu cotización " + una(d.orden) + " · kodialabs"), false) : "");

  const html = '<!DOCTYPE html><html lang="es"><body style="margin:0;padding:0;background:#ECECEA">'
    + '<div style="display:none;max-height:0;overflow:hidden;opacity:0">' + esc(nombre + " · " + paquete + " · " + totalTxt) + "</div>"
    + '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#ECECEA"><tr><td align="center" style="padding:24px 12px">'
    + '<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background:#FFFFFF;border-radius:18px;overflow:hidden;font-family:Arial,Helvetica,sans-serif">'
    // Cabecera
    + '<tr><td bgcolor="#050505" style="background:#050505;padding:26px 32px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>'
    + '<td><img src="' + esc(LOGO) + '" alt="kodialabs" width="130" style="display:block;border:0;height:auto"></td>'
    + '<td align="right" style="color:#B6B6BA;font-size:11px;letter-spacing:1.4px">NUEVA COTIZACIÓN<br><span style="color:' + COLOR + ';font-size:14px;font-weight:700;letter-spacing:.5px">' + esc(una(d.orden)) + "</span></td>"
    + "</tr></table></td></tr>"
    // Urgencia
    + (urgente ? '<tr><td bgcolor="' + COLOR + '" style="background:' + COLOR + ';padding:11px 32px;color:#0A0F00;font-size:13px;font-weight:700;letter-spacing:.4px">⚡ URGENTE · lo necesita en menos de 2 semanas. Respóndele hoy.</td></tr>' : "")
    // Cliente y total
    + '<tr><td style="padding:28px 32px 0"><div style="font-size:26px;font-weight:700;color:#141414;line-height:1.2">' + esc(nombre) + "</div>"
    + '<div style="font-size:14px;color:#7A7A7E;margin-top:6px">' + esc([empresa, fecha].filter(String).join(" · ")) + "</div></td></tr>"
    + '<tr><td style="padding:20px 32px 0"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="' + COLOR + '" style="background:' + COLOR + ';border-radius:14px"><tr>'
    + '<td style="padding:18px 22px;color:#0A0F00"><div style="font-size:11px;letter-spacing:1.4px;font-weight:700">' + esc(servicio.toUpperCase()) + '</div><div style="font-size:17px;font-weight:700;margin-top:4px">Paquete ' + esc(paquete) + (extra ? " + " + esc(extra) : "") + "</div></td>"
    + '<td align="right" style="padding:18px 22px;color:#0A0F00;font-size:30px;font-weight:700;white-space:nowrap">' + totalTxt + "</td>"
    + "</tr></table></td></tr>"
    // Botones
    + (botones ? '<tr><td style="padding:22px 32px 0">' + botones + "</td></tr>" : "")
    // Detalles
    + seccion("CONTACTO", [
      fila("WhatsApp", esc(una(d.whatsapp))),
      fila("Correo", correo ? '<a href="mailto:' + esc(correo) + '" style="color:#141414">' + esc(correo) + "</a>" : ""),
      fila("Empresa", esc(empresa)),
    ])
    + seccion("COTIZACIÓN", [
      fila("Servicio", esc(servicio)),
      fila("Paquete", esc(paquete)),
      fila("Extra", esc(extra)),
      fila("Ajuste", esc(ajusteTxt)),
      fila("Total", "$" + total + " USD"),
    ])
    + seccion("RESPUESTAS DEL QUIZ", [
      fila("Uso", esc(una(d.uso))),
      fila("Preocupación", esc(una(d.preocupacion))),
      fila("Tamaño", esc(una(d.tamano))),
      fila("Plazo", esc(una(d.plazo))),
    ])
    // Pie
    + '<tr><td style="padding:28px 32px 30px"><a href="' + esc(urlHoja) + '" style="color:#141414;font-size:14px;font-weight:700">Ver todos los leads en la hoja →</a>'
    + '<div style="color:#9A9A9E;font-size:12px;margin-top:14px">Aviso automático de kodialabs' + (una(d.pagina) ? " · " + esc(una(d.pagina)) : "") + "</div></td></tr>"
    + "</table></td></tr></table></body></html>";

  return { asunto: asunto, texto: texto, html: html };
}

// Ejecútala una vez desde el editor (botón Ejecutar) para autorizar el envío de correos y probar el aviso.
function probarCorreo() {
  if (!NOTIFICAR) throw new Error("Escribe primero tu correo en NOTIFICAR, arriba del archivo.");
  avisar({
    fecha: new Date().toISOString(), orden: "KL-PRUEBA", nombre: "Cliente de prueba", whatsapp: "+50500000000", correo: "cliente@ejemplo.com", empresa: "Negocio de prueba",
    servicio: "Personas", paquete: "Mini retrato", extra: "", ajuste: 10, total: 50, urgente: true,
    uso: "Redes o marca personal", preocupacion: "Me da pena posar", tamano: "Solo yo", plazo: "En menos de 2 semanas", pagina: "/diagnostico/personas",
  }, SpreadsheetApp.getActiveSpreadsheet().getUrl());
}

function salida(t) {
  return ContentService.createTextOutput(t);
}
