import { ArrowUpRight } from "lucide-react";
import { scrollToElement } from "../lib/motion";
import { Magnetic } from "./Magnetic";
import { ScrollScene } from "./ScrollScene";
import { SpotlightCard } from "./SpotlightCard";

const services = [
  {
    num: "01",
    title: "Web Development",
    desc: "Custom websites, marketing pages, and dashboards. React, Vite, TypeScript, Tailwind, clean component architecture and performance first delivery.",
    tags: ["React", "TypeScript", "Vite", "Tailwind CSS", "Vercel"],
  },
  {
    num: "02",
    title: "App & SaaS Development",
    desc: "Product systems, internal tools, and workflow logic. Supabase/PostgreSQL backends, multi-role auth, real-time features, and SaaS patterns that scale past the MVP.",
    tags: ["Node.js", "Hono", "Supabase", "PostgreSQL", "Auth", "PWA"],
  },
  {
    num: "03",
    title: "Smart Contract & Web3 Dev",
    desc: "Solidity contracts written security first with Foundry tooling. ERC standards, UUPS proxies, DeFi mechanics, and full DApp frontends with wagmi/viem integration.",
    tags: ["Solidity", "Foundry", "OpenZeppelin", "wagmi", "viem", "Base"],
  },
  {
    num: "04",
    title: "E-commerce",
    desc: "Custom storefronts and payment integrations for Nigerian and global markets, Paystack, Flutterwave, WhatsApp ordering flows, and cart experiences that convert.",
    tags: ["Paystack", "Flutterwave", "React", "Storefront", "WhatsApp Commerce"],
  },
  {
    num: "05",
    title: "SEO & Technical Foundations",
    desc: "Semantic HTML structure, metadata strategy, page architecture, Core Web Vitals, and performance audits, the technical foundations that make sites discoverable.",
    tags: ["Semantic HTML", "Meta Strategy", "Core Web Vitals", "Page Architecture"],
  },
];

export function Services() {
  return (
    <section id="services" className="section-pad" aria-labelledby="services-title">
      <div className="section-shell">
        <ScrollScene>
          <div className="services-header">
            <div>
              <span className="section-label">Services</span>
              <h2 id="services-title" className="section-title">What I build.</h2>
            </div>
            <p className="body-copy max-w-sm md:text-right">
              Product thinking, technical depth, and production standards across every layer.
            </p>
          </div>

          <div className="services-grid">
            {services.map((service, index) => (
              <SpotlightCard key={service.num} className="service-card" delay={index * 0.06}>
                <div className="service-card-top">
                  <span className="font-mono text-[10px] tracking-[0.14em] text-[var(--text-dim)]">{service.num}</span>
                  <span className="icon-button !h-9 !w-9"><ArrowUpRight size={15} /></span>
                </div>
                <div>
                  <h3 className="card-title">{service.title}</h3>
                  <p>{service.desc}</p>
                </div>
                <div className="service-tags">
                  {service.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
                </div>
              </SpotlightCard>
            ))}

            <SpotlightCard className="service-card service-cta" delay={services.length * 0.06}>
              <div>
                <span className="section-label">Beyond the brief</span>
                <h3 className="card-title">Have something specific in mind?</h3>
                <p className="mt-4">
                  If your project doesn&apos;t fit a category, let&apos;s talk. Most interesting work doesn&apos;t.
                </p>
              </div>
              <Magnetic>
                <button type="button" className="button-primary" onClick={() => scrollToElement("#contact")}>
                  Let&apos;s Talk
                  <ArrowUpRight size={15} />
                </button>
              </Magnetic>
            </SpotlightCard>
          </div>
        </ScrollScene>
      </div>
    </section>
  );
}
