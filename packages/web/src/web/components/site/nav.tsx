import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { business, whatsappUrl } from "../../lib/business";

const links = [
  { href: "#nosotros", label: "Nosotros" },
  { href: "#menu", label: "Menú" },
  { href: "#especialidades", label: "Especialidades" },
  { href: "#opiniones", label: "Opiniones" },
  { href: "#ubicacion", label: "Ubicación" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-navy/95 backdrop-blur-md shadow-[0_10px_30px_-20px_rgba(0,0,0,.8)]"
          : "bg-gradient-to-b from-navy-deep/80 to-transparent"
      }`}
    >
      <div className="container-x flex items-center justify-between gap-4 py-3 md:py-4">
        <a href="#inicio" className="flex items-center gap-3">
          <span className="grid size-11 place-items-center rounded-full bg-coral text-sand shadow-lg">
            <span className="font-display text-2xl leading-none pt-1">EP</span>
          </span>
          <span className="leading-tight">
            <span className="block font-display text-xl tracking-wide text-sand md:text-2xl">
              El Paisa
            </span>
            <span className="block text-[10px] font-medium uppercase tracking-[0.32em] text-teal">
              Marisquerías
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-sand/85 transition-colors hover:text-lemon"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:+52${business.phone}`}
            className="hidden items-center gap-2 rounded-full border border-sand/25 px-4 py-2.5 text-sm font-medium text-sand transition-colors hover:border-lemon hover:text-lemon md:inline-flex"
          >
            <Phone className="size-4" />
            {business.phoneDisplay}
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-full bg-coral px-5 py-2.5 text-sm font-semibold text-white shadow-[0_12px_24px_-12px_rgba(255,92,62,.9)] transition-transform hover:-translate-y-0.5 hover:bg-coral-dark sm:inline-block"
          >
            Ordenar
          </a>
          <button
            type="button"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setOpen((v) => !v)}
            className="grid size-11 place-items-center rounded-full border border-sand/25 text-sand lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-sand/10 bg-navy/98 backdrop-blur-md lg:hidden">
          <nav className="container-x flex flex-col py-2">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="border-b border-sand/10 py-3.5 font-display text-2xl tracking-wide text-sand last:border-0"
              >
                {link.label}
              </a>
            ))}
            <a
              href={`tel:+52${business.phone}`}
              className="flex items-center gap-2 py-4 text-sm font-medium text-lemon"
            >
              <Phone className="size-4" /> {business.phoneDisplay}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
