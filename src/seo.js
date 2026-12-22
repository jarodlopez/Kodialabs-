// Datos estructurados (JSON-LD) y textos SEO por página.
import { WA } from "./data.js";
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
  description: "Agencia creativa en Managua, Nicaragua: fotografía, video, páginas web, tiendas online y CRM para personas y negocios.",
  telephone: "+" + WA.split("/").pop(),
  priceRange: "$$",
  address: { "@type": "PostalAddress", addressLocality: "Managua", addressRegion: "Managua", addressCountry: "NI" },
  areaServed: [{ "@type": "City", name: "Managua" }, { "@type": "Country", name: "Nicaragua" }],
  knowsAbout: ["Fotografía comercial", "Fotografía de retratos", "Producción de video", "Desarrollo web", "Tiendas online", "CRM"],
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
    desc: "Agencia de fotografía y video para empresas en Nicaragua: producto, equipo y campañas listas para publicar, con licencia comercial.",
    service: "Fotografía y video para empresas",
    anchor: "Fotografía y video para empresas en Nicaragua",
  },
  personas: {
    title: "Fotografía de retratos y familia en Managua | kodialabs",
    desc: "Retratos naturales, sesiones familiares y de marca personal en Managua. Te guiamos en cada pose. Mira los paquetes y precios en dólares.",
    service: "Fotografía de retratos y familia",
    anchor: "Fotografía de retratos y familia en Managua",
  },
  digital: {
    title: "Agencia de desarrollo web en Nicaragua: tiendas y CRM | kodialabs",
    desc: "Agencia de desarrollo web en Nicaragua: landing pages, tiendas online, catálogos y CRM a tu medida. Paga solo por lo que necesitas.",
    service: "Desarrollo web y sistemas a medida",
    anchor: "Páginas web, tiendas online y CRM en Nicaragua",
  },
};
