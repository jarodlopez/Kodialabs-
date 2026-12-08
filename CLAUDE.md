# kodialabs: guía del proyecto

Sitio web de kodialabs (fotografía, video y tecnología, Managua, Nicaragua). Astro 5 en modo estático, sin framework de UI y sin CSS externo. Contenido en español (`lang="es"`, locale `es_NI`). Despliegue: Vercel (https://kodialabs-chi.vercel.app); al hacer push a `main` el sitio se actualizó solo (conexión no verificada en el panel de Vercel).

Comandos: `npm run dev` · `npm run build` (salida en `dist/`) · `npm run preview`. No hay tests ni linter: comprueba con `npm run build`.

## Mapa de archivos

| Archivo | Qué hace |
|---|---|
| `src/data.js` | **Fuente única de contenido**: WhatsApp (`WA`), GA4 (`GA_ID`), `LEAD_URL`, `ORDER`, `S` (segmentos y paquetes), `ADD`, `PT`, `RUSH`, `EARLY`, helper `wa(texto)`. |
| `src/personal.js` | Contenido de la página personal `/jarod` (landing tipo linktree de Jarod): quién es, qué hace, cómo ayuda y enlaces. |
| `src/pages/jarod.astro` | Página `/jarod` (usa `<Base bare>` y su propio `<style>` con alcance de página). Aún no está en el sitemap. |
| `src/seo.js` | `SITE`, `SEO` (título/desc por segmento), JSON-LD: `negocio`, `crumbs()`, `faq()`. |
| `src/layouts/Base.astro` | Layout único: `<head>` (meta, OG, Twitter, canonical, robots, JSON-LD, GA), nav, footer, barra fija, botón de chat, scripts inline y **todo el CSS** (`<style is:global>`). |
| `src/pages/index.astro` | Home: hero, tarjetas de servicios, galería, historia, FAQ (array `FAQ` en el frontmatter), cierre. |
| `src/pages/[seg].astro` | Una página por segmento de `ORDER` (`/empresas`, `/personas`, `/digital`), con paquetes, pasos y JSON-LD de servicio/ofertas. |
| `src/pages/diagnostico/[...seg].astro` | Quiz (`/diagnostico` y `/diagnostico/<seg>`). Es `noindex`. |
| `src/pages/sitemap.xml.js` | Genera `/sitemap.xml` en el build desde `ORDER`, con `lastmod` = fecha del build. |
| `src/quiz.js` | Lógica del quiz: `result()` (recomienda paquete), `pdf()` (jsPDF, import dinámico), formulario de lead, envío a `LEAD_URL`, `initQuiz()`. |
| `docs/` | `LEADS.md` (instalar la hoja de leads) y `leads-apps-script.gs` (código para pegar en Google Apps Script). No se publica. |
| `src/fotos.js` | `foto(nombre)` y `galeria()`: buscan imágenes en `public/` por nombre. |
| `src/components/Ico.astro` | Íconos SVG de "vidrio". Uso: `<Ico name="camera" size="sm" />`. |
| `public/` | Estáticos: `foto-*.jpg`, `logo.png`, `og.jpg` (1200x630), `favicon.svg`, `robots.txt`. |

## Cómo se hacen los cambios habituales

- **Precios, paquetes, textos de servicios**: solo `src/data.js` (objeto `S`, `pk` = paquetes). Las páginas, las tarjetas del home, los "Desde $X", la descripción SEO y el JSON-LD se recalculan solos.
- **Número de WhatsApp / GA / URL de leads**: constantes al inicio de `src/data.js`.
- **Mostrar u ocultar un servicio**: `ORDER` en `data.js`. `bodas` y `eventos` existen en `S` pero están ocultos a propósito (no hay portafolio); al agregarlos a `ORDER` aparecen en nav, home, sitemap y rutas. Si se reactivan, añade su entrada en `SEO` de `seo.js` y su ícono en `ICON` de `index.astro` y en el mapa inline de `Ico` en `[seg].astro` (si no, usa `layers`).
- **Fotos**: se agregan en `public/` con estos nombres exactos (jpg/jpeg/webp/png) y aparecen solas: `foto-hero`, `foto-empresas`, `foto-personas`, `foto-digital`, `foto-galeria-1` … `foto-galeria-6`. Si falta una, ese bloque simplemente no se muestra (la galería "Trabajo reciente" hoy no aparece por eso).
- **Estilos**: todo en `<style is:global>` de `Base.astro`. Variables en `:root` (`--bg`, `--ink`, `--muted`, `--lime`, `--line`, `--display`). Hay un `@media (max-width:700px)` dentro del bloque que oculta el botón principal duplicado del hero en móvil.
  - **Fondo de profundidad**: 2 luces lima muy tenues en los costados (`<i class="lava l1">` y `l2` dentro de `.bg`, fijo), con grano fino (`.bg::after`), movimiento lento de 72–96 s y paralaje al hacer scroll (`lavaS1..2`); parece luz detrás de un cristal esmerilado. Mantenlo sutil: nada de grandes manchas verdes (el cliente rechazó esa versión por poco profesional). Se detiene con `prefers-reduced-motion`.
  - **Home limpio**: se quitaron a propósito el orbe de íconos, la banda "¿No sabes cuál elegir?", el botón "Escríbenos" del nav y los botones de segmentos del nav en el inicio (siguen en las demás páginas). Los llamados fijos son solo la barra inferior y el chat. El bloque "Agencia creativa en Managua, Nicaragua" va dentro de la sección de servicios y el FAQ tiene 5 preguntas. No los vuelvas a añadir sin que el dueño lo pida.
  - **Efectos del home (como /jarod)**: etiquetas de sección lima sólidas (los `h2` de las secciones tras el hero), separadores punteados lima, cuadrícula tenue de fondo en todas las páginas menos `/jarod`, que tiene la suya (`body:not(:has(.pf))::before`), chips de tecnología flotantes en el hero (`.fl`, solo ≥900px y con foto de hero; `drift` se detiene con `prefers-reduced-motion`) y esquinas lima al pasar el cursor por las tarjetas de servicio. Las tres "píldoras" de palabras clave se quitaron a propósito: ahora son enlaces dentro del párrafo "Agencia creativa en Managua" (`.kwp a`), que conserva el enlazado interno SEO. No las vuelvas a convertir en botones.
  - **Glass**: solo en elementos pequeños (botones `.line`, nav de segmentos, campos del formulario, barra fija y burbuja de WhatsApp). Las **tarjetas** (`.tile`, `.card`, `.steps li`, `.pill div`, `.opt`, `.band`) deben conservar su diseño original: fondo con base sólida `var(--bg)` para que el fondo de magma no las tiña. No les añadas `backdrop-filter`.
- **Eslogan y SEO**: el H1 del inicio es el eslogan oficial "Ideas que se convierten en experiencias digitales" (`ESLOGAN` en `seo.js`). Posicionamiento para búsquedas de agencias en Nicaragua: títulos y descripciones con "agencia" y "Nicaragua/Managua" (home en `index.astro`, segmentos en `SEO` de `seo.js` con `title`, `desc` y `anchor`), bloque "Agencia creativa en Managua, Nicaragua" con enlaces internos en el home, FAQ con preguntas buscables (alimenta el JSON-LD), esquemas `negocio` (ProfessionalService con `areaServed` Managua y Nicaragua) y `sitio` (WebSite), `lang="es-NI"`. `GSC` en `data.js` añade la etiqueta de verificación de Google Search Console.
- **SEO por página**: `title` y `desc` se pasan como props a `<Base>`; también `seg`, `sticky`, `noindex` y `schema` (array de objetos JSON-LD). Segmentos: edita `SEO` en `seo.js`.
- **FAQ**: array `FAQ` en `index.astro`; alimenta el HTML y el JSON-LD a la vez.
- **Leads**: tras la última pregunta el quiz pide nombre y WhatsApp (correo y empresa opcionales; `leadView()` y el manejador `submit` en `quiz.js`), y los datos van al mensaje de WhatsApp, al PDF y, si `LEAD_URL` (en `data.js`) tiene valor, a una hoja de Google Sheets vía Apps Script. Código del script en `docs/leads-apps-script.gs` e instalación en `docs/LEADS.md`. Campo trampa `contacto_alt` contra robots. `LEAD_URL` vacío = no se guarda nada. No mandes datos personales a Google Analytics (solo el evento `generate_lead`).
- **Marcas que han confiado en nosotros**: lista `MARCAS` en `data.js` (vacía por defecto: mientras esté vacía, la sección no se muestra). Cada marca: `{ n, logo, url?, color? }`; el archivo del logo va en `public/marcas/` (carpeta que se crea al agregar el primero). Usa PNG o SVG con fondo transparente: por defecto se ven en blanco (`filter: invert`); con `color: true` conservan sus colores. Sección en `index.astro`, estilos `.marcas`. Solo agrega marcas que realmente hayan sido clientes y con su permiso.
- **Tecnología con la que trabajamos**: lista `HERRAMIENTAS` en `data.js` (`{ n, logo }`), logos en `public/tech/` (SVG de Simple Icons, mostrados en blanco; el de Java es el de OpenJDK porque el logo oficial no está disponible). Se muestra como carrusel automático infinito (`.tl-wrap`, `.tl-track`, animación `tlmove` de 22 s, pausa al pasar el cursor; con `prefers-reduced-motion` se ve estático y en varias filas): `index.astro` repite la lista para que el bucle no deje huecos. Solo incluye tecnología que realmente se use.
- **Página personal `/jarod`**: landing de los perfiles de Instagram/LinkedIn de Jarod, que lleva al home (`/`). Es **personal, para dar confianza**: quién es (Quién soy), qué hace (Qué hago), cómo puede ayudar (Cómo puedo ayudarte). No es un CV: no añadas trayectoria laboral ni lista de empleos. No lleva precios, paquetes, "precio cerrado", reconocimientos ni datos de venta de kodialabs (eso vive en el sitio principal; aquí solo hay enlaces a él). Diseño: etiquetas de sección lima sólidas, marco de foto con esquinas lima, separadores punteados y píldoras de habilidades con contorno lima (todas iguales, sin píldoras blancas); su CSS está en el `<style>` de `jarod.astro`. Todo el contenido y los enlaces están en `src/personal.js` (`ENLACES` con `url` vacía no se muestran: ahí se pega LinkedIn e Instagram personal). **Solo datos reales** del CV y del sitio: no inventes porcentajes, clientes, testimonios ni métricas. Foto `public/jarod.jpg` y vista previa `public/og-jarod.jpg` (1200x630). `Base` acepta `bare` (sin nav, pie, barra fija ni chat) e `image`/`imageAlt`. No publiques cédula ni correo. Tiene JSON-LD `Person`. "Herramientas que uso": lista `HERRAMIENTAS` en `personal.js` (`{ n, logo }`, logos en `public/tech/`); Atomchat, Ucontac y AppSheet llevan un ícono genérico (`chat.svg`, `phone.svg`, `app.svg`) y WhatsApp Business reutiliza el de WhatsApp, porque no hay logo oficial disponible: cámbialos si el dueño pasa los suyos.
- **Quiz**: preguntas y puntajes en `data.js` (`WHEN`, `PT`, `ADD`, `RUSH`, `EARLY`, y `uso`/`pain`/`sc` dentro de cada segmento); lógica en `quiz.js`.

## Reglas y cuidados

- Si cambia el dominio, actualiza `SITE` en **cuatro** lugares: `src/layouts/Base.astro`, `src/seo.js`, `src/pages/sitemap.xml.js` y `public/robots.txt`.
- `src/pages/` genera rutas: no dejes ahí archivos que no sean páginas (ya hubo una copia del layout publicada como `/Base`). Los componentes van en `src/components/`, los layouts en `src/layouts/`.
- Mantén el sitio sin dependencias nuevas salvo necesidad (hoy: astro, jspdf, fuentes @fontsource).
- Optimiza las imágenes antes de subirlas a `public/` (apunta a menos de ~300 KB cada una).
- Usa español, tono cercano y precios en USD, como en el resto del sitio.
- No hagas push a `main` ni crees PRs salvo que el dueño lo pida; trabaja en la rama de la sesión.
- `node_modules/`, `dist/` y `.astro/` están en `.gitignore`.
