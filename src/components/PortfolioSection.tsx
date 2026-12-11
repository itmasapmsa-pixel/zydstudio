import { useState } from 'react';
import { motion } from 'motion/react';
import { Expand, Film, Palette, Play, Plus } from 'lucide-react';
import type { StudioWorkItem, WorkKind } from '../data/studioData';
import { PortfolioVisual } from './PortfolioVisual';

interface PortfolioSectionProps {
  works: StudioWorkItem[];
  onSelectItem: (item: StudioWorkItem) => void;
  onOpenUpload: (kind: WorkKind) => void;
}

type FilterTab = 'all' | 'video' | 'poster';

export function PortfolioSection({
  works,
  onSelectItem,
  onOpenUpload,
}: PortfolioSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterTab>('all');

  const filteredItems =
    activeFilter === 'all'
      ? works
      : works.filter((item) => item.kind === activeFilter);

  return (
    <section
      id="portfolio"
      className="relative border-b border-white/10 bg-[#050507] py-16 sm:py-24"
    >
      {/* Subtle Editorial Marquee Divider */}
      <div className="mb-14 overflow-hidden border-y border-white/10 bg-[#08090f] py-3">
        <div className="animate-marquee font-mono text-xs tracking-[0.22em] text-zinc-400 uppercase">
          <span className="mx-6">selected video reels</span>
          <span aria-hidden="true" className="text-violet-400">
            ·
          </span>
          <span className="mx-6">commercial posters</span>
          <span aria-hidden="true" className="text-blue-400">
            ·
          </span>
          <span className="mx-6">4k color grading</span>
          <span aria-hidden="true" className="text-violet-400">
            ·
          </span>
          <span className="mx-6">event key art</span>
          <span aria-hidden="true" className="text-blue-400">
            ·
          </span>
          <span className="mx-6">instagram motion edits</span>
          <span aria-hidden="true" className="text-violet-400">
            ·
          </span>
          <span className="mx-6">selected video reels</span>
          <span aria-hidden="true" className="text-blue-400">
            ·
          </span>
          <span className="mx-6">commercial posters</span>
          <span aria-hidden="true" className="text-violet-400">
            ·
          </span>
          <span className="mx-6">4k color grading</span>
          <span aria-hidden="true" className="text-blue-400">
            ·
          </span>
          <span className="mx-6">event key art</span>
          <span aria-hidden="true" className="text-violet-400">
            ·
          </span>
          <span className="mx-6">instagram motion edits</span>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header + Interactive Filter Controls */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-[0.2em] text-blue-400 uppercase">
              03. Studio Archive
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
              Studio Portfolio — Video Edits & Posters
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
              Real video edits and poster designs uploaded directly to -zYd_eDITZz...-.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onOpenUpload('video')}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-blue-400/40 bg-blue-600/20 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-600/35 whitespace-nowrap"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add Video</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenUpload('poster')}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-violet-400/40 bg-violet-600/20 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-violet-600/35 whitespace-nowrap"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add Poster</span>
              </button>
            </div>

            {/* Interactive Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter portfolio by category"
              className="inline-flex max-w-full items-center gap-1 overflow-x-auto rounded-xl border border-white/10 bg-[#0d0e15] p-1"
            >
              {(
                [
                  { key: 'all', label: 'All Work' },
                  { key: 'video', label: 'Video Edits' },
                  { key: 'poster', label: 'Poster Designs' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={activeFilter === tab.key}
                  onClick={() => setActiveFilter(tab.key)}
                  className={`min-h-[40px] rounded-lg px-3 py-2 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 sm:px-4 ${
                    activeFilter === tab.key
                      ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white shadow-sm'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Portfolio Content or Empty State */}
        {filteredItems.length === 0 ? (
          <div className="glass-panel mt-10 flex flex-col items-center justify-center rounded-2xl px-6 py-16 text-center">
            <div className="flex items-center gap-3 text-blue-400">
              <Film className="h-7 w-7" />
              <Palette className="h-7 w-7 text-violet-400" />
            </div>
            <h3 className="mt-4 font-display text-xl font-bold text-white">
              {activeFilter === 'all'
                ? 'Portfolio Ready for Studio Uploads'
                : activeFilter === 'video'
                  ? 'No Video Edits Added Yet'
                  : 'No Poster Designs Added Yet'}
            </h3>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-zinc-400">
              Click Add Video or Add Poster and enter your studio user name to publish work here.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => onOpenUpload('video')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-5 py-2.5 text-xs font-bold text-white glow-accent-btn"
              >
                <Plus className="h-4 w-4" />
                <span>Add Video</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenUpload('poster')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-xs font-bold text-white hover:bg-white/10"
              >
                <Plus className="h-4 w-4" />
                <span>Add Poster</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item, idx) => (
              <motion.button
                key={item.id}
                type="button"
                layout
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.25) }}
                onClick={() => onSelectItem(item)}
                className="group glass-panel glass-panel-hover flex flex-col overflow-hidden rounded-2xl text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
              >
                <div
                  className={`relative w-full overflow-hidden bg-zinc-950 ${
                    item.kind === 'poster' ? 'aspect-[4/5]' : 'aspect-video'
                  }`}
                >
                  <PortfolioVisual
                    item={item}
                    className="transition-transform duration-500 group-hover:scale-105"
                  />

                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"
                  />

                  {/* Affordance icon */}
                  <span className="absolute top-3.5 right-3.5 flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 bg-black/60 text-white backdrop-blur-md transition-transform duration-200 group-hover:scale-110 group-hover:border-blue-400">
                    {item.kind === 'video' ? (
                      <Play className="ml-0.5 h-4 w-4 fill-current" />
                    ) : (
                      <Expand className="h-4 w-4" />
                    )}
                  </span>

                  {/* Clean Bottom Metadata & Title */}
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-zinc-300">
                      <span className="font-medium text-blue-300">{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono">{item.format}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{item.durationOrSize}</span>
                    </div>
                    <h3 className="mt-1.5 font-display text-lg font-bold text-white sm:text-xl">
                      {item.title}
                    </h3>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
