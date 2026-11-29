import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Loader2, XCircle } from "lucide-react";
import {
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  PhoneIcon,
  WhatsAppIcon,
  XIcon,
} from "./icons/SocialIcons";
import { ScrollScene } from "./ScrollScene";

const contactRows = [
  { label: "Email", value: "goodnessiyamah1@gmail.com", href: "mailto:goodnessiyamah1@gmail.com", icon: MailIcon },
  { label: "WhatsApp", value: "08072027335", href: "https://wa.me/2348072027335", icon: WhatsAppIcon },
  { label: "Direct Call", value: "08072027335", href: "tel:+2348072027335", icon: PhoneIcon },
  { label: "X", value: "@IGoodnessIyamah", href: "https://x.com/IGoodnessIyamah", icon: XIcon },
  { label: "LinkedIn", value: "goodnessiyamah", href: "https://linkedin.com/in/goodnessiyamah", icon: LinkedInIcon },
  { label: "GitHub", value: "@GoodnessFx", href: "https://github.com/GoodnessFx", icon: GitHubIcon },
];

type Status = "idle" | "submitting" | "success" | "error";

function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const resetTimer = useRef(0);

  useEffect(() => () => window.clearTimeout(resetTimer.current), []);

  const reset = () => {
    setName("");
    setEmail("");
    setMessage("");
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setStatus("submitting");

    try {
      const response = await fetch("https://formsubmit.co/ajax/goodnessiyamah1@gmail.com", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name,
          email,
          message,
          _subject: "New message from IG Portfolio",
          _captcha: "false",
        }),
      });

      if (response.ok) {
        setStatus("success");
        reset();
        resetTimer.current = window.setTimeout(() => setStatus("idle"), 4000);
      } else {
        setStatus("error");
        resetTimer.current = window.setTimeout(() => setStatus("idle"), 3000);
      }
    } catch {
      setStatus("error");
      resetTimer.current = window.setTimeout(() => setStatus("idle"), 3000);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor="contact-name">Name</label>
          <input
            id="contact-name"
            className="field"
            required
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Your name"
            autoComplete="name"
          />
        </div>
        <div>
          <label className="field-label" htmlFor="contact-email">Email</label>
          <input
            id="contact-email"
            className="field"
            required
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            autoComplete="email"
          />
        </div>
      </div>

      <div>
        <label className="field-label" htmlFor="contact-message">Message</label>
        <textarea
          id="contact-message"
          className="field resize-none"
          required
          rows={5}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Tell me about your project..."
        />
      </div>

      <div aria-live="polite">
        <AnimatePresence>
          {status === "success" && (
            <motion.p className="form-feedback" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <CheckCircle2 size={15} /> Message sent, I&apos;ll reply shortly.
            </motion.p>
          )}
          {status === "error" && (
            <motion.p className="form-feedback" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <XCircle size={15} /> Something went wrong. Try again or reach out directly.
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      <button
        type="submit"
        disabled={status === "submitting" || status === "success"}
        className="button-primary w-full disabled:opacity-50"
      >
        {status === "submitting" ? (
          <><Loader2 size={16} className="animate-spin" /> Sending…</>
        ) : status === "success" ? (
          <><CheckCircle2 size={16} /> Sent</>
        ) : (
          <>Send Message <ArrowUpRight size={16} /></>
        )}
      </button>
    </form>
  );
}

export function Contact() {
  return (
    <section id="contact" className="section-pad" aria-labelledby="contact-title">
      <div className="section-shell">
        <ScrollScene>
          <div className="max-w-5xl">
            <span className="section-label">Contact</span>
            <h2 id="contact-title" className="section-title">Ready to build something serious?</h2>
            <p className="body-copy mt-7 max-w-xl">
              Available for full stack roles, Web3 collaborations, and serious builds.
            </p>
          </div>

          <div className="contact-layout">
            <div className="contact-list">
              {contactRows.map((row, index) => (
                <motion.a
                  key={row.label}
                  href={row.href}
                  target={row.href.startsWith("http") ? "_blank" : undefined}
                  rel={row.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  initial={{ opacity: 0, x: -18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-30px" }}
                  transition={{ duration: 0.42, delay: index * 0.05 }}
                  className="contact-row"
                >
                  <span className="contact-row-main">
                    <span className="contact-icon"><row.icon /></span>
                    <span className="min-w-0">
                      <span className="contact-row-label">{row.label}</span>
                      <span className="contact-row-value">{row.value}</span>
                    </span>
                  </span>
                  <ArrowUpRight size={15} className="shrink-0 text-[var(--text-dim)]" />
                </motion.a>
              ))}
            </div>

            <motion.div
              className="liquid-glass contact-form-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h3 className="card-title">Send a message</h3>
              <ContactForm />
            </motion.div>
          </div>
        </ScrollScene>
      </div>
    </section>
  );
}
