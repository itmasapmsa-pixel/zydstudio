import { motion } from 'motion/react';
import { ArrowUpRight, Film, Play, Plus } from 'lucide-react';
import {
  VIDEO_SERVICES,
  buildWhatsAppUrl,
  type StudioWorkItem,
} from '../data/studioData';
import { PortfolioVisual } from './PortfolioVisual';

interface VideoEditingSectionProps {
  videos: StudioWorkItem[];
  onSelectWork: (item: StudioWorkItem) => void;
  onOpenUpload: () => void;
  onSelectServiceForContact: (serviceTitle: string) => void;
}

export function VideoEditingSection({
  videos,
  onSelectWork,
  onOpenUpload,
  onSelectServiceForContact,
}: VideoEditingSectionProps) {
  return (
    <section
      id="video-editing"
      className="relative border-b border-white/10 bg-[#050507] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-[0.2em] text-blue-400 uppercase">
              01. Post-Production Division
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
              Video Editing Built for Retention & Impact
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
              From punchy Instagram Reels to cinema-graded brand films and event aftermovies, every cut is timed with precision sound design and custom color.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenUpload}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-blue-400/40 bg-blue-600/20 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-blue-600/35 whitespace-nowrap shrink-0"
            >
              <Plus className="h-4 w-4" />
              <span>Add Video</span>
            </button>

            <a
              href={buildWhatsAppUrl(
                'Hi -zYd_eDITZz...-, I would like to ORDER VIDEO EDITING for my project.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-6 py-3 text-sm font-bold tracking-wide text-white transition-all duration-200 hover:from-violet-500 hover:to-blue-500 glow-accent-btn focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 whitespace-nowrap shrink-0"
            >
              <Film className="h-4 w-4 shrink-0" />
              <span>ORDER VIDEO EDITING</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" />
            </a>
          </div>
        </div>

        {/* 5 Animated Video Service Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {VIDEO_SERVICES.map((service, idx) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className={`glass-panel glass-panel-hover flex flex-col justify-between rounded-2xl p-6 ${
                idx === 0 ? 'lg:col-span-2' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3 font-mono text-xs text-zinc-400">
                  <span className="text-blue-400">{service.index}</span>
                  <span>{service.turnaround}</span>
                </div>

                <h3 className="mt-3 font-display text-xl font-bold text-white">
                  {service.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                  {service.description}
                </p>
              </div>

              <div className="mt-6 border-t border-white/10 pt-4">
                <p className="font-mono text-xs text-zinc-400">{service.deliverables}</p>
                <div className="mt-4 flex flex-wrap items-center gap-4">
                  <a
                    href={buildWhatsAppUrl(service.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 transition-colors hover:text-white whitespace-nowrap"
                  >
                    <span>Order on WhatsApp</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => onSelectServiceForContact(service.title)}
                    className="text-xs font-medium text-zinc-400 transition-colors hover:text-white whitespace-nowrap"
                  >
                    Request via Form
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Studio Video Showcase */}
        <div className="mt-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h3 className="font-display text-2xl font-bold text-white">
                Studio Video Edits
              </h3>
              <p className="mt-1 text-sm text-zinc-400">
                Real edited videos published to -zYd_eDITZz...-.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenUpload}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 transition-colors hover:text-white"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add Video</span>
            </button>
          </div>

          {videos.length === 0 ? (
            <div className="glass-panel mt-6 flex flex-col items-center justify-center rounded-2xl px-6 py-12 text-center">
              <Film className="h-8 w-8 text-blue-400" />
              <h4 className="mt-3 font-display text-lg font-bold text-white">
                No Edited Videos Published Yet
              </h4>
              <p className="mt-1.5 max-w-md text-xs leading-relaxed text-zinc-400">
                Use your studio user name to upload edited videos directly to this showcase.
              </p>
              <button
                type="button"
                onClick={onOpenUpload}
                className="mt-5 inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-5 py-2 text-xs font-bold text-white glow-accent-btn"
              >
                <Plus className="h-4 w-4" />
                <span>Add Video</span>
              </button>
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
              {videos.map((video) => (
                <button
                  key={video.id}
                  type="button"
                  onClick={() => onSelectWork(video)}
                  className="group glass-panel glass-panel-hover flex flex-col overflow-hidden rounded-2xl text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
                >
                  <div className="relative aspect-video w-full overflow-hidden bg-zinc-900">
                    <PortfolioVisual
                      item={video}
                      className="transition-transform duration-300 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-black/60 text-white backdrop-blur-md transition-transform duration-200 group-hover:scale-110 group-hover:border-blue-400 group-hover:bg-blue-600/80">
                        <Play className="ml-0.5 h-5 w-5 fill-current" />
                      </span>
                    </div>
                    <div className="absolute right-3 bottom-3 font-mono text-xs text-white tabular-nums">
                      {video.durationOrSize}
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <p className="text-xs text-zinc-400">
                        <span>{video.category}</span>
                        <span aria-hidden="true" className="mx-1.5">
                          ·
                        </span>
                        <span className="font-mono">{video.format}</span>
                      </p>
                      <h4 className="mt-1.5 font-display text-lg font-semibold text-white group-hover:text-blue-300 transition-colors">
                        {video.title}
                      </h4>
                    </div>
                    <p className="mt-3 text-xs font-medium text-blue-400">
                      Play Video →
                    </p>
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
