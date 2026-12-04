import type { Metadata } from "next";
import { canonicalOrigin, indexableDeployment, seoPages, type PublicPagePath } from "../config/seo";
import { normalizePhone, siteConfig } from "../config/site";
import { serviceAreas } from "../config/business";

export function absoluteUrl(path: string) {
  // Fail builds on foreign origins, queries, traversal or ambiguous canonical paths.
  if (!path.startsWith("/") || path.startsWith("//") || /[?#\\\s]/.test(path) || /%2[fFeE]|%5[cC]/.test(path) || path.split("/").some(part => part === "." || part === "..")) throw new Error(`Invalid canonical path: ${path}`);
  return new URL(path === "/" ? "/" : path.replace(/\/+$/, ""), canonicalOrigin).href;
}

export function pageMetadata(path: PublicPagePath): Metadata {
  const page = seoPages.find((item) => item.path === path)!;
  const image = path === "/xidmetler/paltaryuyan-temiri" ? "/images/paltaryuyan.png" : path === "/xidmetler/qabyuyan-temiri" ? "/images/qabyuyan.png" : "/images/denizservis-hero.png";
  return metadataForPage(path, page.title, page.description, image);
}

export function metadataForPage(path: string, title: string, description: string, image = "/images/denizservis-hero.png", noindex = false): Metadata {
  const url = absoluteUrl(path);
  return {
    title: { absolute: title }, description,
    alternates: { canonical: url },
    robots: { index: indexableDeployment && !noindex, follow: true },
    openGraph: { type: "website", locale: "az_AZ", siteName: siteConfig.name, title, description, url, images: [{ url: absoluteUrl(image), alt: title }] },
    twitter: { card: "summary_large_image", title, description, images: [absoluteUrl(image)] },
  };
}

export function organizationNode() {
  return {
    "@type": "Organization", "@id": `${canonicalOrigin}/#business`,
    name: siteConfig.name, url: `${canonicalOrigin}/`,
    logo: { "@type": "ImageObject", url: absoluteUrl("/images/denizservis-logo-v5.png") },
    telephone: normalizePhone(siteConfig.phone),
    email: siteConfig.email,
    sameAs: siteConfig.socialLinks.map(link => link.url),
    areaServed: serviceAreas.map(name => ({ "@type": "Place", name })),
    contactPoint: { "@type": "ContactPoint", telephone: normalizePhone(siteConfig.phone), email: siteConfig.email, contactType: "customer service", availableLanguage: ["az"] },
    // No unverified street address, opening hours, rating or accreditation.
  };
}

export function basicPageJsonLd(path: PublicPagePath, type: "WebPage" | "AboutPage" | "ContactPage" = "WebPage") {
  const page = seoPages.find((item) => item.path === path)!;
  return {
    "@context": "https://schema.org",
    "@graph": [
      organizationNode(),
      { "@type": "WebSite", "@id": `${canonicalOrigin}/#website`, url: `${canonicalOrigin}/`, name: siteConfig.name, inLanguage: "az-AZ", publisher: { "@id": `${canonicalOrigin}/#business` } },
      { "@type": type, "@id": `${absoluteUrl(path)}#webpage`, url: absoluteUrl(path), name: page.title, description: page.description, inLanguage: "az-AZ", isPartOf: { "@id": `${canonicalOrigin}/#website` }, ...(path === "/" ? {} : { breadcrumb: { "@id": `${absoluteUrl(path)}#breadcrumb` } }) },
      ...(path === "/" ? [] : [{ "@type": "BreadcrumbList", "@id": `${absoluteUrl(path)}#breadcrumb`, itemListElement: [{ "@type": "ListItem", position: 1, name: "Əsas səhifə", item: absoluteUrl("/") }, { "@type": "ListItem", position: 2, name: type === "AboutPage" ? "Haqqımızda" : "Əlaqə", item: absoluteUrl(path) }] }]),
    ],
  };
}

export function serializeJsonLd(value: unknown) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}
