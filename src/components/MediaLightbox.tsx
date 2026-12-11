import { useEffect, useState, type FormEvent } from 'react';
import { ArrowUpRight, Trash2, X } from 'lucide-react';
import { buildWhatsAppUrl, type StudioWorkItem } from '../data/studioData';

interface MediaLightboxProps {
  item: StudioWorkItem | null;
  onClose: () => void;
  onDelete: (workId: string, studioUsername: string) => Promise<void>;
}

export function MediaLightbox({ item, onClose, onDelete }: MediaLightboxProps) {
  const [confirmRemove, setConfirmRemove] = useState(false);
  const [usernameInput, setUsernameInput] = useState('');
  const [deleteError, setDeleteError] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    setConfirmRemove(false);
    setUsernameInput('');
    setDeleteError('');
  }, [item]);

  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  const isVideo = item.kind === 'video';

  const handleDeleteSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setDeleteError('');
    if (!usernameInput.trim()) {
      setDeleteError('Enter studio user name to remove.');
      return;
    }
    setDeleting(true);
    try {
      await onDelete(item.id, usernameInput.trim());
      onClose();
    } catch (err) {
      setDeleteError(err instanceof Error ? err.message : 'Could not remove item.');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
    >
      <div
        className="glass-panel relative flex max-h-[92dvh] w-full max-w-5xl flex-col overflow-y-auto rounded-2xl border border-white/15 bg-[#0a0b10] shadow-2xl lg:flex-row lg:overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close preview"
          className="absolute top-3.5 right-3.5 z-20 flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-black/70 text-zinc-200 transition-colors hover:border-white/30 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Left Media Viewport */}
        <div className="relative flex flex-1 items-center justify-center bg-black lg:w-3/5">
          {isVideo ? (
            <video
              src={item.mediaUrl}
              controls
              autoPlay
              playsInline
              className="max-h-[45dvh] w-full object-contain lg:max-h-[75vh]"
            />
          ) : (
            <img
              src={item.mediaUrl}
              alt={`${item.title} — ${item.category}`}
              referrerPolicy="no-referrer"
              className="max-h-[45dvh] w-full object-contain lg:max-h-[75vh]"
            />
          )}
        </div>

        {/* Right Project Specs & Order Column */}
        <div className="flex flex-col justify-between overflow-y-auto border-t border-white/10 p-6 lg:w-2/5 lg:border-t-0 lg:border-l">
          <div>
            <p className="font-mono text-xs text-blue-400 uppercase">{item.category}</p>
            <h3 className="mt-2 pr-8 font-display text-2xl font-bold text-white">
              {item.title}
            </h3>

            <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-zinc-400">
              <span>Client: {item.client}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono">{item.format}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{item.durationOrSize}</span>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-zinc-300">{item.description}</p>
          </div>

          <div className="mt-8 space-y-3 border-t border-white/10 pt-5">
            <a
              href={buildWhatsAppUrl(
                `Hi -zYd_eDITZz...-, I loved "${item.title}" (${item.category}) and want to order a similar project.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-5 py-3 text-sm font-bold text-white transition-all hover:from-violet-500 hover:to-blue-500 glow-accent-btn"
            >
              <span>Order Similar {isVideo ? 'Video Edit' : 'Poster'}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>

            {!confirmRemove ? (
              <button
                type="button"
                onClick={() => setConfirmRemove(true)}
                className="flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-zinc-400 transition-colors hover:border-rose-500/30 hover:text-rose-300"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Remove Item</span>
              </button>
            ) : (
              <form onSubmit={handleDeleteSubmit} className="space-y-2 rounded-xl border border-rose-500/25 bg-rose-500/5 p-3">
                <input
                  type="text"
                  autoComplete="off"
                  value={usernameInput}
                  onChange={(e) => setUsernameInput(e.target.value)}
                  placeholder="Enter studio user name"
                  className="w-full rounded-lg border border-white/15 bg-black/70 px-3 py-2 text-xs text-white placeholder:text-zinc-500 focus:border-rose-400 focus:outline-none"
                />
                {deleteError && (
                  <p className="text-[11px] font-medium text-rose-400">{deleteError}</p>
                )}
                <div className="flex gap-2">
                  <button
                    type="submit"
                    disabled={deleting}
                    className="flex-1 rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-rose-500 disabled:opacity-60"
                  >
                    {deleting ? 'Removing...' : 'Confirm Remove'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setConfirmRemove(false);
                      setDeleteError('');
                    }}
                    className="rounded-lg border border-white/15 px-3 py-1.5 text-xs text-zinc-300 hover:text-white"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
