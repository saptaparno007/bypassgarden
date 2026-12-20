import { MessageCircle } from "lucide-react";
import { defaultWhatsAppMessage, whatsappUrl } from "../data/nurseryData";

export default function FloatingWhatsApp() {
  return (
    <a
      href={whatsappUrl(defaultWhatsAppMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Bypass Garden on WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-brand text-brand-text shadow-lg transition-transform hover:scale-105 md:hidden"
    >
      <MessageCircle size={23} strokeWidth={1.7} />
    </a>
  );
}
