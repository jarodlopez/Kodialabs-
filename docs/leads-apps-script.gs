/**
 * kodialabs: recibe los leads del quiz y los guarda en esta hoja de cálculo.
 * Instalación paso a paso: docs/LEADS.md
 */
const HOJA = "Leads";
const NOTIFICAR = ""; // Opcional: tu correo para recibir un aviso por cada lead nuevo.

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

    if (NOTIFICAR) {
      MailApp.sendEmail(NOTIFICAR, "Nuevo lead kodialabs: " + d.nombre,
        [d.nombre, d.whatsapp, d.correo, d.empresa, d.servicio + " · " + d.paquete + " · $" + d.total, "Orden " + d.orden].filter(String).join("\n"));
    }
    return salida("ok");
  } catch (err) {
    return salida("error: " + err);
  } finally {
    lock.releaseLock();
  }
}

function salida(t) {
  return ContentService.createTextOutput(t);
}
