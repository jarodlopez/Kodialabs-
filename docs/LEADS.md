# Leads del quiz → Google Sheets

Al terminar el quiz, el cliente deja nombre y WhatsApp (correo y empresa son opcionales) y recibe su cotización. Si `LEAD_URL` está configurado, cada cotización se guarda como una fila en una hoja de Google con todas las respuestas del quiz.

## Instalación (una sola vez, 5 minutos)

1. Crea una hoja nueva en Google Sheets (por ejemplo "Leads kodialabs").
2. Menú **Extensiones → Apps Script**. Borra el código de ejemplo y pega todo el contenido de `docs/leads-apps-script.gs`. Guarda.
3. (Opcional) En la línea `NOTIFICAR`, escribe tu correo para recibir un aviso por cada lead. Google te pedirá un permiso extra para enviar correos.
4. **Implementar → Nueva implementación → Tipo: Aplicación web.**
   - Ejecutar como: **Yo**
   - Quién tiene acceso: **Cualquier persona**
   - Autoriza los permisos que pida Google y copia la **URL de la aplicación web** (termina en `/exec`).
5. En `src/data.js`, pega esa URL en `LEAD_URL` y súbelo a `main`.

## Probar

Con la URL en `LEAD_URL`, haz el quiz en el sitio hasta el final: debe aparecer una fila nueva en la pestaña `Leads` (se crea sola con sus encabezados). También puedes probarla desde una terminal:

```
curl -L -X POST "URL_/exec" -d '{"orden":"KL-PRUEBA","nombre":"Prueba","whatsapp":"+50500000000","fecha":"2026-01-01T00:00:00Z","total":0}'
```

## Columnas

Fecha · Orden · Estado (siempre "Nuevo"; cámbialo a mano: Contactado, Cerrado…) · Nombre · WhatsApp · Correo · Empresa · Servicio · Uso · Preocupación · Tamaño · Plazo · Paquete · Extra · Ajuste USD · Total USD · Página · Notas (seguimiento).

## Cosas a tener en cuenta

- Si cambias el script, hay que **volver a implementar** (Implementar → Administrar implementaciones → editar → Nueva versión). La URL se mantiene.
- La URL es pública (así funciona un sitio estático). El formulario tiene un campo trampa contra robots y el script ignora envíos incompletos y duplicados, pero no es una defensa total contra spam.
- Cada cotización nueva genera su propio número de orden: si una persona repite el quiz, aparecerán varias filas con el mismo WhatsApp.
- Los datos son personales (nombre, teléfono, correo): mantén la hoja privada y compártela solo con quien dé seguimiento.
- Si `LEAD_URL` está vacío el formulario se muestra igual, pero nada se guarda: el nombre solo viaja en el mensaje de WhatsApp y en el PDF.
- Google Analytics recibe un evento `generate_lead` (con valor y servicio, sin datos personales) cada vez que se genera una cotización.
