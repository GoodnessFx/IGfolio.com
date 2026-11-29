import { motion } from "framer-motion";
import { FileText } from "lucide-react";
import { Magnetic } from "./Magnetic";

const stats = [
  { value: "3+", label: "Years" },
  { value: "15+", label: "Projects" },
  { value: "8+", label: "Industries" },
  { value: "3+", label: "EVM Chains" },
];

const attributes = [
  "Systems thinker",
  "Security first",
  "Product minded",
  "Web3 native",
  "Lagos, Nigeria",
  "Remote-ready",
];

export function About() {
  return (
    <section id="about" className="section-pad" aria-labelledby="about-title">
      <div className="section-shell">
        <div className="about-layout">
          <motion.div
            className="about-visual"
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, ease: [0.2, 0.75, 0.2, 1] }}
          >
            <div className="liquid-glass portrait-card">
              <img src="/images/ig.webp" alt="Goodness Iyamah" loading="lazy" decoding="async" width="994" height="1200" />
              <div className="portrait-caption">
                <strong>Goodness Iyamah</strong>
                <span>Software Engineer · Web3 &amp; Full Stack</span>
              </div>
            </div>

            <div className="about-stats">
              {stats.map((stat) => (
                <div className="about-stat" key={stat.label}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="about-copy"
            initial={{ opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.2, 0.75, 0.2, 1] }}
          >
            <span className="section-label">About me</span>
            <h2 id="about-title" className="section-title">
              I&apos;m IG, full stack developer and Web3 builder.
            </h2>

            <p>
              I&apos;m a full stack developer and smart contract engineer based in Lagos, Nigeria. I build across the full product surface, React frontends, Node/Hono APIs, Supabase backends, and Solidity contracts deployed on EVM chains.
            </p>
            <p>
              My work spans websites, SaaS products, e-commerce storefronts, and Web3 protocols, connected by the same discipline: clean architecture, product thinking, and shipping things real users actually touch.
            </p>
            <p>
              I&apos;m also the founder of <strong>Growth Network</strong>, where I work on connecting builders with resources and opportunities across Africa&apos;s tech ecosystem.
            </p>
            <p className="!text-[var(--text-primary)]">
              I think in systems. I care about the quality of what ships, not just the speed of what gets pushed.
            </p>

            <div className="liquid-glass about-quote">
              <p>&ldquo;I build for the end result, working software in the hands of real users, not just impressive demos.&rdquo;</p>
            </div>

            <div className="attribute-list">
              {attributes.map((attribute) => <span className="tag" key={attribute}>{attribute}</span>)}
            </div>

            <Magnetic>
              <a className="button-ghost" href="/resume.pdf" target="_blank" rel="noopener noreferrer">
                <FileText size={15} />
                View CV
              </a>
            </Magnetic>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
