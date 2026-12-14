import { Fragment } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowDown, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import Reveal from "@/components/animations/Reveal";
import Breadcrumb from "@/components/Breadcrumb/Breadcrumb";
import Footer from "@/components/Footer/Footer";
import Header from "@/components/Header/Header";
import { servicePages } from "@/components/ServicePage/serviceData";
import { absoluteUrl, buildMetadata, faqJsonLd, serviceJsonLd } from "@/lib/seo";

const service = servicePages["software-development"];
const contactHref = `/contact?service=${service.slug}`;

export const metadata: Metadata = buildMetadata({
    title: "Software Development & Product Engineering",
    description: service.metaDescription,
    path: `/services/${service.slug}`,
    ogImage: absoluteUrl("/images/social/software-development.jpg"),
});

const lifecycleFlow = ["Discover", "Plan", "Design", "Engineer", "Test", "Release", "Evolve"] as const;

// Bullets for each lifecycle stage, in the same order as service.process
// (stage title + lead line live in serviceData.ts).
const stageDetails = [
    ["Business requirement analysis and discovery workshops", "User, market and competitor research", "Feasibility and technical discovery", "Product opportunities and roadmap"],
    ["Product vision and requirements", "Functional specifications and user stories", "MVP scope and feature prioritization", "Product backlog and delivery plan"],
    ["Information architecture, journeys and wireframes", "Interactive prototypes and usability testing", "UI design, responsive layouts and design systems", "Accessibility considered from the first screen"],
    ["Solution architecture and technology selection", "Frontend and backend engineering", "APIs, integrations and database architecture", "Cloud architecture and application security considerations"],
    ["Custom web, SaaS and enterprise applications", "Progressive web apps and responsive websites", "Third-party integrations", "Application modernization"],
    ["iOS and Android applications", "Cross-platform applications", "Mobile-first product experiences", "Mobile API integrations"],
    ["Functional, UI and integration testing", "Cross-browser and responsive testing", "Accessibility and performance testing", "Automated regression testing"],
    ["CI/CD implementation and environment configuration", "Production deployment and release management", "Performance optimization", "Launch validation"],
    ["Bug fixing and ongoing support", "Feature enhancements and product evolution", "Framework upgrades and performance improvements", "Technical debt reduction"],
] as const;

const technologyGroups = [
    ["Frontend & web", ["React", "Next.js", "Angular", "Vue.js", "TypeScript", "HTML5", "CSS3 & SCSS"]],
    ["Design & prototyping", ["Figma", "Design systems"]],
] as const;

const audiences = ["Startups", "SMEs", "Enterprise organizations", "SaaS businesses", "Healthcare technology", "Fintech", "Digital agencies", "Organizations modernizing legacy systems"] as const;

const engagementModels = [
    ["Discovery Engagement", "A focused first step: research, technical discovery and a prioritized roadmap, so you can make build decisions with confidence."],
    ["MVP & New Product Build", "A defined scope for a first release, delivered in phases with clear acceptance criteria."],
    ["Dedicated Product Team", "Ongoing senior capacity across design, engineering and QA, working inside your roadmap."],
    ["Maintenance & Evolution", "Continued support, upgrades and improvements for a product already in production."],
] as const;

const relatedCapabilities = [
    ["UX & Product Design", "Start with research and validated prototypes when the product direction still needs proving.", "/services/ux-product-design"],
    ["UI & Design Systems", "A governed design system that keeps a growing product consistent across every new feature.", "/services/ui-design-systems"],
    ["Accessibility Development & Consulting", "Audits, inclusive design and remediation toward WCAG 2.2 AA, for new builds and existing products.", "/services/accessibility-development"],
    ["Legacy Application Modernization", "Modernize a legacy interface at the presentation layer while the backend keeps running.", "/services/legacy-application-modernization"],
] as const;

const FRONTEND_FAQ = "How is this different from your Frontend & Application Development service?";

export default function SoftwareDevelopmentPage() {
    const structuredService = serviceJsonLd({
        name: service.title,
        serviceType: "Software development and product engineering",
        description: service.metaDescription,
        path: `/services/${service.slug}`,
        audience: "Startups, SMEs, enterprises and SaaS businesses building software products",
        offers: service.process.map(([title]) => title),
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
                            {/* Photo: Vitaly Gariev (@silverkblack) on Unsplash, Unsplash License - https://unsplash.com/photos/Y32qbykD69g */}
                            <Image src={service.heroImage} alt="" fill priority sizes="100vw" className="service-page__hero-image" />
                            <div className="service-page__hero-scrim" />
                        </div>
                    )}
                    <div className="service-page__wrap service-page__hero-grid">
                        <div>
                            <p className="service-page__eyebrow">{service.eyebrow}</p>
                            <h1>End-to-End Software Development &amp; Product Engineering</h1>
                            <div className="service-page__hero-cta">
                                <Link className="service-page__button" href={contactHref}>Book a Product Discovery Call <ArrowUpRight aria-hidden="true" size={18} /></Link>
                                <Link className="service-page__inline-link" href="#lifecycle">See the Delivery Lifecycle <ArrowDown aria-hidden="true" size={14} /></Link>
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
                        <Reveal><div className="service-page__section-head"><p className="service-page__eyebrow">COMMON TRIGGERS</p><h2>Product Challenges We Solve</h2></div></Reveal>
                        <div className="service-page__situations">{service.situations.map((situation, index) => <Reveal className="service-page__situation" key={situation} index={index}><span>0{index + 1}</span><p>{situation}</p></Reveal>)}</div>
                    </div>
                </section>

                <section className="service-page__section">
                    <div className="service-page__wrap">
                        <Reveal><div className="service-page__section-head"><p className="service-page__eyebrow">WHAT WE BUILD</p><h2>What We Build</h2><p className="service-page__index-summary">Web, mobile and cloud software for startups, growing businesses and enterprises.</p></div></Reveal>
                        <div className="service-page__deliverables">{service.deliverables.map((deliverable, index) => <Reveal className="service-page__deliverable" key={deliverable} index={index % 2}><span>0{index + 1}</span><h3>{deliverable}</h3></Reveal>)}</div>
                    </div>
                </section>

                <section className="service-page__section service-page__section--alt" id="lifecycle">
                    <div className="service-page__wrap">
                        <Reveal><div className="service-page__section-head"><p className="service-page__eyebrow">HOW WE DELIVER</p><h2>The End-to-End Software Development Lifecycle</h2><p className="service-page__index-summary">Every engagement follows the same lifecycle. Start at the stage you need; the senior team stays with the product throughout.</p></div></Reveal>
                        <Reveal>
                            <div className="service-page__flow service-page__flow--spaced">
                                {lifecycleFlow.map((step, index) => (
                                    <Fragment key={step}>
                                        {index > 0 && <ArrowRight aria-hidden="true" size={18} className="service-page__flow-arrow" />}
                                        <span className="service-page__flow-step">{step}</span>
                                    </Fragment>
                                ))}
                            </div>
                        </Reveal>
                        <div className="service-page__text-grid">
                            {service.process.map(([title, lead], index) => {
                                const isLast = index === service.process.length - 1 && service.process.length % 2 === 1;
                                return (
                                    <Reveal className={`service-page__text-grid-item${isLast ? " service-page__text-grid-item--wide" : ""}`} key={title} index={index % 2}>
                                        <span>0{index + 1}</span>
                                        <h3>{title}</h3>
                                        <p>{lead}</p>
                                        <ul className="service-page__list">{stageDetails[index].map((item) => <li key={item}>{item}</li>)}</ul>
                                    </Reveal>
                                );
                            })}
                        </div>
                        <p className="service-page__after"><Link className="service-page__inline-link" href="/services/how-we-deliver">Explore our delivery framework <ArrowUpRight aria-hidden="true" size={14} /></Link></p>
                    </div>
                </section>

                <section className="service-page__section">
                    <div className="service-page__wrap">
                        <Reveal><div className="service-page__section-head"><p className="service-page__eyebrow">TECHNOLOGY</p><h2>Technology &amp; Platform Capabilities</h2><p className="service-page__index-summary">We choose technology to fit your product, team and long-term roadmap, not the other way round.</p></div></Reveal>
                        <Reveal>
                            {technologyGroups.map(([group, items]) => (
                                <div className="service-page__chip-group" key={group}>
                                    <h3>{group}</h3>
                                    <ul className="service-page__chips service-page__chips--start">{items.map((item) => <li className="service-page__chip" key={item}>{item}</li>)}</ul>
                                </div>
                            ))}
                            <p className="service-page__note">Backend services and APIs, databases, cloud infrastructure, CI/CD pipelines and mobile platforms are selected per project to fit your requirements and existing systems.</p>
                        </Reveal>
                    </div>
                </section>

                <section className="service-page__section service-page__section--alt">
                    <div className="service-page__wrap">
                        <Reveal><div className="service-page__section-head"><p className="service-page__eyebrow">WHY PIXEL EXACT</p><h2>Our Approach</h2></div></Reveal>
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

                <section className="service-page__section">
                    <div className="service-page__wrap">
                        <Reveal><div className="service-page__section-head"><p className="service-page__eyebrow">ENGAGEMENT MODELS</p><h2>Flexible Engagement Models</h2><p className="service-page__index-summary">Every engagement is scoped and quoted around your goals, complexity and requirements.</p></div></Reveal>
                        <div className="service-page__text-grid">{engagementModels.map(([title, text], index) => <Reveal className="service-page__text-grid-item" key={title} index={index % 2}><h3>{title}</h3><p>{text}</p></Reveal>)}</div>
                    </div>
                </section>

                <section className="service-page__section service-page__section--alt">
                    <div className="service-page__wrap">
                        <Reveal><div className="service-page__section-head"><p className="service-page__eyebrow">FREQUENTLY ASKED QUESTIONS</p><h2>Software Development Questions, Answered</h2></div></Reveal>
                        <div className="service-page__faqs">
                            {service.faqs.map(([question, answer], index) => (
                                <Reveal key={question} index={index}>
                                    <details className="service-page__faq">
                                        <summary>{question}</summary>
                                        <p>{answer}{question === FRONTEND_FAQ && <> <Link className="service-page__inline-link" href="/services/frontend-application-development">Explore Frontend &amp; Application Development <ArrowUpRight aria-hidden="true" size={14} /></Link></>}</p>
                                    </details>
                                </Reveal>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="service-page__section">
                    <div className="service-page__wrap">
                        <Reveal><div className="service-page__section-head"><p className="service-page__eyebrow">NEXT STEPS & COMPLEMENTARY CAPABILITIES</p><h2>Often paired with this work.</h2></div></Reveal>
                        <div className="service-page__related">{relatedCapabilities.map(([title, description, href], index) => <Reveal key={title} index={index}><Link className="service-page__related-card" href={href}><h3>{title}</h3><p>{description}</p><ArrowUpRight aria-hidden="true" size={18} /></Link></Reveal>)}</div>
                    </div>
                </section>

                <section className="service-page__cta"><div className="service-page__wrap"><p className="service-page__eyebrow">READY WHEN YOU ARE</p><h2>Have a product to build or rescue?</h2><p>Tell us where you are, from an idea to a live product that needs help, and we&apos;ll recommend the right first step.</p><Link className="service-page__button" href={contactHref}>Book a Product Discovery Call <ArrowUpRight aria-hidden="true" size={18} /></Link></div></section>
            </main>

            <Footer />
        </div>
    );
}
