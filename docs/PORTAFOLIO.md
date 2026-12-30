# Portafolio de /jarod

El portafolio tiene dos tipos de contenido, ambos administrados en **`/jarod/admin`**:

- **Proyectos** (webs, tiendas, sistemas, estrategias): tarjetas con portada y una ficha (Reto, Lo que hice, Resultado, herramientas y enlace). Campo `proyectos` del documento.
- **Galerías de fotos**: filas de fotos que se desplazan solas. Campo `portafolio` del documento.

En `/jarod` aparece una vista corta: hasta 3 proyectos **destacados** (los marcados «Mostrar en /jarod»; si no marcas ninguno, los primeros 3), una fila con fotos de las galerías y el botón «Ver portafolio completo». Todo está en **`/jarod/portafolio`**, con filtros por tipo. El mismo contenido, con la marca kodialabs, está en **`/portafolio`** (ahí llevan la home y las páginas de servicio).

No hay nada que configurar: usa lo que ya tiene Kodiashop.

- **Entrar:** con el correo y la contraseña de Firebase de Kodiashop (la misma cuenta del panel de Kodiashop).
- **Datos:** el campo `portafolio` del documento `settings/store` de Firestore (el mismo documento que ya guarda el panel de Kodiashop, con sus mismos permisos): `[{ id, nombre, desc, fotos: [{ u, t, w, h }] }]`. El orden del arreglo es el orden en la página.
- **Fotos:** se comprimen en el navegador (máx. 1600 px, JPG calidad 80%, hasta 1,5 MB) y se suben a ImgBB (cuenta gratuita de Kodiashop). La clave de ImgBB está en `src/portafolio.js`, a propósito, porque es el plan gratuito.
- **Lectura pública** en `src/portafolio.js` (por REST, sin SDK).

## En qué páginas aparece (segmento)

Cada galería y cada proyecto tiene las casillas **Aparece en**: Empresas, Personas, Web y sistemas. Lo marcado se muestra como una fila corta en esa página de servicio (con un botón a `/jarod/portafolio` ya filtrado). Lo que no marques solo se ve en `/jarod`, en la home y en el portafolio completo. Si una página no tiene nada marcado, no muestra portafolio.

## Categorías de galerías

Cada galería tiene un campo opcional **Categoría** (Empresas, Eventos, Quince años…; elige una sugerida o escribe otra). Si hay 2 o más categorías distintas, `/jarod/portafolio` muestra botones para filtrar las galerías.

## Proyectos

`proyectos: [{ id, nombre, tipo, resumen, url, tools: [texto], reto, hice: [texto], resultado, dest, fotos: [{ u, t, w, h }] }]`. La primera imagen es la portada; las demás son capturas dentro de la ficha. El filtro por tipo aparece solo si hay 2 o más tipos distintos. En «Resultado» pon solo datos reales.

Mientras no guardes ningún proyecto en el panel, el sitio muestra 3 incluidos en el código (Kura Studio, Kodiashop y kodialabs, en `src/portafolio.js`, con portadas en `public/proyectos/`). Al guardar el primero desde el panel, mandan los del panel: si quieres conservar esos 3, créalos también ahí.

## Usar el panel

1. Entra a `https://kodialabs-chi.vercel.app/jarod/admin` con tu correo y contraseña.
1b. **Proyectos:** «Nuevo proyecto» (nombre y tipo), llena los campos (se guardan al salir de cada uno), sube capturas, ordénalas con ← → y marca «Mostrar en /jarod» (máx. 3). Para las capturas de una web, sube la imagen de la página tal cual.
2. **Crear galería** (nombre y descripción opcional).
3. **Subir fotos** (toca o arrastra varias). Verás un aviso por cada foto.
4. Escribe el **nombre de cada foto** (se ve al abrirla), muévela con ← →, quítala con ✕. Ordena las galerías con ↑ ↓.
5. Los cambios se ven en `/jarod` al recargar.

## Notas

- Borrar una foto o galería la quita de la página, pero el archivo **sigue en ImgBB** (su API gratuita no permite borrar).
- En los carruseles se usa la versión mediana de ImgBB (`m`) y al abrir una foto, la grande (`u`). Las fotos subidas antes de este cambio solo tienen la mediana (640 px): para verlas nítidas en grande hay que volver a subirlas.
- Si al guardar dice «Esta cuenta no tiene permiso», la cuenta con la que entraste no puede escribir en `settings/store`. Entra con la cuenta administradora de Kodiashop.
- Si el portafolio público no carga y la consola muestra 403 de `firestore.googleapis.com`, la clave web de Firebase tiene restricciones de sitio: en Google Cloud Console → Credenciales → esa clave → *Restricciones de sitios web* → agrega `https://kodialabs-chi.vercel.app/*`.
- Formatos: JPG, PNG o WebP. Las fotos HEIC del iPhone deben exportarse a JPG antes (o ajustar la cámara a «Más compatible»).
- La clave de ImgBB queda visible en el código del sitio (cualquiera podría usarla para subir imágenes a tu cuenta gratuita). Es una decisión del dueño por ser el plan gratuito; si algún día hay abuso, se rota la clave.
