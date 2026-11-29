import { motion } from "framer-motion";
import { ScrollScene } from "./ScrollScene";

interface CompetencyPanel {
  title: string;
  lines: string[];
}

const panels: CompetencyPanel[] = [
  {
    title: "ERC Standards",
    lines: [
      "ERC-20 ......... permit · SafeERC20 · fee-on-transfer",
      "ERC-721 ........ reentrancy protection",
      "ERC-1155 ....... batch operations",
      "ERC-4626 ....... inflation attack prevention",
      "EIP-712 ........ structured data signatures",
    ],
  },
  {
    title: "Security Patterns",
    lines: [
      "CEI Pattern .... Check-Effects-Interactions enforced",
      "ReentrancyGuard  nonReentrant on all state mutations",
      "RBAC ........... Role-Based Access Control",
      "ecrecover ...... address(0) guard on all sig recovery",
      "Oracle Safety .. staleness checks on price feeds",
    ],
  },
  {
    title: "Gas Optimization",
    lines: [
      "Storage Packing  tight variable layout in structs",
      "SLOAD Caching .. local vars for repeated reads",
      "Calldata ........ prefer over memory for read-only",
      "Unchecked Math . overflow-safe arithmetic blocks",
      "EIP-1167 ....... minimal proxy for clone deploy",
    ],
  },
  {
    title: "Toolchain & Deploy",
    lines: [
      "Foundry ........ forge · cast · anvil",
      "Hardhat ........ full test suite integration",
      "Slither ........ static analysis pre-deploy",
      "Deployments .... Sepolia · Mumbai · Base · Polygon",
      "Proxy Patterns . Transparent + UUPS",
    ],
  },
];

function TerminalPanel({ title, lines, delay }: CompetencyPanel & { delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="liquid-glass p-7"
    >
      <h3 className="mb-6 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--text-secondary)]">{title}</h3>
      <div className="space-y-3 font-mono text-[11px] leading-relaxed">
        {lines.map((line) => {
          const [label, ...value] = line.split(" ");
          return (
            <div className="flex items-start justify-between gap-4" key={line}>
              <span className="shrink-0 text-[var(--text-dim)]">{label}</span>
              <span className="text-right text-[var(--text-primary)]">{value.join(" ")}</span>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}

export function Competencies() {
  return (
    <section id="competencies" className="section-pad" aria-labelledby="competencies-title">
      <div className="section-shell">
        <ScrollScene>
          <span className="section-label">Smart contracts</span>
          <h2 id="competencies-title" className="section-title max-w-5xl">Security first. Gas optimized. Audit ready.</h2>
          <div className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-2">
            {panels.map((panel, index) => <TerminalPanel key={panel.title} {...panel} delay={index * 0.07} />)}
          </div>
        </ScrollScene>
      </div>
    </section>
  );
}
