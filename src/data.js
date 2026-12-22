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
export const EARLY = { pct: 0.10, minPrice: 100 }; // "más adelante": -10%, solo en paquetes de $100 o más
// Marcas que han confiado en kodialabs. La sección "Algunas marcas que han confiado en nosotros" solo aparece si hay al menos una.
// Cada marca: { n: "Nombre", logo: "archivo.svg" (guárdalo en public/marcas/), url: "https://..." (opcional), color: true (opcional: conserva los colores del logo), alto: 68 (opcional: alto en px, útil para logos cuadrados) }
// Por defecto los logos se muestran en blanco, como un muro de marcas sobre fondo oscuro.
export const MARCAS = [
  { n: "Smoosh", logo: "smoosh.png" },
  { n: "Kura Studio", logo: "kura-studio.png", alto: 68 },
  { n: "Akalia Concept Store", logo: "akalia.png", alto: 56 },
];
// Tecnología con la que trabaja kodialabs (carrusel "Marcas y tecnología con las que trabajamos").
// Cada una: { n: "Nombre", logo: "archivo.svg" (en public/tech/) }. Solo incluye lo que realmente uses. Los logos se muestran en blanco.
export const HERRAMIENTAS = [
  { n: "HTML", logo: "html5.svg" },
  { n: "CSS", logo: "css.svg" },
  { n: "JavaScript", logo: "javascript.svg" },
  { n: "Java", logo: "java.svg" },
  { n: "Astro", logo: "astro.svg" },
  { n: "Firebase", logo: "firebase.svg" },
  { n: "GitHub", logo: "github.svg" },
  { n: "Vercel", logo: "vercel.svg" },
  { n: "Google Analytics", logo: "googleanalytics.svg" },
  { n: "Claude", logo: "claude.svg" },
  { n: "ChatGPT", logo: "chatgpt.svg" },
];
// Texto del precio de un paquete o base. p: null = sin precio publicado.
export const PRECIO = (x) => (x.p == null ? "A cotizar" : x.r || `$${x.p}`);
export const wa = (t) => WA + "?text=" + encodeURIComponent(t);

export const S = {
  empresas: {
    label: "Empresas", tile: "t0", short: "Quiero que mi marca se vea profesional.",
    h: "Imagen que vende.",
    lead: "Fotos y video para catálogos, redes y campañas. Entregamos listo para publicar, con licencia de uso comercial.",
    uso: ["Catálogo o tienda online", "Redes sociales", "Campaña publicitaria", "Imagen del equipo o web"],
    pain: [
      ["Mis fotos no se ven profesionales", "Fondo limpio, retoque y estilo consistente en todas tus fotos."],
      ["No tengo tiempo para coordinar", "Nosotros planeamos y dirigimos la sesión por ti."],
      ["Me han entregado tarde antes", "Fecha de entrega acordada por escrito antes de empezar."],
      ["No sé qué fotos necesito", "Te armamos la lista de tomas según tu objetivo."]
    ],
    sc: ["Pocos productos o una persona", "Un catálogo o varias personas", "Una campaña completa", "No lo sé todavía"],
    pk: [
      { n: "Start", p: 75, u: "1 h", items: ["10 fotos de producto o marca", "Fondo limpio y retoque básico", "Licencia para redes y web", "Entrega en 3 días"] },
      { n: "Marca", p: 165, u: "2–3 h", feat: 1, extra: ["10 fotos más (20 en total)", "Lista de tomas según tu objetivo", "Fotos lifestyle en locación", "1 reel de 15–30 s"] },
      { n: "Campaña", p: 320, u: "medio día", extra: ["15 fotos más (35 en total)", "2 reels más (3 en total)", "Dirección creativa del contenido", "1 ronda de cambios en el video", "Entrega prioritaria"] }
    ]
  },
  personas: {
    label: "Personas", tile: "t1", short: "Quiero verme bien en mis fotos.",
    h: "Tu mejor versión.",
    lead: "Retratos naturales para ti, tu familia o tu marca personal. Te guiamos en cada pose para que no tengas que improvisar.",
    uso: ["Redes o marca personal", "Familia", "Cumpleaños o aniversario", "Un regalo"],
    pain: [
      ["Me da pena posar", "Te guiamos pose por pose, sin que tengas que saber."],
      ["No me gusto en las fotos", "Luz, ángulos y retoque natural que te favorecen."],
      ["No sé qué ponerme", "Asesoría de estilo antes de la sesión."],
      ["No sé dónde hacerlo", "Te proponemos locaciones según tu estilo."]
    ],
    sc: ["Solo yo", "Varias personas o varios looks", "Producción completa con video", "No lo sé todavía"],
    pk: [
      { n: "Mini retrato", p: 40, u: "45 min", items: ["10 fotos editadas", "1 locación", "Entrega en 3 días"] },
      { n: "Sesión estándar", p: 65, u: "1 h 30 min", feat: 1, extra: ["10 fotos más (20 en total)", "30 min más de sesión", "1 cambio de outfit", "Galería privada online"] },
      { n: "Sesión completa", p: 110, u: "2 h", extra: ["15 fotos más (35 en total)", "1 locación más (2 en total)", "Reel de 15–30 s para redes", "Asesoría de estilo"] }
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
    label: "Web y sistemas", tile: "t4", short: "Quiero vender y atender en línea.",
    h: "Tu negocio, siempre abierto.",
    lead: "Landing pages, tiendas online y sistemas a tu medida. Elige una base, suma solo lo que necesitas y te damos un precio cerrado.",
    uso: ["Captar clientes", "Vender online", "Mostrar mi catálogo", "Organizar mi equipo y clientes"],
    pain: [
      ["Pierdo clientes por no dar seguimiento", "Un CRM con seguimiento y recordatorios para que nadie se quede sin respuesta."],
      ["Mi web actual no me trae clientes", "Una landing hecha para convertir, con un solo objetivo claro."],
      ["Manejo todo en Excel y WhatsApp", "Un sistema donde clientes, ventas y tareas viven en un solo lugar."],
      ["Todavía no tengo web", "Te la entregamos publicada y lista para recibir clientes."]
    ],
    sc: ["Una página para captar clientes", "Una tienda online", "Un sistema a medida (CRM, panel, reportes)", "No lo sé todavía"],
    scp: [0, 1, 2], // producto recomendado para cada respuesta de tamaño (índices de pk)
    // Mantenimiento mensual: OCULTO a propósito (puede asustar clientes). Para mostrarlo, renombra `planesOcultos` a `planes`.
    planesOcultos: [
      { n: "Essential", p: 25, lim: "Hasta 30 min de soporte al mes", items: ["Monitoreo básico del sitio", "Revisión de disponibilidad", "Soporte por correo"] },
      { n: "Growth", p: 49, lim: "Hasta 1 h de trabajo al mes", feat: 1, items: ["Todo lo de Essential", "Copias de seguridad cuando aplique", "Actualizaciones y cambios menores"] },
      { n: "Business", p: 99, lim: "Hasta 2 h de trabajo al mes", items: ["Prioridad en la atención", "Monitoreo reforzado", "Reporte mensual", "Mejoras pequeñas"] }
    ],
    pasos: [["Cuéntanos tu caso", "Qué vendes, a quién y cómo te escriben hoy."], ["Diseñamos tu embudo", "Una web pensada para convertir visitas en mensajes y pedidos."], ["Lanzamos", "Publicamos, conectamos Google y dejamos la analítica lista."], ["Medimos contigo", "Te mostramos qué funciona para que decidas qué mejorar."]],
    res: "Tu proyecto",
    // Bases de «Arma tu proyecto»: pago único, sin membresía. p: null = «A cotizar» (al poner un número, se muestra y se suma solo).
    // r = texto del precio, u = unidad, para = para quién es, items = qué incluye, no = lo que no incluye.
    pk: [
      { n: "Landing page", p: 120, r: "Desde $120", u: "pago único", para: "Una página para presentarte y recibir consultas.", items: ["Hasta 5 secciones, adaptada a celular", "Botón de WhatsApp y formulario", "Lista para Google y con analítica básica", "Hosting incluido por 1 año", "Una ronda de ajustes, entrega en 5–7 días"], no: ["Dominio", "Textos ni fotos", "Catálogo"] },
      { n: "Tienda online", p: null, u: "pago único", feat: 1, para: "Tu catálogo en línea, con pedidos por WhatsApp.", items: ["Catálogo de hasta 10 productos", "Tu cliente arma el carrito y te llega el pedido con el total", "Inicio, catálogo, quiénes somos y contacto", "Lista para Google y con analítica"], no: ["Dominio", "Pagos en línea (por ahora)"] },
      { n: "Proyecto a medida", p: null, u: "según alcance", para: "Sitio corporativo, CRM, reportes o paneles internos.", items: ["Analizamos cómo trabajas hoy", "Definimos contigo el alcance", "Propuesta con precio y fecha por escrito"] }
    ],
    // Extras: [grupo, [{ n: nombre, p: precio o null, b: bases donde aplica (índices de pk; sin b = todas) }]]
    extras: [
      ["Tu catálogo", [{ n: "Más de 10 productos", p: null, b: [1] }, { n: "Variantes (talla, color)", p: null, b: [1] }, { n: "Buscador y filtros", p: null, b: [1] }, { n: "Cupones y promociones", p: null, b: [1] }, { n: "Carga inicial de productos", p: null, b: [1] }]],
      ["Control y pedidos", [{ n: "Panel para editar tú mismo", p: null }, { n: "Registro de pedidos", p: null, b: [1, 2] }, { n: "Inventario", p: null, b: [1, 2] }, { n: "Caja para tu local", p: null, b: [1, 2] }, { n: "Varios usuarios con roles", p: null, b: [1, 2] }]],
      ["Contenido y soporte", [{ n: "Páginas adicionales", p: null }, { n: "Sesión de 10 fotos de producto", p: 75 }, { n: "Agente virtual con IA", p: null }, { n: "Mantenimiento mensual (sin permanencia)", p: null }]]
    ],
    reparto: {
      nosotros: ["Diseñar tu tienda como un embudo de ventas", "Dejarla lista para Google, con analítica y botón de WhatsApp", "Entregártela publicada y funcionando", "Mostrarte los números para que decidas qué mejorar"],
      tu: ["Traer el tráfico: redes, anuncios y recomendaciones", "Tener tus productos, fotos y precios", "Atender los pedidos que lleguen por WhatsApp", "Contar con tus cuentas y tu dominio a tu nombre"]
    },
    faqs: [
      ["¿Cuánto cuesta una página web o una tienda online?", "Una landing page cuesta desde $120. Una tienda o un sistema depende de lo que necesites: eliges la base y los extras aquí mismo, nos lo mandas por WhatsApp y te respondemos con un precio cerrado por escrito."],
      ["¿Tengo que pagar cada mes?", "No. Tu proyecto es un pago único. El mantenimiento mensual es opcional y no tiene permanencia. La landing incluye 1 año de hosting; en los demás proyectos lo dejamos definido en tu cotización."],
      ["¿Prometen más ventas o más visitas?", "No. Diseñamos tu sitio como un embudo de ventas, listo para Google y con analítica, pero el tráfico depende de tu negocio."],
      ["¿Puedo cobrar con tarjeta en la tienda?", "Por ahora no: los pedidos se cierran por WhatsApp. Los pagos en línea son un próximo paso y aún no están incluidos."],
      ["¿El dominio está incluido?", "No, el dominio y las licencias van aparte. El dominio queda a tu nombre."],
      ["¿Puedo agregar funciones después?", "Sí. Puedes empezar con lo básico y sumar extras cuando tu negocio lo pida."]
    ]
  }
};

// Extras sugeridos por preocupación: [nombre, precio, último paquete donde aún aplica (0,1,2; 9 = siempre)]
export const ADD = {
  empresas: [["Retoque avanzado", 20, 9], ["Coordinación completa", 25, 1], ["Entrega exprés 48 h", 25, 1], ["Lista de tomas", 15, 0]],
  personas: [null, ["Retoque premium", 15, 9], ["Asesoría de estilo", 15, 1], ["Búsqueda de locación", 15, 9]],
  bodas: [["Segundo fotógrafo", 180, 0], ["Entrega prioritaria", 95, 1], null, ["Sesión de pareja previa", 90, 0]],
  eventos: [["Galería compartida", 25, 0], ["Entrega en 48 h", 35, 0], null, ["Reel del evento", 75, 1]],
  digital: [null, null, null, null]
};
// Paquete recomendado cuando el cliente responde "No lo sé todavía", según su preocupación
export const PT = { empresas: [0, 1, 1, 1], personas: [0, 1, 1, 0], bodas: [2, 1, 1, 1], eventos: [1, 1, 0, 2], digital: [2, 0, 2, 0] };
