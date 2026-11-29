import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { GitHubIcon, LinkedInIcon, XIcon } from "./icons/SocialIcons";
import { scrollToElement, scrollToTop } from "../lib/motion";
import { Magnetic } from "./Magnetic";

const navLinks = [
  { name: "Work", id: "projects" },
  { name: "Process", id: "process" },
  { name: "Services", id: "services" },
  { name: "About", id: "about" },
  { name: "Contact", id: "contact" },
];

const connectLinks = [
  { name: "Email", href: "mailto:goodnessiyamah1@gmail.com" },
  { name: "WhatsApp", href: "https://wa.me/2348072027335" },
  { name: "Direct Call", href: "tel:+2348072027335" },
  { name: "X", href: "https://x.com/IGoodnessIyamah" },
  { name: "LinkedIn", href: "https://linkedin.com/in/goodnessiyamah" },
  { name: "GitHub", href: "https://github.com/GoodnessFx" },
];

const socialLinks = [
  { href: "https://x.com/IGoodnessIyamah", Icon: XIcon, label: "X" },
  { href: "https://github.com/GoodnessFx", Icon: GitHubIcon, label: "GitHub" },
  { href: "https://linkedin.com/in/goodnessiyamah", Icon: LinkedInIcon, label: "LinkedIn" },
];

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"],
  });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });
  const wordmarkOpacity = useTransform(smoothProgress, [0.05, 0.72], [0.12, 1]);
  const wordmarkGlow = useTransform(
    smoothProgress,
    [0.05, 0.8],
    ["drop-shadow(0 0 6px var(--rim-faint))", "drop-shadow(0 0 34px var(--rim-strong))"],
  );

  return (
    <footer ref={footerRef} className="footer">
      <div className="section-shell">
        <div className="footer-cta">
          <div>
            <span className="section-label">Start a conversation</span>
            <h2 className="display-title">Let&apos;s build what&apos;s next.</h2>
          </div>
          <Magnetic>
            <a className="button-primary" href="mailto:goodnessiyamah1@gmail.com?subject=Let%27s%20build%20something">
              Email Goodness
              <ArrowUpRight size={16} />
            </a>
          </Magnetic>
        </div>

        <div className="footer-bottom">
          <div className="footer-brand">
            <button type="button" className="font-display text-4xl font-semibold tracking-[-0.06em]" onClick={scrollToTop} aria-label="Back to top">
              IG
            </button>
            <p>
              Full stack developer and Web3 builder from Lagos, Nigeria, building websites, SaaS products, and smart contracts.
            </p>
            <div className="mt-6 flex gap-2">
              {socialLinks.map(({ href, Icon, label }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="icon-button" aria-label={label}>
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          <div className="footer-links">
            <h3>Navigate</h3>
            <ul>
              {navLinks.map((link) => (
                <li key={link.id}>
                  <button type="button" onClick={() => scrollToElement(`#${link.id}`)}>{link.name}</button>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-links">
            <h3>Connect</h3>
            <ul>
              {connectLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} target={link.href.startsWith("http") ? "_blank" : undefined} rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="footer-wordmark-wrap" aria-hidden="true">
        <motion.p className="footer-wordmark" style={{ opacity: wordmarkOpacity, filter: wordmarkGlow }}>IG</motion.p>
      </div>

      <div className="section-shell">
        <div className="footer-legal">
          <span>© 2026 Goodness Iyamah. All rights reserved.</span>
          <span>Full stack execution. Product thinking. Web3 native.</span>
          <button type="button" className="icon-button !h-9 !w-9" onClick={scrollToTop} aria-label="Back to top">
            <ArrowUp size={15} />
          </button>
        </div>
      </div>
    </footer>
  );
}
