# Portafolio de /jarod: puesta en marcha

El portafolio muestra tus galerías en `/jarod` (sección «Portafolio», que aparece sola cuando hay al menos una galería con fotos) y se administra en **`/jarod/admin`** con tu cuenta de Google.

- **Datos:** colección `portafolio` de Firestore, en el mismo proyecto de Firebase que Kodiashop. Un documento por galería: `nombre`, `desc`, `orden` y `fotos` (`[{ u, t, w, h }]`: URL, nombre, ancho y alto).
- **Fotos:** se comprimen en el navegador (máx. 2000 px, JPG) y se suben a ImgBB desde `api/portafolio-subir.js`.
- **Lectura pública** (sin SDK) en `src/portafolio.js`; **escritura** solo desde `/jarod/admin`.

La configuración web de Firebase está en el código (es pública por diseño). **La clave de ImgBB y tu correo NO están en el repositorio**: van como variables de entorno en Vercel. Haz estos 5 pasos una sola vez.

## 1. Habilitar Google en Firebase

Consola de Firebase → proyecto `kodiashop-5f927` → **Authentication**:

1. *Método de acceso* → activa **Google** (en el código de Kodiashop solo se usa correo y contraseña, así que puede que aún no esté activo).
2. *Configuración* → **Dominios autorizados** → agrega `kodialabs-chi.vercel.app` (y el dominio propio si lo conectas).

## 2. Reglas de Firestore

Firestore → **Reglas**. Dentro de `match /databases/{database}/documents { ... }` **agrega** este bloque (sin borrar las reglas de Kodiashop) y cambia el correo por el tuyo:

```
match /portafolio/{id} {
  allow read: if true;
  allow write: if request.auth != null
               && request.auth.token.email_verified == true
               && request.auth.token.email == 'TU_CORREO@gmail.com';
}
```

Importante: sin esta restricción por correo, cualquiera que inicie sesión con Google podría editar el portafolio. Publica las reglas.

## 3. Variables de entorno en Vercel

Proyecto en Vercel → **Settings → Environment Variables** (Production y Preview) → luego **Redeploy**:

| Variable | Valor |
|---|---|
| `IMGBB_API_KEY` | Tu clave de ImgBB (https://api.imgbb.com). |
| `ADMIN_EMAIL` | Tu correo de Google. Varios, separados por coma. |

> **Rota la clave de ImgBB.** La que usa Kodiashop está escrita en su código (`admin/index.html` e `index.html`) y ese repositorio es público: cualquiera puede subir imágenes con tu cuenta. Crea una clave nueva en ImgBB, úsala aquí y, cuando puedas, cambia Kodiashop para que también suba por una función como `api/portafolio-subir.js`.

## 4. Clave de API de Firebase (si algo falla con 403)

Si el portafolio no carga y la consola del navegador muestra errores 403 de `firestore.googleapis.com`, la clave web de Firebase tiene restricciones de sitio. En Google Cloud Console → **APIs y servicios → Credenciales** → esa clave → *Restricciones de sitios web* → agrega `https://kodialabs-chi.vercel.app/*`.

## 5. Usar el panel

1. Entra a `https://kodialabs-chi.vercel.app/jarod/admin` y toca **Entrar con Google**.
2. **Crear galería** (nombre y descripción opcional).
3. **Subir fotos** (toca o arrastra varias). Cada una se comprime y se sube; verás un aviso por foto.
4. Escribe el **nombre de cada foto** (se ve al abrirla), muévela con ← →, quítala con ✕. Ordena las galerías con ↑ ↓.
5. Los cambios se ven en `/jarod` al recargar.

Notas:
- Borrar una foto o galería la quita de la página, pero el archivo **sigue en ImgBB** (su API gratuita no permite borrar).
- La página muestra las fotos con miniaturas WebP de `wsrv.nl` (como Kodiashop); si falla, usa la URL original.
- Si un clic dice «Esta cuenta no tiene permiso», revisa el paso 2 (reglas) o `ADMIN_EMAIL` del paso 3.
- Formatos: JPG, PNG o WebP. Las fotos HEIC del iPhone deben exportarse a JPG antes (o ajustar la cámara a «Más compatible»).
