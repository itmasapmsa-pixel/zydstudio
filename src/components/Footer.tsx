import { Instagram, MessageCircle, Phone } from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#040406] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <a
              href="#top"
              className="font-display text-xl font-extrabold tracking-tight text-white"
            >
              {STUDIO_INFO.name}
            </a>
            <p className="mt-2 max-w-sm text-xs leading-relaxed text-zinc-400">
              {STUDIO_INFO.subtitle} Crafting high-impact edits and posters for creators, events, and ambitious brands.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-zinc-400">
            <a href="#video-editing" className="transition-colors hover:text-white">
              Video Editing
            </a>
            <a href="#poster-designing" className="transition-colors hover:text-white">
              Poster Design
            </a>
            <a href="#portfolio" className="transition-colors hover:text-white">
              Portfolio
            </a>
            <a href="#reviews" className="transition-colors hover:text-white">
              Reviews
            </a>
            <a href="#contact" className="transition-colors hover:text-white">
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={STUDIO_INFO.whatsappBaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp -zYd_eDITZz...-"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-zinc-300 transition-colors hover:border-emerald-400/50 hover:text-emerald-400"
            >
              <MessageCircle className="h-4 w-4" />
            </a>
            <a
              href={STUDIO_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram @SYD_FAHMAN_HERE"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-zinc-300 transition-colors hover:border-violet-400/50 hover:text-violet-400"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href={`tel:${STUDIO_INFO.phone}`}
              aria-label="Call 8943291456"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-zinc-300 transition-colors hover:border-blue-400/50 hover:text-blue-400"
            >
              <Phone className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <p>
            © {currentYear} {STUDIO_INFO.name}. All rights reserved.
          </p>
          <p className="font-mono tabular-nums">
            Work in Home · WhatsApp: {STUDIO_INFO.phone} · Instagram: {STUDIO_INFO.instagramHandle}
          </p>
        </div>
      </div>
    </footer>
  );
}
