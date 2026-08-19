import { FaWhatsapp } from "react-icons/fa";
import { business, specialties, whatsappUrl } from "../../lib/business";

export function Specialties() {
  return (
    <section id="especialidades" className="scroll-mt-20 bg-sand-2 py-20 md:py-28">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center" data-reveal-group>
          <p className="reveal font-serif text-lg italic text-teal-dark">
            Lo que nos dio nombre
          </p>
          <h2 className="reveal mt-2 text-[clamp(2.4rem,7vw,4rem)] text-navy">
            Especialidades de la casa
          </h2>
          <p className="reveal mt-4 text-lg text-ink/75">
            Si es tu primera vez en El Paisa, empieza por aquí. Son los tres
            platos que la gente de Tapachula pide una y otra vez.
          </p>
        </div>

        <div className="mt-12 grid gap-7 md:grid-cols-3" data-reveal-group>
          {specialties.map((item) => (
            <article
              key={item.name}
              className="dish-card reveal group flex flex-col overflow-hidden rounded-[22px] bg-white shadow-[0_20px_45px_-30px_rgba(6,42,60,.6)] transition-transform duration-500 hover:-translate-y-1.5"
            >
              <div className="relative overflow-hidden">
                <img
                  src={item.image}
                  alt={item.alt}
                  className="aspect-4/3 w-full object-cover"
                  loading="lazy"
                />
                <span className="absolute right-4 top-4 rounded-full bg-coral px-3.5 py-1.5 font-display text-xl leading-none text-white shadow-lg">
                  ${item.price}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-2xl tracking-wide text-navy">{item.name}</h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink/70">
                  {item.description}
                </p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-teal-dark transition-colors hover:text-coral"
                >
                  <FaWhatsapp className="size-4" />
                  Lo quiero
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="reveal mt-14 overflow-hidden rounded-[22px] bg-navy px-7 py-9 text-center shadow-[0_24px_50px_-30px_rgba(6,42,60,.8)] md:flex md:items-center md:justify-between md:px-12 md:text-left">
          <div>
            <h3 className="text-3xl text-sand md:text-4xl">
              ¿Antojo para llevar?
            </h3>
            <p className="mt-2 text-sand/75">
              Pide por WhatsApp o llámanos al {business.phoneDisplay} y lo
              dejamos listo para pasar por él.
            </p>
          </div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center justify-center gap-2.5 rounded-full bg-coral px-7 py-4 font-semibold text-white shadow-[0_18px_38px_-16px_rgba(255,92,62,.95)] transition-transform hover:-translate-y-1 md:mt-0"
          >
            <FaWhatsapp className="size-5" />
            Hacer mi pedido
          </a>
        </div>
      </div>
    </section>
  );
}
