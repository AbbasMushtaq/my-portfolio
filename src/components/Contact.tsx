"use client";

import { Check, Copy, Download, Mail, MapPin, Phone, Send } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { FormEvent, useState } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { SpotlightCard } from "./SpotlightCard";

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [copiedMsg, setCopiedMsg] = useState(false);
  const [composed, setComposed] = useState<{
    mailtoUrl: string;
    gmailUrl: string;
    plainText: string;
  } | null>(null);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_DATA.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  async function handleCopyMessage() {
    if (!composed) return;
    try {
      await navigator.clipboard.writeText(composed.plainText);
      setCopiedMsg(true);
      window.setTimeout(() => setCopiedMsg(false), 2000);
    } catch {
      setCopiedMsg(false);
    }
  }

  function handleFormSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const senderName = String(formData.get("name") ?? "").trim();
    const senderEmail = String(formData.get("email") ?? "").trim();
    const subject = String(formData.get("subject") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    const body = `From: ${senderName} (${senderEmail})\n\n${message}`;
    const mailtoUrl = `mailto:${PORTFOLIO_DATA.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      PORTFOLIO_DATA.email
    )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const plainText = `To: ${PORTFOLIO_DATA.email}\nSubject: ${subject}\n\n${body}`;

    setComposed({ mailtoUrl, gmailUrl, plainText });
    window.location.href = mailtoUrl;
  }

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Contact"
            title="Let's Connect"
            description="Recruiters, hiring managers, and software teams are welcome to reach out for Software Engineer or Full-Stack Developer opportunities."
          />
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Column: Direct Contact Info & CV Download */}
          <Reveal className="lg:col-span-5">
            <SpotlightCard className="flex h-full flex-col justify-between border-[var(--border-accent)] p-5 sm:p-8">
              <div
                aria-hidden="true"
                className="accent-hairline absolute inset-x-0 top-0 h-px"
              />

              <div>
                <span className="inline-block rounded-md border border-[var(--border-accent)] bg-[var(--accent-muted)] px-3 py-1 font-mono text-xs font-medium text-[var(--accent-soft)]">
                  Direct Contact
                </span>

                <h3 className="mt-5 text-xl font-semibold tracking-tight text-[var(--text-primary)]">
                  Get in touch directly
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                  I am open to full-time roles, internships, and full-stack
                  collaboration. Feel free to email me or download my CV below.
                </p>

                <dl className="mt-6 space-y-4 border-t border-[var(--border-subtle)] pt-6">
                  <div>
                    <dt className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
                      Email
                    </dt>
                    <dd className="mt-1">
                      <a
                        href={`mailto:${PORTFOLIO_DATA.email}`}
                        className="break-all text-base font-medium text-[var(--text-primary)] transition-colors duration-200 hover:text-[var(--accent-soft)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
                      >
                        {PORTFOLIO_DATA.email}
                      </a>
                    </dd>
                  </div>

                  <div>
                    <dt className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
                      Phone
                    </dt>
                    <dd className="mt-1">
                      <a
                        href={`tel:${PORTFOLIO_DATA.phone.replace(/\s+/g, "")}`}
                        className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)] transition-colors duration-200 hover:text-[var(--accent-soft)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
                      >
                        <Phone
                          className="h-4 w-4 text-[var(--accent)]"
                          aria-hidden="true"
                        />
                        <span>{PORTFOLIO_DATA.phone}</span>
                      </a>
                    </dd>
                  </div>

                  <div>
                    <dt className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
                      Location
                    </dt>
                    <dd className="mt-1 inline-flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)]">
                      <MapPin
                        className="h-4 w-4 text-[var(--accent)]"
                        aria-hidden="true"
                      />
                      <span>{PORTFOLIO_DATA.location}</span>
                    </dd>
                  </div>

                  {PORTFOLIO_DATA.socialLinks.length > 0 ? (
                    <div>
                      <dt className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
                        Profiles
                      </dt>
                      <dd className="mt-2 flex flex-wrap gap-2">
                        {PORTFOLIO_DATA.socialLinks.map((social) => (
                          <a
                            key={social.href}
                            href={social.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-outline-luxury rounded-md px-3 py-1.5 text-xs font-medium"
                          >
                            {social.label}
                          </a>
                        ))}
                      </dd>
                    </div>
                  ) : null}
                </dl>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-col gap-3 border-t border-[var(--border-subtle)] pt-6">
                <div className="flex flex-col gap-3 min-[380px]:flex-row min-[380px]:flex-wrap">
                  <a
                    href={`mailto:${PORTFOLIO_DATA.email}`}
                    className="btn-accent-shine inline-flex flex-1 items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Email Me</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="btn-outline-luxury inline-flex items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      {copied ? (
                        <motion.span
                          key="copied"
                          initial={{ opacity: 0, scale: 0.85 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.85 }}
                          transition={{ duration: 0.15 }}
                          className="inline-flex items-center gap-2"
                        >
                          <Check
                            className="h-4 w-4 text-[var(--accent)]"
                            aria-hidden="true"
                          />
                          <span>Copied!</span>
                        </motion.span>
                      ) : (
                        <motion.span
                          key="copy"
                          initial={{ opacity: 0, scale: 0.85 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.85 }}
                          transition={{ duration: 0.15 }}
                          className="inline-flex items-center gap-2"
                        >
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          <span>Copy Email</span>
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>
                </div>

                <a
                  href={PORTFOLIO_DATA.cvPath}
                  download={PORTFOLIO_DATA.cvFileName}
                  className="btn-outline-luxury inline-flex w-full items-center justify-center gap-2 rounded-lg border-[var(--border-accent)] bg-[var(--accent-muted)] px-5 py-3 text-sm font-semibold text-[var(--accent-soft)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download CV</span>
                </a>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* Right Column: Email Compose Form */}
          <Reveal delay={100} className="lg:col-span-7">
            <SpotlightCard className="h-full p-5 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-lg font-semibold tracking-tight text-[var(--text-primary)]">
                  Send a Message
                </h3>
                <span className="rounded-md border border-[var(--border-accent)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--accent-soft)]">
                  To: {PORTFOLIO_DATA.email}
                </span>
              </div>

              <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                Fill in your details below and click{" "}
                <span className="font-medium text-[var(--text-secondary)]">
                  Send Message
                </span>{" "}
                to open your email app pre-addressed to{" "}
                <a
                  href={`mailto:${PORTFOLIO_DATA.email}`}
                  className="font-medium text-[var(--accent-soft)] underline underline-offset-2 hover:text-[var(--text-primary)]"
                >
                  {PORTFOLIO_DATA.email}
                </a>
                .
              </p>

              <form onSubmit={handleFormSubmit} className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-[var(--text-secondary)]"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      placeholder="Your name"
                      className="mt-1.5 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent)] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-[var(--text-secondary)]"
                    >
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      placeholder="you@company.com"
                      className="mt-1.5 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent)] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-medium text-[var(--text-secondary)]"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    placeholder="Opportunity / Inquiry"
                    className="mt-1.5 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent)] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-[var(--text-secondary)]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    placeholder="Write your message here..."
                    className="mt-1.5 w-full resize-y rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent)] focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <button
                    type="submit"
                    className="btn-accent-shine inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Send Message</span>
                  </button>
                </div>

                <AnimatePresence>
                  {composed ? (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      role="status"
                      className="space-y-2.5 rounded-lg border border-[var(--border-accent)] bg-[var(--accent-muted)] p-3.5 text-xs leading-relaxed text-[var(--accent-soft)]"
                    >
                      <p>
                        Opening your email app to send to{" "}
                        <span className="font-semibold">
                          {PORTFOLIO_DATA.email}
                        </span>
                        . You can also send directly using one of these options:
                      </p>
                      <div className="flex flex-wrap gap-2">
                        <a
                          href={composed.mailtoUrl}
                          className="rounded-md border border-[var(--border-accent)] bg-[var(--bg-surface)] px-2.5 py-1 font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent-soft)]"
                        >
                          Open Email App
                        </a>
                        <a
                          href={composed.gmailUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-md border border-[var(--border-accent)] bg-[var(--bg-surface)] px-2.5 py-1 font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent-soft)]"
                        >
                          Open in Gmail
                        </a>
                        <button
                          type="button"
                          onClick={handleCopyMessage}
                          className="rounded-md border border-[var(--border-accent)] bg-[var(--bg-surface)] px-2.5 py-1 font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent-soft)]"
                        >
                          {copiedMsg ? "Message Copied!" : "Copy Message"}
                        </button>
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </form>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
