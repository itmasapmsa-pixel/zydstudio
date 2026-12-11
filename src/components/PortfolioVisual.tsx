import { useState } from 'react';
import { Film, ImageOff } from 'lucide-react';
import type { StudioWorkItem } from '../data/studioData';

interface PortfolioVisualProps {
  item: StudioWorkItem;
  className?: string;
}

export function PortfolioVisual({ item, className = '' }: PortfolioVisualProps) {
  const [mediaError, setMediaError] = useState(false);

  if (mediaError) {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-violet-950/40 via-[#090a12] to-blue-950/40 p-6 text-center ${className}`}
      >
        {item.kind === 'video' ? (
          <Film className="h-8 w-8 text-blue-400" />
        ) : (
          <ImageOff className="h-8 w-8 text-violet-400" />
        )}
        <p className="mt-3 font-display text-sm font-semibold text-white">{item.title}</p>
        <p className="mt-1 text-xs text-zinc-400">{item.category}</p>
      </div>
    );
  }

  if (item.kind === 'video') {
    return (
      <video
        src={item.mediaUrl}
        muted
        playsInline
        preload="metadata"
        onError={() => setMediaError(true)}
        className={`h-full w-full object-cover ${className}`}
      />
    );
  }

  return (
    <img
      src={item.mediaUrl}
      alt={`${item.title} — ${item.category}`}
      referrerPolicy="no-referrer"
      onError={() => setMediaError(true)}
      className={`h-full w-full object-cover ${className}`}
    />
  );
}
