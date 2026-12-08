# Portafolio de /jarod

En `/jarod` aparece una vista corta (una fila con lo mejor de tus galerías y el botón «Ver portafolio completo», solo cuando hay fotos). Todas las galerías están en **`/jarod/portafolio`**, y se administran en **`/jarod/admin`**.

No hay nada que configurar: usa lo que ya tiene Kodiashop.

- **Entrar:** con el correo y la contraseña de Firebase de Kodiashop (la misma cuenta del panel de Kodiashop).
- **Datos:** el campo `portafolio` del documento `settings/store` de Firestore (el mismo documento que ya guarda el panel de Kodiashop, con sus mismos permisos): `[{ id, nombre, desc, fotos: [{ u, t, w, h }] }]`. El orden del arreglo es el orden en la página.
- **Fotos:** se comprimen en el navegador (máx. 1600 px, JPG calidad 80%, hasta 1,5 MB) y se suben a ImgBB (cuenta gratuita de Kodiashop). La clave de ImgBB está en `src/portafolio.js`, a propósito, porque es el plan gratuito.
- **Lectura pública** en `src/portafolio.js` (por REST, sin SDK).

## Usar el panel

1. Entra a `https://kodialabs-chi.vercel.app/jarod/admin` con tu correo y contraseña.
2. **Crear galería** (nombre y descripción opcional).
3. **Subir fotos** (toca o arrastra varias). Verás un aviso por cada foto.
4. Escribe el **nombre de cada foto** (se ve al abrirla), muévela con ← →, quítala con ✕. Ordena las galerías con ↑ ↓.
5. Los cambios se ven en `/jarod` al recargar.

## Notas

- Borrar una foto o galería la quita de la página, pero el archivo **sigue en ImgBB** (su API gratuita no permite borrar).
- Se muestran miniaturas WebP de `wsrv.nl` (como en Kodiashop); si falla, usa la URL original.
- Si al guardar dice «Esta cuenta no tiene permiso», la cuenta con la que entraste no puede escribir en `settings/store`. Entra con la cuenta administradora de Kodiashop.
- Si el portafolio público no carga y la consola muestra 403 de `firestore.googleapis.com`, la clave web de Firebase tiene restricciones de sitio: en Google Cloud Console → Credenciales → esa clave → *Restricciones de sitios web* → agrega `https://kodialabs-chi.vercel.app/*`.
- Formatos: JPG, PNG o WebP. Las fotos HEIC del iPhone deben exportarse a JPG antes (o ajustar la cámara a «Más compatible»).
- La clave de ImgBB queda visible en el código del sitio (cualquiera podría usarla para subir imágenes a tu cuenta gratuita). Es una decisión del dueño por ser el plan gratuito; si algún día hay abuso, se rota la clave.
