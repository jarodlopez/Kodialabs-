/**
 * kodialabs: recibe los leads del quiz y los guarda en esta hoja de cálculo.
 * Instalación paso a paso: docs/LEADS.md
 */
const HOJA = "Leads";
// Correo que recibe el aviso de cada nueva cotización. Escríbelo entre las comillas.
// Para varios, sepáralos con coma: "uno@correo.com,otro@correo.com". Vacío = no se envía aviso.
const NOTIFICAR = "";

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
    const una = (t) => String(t == null ? "" : t).replace(/[\r\n]+/g, " ");
    const tel = una(d.whatsapp).replace(/\D/g, "");
    const cuerpo = [
      "Nueva cotización generada en el sitio.",
      "",
      "CLIENTE",
      "Nombre: " + una(d.nombre),
      "WhatsApp: " + una(d.whatsapp) + (tel ? "  →  https://wa.me/" + tel : ""),
      "Correo: " + (una(d.correo) || "(no indicó)"),
      "Empresa: " + (una(d.empresa) || "(no indicó)"),
      "",
      "COTIZACIÓN " + una(d.orden),
      "Servicio: " + una(d.servicio),
      "Paquete: " + una(d.paquete) + (d.extra ? " + " + una(d.extra) : ""),
      "Ajuste: " + (Number(d.ajuste) || 0) + " USD",
      "Total: $" + (Number(d.total) || 0) + " USD",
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
    const opciones = { name: "kodialabs · leads" };
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(d.correo || ""))) opciones.replyTo = String(d.correo); // al responder, escribes al cliente
    MailApp.sendEmail(NOTIFICAR, "Nueva cotización: " + una(d.nombre) + " · $" + (Number(d.total) || 0) + " · " + una(d.servicio), cuerpo, opciones);
  } catch (err) {
    console.error("No se pudo enviar el aviso: " + err);
  }
}

// Ejecútala una vez desde el editor (botón Ejecutar) para autorizar el envío de correos y probar el aviso.
function probarCorreo() {
  if (!NOTIFICAR) throw new Error("Escribe primero tu correo en NOTIFICAR, arriba del archivo.");
  avisar({ orden: "KL-PRUEBA", nombre: "Cliente de prueba", whatsapp: "+50500000000", correo: "", empresa: "", servicio: "Personas", paquete: "Mini retrato", extra: "", ajuste: 0, total: 40, uso: "Prueba", preocupacion: "Prueba", tamano: "Prueba", plazo: "Prueba", pagina: "/prueba" }, SpreadsheetApp.getActiveSpreadsheet().getUrl());
}

function salida(t) {
  return ContentService.createTextOutput(t);
}
