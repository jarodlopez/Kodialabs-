// Contenido de la página personal /jarod (landing tipo linktree para los perfiles de Jarod).
// Todo sale del CV de Jarod López. Para cambiar textos, enlaces o experiencia, edita solo este archivo.
import { wa } from "./data.js";

export const YO = {
  nombre: "Jarod López",
  nombreCompleto: "Jarod Manuel López Sánchez",
  rol: "Ejecutivo de cuentas",
  lema: "Convierto conversaciones en ventas.",
  resumen: "Prospecto, califico y doy seguimiento a clientes por WhatsApp, redes sociales y llamadas. Me especializo en manejo de objeciones, cierre de ventas y cumplimiento de metas comerciales. También fundé kodialabs, mi estudio de fotografía, video y tecnología en Managua.",
  ubicacion: "Managua, Nicaragua",
  foto: "/jarod.jpg",
  og: "/og-jarod.jpg",
};

// Enlaces de la página. Los que tengan url vacía no se muestran.
// Pega aquí tu perfil de LinkedIn e Instagram personal cuando quieras mostrarlos.
export const ENLACES = [
  { n: "WhatsApp", t: "Escríbeme directo", url: wa("Hola Jarod, vi tu página y quiero hablar contigo"), principal: true, ext: true },
  { n: "kodialabs", t: "Mi estudio: fotografía, video y web", url: "/", logo: true },
  { n: "LinkedIn", t: "Mi perfil profesional", url: "", ext: true },
  { n: "Instagram", t: "Mi Instagram personal", url: "", ext: true },
  { n: "Instagram de kodialabs", t: "@kodialabs", url: "https://instagram.com/kodialabs", ext: true },
];

export const CIFRAS = [
  ["3×", "Colaborador destacado del mes"],
  ["4 años", "en ventas y atención al cliente"],
];

export const HABILIDADES = [
  ["Cierre de ventas", "Del primer contacto a la venta cerrada."],
  ["Prospección y calificación de leads", "Detecto quién sí va a comprar y le doy seguimiento."],
  ["Gestión de cartera de clientes", "Cartera ordenada, con atención postventa."],
  ["Negociación y manejo de objeciones", "Convierto el \"no sé\" en una decisión."],
  ["Ventas consultivas", "Por WhatsApp y llamadas."],
  ["Atención al cliente y postventa", "Resuelvo consultas y reclamos hasta el final."],
];

export const HERRAMIENTAS = ["HubSpot", "Atomchat", "Ucontac", "WhatsApp y redes sociales"];

export const TRAYECTORIA = [
  { rol: "Ejecutivo de Cuentas", donde: "MultiMoney", cuando: "Ene – Jul 2026", puntos: ["Prospección, calificación y seguimiento de clientes por WhatsApp, redes, HubSpot, Atomchat y llamadas.", "Cartera de clientes, postventa y cumplimiento de indicadores de productividad."] },
  { rol: "Agente Outbound, Ventas Digitales", donde: "SINSA", cuando: "Abr – Dic 2024", puntos: ["Asesoría directa por WhatsApp y llamadas, seguimiento a cotizaciones y cierre de ventas."] },
  { rol: "Auxiliar de Operaciones y Logística E-commerce", donde: "SINSA", cuando: "Jun 2023 – Abr 2024", puntos: ["Coordinación de pedidos en línea y resolución de incidencias de entrega."] },
  { rol: "Agente de Atención al Cliente E-commerce", donde: "SINSA", cuando: "Feb – Jul 2023", puntos: ["Atención por teléfono, correo y redes; manejo de pedidos y reclamos."] },
  { rol: "Oficial Pickup, E-commerce", donde: "SINSA", cuando: "Jul 2022 – Jun 2023", puntos: ["Atención presencial y validación de pedidos en el área de retiro."] },
  { rol: "Pasante, Armado de Motos", donde: "Velosa · Grupo Casa Pellas", cuando: "Mar – Sep 2021", puntos: ["Apoyo logístico y administrativo en el almacén."] },
];

export const RECONOCIMIENTOS = [
  ["Octubre 2023", "Colaborador destacado del mes · SINSA"],
  ["Enero 2024", "Colaborador destacado del mes · SINSA"],
  ["Marzo 2024", "Colaborador destacado del mes · SINSA"],
];

export const IDIOMAS = [["Español", "Nativo"], ["Inglés", "Básico"]];
