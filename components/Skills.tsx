import { motion } from "framer-motion";
import { Code2, Layers, Monitor, ShieldCheck, Smartphone, Zap, type LucideIcon } from "lucide-react";
import { ScrollScene } from "./ScrollScene";
import { SpotlightCard } from "./SpotlightCard";

interface Skill {
  icon: LucideIcon;
  title: string;
  tags: string[];
}

const skills: Skill[] = [
  {
    icon: Code2,
    title: "Smart Contract Engineering",
    tags: ["Solidity", "EVM", "Foundry", "Hardhat", "Slither", "OpenZeppelin"],
  },
  {
    icon: Layers,
    title: "DeFi & ERC Standards",
    tags: ["ERC-20", "ERC-721", "ERC-1155", "ERC-4626", "EIP-712", "UUPS Proxy"],
  },
  {
    icon: ShieldCheck,
    title: "Security First Engineering",
    tags: ["CEI Pattern", "ReentrancyGuard", "RBAC", "ZK Verification", "Oracle Safety", "Audit Ready"],
  },
  {
    icon: Monitor,
    title: "Frontend & Web3 UI",
    tags: ["React", "TypeScript", "Next.js", "Vite", "Tailwind", "wagmi", "Viem", "RainbowKit"],
  },
  {
    icon: Smartphone,
    title: "Mobile & Backend",
    tags: ["React Native", "Expo", "Node.js", "Hono", "Supabase", "WebSockets"],
  },
  {
    icon: Zap,
    title: "Gas Optimization & Architecture",
    tags: ["Storage Packing", "EIP-1167", "SLOAD Caching", "Unchecked Math", "Clean Code", "Scalable Systems"],
  },
];

const buildingToward = [
  "DeFi Protocol Security",
  "AI Agent Systems",
  "Formal Verification",
  "On-Chain Finance & MEV",
  "Layer 2 Infrastructure",
  "Spatial Computing",
];

export function Skills() {
  return (
    <section id="skills" className="section-pad" aria-labelledby="skills-title">
      <div className="section-shell">
        <ScrollScene>
          <span className="section-label">Expertise</span>
          <h2 id="skills-title" className="section-title">What I bring to the table.</h2>

          <div className="services-grid mt-16">
            {skills.map((skill, index) => (
              <SpotlightCard key={skill.title} className="service-card" delay={index * 0.05}>
                <span className="icon-button !h-11 !w-11"><skill.icon size={19} /></span>
                <div>
                  <h3 className="card-title">{skill.title}</h3>
                  <div className="service-tags">
                    {skill.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-16 flex flex-col gap-6 border-y border-[var(--rim-faint)] py-10 md:flex-row md:items-center"
          >
            <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--text-dim)]">Building toward</span>
            <div className="flex flex-wrap gap-2">
              {buildingToward.map((item) => <span className="tag" key={item}>{item}</span>)}
            </div>
          </motion.div>
        </ScrollScene>
      </div>
    </section>
  );
}
