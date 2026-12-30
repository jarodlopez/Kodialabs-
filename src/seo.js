// Datos estructurados (JSON-LD) y textos SEO por página.
import { WA, S, ORDER } from "./data.js";
// Dominio del sitio: cámbialo aquí (lo usan Base.astro y el sitemap) y en public/robots.txt.
export const SITE = "https://kodialabs-chi.vercel.app";

export const ESLOGAN = "Ideas que se convierten en experiencias digitales";

export const negocio = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": SITE + "/#negocio",
  name: "kodialabs",
  slogan: ESLOGAN,
  url: SITE + "/",
  image: SITE + "/og.jpg",
  logo: SITE + "/logo.png",
  description: "Agencia creativa en Managua, Nicaragua: fotografía, video, páginas web, tiendas en línea y sistemas para personas y negocios.",
  telephone: "+" + WA.split("/").pop(),
  priceRange: `Desde $${Math.min(...ORDER.flatMap((k) => S[k].pk.map((x) => x.p ?? Infinity)))} USD`,
  founder: { "@type": "Person", name: "Jarod López", url: SITE + "/jarod" },
  address: { "@type": "PostalAddress", addressLocality: "Managua", addressRegion: "Managua", addressCountry: "NI" },
  areaServed: [{ "@type": "City", name: "Managua" }, { "@type": "Country", name: "Nicaragua" }],
  knowsAbout: ["Fotografía comercial", "Fotografía de retratos", "Producción de video", "Páginas web", "Tiendas en línea", "CRM"],
  sameAs: ["https://instagram.com/kodialabs"],
};

export const sitio = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": SITE + "/#sitio",
  url: SITE + "/",
  name: "kodialabs",
  description: ESLOGAN,
  inLanguage: "es-NI",
  publisher: { "@id": SITE + "/#negocio" },
};

export const crumbs = (items) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE + path })),
});

export const faq = (qa) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: qa.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
});

// Títulos y descripciones por segmento (con la palabra clave y la ciudad).
export const SEO = {
  empresas: {
    title: "Fotografía y video para empresas en Nicaragua | kodialabs",
    desc: "Agencia de fotografía y video para empresas en Managua, Nicaragua. Fotos de producto, equipo y campañas, listas para tus redes y publicidad.",
    service: "Fotografía y video para empresas",
    anchor: "Fotografía y video para empresas en Nicaragua",
  },
  personas: {
    title: "Sesiones de fotos y retratos en Managua | kodialabs",
    desc: "Sesiones de fotos en Managua, Nicaragua: retratos, familia, quince años y marca personal. Te guiamos en cada pose. Mira paquetes y precios.",
    service: "Fotografía de retratos y familia",
    anchor: "Sesiones de fotos y retratos en Managua",
  },
  digital: {
    title: "Agencia de páginas web y tiendas en Nicaragua | kodialabs",
    desc: "Agencia de páginas web en Nicaragua: páginas, tiendas en línea y sistemas (CRM). Un solo pago, sin membresía, y pedidos por WhatsApp.",
    service: "Páginas web, tiendas en línea y sistemas a medida",
    anchor: "Páginas web y tiendas en línea en Nicaragua",
  },
};
