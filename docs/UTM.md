# Enlaces con UTM: medir de dónde llegan los clientes

Sin UTM, Google Analytics solo ve el sitio desde donde se hizo clic (`l.instagram.com / referral`, `l.wl.co / referral`, `m.facebook.com / referral`) y no dice qué perfil, publicación o campaña lo trajo. Con UTM aparece como `instagram / bio`, `instagram / historia`, etc.

## Reglas

- Las UTM van **solo en enlaces que están afuera del sitio** (bio, publicaciones, anuncios, firma de correo, estado de WhatsApp). **Nunca** en enlaces internos del sitio: en GA4 una UTM interna reemplaza la fuente real de la sesión.
- Todo en minúsculas, sin espacios ni tildes: `utm_source=instagram`, no `Instagram`.
- Siempre estos tres: `utm_source` (la plataforma), `utm_medium` (el lugar dentro de ella) y `utm_campaign` (el motivo). `utm_content` es opcional, para distinguir dos botones o dos publicaciones.

## Enlaces listos (cámbialos solo si cambia el dominio)

| Dónde lo pegas | Enlace |
|---|---|
| Bio personal de Instagram → tarjeta | `https://kodialabs-chi.vercel.app/jarod/tarjeta?utm_source=instagram&utm_medium=bio&utm_campaign=jarod` |
| Bio de LinkedIn → tarjeta | `https://kodialabs-chi.vercel.app/jarod/tarjeta?utm_source=linkedin&utm_medium=bio&utm_campaign=jarod` |
| Historias de Instagram (sticker de enlace) | `https://kodialabs-chi.vercel.app/jarod?utm_source=instagram&utm_medium=historia&utm_campaign=jarod` |
| Bio de Instagram de kodialabs → inicio | `https://kodialabs-chi.vercel.app/?utm_source=instagram&utm_medium=bio&utm_campaign=kodialabs` |
| Publicación o reel de Instagram | `https://kodialabs-chi.vercel.app/?utm_source=instagram&utm_medium=reel&utm_campaign=kodialabs&utm_content=NOMBRE-DEL-REEL` |
| Facebook (página o publicación) | `https://kodialabs-chi.vercel.app/?utm_source=facebook&utm_medium=post&utm_campaign=kodialabs` |
| Estado o difusión de WhatsApp | `https://kodialabs-chi.vercel.app/?utm_source=whatsapp&utm_medium=estado&utm_campaign=kodialabs` |
| Campaña de Web y sistemas | `https://kodialabs-chi.vercel.app/digital?utm_source=instagram&utm_medium=anuncio&utm_campaign=web-y-sistemas` |
| Firma de correo | `https://kodialabs-chi.vercel.app/?utm_source=correo&utm_medium=firma&utm_campaign=kodialabs` |

## Enlaces cortos automáticos (`vercel.json`)

Para no pegar enlaces largos, `vercel.json` redirige estos atajos a la página correcta con las UTM ya puestas. Pega el atajo en la bio o en el sticker y listo:

| Atajo | Lleva a | Se mide como |
|---|---|---|
| `https://kodialabs-chi.vercel.app/ig` | /jarod/tarjeta | instagram / bio (campaña jarod) |
| `/ig-historia` | /jarod | instagram / historia |
| `/in` | /jarod/tarjeta | linkedin / bio |
| `/tarjeta` | /jarod/tarjeta | sin etiquetas |
| `/qr` | /jarod/tarjeta | qr / tarjeta (es el enlace del código QR: no lo borres) |
| `/ig-kodia` | inicio | instagram / bio (campaña kodialabs) |
| `/fb` | inicio | facebook / post |
| `/wa` | inicio | whatsapp / estado |
| `/firma` | inicio | correo / firma |
| `/web` | /digital | instagram / anuncio (campaña web-y-sistemas) |

Si cambias una UTM, edítala en `vercel.json` y los enlaces ya publicados siguen funcionando. Los redirects son temporales (307) para poder cambiarlos. Para uno nuevo, añade otra entrada en `redirects`.

## Qué hace el sitio con ellas

- Al entrar con UTM, `Base.astro` las guarda en el navegador (`localStorage`, clave `kl_attr`, 30 días) junto con la referencia y la página de entrada. Si llega otra UTM, reemplaza a la anterior.
- Cuando alguien termina el quiz, el lead viaja con seis datos más: fuente, medio, campaña, contenido, referencia y página de entrada (columnas S a X de la hoja de leads; ver `docs/LEADS.md`).
- El evento `generate_lead` de Analytics lleva `fuente` y `campana`. No se envía ningún dato personal.
- Las UTM no viajan dentro de WhatsApp: por eso se guardan junto al lead.

## Dónde mirarlo en Analytics (GA4)

- Informes → Adquisición → Adquisición de tráfico → agrega la dimensión «Fuente/medio de la sesión» o «Campaña de la sesión».
- Para ver qué campaña genera leads: Informes → Interacción → Eventos → `generate_lead` → dimensión «Campaña de la sesión».
- Marca `generate_lead` como **evento clave** (Administrar → Eventos) para verlo en los informes de adquisición.

## Quitar tus propias visitas

El `vercel.com / referral` de tus informes casi seguro eres tú abriendo el sitio desde el panel de Vercel. En GA4: Administrar → Flujos de datos → Configurar ajustes de etiquetas → Definir tráfico interno (tu IP) y activa el filtro de tráfico interno. Mientras tanto, ignora esa fila.

## Eventos que registra el sitio (qué hace la gente)

Todos se ven en GA4 en Informes → Interacción → Eventos, sin datos personales:

| Evento | Qué mide | Datos |
|---|---|---|
| `click_whatsapp` | Clic en cualquier botón de WhatsApp | `ubicacion` (menu, hero, tarjeta_servicio, barra_fija, burbuja_whatsapp, cierre, pie, cotizacion, armador o `plan: Tienda en línea`…) y `pagina` |
| `tarjeta_accion` | Toque en la tarjeta digital `/jarod/tarjeta` | `accion` (compartir, guardar_contacto, portafolio, LinkedIn…) |
| `click_quiz` | Clic para entrar al quiz | `ubicacion`, `pagina` |
| `click_servicio` | Clic en una tarjeta de servicio del inicio | `servicio` |
| `ver_seccion` | Una sección entró en pantalla (una vez por visita) | `seccion`, `pagina` |
| `abrir_pregunta` | Abrió una pregunta frecuente | `pregunta`, `pagina` |
| `quiz_inicio` / `quiz_respuesta` | Primera respuesta y avance del quiz (para ver dónde se sale la gente) | `paso`, `servicio` |
| `generate_lead` | Terminó el quiz y dejó sus datos | `value`, `servicio`, `fuente`, `campana` |
| `armador_base` | Eligió un paquete en «Arma tu proyecto» | `servicio`, `plan` |
| `armador_extra` | Marcó un extra | `servicio`, `extra` |

Para verlos como informe: en GA4 → Administrar → Definiciones personalizadas → Dimensiones personalizadas, crea dimensiones de **ámbito Evento** con los parámetros `ubicacion`, `seccion`, `pagina`, `plan`, `servicio` y `pregunta`. Sin ese paso, GA4 cuenta los eventos pero no deja desglosarlos por esos datos. Marca `click_whatsapp` y `generate_lead` como **eventos clave**.
