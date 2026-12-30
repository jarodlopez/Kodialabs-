// EDITA AQUÍ: número de WhatsApp (solo dígitos con código de país), precios y paquetes.
export const WA = "https://wa.me/50584016969";
// Opcional: URL que recibe cada cotización completada (Zapier, Make, Google Apps Script, etc.)
export const LEAD_URL = "https://script.google.com/macros/s/AKfycbz8IQnRUSPS9miPjRbIma4LDziv4bLSUW8cJaDpL0VEsdjcwo-YW0blOyXsJo9iaFRRiA/exec";
// Google Analytics 4: pega aquí tu ID de medición (empieza con G-). Vacío = sin analítica.
export const GA_ID = "G-R4MDJBR5F5";
// Google Search Console: pega aquí el código del método "Etiqueta HTML" (solo el valor de content). Vacío = sin verificación.
export const GSC = "";
export const WHEN = ["En menos de 2 semanas", "En 1 a 2 meses", "Más adelante", "Solo estoy cotizando"];
// Bodas y eventos ocultos por ahora (sin portafolio, trabajas solo). Para reactivarlos: ["empresas", "personas", "bodas", "eventos", "digital"]
export const ORDER = ["empresas", "personas", "digital"];
// Ajustes automáticos de precio en la cotización
export const RUSH = { pct: 0.15, min: 10 };      // reserva en menos de 2 semanas: +15%, mínimo $10
// Reserva anticipada: -10% en paquetes de $100 o más, solo si el cliente paga el 50% con `dias` de anticipación. El quiz lo informa, no lo resta.
export const EARLY = { pct: 0.10, minPrice: 100, dias: 30 };
// Marcas que han confiado en kodialabs. La sección "Algunas marcas que han confiado en nosotros" solo aparece si hay al menos una.
// Cada marca: { n: "Nombre", logo: "archivo.svg" (guárdalo en public/marcas/), url: "https://..." (opcional), color: true (opcional: conserva los colores del logo), hizo: "Tienda en línea" (opcional: qué hicimos, solo datos reales), alto: 68 (opcional: alto en px, útil para logos cuadrados) }
// Por defecto los logos se muestran en blanco, como un muro de marcas sobre fondo oscuro.
export const MARCAS = [
  { n: "Smoosh", logo: "smoosh.png" },
  { n: "Kura Studio", logo: "kura-studio.png", alto: 68, hizo: "Tienda en línea" },
  { n: "Akalia Concept Store", logo: "akalia.png", alto: 56 },
];
// Testimonios reales y con permiso del cliente: { t: "Lo que dijo", n: "Nombre", c: "Negocio o cargo" (opcional) }. Vacío = la sección no aparece.
export const TESTIMONIOS = [];
// Combos de foto y web: de = [servicio, posición del paquete en pk], p = precio del combo. «Por separado» se calcula solo.
export const COMBOS = [
  { n: "Lanza tu negocio", para: "Tu página y las fotos para llenarla, listas para compartir.", de: [["digital", 0], ["empresas", 0]], p: 230 },
  { n: "Tienda lista para vender", para: "Tu tienda en línea con fotos y un video hechos para tus productos.", de: [["digital", 2], ["empresas", 1]], p: 690 },
];
// Texto del precio de un paquete. p: null = sin precio publicado: se cotiza (al poner un número, se muestra y se suma solo).
export const COTIZAR = "Te cotizamos";
export const PRECIO = (x) => (x.p == null ? COTIZAR : x.r || `$${x.p}`);
export const wa = (t) => WA + "?text=" + encodeURIComponent(t);

// Cada servicio: q = cómo se lee en el quiz, h = título, k = qué es y dónde (va arriba del título, ayuda en Google), lead = resumen.
// pk = paquetes: n nombre, p precio, r texto del precio, u duración o tipo de pago, para = para quién es, items = qué incluye,
//      extra = qué suma sobre el paquete anterior, mes = 1 si se paga cada mes (sin extras ni ajustes), feat = destacado, btn = texto del botón.
// Escribe para alguien que no sabe de tecnología ni de fotografía: nada de "embudo", "SEO", "lifestyle" o "landing" sin explicar.
export const S = {
  empresas: {
    label: "Empresas", tile: "t0", short: "Fotos y video de tus productos, tu equipo y tu negocio.",
    q: "Fotos o video para mi negocio",
    k: "Fotografía y video para empresas en Managua",
    h: "Imagen que vende.",
    lead: "Fotos y videos de tus productos, tu local o tu equipo. Te los entregamos listos para publicar en tus redes, tu página o tu publicidad.",
    uso: ["Catálogo o tienda en línea", "Redes sociales", "Una campaña de publicidad", "Mostrar a mi equipo o mi local"],
    pain: [
      ["Mis fotos no se ven profesionales", "Fondo limpio, retoque y un mismo estilo en todas tus fotos."],
      ["No tengo tiempo para coordinar", "Nosotros planeamos y dirigimos la sesión por ti."],
      ["Me han entregado tarde antes", "Fecha de entrega acordada por escrito antes de empezar."],
      ["No sé qué fotos necesito", "Te armamos la lista de fotos según lo que quieres lograr."]
    ],
    sc: ["Pocos productos o una persona", "Un catálogo o varias personas", "Una campaña completa", "Fotos y videos todos los meses", "No lo sé todavía"],
    pk: [
      { n: "Básico", p: 85, u: "1 hora", para: "Para pocos productos o una persona.", items: ["10 fotos retocadas", "Fondo limpio", "Permiso para usarlas en tus redes y tu página", "Entrega en 3 días"] },
      { n: "Marca", p: 195, u: "2 a 3 horas", feat: 1, para: "Para un catálogo o para llenar tus redes.", extra: ["20 fotos en total", "Planeamos contigo qué fotos tomar", "Fotos de tu producto en un ambiente real", "1 video corto para redes (reel)", "Entrega en 5 días"] },
      { n: "Campaña", p: 390, u: "medio día", para: "Para un lanzamiento o una temporada importante.", extra: ["35 fotos en total", "3 videos cortos para redes (reels)", "Te ayudamos con la idea de la campaña", "1 ronda de cambios en los videos", "Entrega prioritaria"] },
      { n: "Contenido mensual", p: 180, mes: 1, u: "al mes, mínimo 3 meses", para: "Fotos y videos nuevos cada mes para tus redes. Tú los publicas: no incluye manejar tus cuentas.", items: ["1 sesión de 2 horas cada mes", "12 fotos retocadas al mes", "2 videos cortos al mes (reels)", "Permiso para usarlas en tus redes y tu página"] }
    ],
    faqs: [
      ["¿Cuánto cuesta una sesión de fotos para mi negocio en Managua?", "Desde $85: una hora de sesión y 10 fotos retocadas. El paquete Marca cuesta $195 y Campaña $390. Si publicas todo el año, Contenido mensual cuesta $180 al mes. Es el precio completo, sin cobros sorpresa."],
      ["¿Puedo usar las fotos en mi publicidad?", "Sí. Todos los paquetes incluyen permiso de uso comercial para tus redes y tu página web."],
      ["¿Y si no sé qué fotos necesito?", "Nos cuentas qué vendes y qué quieres lograr, y te armamos la lista. Viene incluida desde el paquete Marca y la puedes sumar al Básico."],
      ["¿Cómo reservo y cómo pago?", "Reservas tu fecha con el 50% y pagas el resto el día de la sesión. Puedes pagar en dólares o en córdobas al tipo de cambio oficial del día."],
      ["¿Y si llueve, cambio la fecha o quiero más fotos?", "Puedes cambiar la fecha una vez sin costo si nos avisas 48 horas antes. Si llueve y la sesión es al aire libre, buscamos otra fecha contigo. Cada foto adicional cuesta $6."],
      ["¿Llegan a mi local?", "Sí, trabajamos en Managua. Si es fuera de la ciudad, el transporte se cotiza aparte."]
    ]
  },
  personas: {
    label: "Personas", tile: "t1", short: "Retratos, familia, quince años y marca personal.",
    q: "Fotos para mí o para mi familia",
    k: "Sesiones de fotos y retratos en Managua",
    h: "Tu mejor versión.",
    lead: "Fotos naturales para ti, tu familia o tu marca personal. Te guiamos en cada pose: no necesitas experiencia frente a la cámara.",
    uso: ["Mis redes o mi marca personal", "Mi familia", "Un cumpleaños o aniversario", "Mis quince años", "Un regalo"],
    pain: [
      ["Me da pena posar", "Te guiamos pose por pose, sin que tengas que saber."],
      ["No me gusto en las fotos", "Luz, ángulos y retoque natural que te favorecen."],
      ["No sé qué ponerme", "Te ayudamos a elegir tu ropa antes de la sesión."],
      ["No sé dónde hacerlo", "Te proponemos lugares según tu estilo."]
    ],
    sc: ["Solo yo", "Varias personas o varios cambios de ropa", "Algo completo, con video", "Una sesión de quince años", "No lo sé todavía"],
    pk: [
      { n: "Mini retrato", p: 45, u: "45 minutos", para: "Para una foto de perfil o un recuerdo sencillo.", items: ["10 fotos editadas", "En 1 lugar", "Entrega en 3 días"] },
      { n: "Sesión estándar", p: 75, u: "1 hora y media", feat: 1, para: "Para tener variedad, solo o en familia.", extra: ["20 fotos en total", "1 cambio de ropa", "Galería privada en línea"] },
      { n: "Sesión completa", p: 140, u: "2 horas", para: "Para una ocasión especial o tu marca personal.", extra: ["35 fotos en total", "En 2 lugares", "1 video corto para redes (reel)", "Te ayudamos a elegir qué ponerte"] },
      { n: "Sesión de quince años", p: 190, u: "2 horas y media", para: "Tus fotos con vestido, antes de la fiesta. No incluye cubrir la fiesta.", items: ["40 fotos editadas", "Hasta 2 vestidos (tú los traes)", "En 2 lugares", "1 video corto para redes (reel)", "Galería privada en línea"] }
    ],
    faqs: [
      ["¿Cuánto cuesta una sesión de fotos en Managua?", "Desde $45: 45 minutos y 10 fotos editadas. La Sesión estándar cuesta $75, la Sesión completa $140 y la Sesión de quince años $190. Es el precio completo, sin cobros sorpresa."],
      ["Nunca he posado, ¿qué hago?", "Nada especial. Te vamos diciendo cómo pararte, dónde poner las manos y hacia dónde mirar durante toda la sesión."],
      ["¿Me ayudan a elegir la ropa y el lugar?", "Sí. La ayuda con la ropa viene en la Sesión completa y la puedes sumar a las otras. También te proponemos lugares según tu estilo."],
      ["¿Cómo reservo y cómo pago?", "Reservas tu fecha con el 50% y pagas el resto el día de la sesión. Puedes pagar en dólares o en córdobas al tipo de cambio oficial del día."],
      ["¿Hacen fotos de quince años?", "Sí. Hacemos la sesión de fotos antes de la fiesta: 2 horas y media, hasta 2 vestidos (tú los traes), 2 lugares, 40 fotos y un video corto por $190. No cubrimos la fiesta."],
      ["¿Y si llueve, cambio la fecha o quiero más fotos?", "Puedes cambiar la fecha una vez sin costo si nos avisas 48 horas antes. Si llueve y la sesión es al aire libre, buscamos otra fecha contigo. Cada foto adicional cuesta $6."],
      ["¿Cuándo recibo mis fotos?", "El Mini retrato se entrega en 3 días. En las otras sesiones acordamos la fecha por escrito antes de empezar."]
    ]
  },
  bodas: {
    label: "Bodas", tile: "t2", short: "Tu día, bien guardado.",
    h: "Tu día, bien guardado.",
    lead: "Cubrimos la ceremonia y la fiesta sin interrumpirlos, para que vivas el día y recibas los recuerdos después.",
    uso: ["Ceremonia civil", "Ceremonia y fiesta", "Boda en destino", "Boda íntima"],
    pain: [
      ["Miedo a perder momentos clave", "Con segundo fotógrafo cubrimos todo al mismo tiempo."],
      ["Fotógrafos que tardan meses", "Fecha de entrega acordada antes de la boda."],
      ["No sé cuánto cuesta realmente", "Precio cerrado, sin cobros extra sorpresa."],
      ["No me gustan las fotos posadas", "Estilo espontáneo: capturamos, no actuamos."]
    ],
    sc: ["Íntima, menos de 50 invitados", "Entre 50 y 150 invitados", "Más de 150 o en destino", "No lo sé todavía"],
    pk: [
      { n: "Esencial", p: 450, u: "4 horas", items: ["Un fotógrafo", "300 fotos editadas", "Galería online", "Entrega en 3 semanas"] },
      { n: "Clásica", p: 890, u: "8 horas", feat: 1, extra: ["4 horas más de cobertura", "Segundo fotógrafo", "200 fotos más (500 en total)", "Sesión de pareja previa"] },
      { n: "Premium", p: 1490, u: "día completo", extra: ["Video resumen de 3–5 min", "Tomas con dron", "Álbum impreso de 30 páginas", "Entrega prioritaria"] }
    ]
  },
  eventos: {
    label: "Eventos", tile: "t3", short: "Cumpleaños, fiestas y corporativos.",
    h: "Cada momento, capturado.",
    lead: "Cobertura de cumpleaños, graduaciones, fiestas y eventos de empresa. Estamos en todo y no estorbamos.",
    uso: ["Cumpleaños", "Graduación", "Evento de empresa", "Fiesta privada"],
    pain: [
      ["Quiero fotos de todos los invitados", "Cobertura continua y galería compartida para invitados."],
      ["Las necesito al día siguiente", "Entrega exprés en 48 h."],
      ["No quiero a alguien que estorbe", "Trabajamos discretos, sin interrumpir el evento."],
      ["Quiero también video", "Reel y video resumen del evento."]
    ],
    sc: ["Hasta 30 invitados", "De 30 a 100 invitados", "Más de 100 o con video", "No lo sé todavía"],
    pk: [
      { n: "Express", p: 140, u: "2 horas", items: ["100 fotos editadas", "1 fotógrafo", "Galería online", "Entrega en 5 días"] },
      { n: "Completo", p: 280, u: "4 horas", feat: 1, extra: ["2 horas más de cobertura", "150 fotos más (250 en total)", "Galería compartida", "Entrega en 48 h"] },
      { n: "Foto + video", p: 550, u: "6 horas", extra: ["2 horas más de cobertura", "Segundo fotógrafo", "Reel del evento", "Video resumen de 2–3 min"] }
    ]
  },
  digital: {
    label: "Web y sistemas", tile: "t4", short: "Tu página, tu tienda en línea o un sistema para ordenar tu negocio.",
    q: "Una página web, una tienda o un sistema",
    k: "Páginas web y tiendas en línea en Nicaragua",
    h: "Tu negocio, siempre abierto.",
    lead: "Páginas web, tiendas en línea y sistemas para que te encuentren, te escriban y te compren. Un solo pago, sin membresía.",
    uso: ["Que me conozcan y me escriban", "Vender en línea", "Mostrar mis productos y precios", "Ordenar mis clientes y ventas"],
    pain: [
      ["Pierdo clientes por no dar seguimiento", "Un sistema que te muestra a quién responder, para que nadie se quede esperando."],
      ["Mi página actual no me trae clientes", "Una página con un objetivo claro: que quien entre, te escriba."],
      ["Llevo todo en Excel, cuaderno y WhatsApp", "Clientes, ventas y tareas en un solo lugar."],
      ["Todavía no tengo página", "Te la entregamos publicada y funcionando."]
    ],
    sc: ["Una página para presentarme", "Un sitio con varias secciones", "Una tienda con mis productos", "Un sistema para mi negocio", "No lo sé todavía"],
    // Pago único, sin membresía (decisión del dueño). r: "Desde $X" = precio inicial; p: null = se cotiza.
    pk: [
      { n: "Página de presentación", p: 170, r: "Desde $170", u: "pago único", btn: "Quiero mi página", para: "Una sola página que explica qué haces y lleva a la gente a tu WhatsApp. También se le llama landing page.", items: ["Hasta 5 secciones", "Se ve bien en celular", "Botón de WhatsApp y formulario", "Preparada para aparecer en Google", "Dominio .com y hosting del primer año", "Lista en 5 a 7 días, con 1 ronda de ajustes"] },
      { n: "Sitio web de empresa", p: 320, r: "Desde $320", u: "pago único", btn: "Quiero mi sitio", para: "Varias páginas para presentar tu empresa en serio: servicios, equipo, contacto y más.", items: ["Diseño con los colores de tu marca", "Hasta 5 páginas", "Formulario y botón de WhatsApp", "Se ve bien en celular", "Preparado para aparecer en Google", "Dominio .com y hosting del primer año", "2 rondas de ajustes"] },
      { n: "Tienda en línea", p: 550, r: "Desde $550", u: "pago único", feat: 1, btn: "Quiero mi tienda", para: "Tus productos con foto y precio. Tu cliente elige y el pedido te llega por WhatsApp con el total.", items: ["Hasta 50 productos", "Carrito de compras", "Pedidos directo a tu WhatsApp", "Panel para cambiar precios y fotos tú mismo", "Se ve bien en celular", "Preparada para aparecer en Google", "Dominio .com y hosting del primer año"] },
      { n: "Sistema a tu medida", p: 900, r: "Desde $900", u: "pago único", btn: "Quiero mi sistema", para: "Para dejar el Excel y el cuaderno. Por ejemplo, un CRM: un sistema para dar seguimiento a tus clientes.", items: ["Primera etapa con un proceso, por ejemplo clientes y seguimiento", "Estudiamos cómo trabajas hoy", "Hecho para tu forma de trabajar", "Reportes de ese proceso", "Después lo haces crecer por etapas"] }
    ],
    // Extras de «Arma tu proyecto»: [grupo, [{ n: nombre, p: precio o null, t: texto del precio (opcional), b: paquetes donde aplica (índices de pk; sin b = todos) }]]
    extras: [
      ["Para tu tienda", [{ n: "Tallas y colores", p: 40, b: [2] }, { n: "Buscador y filtros", p: 50, b: [2] }, { n: "Cupones y promociones", p: 40, b: [2] }, { n: "Subimos tus productos por ti", p: 30, t: "$1.50 c/u, mínimo $30", b: [2] }]],
      ["Para tener el control", [{ n: "Cambiar textos, fotos y precios yo mismo", p: 90, b: [0, 1] }, { n: "Lista de pedidos", p: 60, b: [2, 3] }, { n: "Inventario", p: 90, b: [2, 3] }, { n: "Caja para mi local", p: 150, b: [2, 3] }, { n: "Usuarios para mi equipo", p: 60, b: [2, 3] }]],
      ["Para completar", [{ n: "10 fotos de mis productos", p: 60, b: [0] }, { n: "10 fotos de mis productos", p: 85, b: [1, 2, 3] }, { n: "Asistente con IA que responde consultas", p: null }, { n: "Mantenimiento mensual (opcional)", p: null }]]
    ],
    // Mantenimiento mensual: OCULTO a propósito (puede asustar clientes). Para mostrarlo, renombra `planesOcultos` a `planes`.
    planesOcultos: [
      { n: "Essential", p: 25, lim: "Hasta 30 min de soporte al mes", items: ["Monitoreo básico del sitio", "Revisión de disponibilidad", "Soporte por correo"] },
      { n: "Growth", p: 49, lim: "Hasta 1 h de trabajo al mes", feat: 1, items: ["Todo lo de Essential", "Copias de seguridad cuando aplique", "Actualizaciones y cambios menores"] },
      { n: "Business", p: 99, lim: "Hasta 2 h de trabajo al mes", items: ["Prioridad en la atención", "Monitoreo reforzado", "Reporte mensual", "Mejoras pequeñas"] }
    ],
    // «Qué recibes al final» (solo lo que de verdad se entrega).
    recibes: ["Tu proyecto publicado y funcionando", "Tu dominio a tu nombre", "Todo revisado en celular", "Números para ver cuánta gente entra", "Precio, fecha y alcance por escrito desde el inicio"],
    pasos: [["Nos cuentas tu idea", "Qué vendes, a quién y cómo te escriben hoy."], ["Te damos precio y fecha", "Todo por escrito, antes de empezar."], ["La construimos contigo", "Ves los avances y pides ajustes."], ["La publicamos", "Queda en línea, conectada a Google y a tu WhatsApp."]],
    faqs: [
      ["¿Cuánto cuesta una página web en Nicaragua?", "Con nosotros, una página de presentación cuesta desde $170, un sitio de empresa desde $320, una tienda en línea desde $550 y un sistema desde $900, en un solo pago. Nos cuentas tu caso y te damos el precio cerrado por escrito, gratis."],
      ["¿Tengo que pagar cada mes?", "No, es un solo pago por tu proyecto. Desde el segundo año solo renuevas tu dominio y hosting: hasta $60 al año en páginas, sitios y tiendas. El mantenimiento mensual es opcional y lo dejas cuando quieras."],
      ["¿Qué son el dominio y el hosting?", "El dominio es tu dirección en internet, como tunegocio.com, y queda a tu nombre. El hosting es el espacio donde vive tu página. Las páginas, los sitios y las tiendas incluyen los dos el primer año; después, renovarlos cuesta hasta $60 al año. En un sistema lo dejamos claro en tu cotización."],
      ["¿Necesito saber de tecnología?", "No. Nosotros la hacemos y la publicamos. La tienda ya trae un panel sencillo para cambiar precios y fotos; a una página o un sitio se lo agregamos por $90."],
      ["¿Mis clientes pueden pagar con tarjeta?", "Por ahora no. El pedido te llega por WhatsApp con el total y ahí acuerdas el pago con tu cliente."],
      ["¿Me garantizan más ventas?", "No, sería deshonesto prometerlo. Te entregamos una página clara, preparada para Google y con números para ver cuánta gente entra. Atraer visitas depende también de tus redes, tus anuncios y tus recomendaciones."]
    ]
  }
};

// Extras sugeridos por preocupación (el quiz los ofrece sin marcar: nunca se suman solos): [nombre, precio, último paquete donde aún aplica (0,1,2; 9 = siempre)]
export const ADD = {
  empresas: [["Retoque avanzado", 20, 9], ["Coordinamos todo por ti", 25, 1], ["Entrega en 48 horas", 25, 1], ["Lista de fotos recomendada", 15, 0]],
  personas: [null, ["Retoque más detallado", 15, 9], ["Ayuda para elegir tu ropa", 15, 1], ["Te buscamos el lugar", 15, 9]],
  bodas: [["Segundo fotógrafo", 180, 0], ["Entrega prioritaria", 95, 1], null, ["Sesión de pareja previa", 90, 0]],
  eventos: [["Galería compartida", 25, 0], ["Entrega en 48 h", 35, 0], null, ["Reel del evento", 75, 1]],
  digital: [null, null, null, null]
};
// Paquete recomendado cuando el cliente responde "No lo sé todavía", según su preocupación
export const PT = { empresas: [0, 1, 1, 1], personas: [0, 1, 1, 0], bodas: [2, 1, 1, 1], eventos: [1, 1, 0, 2], digital: [3, 0, 3, 0] };
