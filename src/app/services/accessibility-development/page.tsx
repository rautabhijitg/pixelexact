import { Fragment } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, CircleArrowRight } from "lucide-react";
import Reveal from "@/components/animations/Reveal";
import Breadcrumb from "@/components/Breadcrumb/Breadcrumb";
import Footer from "@/components/Footer/Footer";
import Header from "@/components/Header/Header";
import { servicePages } from "@/components/ServicePage/serviceData";
import { absoluteUrl, buildMetadata, faqJsonLd, serviceJsonLd } from "@/lib/seo";

const service = servicePages["accessibility-development"];
const contactHref = `/contact?service=${service.slug}`;

export const metadata: Metadata = buildMetadata({
    title: "Web Accessibility Development & Consulting",
    description: service.metaDescription,
    path: `/services/${service.slug}`,
    ogImage: absoluteUrl("/images/social/accessibility-development.jpg"),
});

const offerings = [
    ["Accessibility Strategy & Roadmap", "Know where you stand and what to fix first.", ["Accessibility maturity assessment", "Organizational strategy and implementation roadmap", "Prioritization by user impact and business risk", "Long-term governance recommendations"]],
    ["Gap Analysis & Accessibility Audits", "Evidence, not guesswork.", ["Website and web application audits against WCAG 2.2 AA", "Automated and manual testing of key user journeys", "Keyboard navigation and screen reader evaluation", "Documented issues with risk-based remediation priorities"]],
    ["Inclusive Design Consultation", "Remove barriers before they're built.", ["Inclusive UX and interface design reviews", "Colour contrast, typography and readability", "Interaction, navigation and form patterns", "Accessible component and design system guidance"]],
    ["Remediation & Implementation Guidance", "Fixes in your code, not just in a report.", ["Semantic HTML structure and ARIA implementation", "Keyboard access, focus management and accessible forms", "Frontend fixes and developer implementation guidance", "Regression testing so fixes stay fixed"]],
    ["Accessibility Consulting", "Senior advice while decisions are being made.", ["Advisory on design and technical decisions", "Design and development reviews", "Accessibility process improvements", "Team awareness and best-practice guidance"]],
    ["VPAT / ACR Preparation Support", "An accurate picture for buyers and procurement teams.", ["WCAG conformance assessment with supporting test evidence", "Documentation of conformance levels per criterion", "Clear identification of known limitations", "Support preparing your Accessibility Conformance Report"]],
] as const;

const sourceFlow = ["Design tokens", "Components", "Templates", "Every page and release"] as const;

const aiTesting = [
    ["Detection", "Automated scans with axe DevTools and Google Lighthouse", "Whether each issue actually blocks a user"],
    ["Triage", "AI-assisted grouping of related issues by root cause", "Priority, based on user impact and context"],
    ["Code review", "AI-assisted review that flags likely defects in components", "Correct semantics, ARIA and focus behaviour in the browser"],
    ["Remediation", "Suggested fixes and code patterns", "Every fix, tested with keyboard and screen reader before sign-off"],
    ["Regression", "Repeatable automated checks on each release", "Periodic manual re-testing of key journeys"],
] as const;

// Technical standards first, then legal/regulatory frameworks. Review the
// legal rows periodically: dates and rule texts change (see "Last reviewed").
const standards = [
    ["WCAG 2.2", "https://www.w3.org/TR/WCAG22/", "Technical standard (W3C; also ISO/IEC 40500:2025)", "Testable success criteria at Levels A, AA and AAA. Our default target is Level AA."],
    ["WCAG 2.1", "https://www.w3.org/TR/WCAG21/", "Technical standard (W3C)", "The earlier version many laws still reference. Content that conforms to WCAG 2.2 AA also meets it."],
    ["WAI-ARIA & W3C WAI guidance", "https://www.w3.org/WAI/ARIA/apg/", "Technical specification and guidance", "Roles, states and authoring patterns for accessible interactive components."],
    ["EN 301 549", "https://www.etsi.org/deliver/etsi_en/301500_301599/301549/03.02.01_60/en_301549v030201p.pdf", "European standard", "ICT accessibility requirements used under EU law; incorporates WCAG for web content."],
    ["IS 17802", null, "Indian standard", "ICT accessibility requirements referenced by India's disability rules."],
    ["Americans with Disabilities Act (ADA)", "https://www.ada.gov/resources/web-guidance/", "US law", "The Title II rule for state and local government references WCAG 2.1 AA. Title III has no published technical standard for websites."],
    ["Section 508", "https://www.section508.gov/", "US federal law", "ICT developed or procured by federal agencies; incorporates WCAG 2.0 AA."],
    ["European Accessibility Act", "https://ec.europa.eu/social/main.jsp?catId=1202", "EU law", "Many consumer products and services sold in the EU; enforced since 28 June 2025."],
    ["RPwD Act 2016 and Rules", "https://depwd.gov.in/", "Indian law", "Accessibility obligations in India. The rules reference IS 17802 and are being revised following a 2024 Supreme Court judgment."],
    ["GIGW 3.0", "https://guidelines.india.gov.in/", "Indian government guidelines", "Websites and apps of Indian government bodies."],
] as const;

const audiences = ["SaaS companies", "Enterprise organizations", "Healthcare technology", "Financial technology", "Government & public sector", "Product owners", "UX/UI teams", "Software development companies", "Digital agencies"] as const;

const relatedCapabilities = [
    ["UX & Product Design", "Research and journey design that bakes inclusive patterns into products before a single screen is built.", "/services/ux-product-design"],
    ["UI & Design Systems", "Accessible design tokens and governed components, so every new screen inherits the fixes by default.", "/services/ui-design-systems"],
    ["Frontend & Application Development", "Semantic, keyboard-ready production code that keeps remediated interfaces accessible as they evolve.", "/services/frontend-application-development"],
    ["Legacy Application Modernization", "Modernize an inaccessible legacy interface at the presentation layer, without rewriting the backend.", "/services/legacy-application-modernization"],
] as const;

export default function AccessibilityDevelopmentPage() {
    const structuredService = serviceJsonLd({
        name: service.title,
        serviceType: "Digital accessibility consulting and development",
        description: service.metaDescription,
        path: `/services/${service.slug}`,
        audience: "Organizations building websites, web applications and digital products",
        offers: offerings.map(([title]) => title),
    });

    return (
        <div className="service-page">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredService) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(service.faqs)) }} />
            <Header backHref="/services" backLabel="All services" />

            <Breadcrumb items={[{ name: "Home", path: "/" }, { name: "Services", path: "/services" }, { name: service.title, path: `/services/${service.slug}` }]} />

            <main id="main-content">
                <section className="service-page__hero service-page__hero--photo">
                    {service.heroImage && (
                        <div className="service-page__hero-media" aria-hidden="true">
                            {/* Photo: Compagnons (@sigmund) on Unsplash, Unsplash License - https://unsplash.com/photos/4MoIpDcSlr4 */}
                            <Image src={service.heroImage} alt="" fill priority sizes="100vw" className="service-page__hero-image" />
                            <div className="service-page__hero-scrim" />
                        </div>
                    )}
                    <div className="service-page__wrap service-page__hero-grid">
                        <div>
                            <p className="service-page__eyebrow">{service.eyebrow}</p>
                            <h1>{service.title}</h1>
                            <div className="service-page__hero-cta">
                                <Link className="service-page__button" href={contactHref}>Request an Accessibility Review <ArrowUpRight aria-hidden="true" size={18} /></Link>
                                <Link className="service-page__inline-link" href="#services">Explore Our Accessibility Services <ArrowDown aria-hidden="true" size={14} /></Link>
                            </div>
                        </div>
                        <p className="service-page__summary">{service.summary}</p>
                    </div>
                    <div className="service-page__wrap">
                        <p className="service-page__index-summary">{service.intro}</p>
                    </div>
                </section>

                <section className="service-page__section service-page__section--alt">
                    <div className="service-page__wrap">
                        <Reveal><div className="service-page__section-head"><p className="service-page__eyebrow">COMMON TRIGGERS</p><h2>Accessibility Challenges We Solve</h2></div></Reveal>
                        <div className="service-page__situations">{service.situations.map((situation, index) => <Reveal className="service-page__situation" key={situation} index={index}><span>0{index + 1}</span><p>{situation}</p></Reveal>)}</div>
                    </div>
                </section>

                <section className="service-page__section" id="services">
                    <div className="service-page__wrap">
                        <Reveal><div className="service-page__section-head"><p className="service-page__eyebrow">WHAT WE OFFER</p><h2>Our Accessibility Services</h2><p className="service-page__index-summary">Engage us for a single service or the full path from assessment to ongoing governance.</p></div></Reveal>
                        <div className="service-page__text-grid">
                            {offerings.map(([title, lead, items], index) => (
                                <Reveal className="service-page__text-grid-item" key={title} index={index % 2}>
                                    <span>0{index + 1}</span>
                                    <h3>{title}</h3>
                                    <p>{lead}</p>
                                    <ul className="service-page__list">{items.map((item) => <li key={item}>{item}</li>)}</ul>
                                    {title.startsWith("VPAT") && <p className="service-page__note">A VPAT is a reporting template; an ACR is the completed report. Neither is a certification, and conformance is only stated where testing supports it.</p>}
                                </Reveal>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="service-page__section service-page__section--alt">
                    <div className="service-page__wrap">
                        <Reveal><div className="service-page__section-head"><p className="service-page__eyebrow">OUR METHODOLOGY</p><h2>How We Make Accessibility Stick</h2></div></Reveal>
                        <div className="service-page__process service-page__process--four">{service.process.map(([title, description], index) => <Reveal className="service-page__process-step" key={title} index={index}><span>0{index + 1}</span><h3><CircleArrowRight aria-hidden="true" size={22} />{title}</h3><p>{description}</p></Reveal>)}</div>
                        <Reveal>
                            <div className="service-page__flow service-page__flow--after">
                                {sourceFlow.map((step, index) => (
                                    <Fragment key={step}>
                                        {index > 0 && <ArrowRight aria-hidden="true" size={18} className="service-page__flow-arrow" />}
                                        <span className="service-page__flow-step">{step}</span>
                                    </Fragment>
                                ))}
                            </div>
                            <p className="service-page__note">Fixing at the source: one correction, applied everywhere.</p>
                        </Reveal>
                        <p className="service-page__after"><Link className="service-page__inline-link" href={contactHref}>Request an Accessibility Review <ArrowUpRight aria-hidden="true" size={14} /></Link></p>
                    </div>
                </section>

                <section className="service-page__section">
                    <div className="service-page__wrap">
                        <Reveal><div className="service-page__section-head"><p className="service-page__eyebrow">AI-ASSISTED TESTING</p><h2>How AI Speeds Up Accessibility Testing</h2><p className="service-page__index-summary">Automated and AI-assisted tools surface many common issues quickly, but a significant share of WCAG success criteria require human judgement. We use AI to accelerate the work, and people to confirm it.</p></div></Reveal>
                        <Reveal>
                            <div className="service-page__table-wrap" role="region" aria-label="AI-assisted testing stages" tabIndex={0}>
                                <table className="service-page__table">
                                    <caption className="sr-only">How automation and human verification divide accessibility testing work</caption>
                                    <thead><tr><th scope="col">Stage</th><th scope="col">Where automation and AI help</th><th scope="col">What we verify by hand</th></tr></thead>
                                    <tbody>{aiTesting.map(([stage, automated, manual]) => <tr key={stage}><th scope="row">{stage}</th><td>{automated}</td><td>{manual}</td></tr>)}</tbody>
                                </table>
                            </div>
                            <p className="service-page__note">We can also work with the accessibility tools your organization already licenses. We don&apos;t use or recommend accessibility overlays.</p>
                        </Reveal>
                    </div>
                </section>

                <section className="service-page__section service-page__section--alt">
                    <div className="service-page__wrap">
                        <Reveal><div className="service-page__section-head"><p className="service-page__eyebrow">STANDARDS &amp; GUIDELINES</p><h2>Accessibility Standards and Regulations</h2><p className="service-page__index-summary">Technical standards define how accessibility is measured. Laws and regulations define who must meet a standard, and where. We test against technical standards and help you map them to the obligations that apply to you.</p></div></Reveal>
                        <Reveal>
                            <div className="service-page__table-wrap" role="region" aria-label="Accessibility standards and regulations" tabIndex={0}>
                                <table className="service-page__table">
                                    <caption className="sr-only">Accessibility technical standards and legal frameworks</caption>
                                    <thead><tr><th scope="col">Name</th><th scope="col">Type</th><th scope="col">What it covers</th></tr></thead>
                                    <tbody>{standards.map(([name, href, type, covers]) => <tr key={name}><th scope="row">{href ? <a href={href} target="_blank" rel="noreferrer">{name}<span className="sr-only"> (opens in a new tab)</span></a> : name}</th><td>{type}</td><td>{covers}</td></tr>)}</tbody>
                                </table>
                            </div>
                            <p className="service-page__note">Which obligations apply depends on your organization, sector and markets. We help you meet technical standards and document your progress; we don&apos;t provide legal advice or guarantee legal compliance. Last reviewed: December 2026.</p>
                        </Reveal>
                    </div>
                </section>

                <section className="service-page__section">
                    <div className="service-page__wrap">
                        <Reveal><div className="service-page__section-head"><p className="service-page__eyebrow">WHY PIXEL EXACT</p><h2>Why Teams Choose Pixel Exact for Accessibility</h2></div></Reveal>
                        <Reveal>
                            <div className="service-page__outcomes">
                                {service.outcomes.map((outcome) => {
                                    const split = outcome.indexOf(":");
                                    return <p key={outcome}><Check aria-hidden="true" size={18} /><strong>{outcome.slice(0, split)}:</strong>&nbsp;{outcome.slice(split + 1).trim()}</p>;
                                })}
                            </div>
                            <div className="service-page__chip-group">
                                <h3>Who we work with</h3>
                                <ul className="service-page__chips service-page__chips--start">{audiences.map((audience) => <li className="service-page__chip" key={audience}>{audience}</li>)}</ul>
                            </div>
                        </Reveal>
                    </div>
                </section>

                <section className="service-page__section service-page__section--alt">
                    <div className="service-page__wrap">
                        <Reveal><div className="service-page__section-head"><p className="service-page__eyebrow">FREQUENTLY ASKED QUESTIONS</p><h2>Accessibility Questions, Answered</h2></div></Reveal>
                        <div className="service-page__faqs">{service.faqs.map(([question, answer], index) => <Reveal key={question} index={index}><details className="service-page__faq"><summary>{question}</summary><p>{answer}</p></details></Reveal>)}</div>
                    </div>
                </section>

                <section className="service-page__section">
                    <div className="service-page__wrap">
                        <Reveal><div className="service-page__section-head"><p className="service-page__eyebrow">NEXT STEPS & COMPLEMENTARY CAPABILITIES</p><h2>Often paired with this work.</h2></div></Reveal>
                        <div className="service-page__related">{relatedCapabilities.map(([title, description, href], index) => <Reveal key={title} index={index}><Link className="service-page__related-card" href={href}><h3>{title}</h3><p>{description}</p><ArrowUpRight aria-hidden="true" size={18} /></Link></Reveal>)}</div>
                    </div>
                </section>

                <section className="service-page__cta"><div className="service-page__wrap"><p className="service-page__eyebrow">READY WHEN YOU ARE</p><h2>Find out where your product stands.</h2><p>Tell us about your website or application, and we&apos;ll recommend the right starting point, from a focused audit to a full remediation program.</p><Link className="service-page__button" href={contactHref}>Request an Accessibility Review <ArrowUpRight aria-hidden="true" size={18} /></Link></div></section>
            </main>

            <Footer />
        </div>
    );
}
