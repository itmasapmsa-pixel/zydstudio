import { motion } from 'motion/react';
import { ArrowDownRight, Film, Palette, Play } from 'lucide-react';
import {
  HERO_CAPABILITIES,
  STUDIO_INFO,
  type StudioWorkItem,
} from '../data/studioData';

interface HeroSectionProps {
  latestVideo?: StudioWorkItem;
  videoCount: number;
  posterCount: number;
  onOpenLatestVideo: (item: StudioWorkItem) => void;
}

export function HeroSection({
  latestVideo,
  videoCount,
  posterCount,
  onOpenLatestVideo,
}: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/10 bg-[#050507] pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24"
    >
      {/* Subtle deep violet and electric blue radial backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/4 h-[420px] w-[420px] rounded-full bg-violet-600/15 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 right-1/6 h-[380px] w-[380px] rounded-full bg-blue-600/15 blur-[130px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Split-Screen Hero */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Typographic Hierarchy & Two Large Interactive Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-6"
          >
            <div>
              <p className="font-display text-xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-blue-400 to-white sm:text-2xl">
                {STUDIO_INFO.name}
              </p>

              <h1
                className="mt-4 font-display font-extrabold tracking-tight text-white [text-wrap:balance]"
                style={{ fontSize: 'clamp(1.75rem, 4.1vw, 3.75rem)', lineHeight: 1.06 }}
              >
                WE TURN YOUR IDEAS INTO VISUAL MASTERPIECES.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
                {STUDIO_INFO.subtitle}
              </p>

              <p className="mt-2 font-mono text-xs tracking-wider text-blue-300 uppercase">
                Work in Home · Remote Creative Studio
              </p>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-400">
                High-retention Reels, cinema-graded films, and bold event & brand posters designed to command attention across every screen and print wall.
              </p>
            </div>

            {/* Two Required Large Interactive Navigation Buttons */}
            <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4">
              <a
                href="#video-editing"
                className="group flex min-h-[56px] items-center justify-between gap-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-4 py-3.5 text-xs font-bold tracking-wide text-white transition-all duration-200 hover:-translate-y-0.5 hover:from-violet-500 hover:to-blue-500 glow-accent-btn focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 whitespace-nowrap sm:min-h-[60px] sm:px-5 sm:text-sm"
              >
                <span className="flex items-center gap-2">
                  <span aria-hidden="true" className="text-base sm:text-lg">
                    🎬
                  </span>
                  <span>VIDEO EDITING</span>
                </span>
                <ArrowDownRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href="#poster-designing"
                className="group glass-panel flex min-h-[56px] items-center justify-between gap-2.5 rounded-xl px-4 py-3.5 text-xs font-bold tracking-wide text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-400/50 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400 whitespace-nowrap sm:min-h-[60px] sm:px-5 sm:text-sm"
              >
                <span className="flex items-center gap-2">
                  <span aria-hidden="true" className="text-base sm:text-lg">
                    🎨
                  </span>
                  <span>POSTER DESIGNING</span>
                </span>
                <ArrowDownRight className="h-4 w-4 shrink-0 text-blue-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Real-Media Showcase Deck (Zero fake/placeholder photos) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            {latestVideo ? (
              <div className="group relative flex h-full min-h-[300px] flex-col justify-between overflow-hidden rounded-2xl border border-white/15 bg-[#090a10]">
                <video
                  src={latestVideo.mediaUrl}
                  muted
                  playsInline
                  preload="metadata"
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-5 sm:p-6">
                  <div>
                    <p className="font-mono text-xs text-blue-300">
                      {latestVideo.category} · {latestVideo.format}
                    </p>
                    <p className="mt-1 font-display text-lg font-semibold text-white">
                      {latestVideo.title}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenLatestVideo(latestVideo)}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-white/20 bg-black/75 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md transition-all hover:border-violet-400/60 hover:bg-violet-600/80 whitespace-nowrap shrink-0"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                    <span>Play Studio Video</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="glass-panel relative flex h-full min-h-[300px] flex-col justify-between overflow-hidden rounded-2xl p-6 sm:p-8">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-14 -bottom-14 h-56 w-56 rounded-full bg-gradient-to-tr from-violet-600/25 via-blue-500/20 to-transparent blur-2xl"
                />

                <div className="relative flex items-center justify-between border-b border-white/10 pb-4 font-mono text-xs text-zinc-400">
                  <span className="text-blue-400">STUDIO DISCIPLINES</span>
                  <span>{STUDIO_INFO.name}</span>
                </div>

                <div className="relative my-auto grid grid-cols-1 gap-4 py-6 sm:grid-cols-2">
                  <a
                    href="#video-editing"
                    className="rounded-xl border border-white/10 bg-black/40 p-5 transition-colors hover:border-blue-400/50"
                  >
                    <Film className="h-5 w-5 text-blue-400" />
                    <div className="mt-3 font-display text-lg font-bold text-white">
                      Video Post-Production
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                      Reels, YouTube, Cinematic Films, Event & Promotional Edits.
                    </p>
                    <p className="mt-3 font-mono text-xs text-blue-300 tabular-nums">
                      {videoCount} {videoCount === 1 ? 'Published Video' : 'Published Videos'}
                    </p>
                  </a>

                  <a
                    href="#poster-designing"
                    className="rounded-xl border border-white/10 bg-black/40 p-5 transition-colors hover:border-violet-400/50"
                  >
                    <Palette className="h-5 w-5 text-violet-400" />
                    <div className="mt-3 font-display text-lg font-bold text-white">
                      Poster & Key Art
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                      Business, Event, Birthday, Instagram & Festival Posters.
                    </p>
                    <p className="mt-3 font-mono text-xs text-violet-300 tabular-nums">
                      {posterCount} {posterCount === 1 ? 'Published Poster' : 'Published Posters'}
                    </p>
                  </a>
                </div>

                <div className="relative flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 text-xs text-zinc-400">
                  <span>Direct Studio Line: {STUDIO_INFO.phone}</span>
                  <a
                    href="#portfolio"
                    className="font-semibold text-white transition-colors hover:text-blue-400"
                  >
                    Explore Portfolio →
                  </a>
                </div>
              </div>
            )}
          </motion.div>
        </div>

        {/* Full-Width 4-Column Capability Row Below Hero Split */}
        <div className="mt-10 grid grid-cols-2 gap-3 border-t border-white/10 pt-8 sm:gap-4 lg:mt-14 lg:grid-cols-4 lg:gap-8">
          {HERO_CAPABILITIES.map((metric) => (
            <div key={metric.label} className="glass-panel rounded-xl px-3.5 py-3.5 sm:px-5 sm:py-4">
              <div className="font-display text-lg font-bold tracking-tight text-white tabular-nums sm:text-2xl lg:text-3xl">
                {metric.value}
              </div>
              <div className="mt-1 text-[11px] text-zinc-400 sm:text-sm">{metric.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
