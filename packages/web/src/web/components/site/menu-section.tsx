import { useState } from "react";
import { Flame } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { dishImages, menu, whatsappUrl } from "../../lib/business";

export function MenuSection() {
  const [active, setActive] = useState(menu[0].id);
  const category = menu.find((c) => c.id === active) ?? menu[0];
  const art = dishImages[category.id];

  return (
    <section id="menu" className="relative scroll-mt-20 overflow-hidden bg-navy py-20 text-sand md:py-28">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_0%,rgba(18,167,160,.28),transparent_50%)]" />

      <div className="container-x relative">
        <div className="max-w-2xl" data-reveal-group>
          <p className="reveal font-serif text-lg italic text-teal">Nuestra carta</p>
          <h2 className="reveal mt-2 text-[clamp(2.4rem,7vw,4.25rem)]">
            El menú del <span className="text-lemon">día</span>
          </h2>
          <p className="reveal mt-4 text-lg text-sand/75">
            Todo se prepara al momento. Los platos fuertes se sirven con arroz,
            ensalada y tortillas hechas a mano.
          </p>
        </div>

        <div className="no-scrollbar -mx-5 mt-10 flex gap-2.5 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:px-0">
          {menu.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setActive(c.id)}
              className={`shrink-0 rounded-full border px-5 py-2.5 text-sm font-semibold transition-all ${
                c.id === active
                  ? "border-coral bg-coral text-white shadow-[0_14px_28px_-14px_rgba(255,92,62,.9)]"
                  : "border-sand/25 text-sand/80 hover:border-teal hover:text-lemon"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div className="reveal">
            <div className="overflow-hidden rounded-[22px] ring-1 ring-sand/15">
              <img
                key={art.image}
                src={art.image}
                alt={art.alt}
                className="fade-in-up aspect-4/5 w-full object-cover lg:aspect-3/4"
                loading="lazy"
              />
            </div>
            <p className="mt-5 font-serif text-lg italic leading-relaxed text-sand/80">
              “{category.blurb}”
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-navy-deep transition-transform hover:-translate-y-0.5"
            >
              <FaWhatsapp className="size-4.5" />
              Pedir por WhatsApp
            </a>
          </div>

          <ul className="grid content-start gap-y-1.5" key={category.id}>
            {category.dishes.map((dish, i) => (
              <li
                key={dish.name}
                style={{ animationDelay: `${i * 60}ms` }}
                className="fade-in-up group rounded-2xl px-4 py-4 transition-colors hover:bg-sand/6"
              >
                <div className="flex items-baseline gap-3">
                  <h3 className="text-xl tracking-wide text-sand transition-colors group-hover:text-lemon md:text-2xl">
                    {dish.name}
                  </h3>
                  <span className="dotted-lead mb-1 flex-1 border-sand/25" />
                  <span className="font-display text-2xl text-coral">
                    ${dish.price}
                  </span>
                </div>
                <p className="mt-1 max-w-xl text-sm leading-relaxed text-sand/65">
                  {dish.description}
                </p>
                {dish.tag && (
                  <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-lemon/15 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-lemon">
                    {dish.tag === "Picoso" && <Flame className="size-3" />}
                    {dish.tag}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-10 text-center text-sm text-sand/55">
          Precios en pesos mexicanos. Sujetos a disponibilidad del producto del día.
        </p>
      </div>
    </section>
  );
}
