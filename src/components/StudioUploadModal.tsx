import { useEffect, useState, type FormEvent } from 'react';
import { Film, KeyRound, Link2, Palette, Upload, X } from 'lucide-react';
import {
  POSTER_SERVICES,
  VIDEO_SERVICES,
  type StudioWorkItem,
  type WorkKind,
} from '../data/studioData';
import { uploadStudioWork } from '../lib/api';

interface StudioUploadModalProps {
  open: boolean;
  defaultKind?: WorkKind;
  onClose: () => void;
  onUploaded: (work: StudioWorkItem) => void;
}

export function StudioUploadModal({
  open,
  defaultKind = 'video',
  onClose,
  onUploaded,
}: StudioUploadModalProps) {
  const [studioUsername, setStudioUsername] = useState('');
  const [kind, setKind] = useState<WorkKind>(defaultKind);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState(VIDEO_SERVICES[0].title);
  const [format, setFormat] = useState('');
  const [durationOrSize, setDurationOrSize] = useState('');
  const [client, setClient] = useState('');
  const [description, setDescription] = useState('');
  const [sourceMode, setSourceMode] = useState<'file' | 'url'>('file');
  const [file, setFile] = useState<File | null>(null);
  const [externalUrl, setExternalUrl] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setKind(defaultKind);
    setCategory(
      defaultKind === 'video' ? VIDEO_SERVICES[0].title : POSTER_SERVICES[0].title
    );
    setFile(null);
    setExternalUrl('');
    setError('');
  }, [defaultKind, open]);

  if (!open) return null;

  const categoryOptions = kind === 'video' ? VIDEO_SERVICES : POSTER_SERVICES;

  const handleKindSwitch = (nextKind: WorkKind) => {
    setKind(nextKind);
    setCategory(
      nextKind === 'video' ? VIDEO_SERVICES[0].title : POSTER_SERVICES[0].title
    );
    setFile(null);
    setError('');
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!studioUsername.trim()) {
      setError('Please enter your studio user name.');
      return;
    }

    if (sourceMode === 'file' && !file) {
      setError(
        `Please select a ${kind === 'video' ? 'video (MP4, WebM, MOV)' : 'poster image (JPG, PNG, WebP)'} file.`
      );
      return;
    }
    if (sourceMode === 'url' && !externalUrl.trim()) {
      setError('Please enter a valid media URL.');
      return;
    }

    setSubmitting(true);
    try {
      const work = await uploadStudioWork({
        studioUsername: studioUsername.trim(),
        kind,
        title: title.trim(),
        category,
        format: format.trim(),
        durationOrSize: durationOrSize.trim(),
        client: client.trim(),
        description: description.trim(),
        file: sourceMode === 'file' ? file : null,
        externalUrl: sourceMode === 'url' ? externalUrl.trim() : undefined,
      });
      onUploaded(work);
      setStudioUsername('');
      setTitle('');
      setFormat('');
      setDurationOrSize('');
      setClient('');
      setDescription('');
      setFile(null);
      setExternalUrl('');
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Add studio video or poster"
      onClick={onClose}
    >
      <div
        className="glass-panel relative max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0a0b11] p-6 shadow-2xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close upload modal"
          className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-zinc-300 transition-colors hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        <p className="font-mono text-xs text-blue-400 uppercase">
          Studio Media Upload
        </p>
        <h2 className="mt-1 font-display text-2xl font-bold text-white">
          Add {kind === 'video' ? 'Edited Video' : 'Poster Design'}
        </h2>
        <p className="mt-1 text-xs text-zinc-400">
          Enter the studio user name to publish a video or poster to -zYd_eDITZz...-.
        </p>

        {/* Kind Selector */}
        <div className="mt-5 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => handleKindSwitch('video')}
            className={`flex min-h-[44px] items-center justify-center gap-2 rounded-xl border text-xs font-bold transition-all ${
              kind === 'video'
                ? 'border-blue-500 bg-blue-600/25 text-white'
                : 'border-white/10 bg-white/5 text-zinc-400 hover:text-white'
            }`}
          >
            <Film className="h-4 w-4" />
            <span>Add Video</span>
          </button>

          <button
            type="button"
            onClick={() => handleKindSwitch('poster')}
            className={`flex min-h-[44px] items-center justify-center gap-2 rounded-xl border text-xs font-bold transition-all ${
              kind === 'poster'
                ? 'border-violet-500 bg-violet-600/25 text-white'
                : 'border-white/10 bg-white/5 text-zinc-400 hover:text-white'
            }`}
          >
            <Palette className="h-4 w-4" />
            <span>Add Poster</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          {/* Required Studio User Name Field */}
          <div>
            <label
              htmlFor="studio-username"
              className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider"
            >
              User Name *
            </label>
            <div className="relative mt-1.5">
              <KeyRound className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-blue-400" />
              <input
                id="studio-username"
                type="text"
                required
                autoComplete="off"
                value={studioUsername}
                onChange={(e) => setStudioUsername(e.target.value)}
                placeholder="Enter studio user name"
                className="w-full rounded-xl border border-blue-500/35 bg-black/60 py-2.5 pr-4 pl-10 text-sm text-white placeholder:text-zinc-500 focus:border-blue-400 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="work-title"
                className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider"
              >
                Project Title *
              </label>
              <input
                id="work-title"
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={
                  kind === 'video' ? 'e.g. Porsche Midnight Reel' : 'e.g. Neon Fest Key Art'
                }
                className="mt-1.5 w-full rounded-xl border border-white/15 bg-black/60 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="work-category"
                className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider"
              >
                Service Category *
              </label>
              <select
                id="work-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#090a10] px-3.5 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none"
              >
                {categoryOptions.map((c) => (
                  <option key={c.id} value={c.title}>
                    {c.title}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label
                htmlFor="work-format"
                className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider"
              >
                Format
              </label>
              <input
                id="work-format"
                type="text"
                value={format}
                onChange={(e) => setFormat(e.target.value)}
                placeholder={kind === 'video' ? '4K 60fps · 9:16' : 'A3 Print & 4:5'}
                className="mt-1.5 w-full rounded-xl border border-white/15 bg-black/60 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="work-size"
                className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider"
              >
                {kind === 'video' ? 'Duration' : 'Dimensions'}
              </label>
              <input
                id="work-size"
                type="text"
                value={durationOrSize}
                onChange={(e) => setDurationOrSize(e.target.value)}
                placeholder={kind === 'video' ? '00:45' : '2400×3000 px'}
                className="mt-1.5 w-full rounded-xl border border-white/15 bg-black/60 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="work-client"
                className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider"
              >
                Client
              </label>
              <input
                id="work-client"
                type="text"
                value={client}
                onChange={(e) => setClient(e.target.value)}
                placeholder="Client or Brand"
                className="mt-1.5 w-full rounded-xl border border-white/15 bg-black/60 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-blue-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Media Source Switch */}
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-zinc-300 uppercase tracking-wider">
                {kind === 'video' ? 'Video Source *' : 'Poster Image Source *'}
              </span>
              <div className="inline-flex rounded-lg border border-white/10 bg-black/50 p-0.5 text-[11px]">
                <button
                  type="button"
                  onClick={() => setSourceMode('file')}
                  className={`rounded-md px-2.5 py-1 font-medium ${
                    sourceMode === 'file' ? 'bg-white/15 text-white' : 'text-zinc-400'
                  }`}
                >
                  Upload File
                </button>
                <button
                  type="button"
                  onClick={() => setSourceMode('url')}
                  className={`rounded-md px-2.5 py-1 font-medium ${
                    sourceMode === 'url' ? 'bg-white/15 text-white' : 'text-zinc-400'
                  }`}
                >
                  Direct URL
                </button>
              </div>
            </div>

            {sourceMode === 'file' ? (
              <label className="mt-2 flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-white/20 bg-black/40 px-4 py-6 text-center transition-colors hover:border-blue-400/60">
                <Upload className="h-6 w-6 text-blue-400" />
                <span className="mt-2 text-xs font-semibold text-white">
                  {file
                    ? file.name
                    : kind === 'video'
                      ? 'Click to select MP4, WebM, or MOV video (max 100MB)'
                      : 'Click to select JPG, PNG, or WebP poster image'}
                </span>
                <input
                  type="file"
                  accept={
                    kind === 'video'
                      ? 'video/mp4,video/webm,video/quicktime'
                      : 'image/jpeg,image/png,image/webp'
                  }
                  onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                  className="sr-only"
                />
              </label>
            ) : (
              <div className="relative mt-2">
                <Link2 className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                <input
                  type="url"
                  value={externalUrl}
                  onChange={(e) => setExternalUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full rounded-xl border border-white/15 bg-black/60 py-2.5 pr-4 pl-10 text-sm text-white placeholder:text-zinc-500 focus:border-blue-500 focus:outline-none"
                />
              </div>
            )}
          </div>

          <div>
            <label
              htmlFor="work-description"
              className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider"
            >
              Notes / Description
            </label>
            <textarea
              id="work-description"
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Brief creative notes about pacing, color grade, or print design..."
              className="mt-1.5 w-full resize-y rounded-xl border border-white/15 bg-black/60 px-3.5 py-2 text-sm text-white placeholder:text-zinc-500 focus:border-blue-500 focus:outline-none"
            />
          </div>

          {error && (
            <p role="alert" className="text-xs font-medium text-rose-400">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-5 py-3 text-sm font-bold text-white transition-all hover:from-violet-500 hover:to-blue-500 disabled:opacity-60 glow-accent-btn"
          >
            <Upload className="h-4 w-4" />
            <span>
              {submitting
                ? 'Uploading to Studio...'
                : `Publish ${kind === 'video' ? 'Video' : 'Poster'}`}
            </span>
          </button>
        </form>
      </div>
    </div>
  );
}
