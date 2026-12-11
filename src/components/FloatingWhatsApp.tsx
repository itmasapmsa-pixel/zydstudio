import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/studioData';

export function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppUrl(
        'Hi -zYd_eDITZz...-, I would like to discuss a video editing or poster design project.'
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed right-4 bottom-4 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-emerald-600 text-white shadow-lg shadow-emerald-950/60 transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 sm:right-6 sm:bottom-6 sm:h-14 sm:w-14"
    >
      <MessageCircle className="h-6 w-6" />
    </a>
  );
}
