import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { SOCIAL_LINKS } from '../data/portfolioData';
import MagneticButton from './MagneticButton';

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [draftState, setDraftState] = useState(null);
  const [copiedDraft, setCopiedDraft] = useState(false);

  const validate = () => {
    const next = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim() || !emailPattern.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please write a short message (at least 10 characters).';
    }
    return next;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SOCIAL_LINKS.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${SOCIAL_LINKS.email}`;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const subject = `Portfolio Inquiry from ${form.name.trim()}`;
    const body = `Hi Sharon,\n\n${form.message.trim()}\n\n— ${form.name.trim()}\nReply to: ${form.email.trim()}`;
    const mailtoHref = `mailto:${SOCIAL_LINKS.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    setDraftState({ subject, body, mailtoHref });
    window.location.href = mailtoHref;
  };

  const handleCopyDraft = async () => {
    if (!draftState) return;
    try {
      await navigator.clipboard.writeText(
        `To: ${SOCIAL_LINKS.email}\nSubject: ${draftState.subject}\n\n${draftState.body}`
      );
      setCopiedDraft(true);
      setTimeout(() => setCopiedDraft(false), 2400);
    } catch {
      // Fallback ignored gracefully
    }
  };

  const socialCards = [
    {
      name: 'GitHub',
      url: SOCIAL_LINKS.github,
      icon: Github,
      placeholderNote: 'Profile URL coming soon',
    },
    {
      name: 'LinkedIn',
      url: SOCIAL_LINKS.linkedin,
      icon: Linkedin,
      placeholderNote: 'Profile URL coming soon',
    },
  ];

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative scroll-mt-24 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[34px] border border-[#FF69B4]/25 bg-gradient-to-br from-[#340226]/90 via-[#210017]/95 to-[#13000F] p-6 shadow-[0_30px_90px_-24px_rgba(255,20,147,0.35)] sm:p-10 lg:p-14">
          {/* Glowing pink gradient ambient backdrop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 -right-24 h-80 w-80 rounded-full bg-[#FF1493]/30 blur-[120px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 -left-24 h-80 w-80 rounded-full bg-[#FF00A8]/22 blur-[120px]"
          />

          <div className="relative grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left Info & Direct Channels */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65 }}
              className="flex flex-col justify-between lg:col-span-5"
            >
              <div>
                <span className="eyebrow-pill mb-5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FF1493]" />
                  <span>07 // START A CONVERSATION</span>
                </span>

                <h2
                  id="contact-heading"
                  className="font-display text-4xl leading-[1.06] font-extrabold tracking-[-0.03em] text-white sm:text-5xl"
                >
                  HAVE AN IDEA?{' '}
                  <span className="text-gradient-pink">LET&apos;S CONNECT.</span>
                </h2>

                <p className="mt-5 text-base leading-relaxed text-[#D6A3C2]">
                  Whether it&apos;s an interesting project, a creative collaboration, or simply a
                  conversation about technology, I&apos;d love to connect.
                </p>

                {/* Primary Email Box */}
                <div className="mt-8 rounded-2xl border border-[#FF69B4]/25 bg-[#13000F]/70 p-5">
                  <p className="font-mono text-[10px] tracking-[0.2em] text-[#FF69B4] uppercase">
                    Direct Email
                  </p>
                  <a
                    href={`mailto:${SOCIAL_LINKS.email}`}
                    className="mt-1.5 block font-mono text-sm font-semibold break-all text-white transition-colors hover:text-[#FF88CA] sm:text-base"
                  >
                    {SOCIAL_LINKS.email}
                  </a>

                  <div className="mt-4 flex flex-wrap gap-3">
                    <MagneticButton
                      href={`mailto:${SOCIAL_LINKS.email}`}
                      className="gap-2 rounded-full bg-gradient-to-r from-[#FF1493] to-[#FF00A8] px-5 py-2.5 text-sm font-bold text-white shadow-[0_0_24px_-6px_rgba(255,20,147,0.8)]"
                    >
                      <Mail className="h-4 w-4" />
                      <span>Email Me</span>
                    </MagneticButton>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-2 rounded-full border border-[#FF69B4]/30 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-[#D6A3C2] transition-colors hover:border-[#FF1493] hover:text-white"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-4 w-4 text-[#FF69B4]" />
                          <span className="text-white">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" />
                          <span>Copy Email</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* Social Links (Editable Placeholders until Live URLs Added) */}
              <div className="mt-8 border-t border-[#FF69B4]/16 pt-6">
                <p className="mb-3 font-mono text-[10px] tracking-[0.2em] text-[#D6A3C2]/80 uppercase">
                  Social Profiles
                </p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {socialCards.map((social) => {
                    const Icon = social.icon;
                    if (social.url) {
                      return (
                        <a
                          key={social.name}
                          href={social.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-center justify-between rounded-2xl border border-[#FF69B4]/25 bg-[#13000F]/65 px-4 py-3.5 transition-all hover:border-[#FF1493] hover:bg-[#FF1493]/14"
                        >
                          <span className="flex items-center gap-3 text-sm font-semibold text-white">
                            <Icon className="h-4 w-4 text-[#FF69B4]" />
                            {social.name}
                          </span>
                          <ExternalLink className="h-4 w-4 text-[#D6A3C2] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                        </a>
                      );
                    }
                    return (
                      <div
                        key={social.name}
                        className="flex items-center justify-between rounded-2xl border border-dashed border-[#FF69B4]/24 bg-[#13000F]/45 px-4 py-3.5"
                      >
                        <div className="flex items-center gap-3">
                          <Icon className="h-4 w-4 text-[#FF69B4]/80" />
                          <div>
                            <p className="text-sm font-semibold text-white">{social.name}</p>
                            <p className="font-mono text-[10px] text-[#D6A3C2]/75">
                              {social.placeholderNote}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>

            {/* Right Column — Validated Interactive Contact Form */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="lg:col-span-7"
            >
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-3xl border border-[#FF69B4]/22 bg-[#140010]/78 p-6 backdrop-blur-xl sm:p-8"
              >
                <div className="mb-6 flex items-center justify-between gap-2">
                  <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                    Send a Message
                  </h3>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-widest text-[#FF88CA] uppercase">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#FF1493]" />
                    <span>Opens Your Email Client</span>
                  </span>
                </div>

                <div className="space-y-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block font-mono text-xs tracking-wider text-[#D6A3C2] uppercase"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, name: e.target.value }));
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      className="w-full rounded-2xl border border-[#FF69B4]/25 bg-[#240019]/75 px-4 py-3.5 text-sm text-white placeholder-[#D6A3C2]/45 transition-colors focus:border-[#FF1493] focus:outline-none"
                    />
                    {errors.name && (
                      <p id="contact-name-error" className="mt-1.5 text-xs text-[#FF88CA]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-2 block font-mono text-xs tracking-wider text-[#D6A3C2] uppercase"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, email: e.target.value }));
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      className="w-full rounded-2xl border border-[#FF69B4]/25 bg-[#240019]/75 px-4 py-3.5 text-sm text-white placeholder-[#D6A3C2]/45 transition-colors focus:border-[#FF1493] focus:outline-none"
                    />
                    {errors.email && (
                      <p id="contact-email-error" className="mt-1.5 text-xs text-[#FF88CA]">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-2 block font-mono text-xs tracking-wider text-[#D6A3C2] uppercase"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      value={form.message}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, message: e.target.value }));
                        if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      placeholder="Tell me about an idea, project, or just say hello..."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      className="w-full resize-none rounded-2xl border border-[#FF69B4]/25 bg-[#240019]/75 px-4 py-3.5 text-sm text-white placeholder-[#D6A3C2]/45 transition-colors focus:border-[#FF1493] focus:outline-none"
                    />
                    {errors.message && (
                      <p id="contact-message-error" className="mt-1.5 text-xs text-[#FF88CA]">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <MagneticButton
                      type="submit"
                      className="gap-2.5 rounded-full bg-gradient-to-r from-[#FF1493] via-[#FF00A8] to-[#FF69B4] px-7 py-3.5 text-sm font-bold text-white shadow-[0_0_28px_-4px_rgba(255,20,147,0.85)]"
                    >
                      <Send className="h-4 w-4" />
                      <span>Compose in Email App</span>
                    </MagneticButton>
                    <p className="text-xs text-[#D6A3C2]/80">
                      Sends directly to <span className="text-white">{SOCIAL_LINKS.email}</span>
                    </p>
                  </div>

                  {/* Honest, transparent draft status (no fake backend confirmation) */}
                  {draftState && (
                    <div
                      role="status"
                      className="mt-4 rounded-2xl border border-[#FF1493]/40 bg-[#FF1493]/12 p-4 text-sm text-white"
                    >
                      <p className="font-semibold text-[#FFB8DE]">
                        Email draft prepared for {SOCIAL_LINKS.email}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#D6A3C2]">
                        Your default email app was launched with your message pre-filled. Hit send
                        there to deliver it, or copy the message below if you prefer webmail.
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2.5">
                        <a
                          href={draftState.mailtoHref}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#FF69B4]/40 bg-[#240019] px-3.5 py-1.5 font-mono text-xs text-white hover:border-[#FF1493]"
                        >
                          <Mail className="h-3.5 w-3.5 text-[#FF69B4]" />
                          <span>Re-open Email Draft</span>
                        </a>
                        <button
                          type="button"
                          onClick={handleCopyDraft}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#FF69B4]/30 bg-white/[0.05] px-3.5 py-1.5 font-mono text-xs text-[#D6A3C2] hover:text-white"
                        >
                          {copiedDraft ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[#FF69B4]" />
                              <span>Message Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              <span>Copy Message Text</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
