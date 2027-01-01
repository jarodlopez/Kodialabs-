// Contacto que se guarda en el teléfono desde /jarod/tarjeta. Sin correo ni cédula (regla del proyecto).
import { WA } from "../data.js";
import { SITE } from "../seo.js";
import { YO, TARJETA, ENLACES } from "../personal.js";
export function GET() {
  const [nombre, apellido] = YO.nombre.split(" ");
  const li = ENLACES.find((e) => e.ico === "linkedin" && e.url);
  const v = ["BEGIN:VCARD", "VERSION:3.0", `N:${apellido};${nombre};;;`, `FN:${YO.nombre}`, "ORG:kodialabs", `TITLE:${TARJETA.rol}`, `TEL;TYPE=CELL:+${WA.split("/").pop()}`, `URL:${SITE}/jarod/tarjeta`, li && `URL:${li.url}`, "ADR;TYPE=WORK:;;;Managua;;;Nicaragua", "END:VCARD"].filter(Boolean);
  return new Response(v.join("\r\n") + "\r\n", { headers: { "Content-Type": "text/vcard; charset=utf-8" } });
}
