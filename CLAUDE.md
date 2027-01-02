# kodialabs: guía del proyecto

Sitio de kodialabs (foto, video y tecnología, Managua, Nicaragua). Astro 5 estático, sin framework de UI ni CSS externo. Español (`lang="es"`, `es_NI`), tono cercano, precios en USD. Despliegue: Vercel (https://kodialabs-chi.vercel.app), se actualiza al hacer push a `main`.

Comandos: `npm run dev` · `npm run build` · `npm run preview` · **`npm test`** (build + `scripts/check.mjs`; corre antes de subir a `main`). No hay linter.

## Mapa

- `src/data.js`: **fuente única de contenido** (`WA`, `GA_ID`, `GSC`, `LEAD_URL`, `ORDER`, `S` segmentos/paquetes, `PRECIO()`, `ADD`, `PT`, `RUSH`, `EARLY`, `MARCAS`, `TESTIMONIOS`, `COMBOS`, `wa()`). Precios, paquetes y textos se cambian solo aquí; páginas, "Desde $X", SEO y JSON-LD se recalculan.
- `src/seo.js` (`SITE`, `SEO`, `ESLOGAN`, JSON-LD), `src/personal.js` (contenido de `/jarod`), `src/portafolio.js` (Firestore, `PROYECTOS_BASE`), `src/quiz.js`, `src/fotos.js`.
- `src/layouts/Base.astro`: layout único (head, nav, pie, bloque del fundador, barra fija, chat). Props: `title`, `desc`, `seg`, `sticky`, `noindex`, `schema`, `bare`, `image`/`imageAlt`.
- `src/pages/`: `index`, `[seg]` (`ORDER`), `portafolio` (marca kodialabs), `404`, `privacidad` (describe los datos reales que se guardan: actualízala si eso cambia), `terminos` (solo lo que el sitio ya promete o piden las leyes 842, 312 y 787, sin políticas inventadas, en tono jurídico y desde los derechos de kodialabs, sin remitir a DIPRODEC; debe coincidir con `data.js`, las FAQ y el PDF; ambas usan `layouts/Legal.astro`), `diagnostico/[...seg]` (quiz, noindex), `jarod`, `jarod/portafolio`, `jarod/tarjeta` (tarjeta digital tipo linktree, noindex; panel claro a propósito; textos en `TARJETA` de `personal.js`; contacto en `jarod.vcf.js`; **sin QR en la página**, lo quitó el dueño; `public/tarjeta/qr.svg` y `fondo-qr.jpg` son para su uso y apuntan a `/qr`), `jarod/admin`, `sitemap.xml.js`. **Solo páginas** aquí (componentes en `components/`, layouts en `layouts/`).
- `src/styles/`: `base.css` (global), `portafolio.css` (`.pt-`), `admin.css`. `src/scripts/`: `attr`, `track`, `rv`, `rv-init`, `wa`, `faq` (en línea desde `Base` con `?raw`), `portafolio-ui.js` y `armador.js` (los empaqueta Astro), `admin.js` (en línea, config en `window.__ADM`).
- `public/`: `foto-*.jpg` o `.webp` (`foto-hero.webp` + `foto-hero-m.webp` para celular, `-empresas`, `-personas`, `-digital` (ilustraciones de las tarjetas del inicio), `-trabajo-empresas|personas|digital` (portada de cada servicio: trabajo real, mínimo 1200 px de ancho; si falta se usa la ilustración. Hoy falta `-trabajo-personas`), `-galeria-1…6`; si falta una, ese bloque no se muestra), `jarod.jpg` y `jarod-m.webp` (miniatura del pie: cambia las dos), `og*.jpg` (1200x630), `proyectos/`, `tech/`, `marcas/`. Imágenes <~300 KB.
- `docs/`: `LEADS.md`, `leads-apps-script.gs`, `UTM.md` (UTM, eventos de Analytics), `PORTAFOLIO.md`. No se publican.

## Decisiones del dueño (no revertir sin que lo pida)

- **Home limpio**: sin orbe de íconos, sin banda "¿No sabes cuál elegir?", sin botón "Escríbenos" ni botones de segmentos en el nav del inicio. Llamados fijos: solo barra inferior y chat. FAQ de 5 preguntas. Las palabras clave son enlaces dentro del párrafo "Agencia creativa en Managua" (`.kwp a`), no botones.
- **Fondo**: 2 luces lima muy tenues (`.lava`) con grano; nada de manchas verdes grandes (se rechazó). Cuadrícula tenue en todas las páginas menos `/jarod` (que tiene la suya). Respeta `prefers-reduced-motion`.
- **Glass solo en elementos pequeños** (botones `.line`, nav de segmentos, campos, barra fija, burbuja). Las **tarjetas** (`.tile`, `.card`, `.steps li`, `.pill div`, `.opt`, `.band`) mantienen base sólida `var(--bg)`: sin `backdrop-filter`. Excepción pedida por el dueño: las preguntas frecuentes (`.faq details`) sí llevan glass con brillo lima y apertura animada (`scripts/faq.js`).
- **Bloque del fundador** (`.fund`, antes del pie, no en `/jarod`): foto `jarod.jpg`, «Jarod López», «Fundador de kodialabs», debajo «Estratega digital», enlazado a `/jarod`. Sin más texto.
- **Eslogan**: H1 del inicio = "Ideas que se convierten en experiencias digitales". SEO de agencia: "agencia" + "Nicaragua/Managua" en títulos y descripciones.
- **`bodas` y `eventos`** existen en `S` pero están fuera de `ORDER` (no hay portafolio). Si se reactivan: entrada en `SEO`, ícono en `ICON` de `index.astro` y en el mapa de `Ico` en `[seg].astro`.
- **Web y sistemas (`digital`)**: **sin membresía** (decisión del dueño), pago único, precios «desde» aprobados en dic. 2026: Página $170, Sitio $320, Tienda $550 (destacada), Sistema $900. Página, sitio y tienda incluyen dominio .com y hosting del primer año; renovar cuesta hasta $60 al año. `p: null` = "Te cotizamos" (solo asistente con IA y mantenimiento). **No inventes precios.** **No se promete aumentar visitas ni ventas.** Pagos en línea aún no. `planesOcultos` oculto a propósito.
- **Precios de fotos** (dic. 2026): empresas 85/195/390 + Contenido mensual $180 al mes (`mes: 1`, mínimo 3 meses; no es web); personas 45/75/140. Quince años **no** tiene paquete propio (decisión del dueño): es un evento más dentro de Personas, solo la sesión previa, sin cubrir la fiesta. **Combos** foto + web en `COMBOS`.
- **Quiz**: los extras se sugieren **sin marcar**, nunca se suman solos. El 10% por reserva anticipada se informa, no se resta. `npm test` lo comprueba.
- **Páginas de servicio**: el portafolio va antes de los precios.
- **«Arma tu proyecto / tu sesión»** (`Armador.astro` + `scripts/armador.js`): paquetes + extras que se tocan → lista por WhatsApp. Extras: `S.digital.extras` en web, `ADD` en fotos.
- **Tarjetas de servicios del inicio**: con la ilustración oscura (`tile-*`), **sin fotos reales** (se probó y se rechazó: "se ve desordenado").
- **Textos para gente común**: nada de landing, embudo, SEO, hosting, CRM, lifestyle u outfit sin explicar. El botón principal siempre dice "Cotizar gratis".
- **El detalle del agente virtual (proveedor, costo) no va en la web ni en el repo** (es público).
- **`MARCAS`**: solo clientes reales y con permiso. `hizo` = qué se hizo para esa marca. **`TESTIMONIOS`**: solo reales y con permiso; vacío = no se muestra. Las herramientas solo van en `/jarod` (`personal.js`).

## `/jarod` (página personal)

Página personal (las bios de Instagram y LinkedIn, `/ig` y `/in`, abren `/jarod/tarjeta`; en la tarjeta mandan los botones de contacto). Es personal y para dar confianza: Quién soy, Qué hago, Cómo puedo ayudarte. No es un CV (sin trayectoria ni empleos). Sin precios, paquetes, reconocimientos ni datos de venta. **Solo datos reales**: no inventes porcentajes, clientes, testimonios ni métricas. No publiques cédula ni correo. `ENLACES` con `url` vacía no se muestran. Logos genéricos (`chat.svg`, `phone.svg`, `app.svg`) donde no hay oficial. Estilos en el `<style>` de `jarod.astro` (etiquetas lima, esquinas lima en la foto, píldoras con contorno lima).

## Portafolio

- Datos en Firestore `settings/store` (proyecto de Kodiashop): `portafolio` (galerías `{id,nombre,desc,cat,seg[],inicio,fotos[{u,m,t,w,h}]}`) y `proyectos` (`{id,nombre,tipo,resumen,url,tools,reto,hice,resultado,dest,seg,icono,fotos}`), leídos por REST en `portafolio.js`. Cada foto: `u` (grande) y `m` (mediana de ImgBB, para carruseles); se pide directo a ImgBB (`wsrv.nl` se quitó: daba 404 en algunas). Se muestran `PROYECTOS_BASE` mientras no haya proyectos en Firestore.
- `Portafolio.astro`: **vista** (en `/jarod` y home: fila de webs arriba + fila de fotos abajo, cada una con su etiqueta y giro opuesto) y **completo** (`/jarod/portafolio`: fotos primero, webs plegadas bajo botón, filtros por categoría/tipo). Por segmento: `<Portafolio seg=… voz="nosotros" />` en `[seg].astro`; en la home sin `seg`. Sin datos no se muestra. Solo trabajo real: nada de fotos de ejemplo.
- `inicio:false` en una galería la saca del carrusel de `/jarod` y la home (sigue en el completo y en su segmento).
- **Admin** `/jarod/admin`: noindex, sin Analytics, login con correo y contraseña de Firebase (no Google). Tarjetas cerradas por defecto, 24 fotos con «Ver más». La clave de ImgBB va en `portafolio.js` (decisión del dueño: sin funciones de servidor, variables de entorno ni reglas nuevas de Firestore; **no la imprimas**). Los scripts de Firebase llevan `is:inline`. Guía: `docs/PORTAFOLIO.md`.

## Leads y analítica

Quiz → nombre y WhatsApp (correo/empresa opcionales) → mensaje de WhatsApp, PDF y, si `LEAD_URL` tiene valor, hoja de Google Sheets (Apps Script, `docs/LEADS.md`). Campo trampa `contacto_alt`. **No mandes datos personales a Google Analytics** (solo `generate_lead`). UTM: solo en enlaces externos, nunca internos; atajos en `vercel.json` (`/ig`, `/in`, `/fb`, `/wa`, `/firma`, `/web`…). Eventos y guía en `docs/UTM.md`.

## Reglas

- Si cambia el dominio, actualiza `SITE` en `seo.js` y `public/robots.txt` (y `LOGO` en `docs/leads-apps-script.gs`).
- Sin dependencias nuevas salvo necesidad (hoy: astro, jspdf, @fontsource).
- **No hagas push a `main` ni crees PRs salvo que el dueño lo pida**; trabaja en la rama de la sesión.
- Para ahorrar tokens: no leas archivos enteros si basta una búsqueda, evita capturas salvo que se necesite ver el diseño y no pegues salidas largas.
