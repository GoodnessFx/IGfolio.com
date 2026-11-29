import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { ScrollScene } from "./ScrollScene";

interface FocusTab {
  id: string;
  label: string;
  category: string;
  headline: string;
  description: string;
  features: { title: string; desc: string }[];
}

const tabs: FocusTab[] = [
  {
    id: "fullstack",
    label: "Full Stack Product",
    category: "FULL STACK PRODUCT",
    headline: "End-to-end products built to scale.",
    description:
      "From dashboard to database, React frontends, Node/Hono APIs, Supabase backends, and SaaS systems architected to grow past the MVP.",
    features: [
      {
        title: "Product depth",
        desc: "Auth flows, role-based access, real-time updates, and dashboards that handle real data.",
      },
      {
        title: "Full stack range",
        desc: "React + TypeScript UI, Hono/Node API layer, Supabase/PostgreSQL, owned end-to-end.",
      },
      {
        title: "SaaS architecture",
        desc: "Multi-tenant patterns, subscription logic, billing hooks, and clean component structure.",
      },
    ],
  },
  {
    id: "website",
    label: "Business Website",
    category: "BUSINESS WEBSITE",
    headline: "Sites that convert, not just look good.",
    description:
      "Marketing sites, company pages, and landing experiences built for clarity, speed, and SEO, not just aesthetics.",
    features: [
      {
        title: "Brand clarity",
        desc: "Clean hierarchy, intentional layout, and content structure that communicates instantly.",
      },
      {
        title: "SEO structure",
        desc: "Semantic HTML, meta strategy, page architecture, and performance-first foundations.",
      },
      {
        title: "Conversion",
        desc: "Clear CTAs, trust signals, responsive polish, built around actual business goals.",
      },
    ],
  },
  {
    id: "web3",
    label: "Web3 / Smart Contract",
    category: "WEB3 · SMART CONTRACT",
    headline: "On-chain systems that hold under pressure.",
    description:
      "Solidity contracts written security first, CEI patterns, reentrancy guards, audit ready structure. DApp frontends with wagmi/viem.",
    features: [
      {
        title: "Contract security",
        desc: "CEI enforcement, ReentrancyGuard, RBAC, oracle safety, and Slither static analysis pre-deploy.",
      },
      {
        title: "EVM breadth",
        desc: "ERC-20/721/1155/4626, UUPS proxies, Foundry test suites, Base/Polygon/Arbitrum deployments.",
      },
      {
        title: "DApp integration",
        desc: "wagmi v2 + viem, wallet connection flows, on-chain reads/writes, and clean UX over complex state.",
      },
    ],
  },
  {
    id: "ecommerce",
    label: "E-commerce",
    category: "E-COMMERCE",
    headline: "Storefronts built to move product.",
    description:
      "Custom storefronts and payment integrations, Paystack, Flutterwave, WhatsApp first ordering, and cart experiences for Nigerian and global markets.",
    features: [
      {
        title: "Payment rails",
        desc: "Paystack (NGN), Flutterwave (multi-currency), crypto wallet integrations, and refund flows.",
      },
      {
        title: "Product experience",
        desc: "Clean catalogue layouts, fast filtering, variable options, and cart-to-checkout without friction.",
      },
      {
        title: "Market fit",
        desc: "WhatsApp ordering, mobile-first layout, and conversion patterns that work for Nigerian shoppers.",
      },
    ],
  },
];

export function Focus() {
  const [active, setActive] = useState(tabs[0].id);
  const current = tabs.find((tab) => tab.id === active) ?? tabs[0];

  return (
    <section id="focus" className="section-pad" aria-labelledby="focus-title">
      <div className="section-shell">
        <ScrollScene>
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <span className="section-label">Choose the build</span>
              <h2 id="focus-title" className="section-title">
                See the focus.
              </h2>
            </div>
            <p className="body-copy max-w-sm md:text-right">
              Quick view of how I approach different project types.
            </p>
          </div>

          <div className="focus-layout">
            <div className="focus-tabs" role="tablist" aria-label="Project focus areas" aria-orientation="vertical">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  id={`focus-tab-${tab.id}`}
                  aria-selected={active === tab.id}
                  aria-controls={`focus-panel-${tab.id}`}
                  tabIndex={active === tab.id ? 0 : -1}
                  className="focus-tab"
                  onClick={() => setActive(tab.id)}
                  onKeyDown={(event) => {
                    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
                    event.preventDefault();

                    const currentIndex = tabs.findIndex((item) => item.id === active);
                    const nextIndex = event.key === "Home"
                      ? 0
                      : event.key === "End"
                        ? tabs.length - 1
                        : (currentIndex + (event.key === "ArrowDown" ? 1 : -1) + tabs.length) % tabs.length;
                    const nextTab = tabs[nextIndex];
                    setActive(nextTab.id);
                    document.getElementById(`focus-tab-${nextTab.id}`)?.focus();
                  }}
                >
                  <span className="font-display text-sm font-medium">{tab.label}</span>
                  <ArrowUpRight size={14} className="opacity-50" />
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                id={`focus-panel-${current.id}`}
                role="tabpanel"
                aria-labelledby={`focus-tab-${current.id}`}
                initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -12, filter: "blur(6px)" }}
                transition={{ duration: 0.38, ease: [0.2, 0.75, 0.2, 1] }}
                className="liquid-glass focus-panel"
              >
                <span className="section-label">{current.category}</span>
                <h3 className="card-title max-w-2xl">{current.headline}</h3>
                <p className="body-copy mt-5 max-w-2xl text-[15px]">{current.description}</p>

                <div className="focus-features">
                  {current.features.map((feature) => (
                    <div className="focus-feature" key={feature.title}>
                      <h4>{feature.title}</h4>
                      <p>{feature.desc}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </ScrollScene>
      </div>
    </section>
  );
}
