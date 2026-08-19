import { FaWhatsapp } from "react-icons/fa";
import { whatsappUrl } from "../../lib/business";

export function WhatsappFloat() {
  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Ordenar por WhatsApp"
      className="wa-float fixed bottom-20 right-5 z-40 flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-4 text-navy-deep shadow-[0_16px_32px_-14px_rgba(0,0,0,.55)] transition-transform hover:-translate-y-1 md:bottom-24 md:right-7"
    >
      <FaWhatsapp className="size-7" />
      <span className="hidden pr-1 text-sm font-bold sm:inline">Ordenar</span>
    </a>
  );
}
