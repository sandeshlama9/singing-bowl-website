import { MessageCircle } from 'lucide-react';
import { buildWhatsAppLink } from '../data/siteContent';

interface FloatingWhatsAppProps {
  currentPath: string;
}

export function FloatingWhatsApp({ currentPath }: FloatingWhatsAppProps) {
  const contextualMessage =
    currentPath === '/custom-artwork'
      ? 'Hello Authentic Singing Bowl Nepal, I would like to discuss custom artwork for singing bowls with your in-house artist.'
      : currentPath === '/oem-private-label'
      ? 'Hello Authentic Singing Bowl Nepal, I would like to inquire about OEM and private-label singing bowl manufacturing.'
      : undefined;

  return (
    <a
      href={buildWhatsAppLink(contextualMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with Authentic Singing Bowl Nepal"
      className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2.5 h-12 px-4 sm:px-5 rounded-full bg-[#1E2A5A] text-white border border-[#C49B4E]/40 shadow-lg hover:bg-[#141D40] transition-colors whitespace-nowrap"
    >
      <MessageCircle className="w-5 h-5 text-[#C49B4E] shrink-0" strokeWidth={1.75} />
      <span className="hidden sm:inline text-xs font-medium tracking-wide">
        WhatsApp Us
      </span>
    </a>
  );
}
