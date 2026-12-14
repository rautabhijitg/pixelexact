import type { Metadata } from "next";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");
export const SITE_NAME = "Pixel Exact";
export const CONTACT_EMAIL = "info@pixelexact.com";
// Social networks (LinkedIn, Facebook, X, Slack) don't render SVG previews, so
// share images are 1200x630 raster files. Per-page images must use that size too.
export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/social/default.jpg`;
const OG_IMAGE_WIDTH = 1200;
const OG_IMAGE_HEIGHT = 630;
// Raster logo for Organization structured data (Google requires a raster image of at least 112x112).
export const LOGO_URL = `${SITE_URL}/images/pixelexact-logo-color.png`;

type BuildMetadataOptions = {
    title: string;
    description: string;
    path: string;
    ogImage?: string;
    noIndex?: boolean;
};

export function absoluteUrl(path: string): string {
    return path === "/" ? SITE_URL : `${SITE_URL}${path}`;
}

export function buildMetadata({ title, description, path, ogImage, noIndex }: BuildMetadataOptions): Metadata {
    const url = absoluteUrl(path);
    const image = ogImage ?? DEFAULT_OG_IMAGE;

    return {
        title,
        description,
        alternates: { canonical: url },
        robots: noIndex ? { index: false, follow: false } : { index: true, follow: true },
        openGraph: {
            title,
            description,
            url,
            siteName: SITE_NAME,
            type: "website",
            images: [{ url: image, width: OG_IMAGE_WIDTH, height: OG_IMAGE_HEIGHT, alt: SITE_NAME }],
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            images: [image],
        },
    };
}

export const SOCIAL_PROFILES = ["https://www.linkedin.com/company/pixel-exact"];

/** Stable node id so other JSON-LD blocks (e.g. Service.provider) can reference the Organization instead of redefining it. */
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;

export function organizationJsonLd() {
    return {
        "@context": "https://schema.org",
        "@type": "Organization",
        "@id": ORGANIZATION_ID,
        name: SITE_NAME,
        url: SITE_URL,
        logo: LOGO_URL,
        description: "Senior-led, AI-enabled UX, UI, and frontend development studio.",
        email: CONTACT_EMAIL,
        sameAs: SOCIAL_PROFILES,
        knowsAbout: [
            "User experience design",
            "UI design systems",
            "Digital accessibility",
            "Web Content Accessibility Guidelines (WCAG)",
            "Frontend development",
            "Software product engineering",
            "Website design and development",
            "Legacy application modernization",
        ],
    };
}

type ServiceJsonLdOptions = {
    name: string;
    serviceType: string;
    description: string;
    path: string;
    audience: string;
    /** Names of the offerings listed on the page - must match visible content. */
    offers: readonly string[];
};

/** Service schema for a service detail page. No prices, ratings or reviews: only what the page visibly states. */
export function serviceJsonLd({ name, serviceType, description, path, audience, offers }: ServiceJsonLdOptions) {
    return {
        "@context": "https://schema.org",
        "@type": "Service",
        name,
        serviceType,
        description,
        url: absoluteUrl(path),
        provider: { "@type": "Organization", "@id": ORGANIZATION_ID, name: SITE_NAME, url: SITE_URL },
        areaServed: "Worldwide",
        audience: { "@type": "BusinessAudience", audienceType: audience },
        hasOfferCatalog: {
            "@type": "OfferCatalog",
            name,
            itemListElement: offers.map((offer) => ({
                "@type": "Offer",
                itemOffered: { "@type": "Service", name: offer },
            })),
        },
    };
}

export function faqJsonLd(faqs: readonly (readonly [string, string])[]) {
    return {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map(([question, answer]) => ({
            "@type": "Question",
            name: question,
            acceptedAnswer: { "@type": "Answer", text: answer },
        })),
    };
}

export function websiteJsonLd() {
    return {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: SITE_NAME,
        url: SITE_URL,
    };
}

export type BreadcrumbItem = {
    name: string;
    path: string;
};

export function breadcrumbJsonLd(items: BreadcrumbItem[]) {
    return {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: item.name,
            item: absoluteUrl(item.path),
        })),
    };
}
