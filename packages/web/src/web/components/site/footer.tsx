import { Phone } from "lucide-react";
import { FaFacebookF, FaInstagram, FaTiktok, FaWhatsapp } from "react-icons/fa";
import { business, fullAddress, whatsappUrl } from "../../lib/business";

const socials = [
  { icon: FaFacebookF, label: "Facebook", href: "https://www.facebook.com/search/top?q=el%20paisa%20marisquerias%20tapachula" },
  { icon: FaInstagram, label: "Instagram", href: "https://www.instagram.com/explore/search/keyword/?q=el%20paisa%20marisquerias" },
  { icon: FaTiktok, label: "TikTok", href: "https://www.tiktok.com/search?q=el%20paisa%20marisquerias%20tapachula" },
];

export function Footer() {
  return (
    <footer className="bg-navy-deep pb-28 pt-16 text-sand md:pb-12">
      <div className="container-x">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid size-12 place-items-center rounded-full bg-coral">
                <span className="pt-1 font-display text-2xl leading-none text-sand">EP</span>
              </span>
              <span>
                <span className="block font-display text-2xl tracking-wide">
                  El Paisa
                </span>
                <span className="block text-[10px] font-medium uppercase tracking-[0.32em] text-teal">
                  Marisquerías
                </span>
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-sand/65">
              {business.tagline}. Consumo en el lugar y para llevar.
            </p>
            <div className="mt-5 flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="grid size-10 place-items-center rounded-full border border-sand/20 transition-colors hover:border-lemon hover:text-lemon"
                >
                  <s.icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="font-display text-xl tracking-wide text-lemon">Visítanos</p>
            <p className="mt-3 text-sm leading-relaxed text-sand/70">{fullAddress}</p>
            <p className="mt-3 text-sm text-sand/70">{business.hours}</p>
            <a
              href={`tel:+52${business.phone}`}
              className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-sand transition-colors hover:text-lemon"
            >
              <Phone className="size-4" /> {business.phoneDisplay}
            </a>
          </div>

          <div>
            <p className="font-display text-xl tracking-wide text-lemon">Menú</p>
            <ul className="mt-3 space-y-2 text-sm text-sand/70">
              {[
                { href: "#nosotros", label: "Nosotros" },
                { href: "#menu", label: "Carta completa" },
                { href: "#especialidades", label: "Especialidades" },
                { href: "#opiniones", label: "Opiniones" },
                { href: "#ubicacion", label: "Ubicación" },
              ].map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="transition-colors hover:text-lemon">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-coral px-5 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
            >
              <FaWhatsapp className="size-4" /> Ordenar ahora
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-sand/12 pt-6 text-xs text-sand/50 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} El Paisa Marisquerías. Todos los derechos reservados.</p>
          <p>Tapachula de Córdova y Ordóñez, Chiapas · Espacio amigable con la comunidad LGBTQ+</p>
        </div>
      </div>
    </footer>
  );
}
