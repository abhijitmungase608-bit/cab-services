import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/siteConfig';

export default function WhatsAppButton() {
  const url = buildWhatsAppUrl(
    'Hello Royal Horizon Cabs, I would like to enquire about booking a cab.'
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      aria-label="Enquire on WhatsApp"
      className="fixed right-4 bottom-20 lg:right-5 lg:bottom-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-white shadow-xl shadow-emerald-600/35 transition-all hover:bg-emerald-400 hover:scale-105 active:scale-95"
    >
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-30" />
      <MessageCircle className="relative h-7 w-7 fill-white text-emerald-500" />
    </a>
  );
}
