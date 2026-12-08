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
export const wa = (t) => WA + "?text=" + encodeURIComponent(t);

export const S = {
  empresas: {
    label: "Empresas", tile: "t0", short: "Producto, equipo y campañas.",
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
    label: "Personas", tile: "t1", short: "Retratos, familia y marca personal.",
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
    label: "Web y sistemas", tile: "t4", short: "Landing, tienda, catálogo y CRM.",
    h: "Tu negocio, siempre abierto.",
    lead: "Landing pages, tiendas online, catálogos web y herramientas a medida, como un CRM para dar seguimiento a tus clientes.",
    uso: ["Captar clientes", "Vender online", "Mostrar mi catálogo", "Organizar mi equipo y clientes"],
    pain: [
      ["Pierdo clientes por no dar seguimiento", "Un CRM con seguimiento y recordatorios para que nadie se quede sin respuesta."],
      ["Mi web actual no me trae clientes", "Una landing hecha para convertir, con un solo objetivo claro."],
      ["Manejo todo en Excel y WhatsApp", "Un sistema donde clientes, ventas y tareas viven en un solo lugar."],
      ["Todavía no tengo web", "Te la entregamos publicada y lista para recibir clientes."]
    ],
    sc: ["Una página para captar clientes", "Un catálogo o tienda para vender", "Un sistema para organizar mi negocio", "No lo sé todavía"],
    scp: [1, 4, 5], // producto recomendado para cada respuesta de tamaño (índices de pk)
    // OCULTO a propósito (puede asustar clientes). Planes de mantenimiento, borrador del estudio de mercado de dic. 2026. Para mostrarlos, renombra `planesOcultos` a `planes`.
    planesOcultos: [
      { n: "Essential", p: 25, lim: "Hasta 30 min de soporte al mes", items: ["Monitoreo básico del sitio", "Revisión de disponibilidad", "Soporte por correo"] },
      { n: "Growth", p: 49, lim: "Hasta 1 h de trabajo al mes", feat: 1, items: ["Todo lo de Essential", "Copias de seguridad cuando aplique", "Actualizaciones y cambios menores"] },
      { n: "Business", p: 99, lim: "Hasta 2 h de trabajo al mes", items: ["Prioridad en la atención", "Monitoreo reforzado", "Reporte mensual", "Mejoras pequeñas"] }
    ],
    // Precios iniciales sugeridos: p = precio inicial (base del quiz y del "Desde"), hi = tope del rango (sin tope = "Desde"), r = texto a mostrar.
    // Cada producto se describe por sí solo (no son paquetes acumulativos). Textos de "incluye" y plazos de los 4 nuevos: borrador por confirmar.
    pk: [
      { n: "Plan básico", p: 40, r: "Desde $40", u: "al mes", items: ["Página web o tienda pequeña sobre plantilla, lista para usar", "Diseño adaptado a celular", "Pedidos y contacto por WhatsApp", "Hosting y mantenimiento básico incluidos", "Soporte por WhatsApp", "Alcance y límites se definen al cotizar"] },
      { n: "Landing page", p: 150, hi: 250, r: "$150–250", u: "7 días", items: ["Landing de 1 página a medida", "Diseño adaptado a celular", "Formulario y botón de WhatsApp", "Publicada en línea (dominio y hosting aparte)"] },
      { n: "Website corporativo", p: 300, hi: 500, r: "$300–500", u: "2 semanas", items: ["Sitio de varias páginas (inicio, servicios, nosotros, contacto)", "Diseño adaptado a celular", "Formulario y botón de WhatsApp", "Optimización básica para Google"] },
      { n: "Website con CMS", p: 500, hi: 800, r: "$500–800", u: "3 semanas", feat: 1, items: ["Todo lo de un website corporativo", "Panel para editar tú mismo textos, fotos y páginas", "Sección de blog o novedades", "Capacitación para usar el panel"] },
      { n: "Ecommerce", p: 700, hi: 1200, r: "$700–1,200", u: "3–4 semanas", items: ["Tienda online con catálogo de productos", "Pedidos por WhatsApp y enlace de pago", "Panel para editar tú mismo", "Buscador y filtros"] },
      { n: "Web app / MVP", p: 1000, r: "Desde $1,000", u: "4–6 semanas", items: ["Sistema a medida, como un CRM de seguimiento de clientes", "Usuarios, roles y reportes", "Recordatorios automáticos", "Capacitación a tu equipo", "Alcance final confirmado tras un diagnóstico"] }
    ]
  }
};

// Extras sugeridos por preocupación: [nombre, precio, último paquete donde aún aplica (0,1,2; 9 = siempre)]
export const ADD = {
  empresas: [["Retoque avanzado", 20, 9], ["Coordinación completa", 25, 1], ["Entrega exprés 48 h", 25, 1], ["Lista de tomas", 15, 0]],
  personas: [null, ["Retoque premium", 15, 9], ["Asesoría de estilo", 15, 1], ["Búsqueda de locación", 15, 9]],
  bodas: [["Segundo fotógrafo", 180, 0], ["Entrega prioritaria", 95, 1], null, ["Sesión de pareja previa", 90, 0]],
  eventos: [["Galería compartida", 25, 0], ["Entrega en 48 h", 35, 0], null, ["Reel del evento", 75, 1]],
  digital: [["Recordatorios automáticos", 95, 4], ["Auditoría de conversión", 65, 9], ["Migración de tus datos", 120, 4], ["Dominio y hosting (1er año)", 60, 9]]
};
// Paquete recomendado cuando el cliente responde "No lo sé todavía", según su preocupación
export const PT = { empresas: [0, 1, 1, 1], personas: [0, 1, 1, 0], bodas: [2, 1, 1, 1], eventos: [1, 1, 0, 2], digital: [5, 1, 5, 2] };
