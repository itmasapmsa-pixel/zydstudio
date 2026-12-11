import { motion } from 'motion/react';
import { ArrowUpRight, Expand, Palette, Plus } from 'lucide-react';
import {
  POSTER_SERVICES,
  buildWhatsAppUrl,
  type StudioWorkItem,
} from '../data/studioData';
import { PortfolioVisual } from './PortfolioVisual';

interface PosterDesigningSectionProps {
  posters: StudioWorkItem[];
  onSelectWork: (item: StudioWorkItem) => void;
  onOpenUpload: () => void;
  onSelectServiceForContact: (serviceTitle: string) => void;
}

export function PosterDesigningSection({
  posters,
  onSelectWork,
  onOpenUpload,
  onSelectServiceForContact,
}: PosterDesigningSectionProps) {
  return (
    <section
      id="poster-designing"
      className="relative border-b border-white/10 bg-[#07080d] py-16 sm:py-24"
    >
      {/* Subtle violet ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 left-0 h-80 w-80 rounded-full bg-violet-600/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-[0.2em] text-violet-400 uppercase">
              02. Graphic Art & Key Visuals
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
              Poster Designing That Commands the Room
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
              Custom visual compositions for commercial campaigns, live concerts, milestone birthdays, Instagram drops, and festival celebrations—delivered ready for print and social feeds.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenUpload}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-violet-400/40 bg-violet-600/20 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-violet-600/35 whitespace-nowrap shrink-0"
            >
              <Plus className="h-4 w-4" />
              <span>Add Poster</span>
            </button>

            <a
              href={buildWhatsAppUrl(
                'Hi -zYd_eDITZz...-, I would like to ORDER POSTER design for my project.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3 text-sm font-bold tracking-wide text-white transition-all duration-200 hover:from-blue-500 hover:to-violet-500 glow-accent-btn focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400 whitespace-nowrap shrink-0"
            >
              <Palette className="h-4 w-4 shrink-0" />
              <span>ORDER POSTER</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" />
            </a>
          </div>
        </div>

        {/* 5 Poster Design Categories */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {POSTER_SERVICES.map((service, idx) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
              className="glass-panel glass-panel-hover flex flex-col justify-between rounded-2xl p-5"
            >
              <div>
                <div className="flex items-center justify-between font-mono text-xs text-zinc-400">
                  <span className="text-violet-400">{service.index}</span>
                  <span>{service.turnaround}</span>
                </div>
                <h3 className="mt-3 font-display text-lg font-bold leading-snug text-white">
                  {service.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-300">
                  {service.description}
                </p>
              </div>

              <div className="mt-5 border-t border-white/10 pt-3.5">
                <p className="font-mono text-[11px] text-zinc-400">{service.specs}</p>
                <div className="mt-3 flex items-center justify-between gap-2">
                  <a
                    href={buildWhatsAppUrl(service.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-violet-300 transition-colors hover:text-white whitespace-nowrap"
                  >
                    <span>Order</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => onSelectServiceForContact(service.title)}
                    className="text-xs text-zinc-400 transition-colors hover:text-white whitespace-nowrap"
                  >
                    Inquire
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Real Poster Gallery Grid */}
        <div className="mt-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h3 className="font-display text-2xl font-bold text-white">
                Poster Design Gallery
              </h3>
              <p className="mt-1 text-sm text-zinc-400">
                Authentic poster designs published to -zYd_eDITZz...-.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenUpload}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-300 transition-colors hover:text-white"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add Poster</span>
            </button>
          </div>

          {posters.length === 0 ? (
            <div className="glass-panel mt-6 flex flex-col items-center justify-center rounded-2xl px-6 py-12 text-center">
              <Palette className="h-8 w-8 text-violet-400" />
              <h4 className="mt-3 font-display text-lg font-bold text-white">
                No Poster Designs Published Yet
              </h4>
              <p className="mt-1.5 max-w-md text-xs leading-relaxed text-zinc-400">
                Use your studio user name to upload poster designs directly to this gallery.
              </p>
              <button
                type="button"
                onClick={onOpenUpload}
                className="mt-5 inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-2 text-xs font-bold text-white glow-accent-btn"
              >
                <Plus className="h-4 w-4" />
                <span>Add Poster</span>
              </button>
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {posters.map((poster) => (
                <button
                  key={poster.id}
                  type="button"
                  onClick={() => onSelectWork(poster)}
                  className="group glass-panel glass-panel-hover flex flex-col overflow-hidden rounded-2xl text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-zinc-950">
                    <PortfolioVisual
                      item={poster}
                      className="transition-transform duration-300 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-95"
                    />
                    <span className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-lg border border-white/20 bg-black/60 text-white opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100">
                      <Expand className="h-4 w-4" />
                    </span>
                    <div className="absolute inset-x-0 bottom-0 p-4">
                      <p className="font-mono text-[11px] text-violet-300">{poster.category}</p>
                      <h4 className="mt-1 font-display text-sm font-bold leading-snug text-white">
                        {poster.title}
                      </h4>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
