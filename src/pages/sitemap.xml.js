import { ORDER } from "../data.js";
import { SITE } from "../seo.js";

export function GET() {
  const lastmod = new Date().toISOString().slice(0, 10);
  const urls = [["/", "1.0"], ...ORDER.map((k) => ["/" + k, "0.8"]), ["/portafolio", "0.7"], ["/jarod", "0.6"], ["/jarod/portafolio", "0.6"], ["/terminos", "0.2"], ["/privacidad", "0.2"]];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(([p, pr]) => `  <url><loc>${SITE}${p}</loc><lastmod>${lastmod}</lastmod><priority>${pr}</priority></url>`).join("\n")}
</urlset>
`;
  return new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
