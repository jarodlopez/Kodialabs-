// Comprobaciones rápidas del sitio ya construido (sin dependencias). Uso: npm test  (hace build y luego esto).
// Revisa lo que más se rompe sin que nadie lo note: páginas que faltan, JSON-LD inválido, scripts con
// errores de sintaxis, textos "undefined", enlaces internos rotos, sitemap y datos del portafolio.
import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import vm from "node:vm";
import { ORDER, S, PT } from "../src/data.js";
import { PROYECTOS_BASE } from "../src/portafolio.js";

const D = "dist";
const fallos = [];
const ok = (c, msg) => { if (!c) fallos.push(msg); };
const leer = (p) => readFileSync(join(D, p), "utf8");
const existe = (url) => {
  const p = url.split(/[?#]/)[0].replace(/^\//, "");
  return existsSync(join(D, p)) || existsSync(join(D, p, "index.html")) || existsSync(join(D, p + ".html"));
};

ok(existsSync(D), "No existe dist/. Ejecuta npm run build.");
if (!fallos.length) {
  const paginas = ["index.html", "404.html", "privacidad/index.html", "terminos/index.html", "diagnostico/index.html", "jarod/index.html", "jarod/portafolio/index.html", "jarod/admin/index.html", ...ORDER.map((s) => `${s}/index.html`)];
  paginas.forEach((p) => ok(existsSync(join(D, p)), `Falta la página ${p}`));

  for (const p of paginas.filter((x) => existsSync(join(D, x)))) {
    const h = leer(p);
    ok(/<title>[^<]{5,}<\/title>/.test(h), `${p}: sin <title>`);
    ok(/<html[^>]*lang="es/.test(h), `${p}: sin lang="es"`);
    ok(!/\bundefined\b|\bNaN\b|\[object /.test(h.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<style[\s\S]*?<\/style>/g, "")), `${p}: aparece "undefined", "NaN" o "[object" en el texto`);
    // JSON-LD válido
    for (const m of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
      try { JSON.parse(m[1]); } catch { fallos.push(`${p}: JSON-LD inválido`); }
    }
    // Scripts en línea sin errores de sintaxis
    for (const m of h.matchAll(/<script(?![^>]*\bsrc=)(?![^>]*type="(?:application\/ld\+json|module)")[^>]*>([\s\S]*?)<\/script>/g)) {
      try { new vm.Script(m[1]); } catch (e) { fallos.push(`${p}: error de sintaxis en un script (${e.message})`); }
    }
    // Enlaces internos
    for (const m of h.matchAll(/\shref="(\/[^"#?]*)/g)) ok(existe(m[1]) || /^\/(ig|in|fb|wa|web|firma|ig-historia|ig-kodia)$/.test(m[1]), `${p}: enlace roto ${m[1]}`);
    for (const m of h.matchAll(/\ssrc="(\/[^"]+)"/g)) ok(existe(m[1]), `${p}: recurso que no existe ${m[1]}`);
  }

  // Páginas que no deben indexarse ni medir
  ["diagnostico/index.html", "jarod/admin/index.html"].forEach((p) => existsSync(join(D, p)) && ok(/noindex/.test(leer(p)), `${p}: debe llevar noindex`));
  if (existsSync(join(D, "jarod/admin/index.html"))) ok(!/googletagmanager|gtag\(/.test(leer("jarod/admin/index.html")), "El admin no debe cargar Analytics");
  if (existsSync(join(D, "jarod/portafolio/index.html"))) ok(/id="portafolio"/.test(leer("jarod/portafolio/index.html")), "/jarod/portafolio sin el componente del portafolio");

  // Sitemap
  if (existsSync(join(D, "sitemap.xml"))) {
    const sm = leer("sitemap.xml");
    ORDER.forEach((s) => ok(sm.includes(`/${s}`), `sitemap sin /${s}`));
    ["/jarod", "/jarod/portafolio"].forEach((u) => ok(sm.includes(`${u}</loc>`), `sitemap sin ${u}`));
    for (const m of sm.matchAll(/<loc>https?:\/\/[^/]+(\/[^<]*)<\/loc>/g)) ok(existe(m[1]), `sitemap apunta a una página que no existe: ${m[1]}`);
  } else fallos.push("Falta sitemap.xml");
  ok(existsSync(join(D, "robots.txt")), "Falta robots.txt");
}

// Datos
for (const s of ORDER) {
  ok(S[s], `ORDER incluye "${s}" pero no existe en S`);
  (S[s]?.pk || []).forEach((p, i) => ok(p.n && (typeof p.p === "number" || p.p === null), `S.${s}.pk[${i}] sin nombre o precio (número, o null = se cotiza)`));
  ok(S[s]?.pk?.some((p) => typeof p.p === "number"), `S.${s}: al menos un paquete debe tener precio (para el "Desde $X")`);
  ok(S[s]?.sc?.length === S[s]?.pk?.length + 1, `S.${s}.sc debe tener una opción por paquete y al final «No lo sé todavía»`);
  ok((PT[s] || []).every((i) => S[s].pk[i]) && PT[s]?.length === S[s]?.pain?.length, `PT.${s} apunta a un paquete que no existe`);
}
for (const p of PROYECTOS_BASE) {
  ok(p.nombre && p.tipo, `Proyecto base sin nombre o tipo: ${p.id}`);
  [p.icono, ...(p.fotos || []).map((f) => f.u)].filter(Boolean).forEach((u) => ok(existsSync(join("public", u)), `Proyecto ${p.id}: falta public${u}`));
}

if (fallos.length) {
  console.error("\n✗ " + fallos.length + " problema(s):\n" + fallos.map((f) => "  - " + f).join("\n") + "\n");
  process.exit(1);
}
console.log("✓ Comprobaciones correctas");
