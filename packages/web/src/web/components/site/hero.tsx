import { MapPin, Star, UtensilsCrossed } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { business, whatsappUrl } from "../../lib/business";

export function Hero() {
  return (
    <section id="inicio" className="relative isolate overflow-hidden bg-navy">
      <img
        src="/images/hero-coctel.jpg"
        alt="Cócteles de camarón fresco con aguacate y pepino servidos en copas"
        className="absolute inset-0 size-full object-cover"
        loading="eager"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-navy-deep/92 via-navy/80 to-navy/95" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,rgba(18,167,160,.35),transparent_55%)]" />

      <div className="container-x relative flex min-h-[100svh] flex-col justify-end pb-16 pt-32 md:min-h-[92vh] md:justify-center md:pb-28 md:pt-36">
        <div className="max-w-2xl">
          <div className="reveal mb-5 inline-flex items-center gap-2 rounded-full border border-lemon/40 bg-navy-deep/50 px-4 py-1.5 backdrop-blur-sm">
            <div className="flex gap-0.5">
              {[0, 1, 2, 3].map((i) => (
                <Star key={i} className="size-3.5 fill-lemon text-lemon" />
              ))}
              <Star className="size-3.5 fill-lemon/50 text-lemon" />
            </div>
            <span className="text-xs font-semibold text-sand">
              {business.rating} · {business.reviewCount} opiniones en Google
            </span>
          </div>

          <p className="reveal font-serif text-lg italic text-teal md:text-xl">
            Marisquería en Tapachula, Chiapas
          </p>

          <h1 className="reveal mt-2 text-[clamp(3.2rem,13vw,7.5rem)] text-sand">
            El Paisa
            <span className="block text-coral">Marisquerías</span>
          </h1>

          <p className="reveal mt-5 max-w-xl text-lg text-sand/85 md:text-xl">
            {business.tagline}. Producto del día, recetas de casa y la mano que
            solo da la costa del Soconusco.
          </p>

          <div className="reveal mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-coral px-7 py-4 text-base font-semibold text-white shadow-[0_18px_38px_-16px_rgba(255,92,62,.95)] transition-transform hover:-translate-y-1 hover:bg-coral-dark"
            >
              <FaWhatsapp className="size-5" />
              Ordenar por WhatsApp
            </a>
            <a
              href="#menu"
              className="inline-flex items-center justify-center gap-2.5 rounded-full border border-sand/35 bg-sand/5 px-7 py-4 text-base font-semibold text-sand backdrop-blur-sm transition-colors hover:border-lemon hover:text-lemon"
            >
              <UtensilsCrossed className="size-5" />
              Ver menú
            </a>
          </div>

          <div className="reveal mt-8 flex items-center gap-2 text-sm font-medium text-sand/90">
            <MapPin className="size-4 shrink-0 text-teal" />
            <span>
              4a. Av. Nte. 376, Los Naranjos · 5 de Febrero, Tapachula
            </span>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute right-6 top-1/3 hidden size-24 opacity-20 md:block float-slow">
        <LimeSlice />
      </div>

      <svg
        aria-hidden
        viewBox="0 0 1440 90"
        className="absolute bottom-0 left-0 w-full text-teal-dark"
        preserveAspectRatio="none"
      >
        <path
          fill="currentColor"
          d="M0 60c120-28 240-28 360 0s240 28 360 0 240-28 360 0 240 28 360 0v30H0z"
        />
      </svg>
    </section>
  );
}

function LimeSlice() {
  return (
    <svg viewBox="0 0 100 100" className="size-full">
      <circle cx="50" cy="50" r="46" fill="none" stroke="#F5D33F" strokeWidth="5" />
      <circle cx="50" cy="50" r="36" fill="#12A7A0" opacity=".35" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <line
          key={deg}
          x1="50"
          y1="50"
          x2={50 + 34 * Math.cos((deg * Math.PI) / 180)}
          y2={50 + 34 * Math.sin((deg * Math.PI) / 180)}
          stroke="#F5D33F"
          strokeWidth="3"
        />
      ))}
    </svg>
  );
}
