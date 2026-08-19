import { Fish, HeartHandshake, Waves } from "lucide-react";

export function About() {
  return (
    <section id="nosotros" className="relative scroll-mt-20 overflow-hidden bg-sand py-20 md:py-28">
      <div className="container-x grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div className="reveal relative">
          <div className="overflow-hidden rounded-[22px] shadow-[0_28px_60px_-28px_rgba(6,42,60,.55)]">
            <img
              src="/images/ambiente.jpg"
              alt="Interior fresco y familiar de la marisquería con mesas de madera"
              className="aspect-4/3 w-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="absolute -bottom-7 left-5 w-44 rotate-[-3deg] rounded-2xl bg-navy p-4 text-sand shadow-xl md:-right-8 md:left-auto md:w-52">
            <p className="font-display text-4xl leading-none text-lemon">15 años</p>
            <p className="mt-1 text-xs leading-snug text-sand/80">
              sirviendo mariscos frescos a las familias de Tapachula
            </p>
          </div>
        </div>

        <div data-reveal-group>
          <p className="reveal font-serif text-lg italic text-teal-dark">
            Nosotros
          </p>
          <h2 className="reveal mt-2 text-[clamp(2.4rem,6.5vw,3.75rem)] text-navy">
            Sabor paisa,
            <span className="block text-coral">mar chiapaneco</span>
          </h2>
          <p className="reveal mt-5 text-lg leading-relaxed text-ink/80">
            El Paisa nació de un negocio de familia: una hielera, una receta de
            cóctel bien cargada de sabor y la costumbre de comprar el producto
            temprano, cuando todavía huele a mar. Cada mañana escogemos el
            camarón, el pulpo y el pescado del día en el mercado; si no está
            fresco, ese día no se sirve. Así de simple.
          </p>
          <p className="reveal mt-4 text-lg leading-relaxed text-ink/80">
            Aquí se come con la familia, con los compas del trabajo o con quien
            uno quiera. Mesas largas, cerveza bien fría, música a buen volumen y
            un trato de casa. Todos son bienvenidos en nuestra mesa, sin
            excepciones.
          </p>

          <ul className="reveal mt-8 grid gap-4 sm:grid-cols-3">
            {[
              { icon: Fish, title: "Producto del día", text: "Compra diaria en el mercado local" },
              { icon: Waves, title: "Recetas de casa", text: "Salsas y caldos hechos aquí" },
              { icon: HeartHandshake, title: "Espacio incluyente", text: "Amigable con la comunidad LGBTQ+" },
            ].map((item) => (
              <li
                key={item.title}
                className="rounded-2xl border border-navy/10 bg-sand-2 p-4 shadow-[0_12px_28px_-24px_rgba(6,42,60,.6)]"
              >
                <item.icon className="size-6 text-teal-dark" />
                <p className="mt-3 font-display text-lg tracking-wide text-navy">
                  {item.title}
                </p>
                <p className="mt-0.5 text-sm leading-snug text-ink/70">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
