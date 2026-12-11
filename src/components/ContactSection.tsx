import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Instagram,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import {
  SERVICE_FORM_OPTIONS,
  STUDIO_INFO,
  buildWhatsAppUrl,
} from '../data/studioData';

interface ContactSectionProps {
  preselectedService?: string;
}

export function ContactSection({ preselectedService }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [service, setService] = useState(SERVICE_FORM_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
      setSubmitted(false);
    }
  }, [preselectedService]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedMsg = message.trim();

    if (trimmedName.length < 2) {
      setError('Please enter your name so we know who to address.');
      return;
    }
    if (trimmedMsg.length < 8) {
      setError('Please share a few details about your video or poster idea.');
      return;
    }

    setError('');
    setSubmitted(true);
  };

  const whatsappBriefUrl = buildWhatsAppUrl(
    `Hi ${STUDIO_INFO.name},\nName: ${name.trim() || 'Client'}\nService: ${service}\nProject Details: ${message.trim() || 'Looking to discuss a creative project.'}`
  );

  return (
    <section
      id="contact"
      className="relative bg-[#050507] py-16 sm:py-24"
    >
      {/* Subtle electric blue & violet bottom glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-1/4 bottom-0 h-80 w-96 rounded-full bg-blue-600/12 blur-[130px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Direct Studio Contact Info + WhatsApp / Instagram Actions */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="font-mono text-xs tracking-[0.2em] text-blue-400 uppercase">
                05. Start a Project
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
                Let’s Craft Your Next Visual Masterpiece
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
                Reach out directly on WhatsApp or Instagram for rapid quotes, turnaround availability, and custom package pricing.
              </p>

              {/* Required Studio Contact Details */}
              <div className="mt-8 space-y-4 border-t border-white/10 pt-6">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                  <span className="text-xs font-medium text-zinc-400 uppercase tracking-wider">
                    Studio
                  </span>
                  <span className="font-display text-base font-bold text-white">
                    {STUDIO_INFO.name}
                  </span>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                  <span className="text-xs font-medium text-zinc-400 uppercase tracking-wider">
                    WhatsApp / Phone
                  </span>
                  <a
                    href={`tel:${STUDIO_INFO.phone}`}
                    className="inline-flex items-center gap-2 font-mono text-base font-medium text-white transition-colors hover:text-blue-400 tabular-nums"
                  >
                    <Phone className="h-4 w-4 text-blue-400" />
                    <span>{STUDIO_INFO.phone}</span>
                  </a>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                  <span className="text-xs font-medium text-zinc-400 uppercase tracking-wider">
                    Instagram
                  </span>
                  <a
                    href={STUDIO_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-mono text-sm font-medium text-violet-300 transition-colors hover:text-white break-all"
                  >
                    <Instagram className="h-4 w-4 shrink-0 text-violet-400" />
                    <span>{STUDIO_INFO.instagramHandle}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Required Clickable WhatsApp & Instagram Buttons */}
            <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <a
                href={STUDIO_INFO.whatsappBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[50px] items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-500 px-5 py-3 text-sm font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:from-emerald-500 hover:to-emerald-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4 shrink-0" />
                <span>WhatsApp Studio</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" />
              </a>

              <a
                href={STUDIO_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel flex min-h-[50px] items-center justify-center gap-2.5 rounded-xl px-5 py-3 text-sm font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-400/60 hover:bg-violet-600/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400 whitespace-nowrap"
              >
                <Instagram className="h-4 w-4 shrink-0 text-violet-400" />
                <span>Instagram DM</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" />
              </a>
            </div>
          </div>

          {/* Right Column: Validated Contact Form */}
          <div className="lg:col-span-7">
            <div className="glass-panel rounded-2xl p-6 sm:p-8">
              {submitted ? (
                <div className="flex flex-col items-start py-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-bold text-white">
                    Brief Prepared for {STUDIO_INFO.name}
                  </h3>
                  <p className="mt-2 max-w-lg text-sm leading-relaxed text-zinc-300">
                    Thank you, <span className="font-semibold text-white">{name}</span>. Your{' '}
                    <span className="font-semibold text-blue-300">{service}</span> inquiry is ready. Click below to send it directly to our WhatsApp desk for immediate confirmation.
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href={whatsappBriefUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-6 py-3 text-sm font-bold text-white glow-accent-btn transition-all hover:from-violet-500 hover:to-blue-500 whitespace-nowrap"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Send Brief on WhatsApp</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>

                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setMessage('');
                      }}
                      className="inline-flex min-h-[46px] items-center rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-zinc-200 transition-colors hover:bg-white/10"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h3 className="font-display text-xl font-bold text-white">
                      Project Inquiry Form
                    </h3>
                    <p className="mt-1 text-xs text-zinc-400">
                      Share your concept, timeline, and service needed.
                    </p>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g., Arjun Menon"
                      className="mt-2 w-full rounded-xl border border-white/15 bg-black/50 px-4 py-3 text-sm text-white placeholder:text-zinc-500 transition-colors focus:border-blue-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider"
                    >
                      Select Service
                    </label>
                    <select
                      id="contact-service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-white/15 bg-[#090a10] px-4 py-3 text-sm text-white transition-colors focus:border-blue-500 focus:outline-none"
                    >
                      {SERVICE_FORM_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider"
                    >
                      Project Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us about your footage, poster theme, target deadline, or reference vibe..."
                      className="mt-2 w-full resize-y rounded-xl border border-white/15 bg-black/50 px-4 py-3 text-sm text-white placeholder:text-zinc-500 transition-colors focus:border-blue-500 focus:outline-none"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-xs font-medium text-rose-400">
                      {error}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <button
                      type="submit"
                      className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-6 py-3 text-sm font-bold text-white transition-all hover:from-violet-500 hover:to-blue-500 glow-accent-btn focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 whitespace-nowrap sm:w-auto"
                    >
                      <Send className="h-4 w-4" />
                      <span>Submit Project Brief</span>
                    </button>

                    <a
                      href={whatsappBriefUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-blue-400 transition-colors hover:text-white whitespace-nowrap"
                    >
                      Or message directly on WhatsApp →
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
