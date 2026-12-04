// Datos estructurados (JSON-LD) y textos SEO por página.
import { WA } from "./data.js";
export const SITE = "https://kodialabs-chi.vercel.app";

export const negocio = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": SITE + "/#negocio",
  name: "kodialabs",
  url: SITE + "/",
  image: SITE + "/og.jpg",
  logo: SITE + "/logo.png",
  description: "Laboratorio de fotografía, video y tecnología en Managua para personas y negocios.",
  telephone: "+" + WA.split("/").pop(),
  priceRange: "$$",
  address: { "@type": "PostalAddress", addressLocality: "Managua", addressCountry: "NI" },
  areaServed: { "@type": "City", name: "Managua" },
  sameAs: ["https://instagram.com/kodialabs"],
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
    title: "Fotografía y video para empresas en Managua | kodialabs",
    desc: "Fotos de producto, equipo y campañas para empresas en Managua. Entrega lista para publicar, licencia comercial y precio cerrado.",
    service: "Fotografía y video para empresas",
  },
  personas: {
    title: "Fotografía de retratos y familia en Managua | kodialabs",
    desc: "Retratos naturales, sesiones familiares y de marca personal en Managua. Te guiamos en cada pose. Mira los paquetes y precios en dólares.",
    service: "Fotografía de retratos y familia",
  },
  digital: {
    title: "Páginas web, tiendas online y CRM en Managua | kodialabs",
    desc: "Landing pages, tiendas online, catálogos web y CRM a medida para negocios en Managua. Precio cerrado y fecha de entrega por escrito.",
    service: "Desarrollo web y sistemas a medida",
  },
};
