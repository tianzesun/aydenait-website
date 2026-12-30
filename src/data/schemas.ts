// JSON-LD schemas rendered by the StructuredData component.
export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "AydenAIT Solutions",
  "legalName": "AydenAIT Solutions Inc.",
  "url": "https://www.aydenait.com",
  "logo": "https://www.aydenait.com/logo.svg",
  "description": "Toronto software company that makes Hey Markham, an AI city assistant that answers residents from official city information, with its sources",
  "brand": { "@type": "Brand", "name": "Hey Markham", "url": "https://heymarkham.aydenait.com" },
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Toronto",
    "addressRegion": "ON",
    "addressCountry": "CA"
  },
  "contactPoint": {
    "@type": "ContactPoint",
    "contactType": "customer service",
    "email": "contact@aydenait.com",
    "telephone": "+1-289-859-9523",
    "availableLanguage": "English"
  }
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "AydenAIT Solutions",
  "url": "https://www.aydenait.com"
};
