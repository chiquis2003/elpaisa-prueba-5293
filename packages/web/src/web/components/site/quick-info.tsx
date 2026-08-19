import { Clock, MapPin, ShoppingBag, Wallet } from "lucide-react";
import { business, mapsDirectionsUrl } from "../../lib/business";

const items = [
  {
    icon: Clock,
    label: "Horario",
    value: business.hours,
  },
  {
    icon: Wallet,
    label: "Precio promedio",
    value: "$200 – $400 MXN",
  },
  {
    icon: ShoppingBag,
    label: "Servicio",
    value: "Para llevar disponible",
  },
  {
    icon: MapPin,
    label: "Ubicación",
    value: "Los Naranjos, Tapachula",
    href: mapsDirectionsUrl,
  },
];

export function QuickInfo() {
  return (
    <section className="bg-teal-dark text-sand">
      <div
        className="container-x grid gap-x-6 gap-y-7 py-9 sm:grid-cols-2 lg:grid-cols-4"
        data-reveal-group
      >
        {items.map((item) => {
          const content = (
            <>
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-sand/12 ring-1 ring-sand/25">
                <item.icon className="size-5 text-lemon" />
              </span>
              <span>
                <span className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-sand/65">
                  {item.label}
                </span>
                <span className="block text-base font-medium leading-snug">
                  {item.value}
                </span>
              </span>
            </>
          );

          return (
            <div key={item.label} className="reveal">
              {item.href ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 transition-colors hover:text-lemon"
                >
                  {content}
                </a>
              ) : (
                <div className="flex items-center gap-3.5">{content}</div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
