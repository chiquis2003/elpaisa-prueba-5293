import { Clock, MapPin, Navigation, Phone, QrCode } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import {
  business,
  fullAddress,
  mapsDirectionsUrl,
  mapsEmbedUrl,
  whatsappUrl,
} from "../../lib/business";

export function Location() {
  return (
    <section id="ubicacion" className="scroll-mt-20 bg-sand-2 py-20 md:py-28">
      <div className="container-x">
        <div className="max-w-2xl" data-reveal-group>
          <p className="reveal font-serif text-lg italic text-teal-dark">
            Ubicación y contacto
          </p>
          <h2 className="reveal mt-2 text-[clamp(2.4rem,7vw,4rem)] text-navy">
            Te esperamos en Tapachula
          </h2>
        </div>

        <div className="mt-11 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="reveal overflow-hidden rounded-[22px] shadow-[0_24px_50px_-32px_rgba(6,42,60,.7)]">
            <iframe
              title={`Mapa de ${business.name} en Tapachula, Chiapas`}
              src={mapsEmbedUrl}
              className="h-80 w-full border-0 md:h-full md:min-h-[460px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>

          <div className="reveal rounded-[22px] bg-navy p-7 text-sand md:p-9">
            <ul className="space-y-6">
              <li className="flex gap-4">
                <MapPin className="mt-0.5 size-5 shrink-0 text-lemon" />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-sand/60">
                    Dirección
                  </p>
                  <p className="mt-1 leading-snug">{fullAddress}</p>
                </div>
              </li>
              <li className="flex gap-4">
                <Clock className="mt-0.5 size-5 shrink-0 text-lemon" />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-sand/60">
                    Horario
                  </p>
                  <p className="mt-1 leading-snug">{business.hours}</p>
                  <p className="text-sm text-sand/65">
                    Consumo en el lugar y para llevar
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <Phone className="mt-0.5 size-5 shrink-0 text-lemon" />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-sand/60">
                    Teléfono y WhatsApp
                  </p>
                  <a
                    href={`tel:+52${business.phone}`}
                    className="mt-1 block font-display text-3xl tracking-wide text-sand transition-colors hover:text-lemon"
                  >
                    {business.phoneDisplay}
                  </a>
                </div>
              </li>
              <li className="flex gap-4">
                <QrCode className="mt-0.5 size-5 shrink-0 text-lemon" />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-sand/60">
                    Plus code
                  </p>
                  <p className="mt-1 leading-snug">{business.plusCode}</p>
                </div>
              </li>
            </ul>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-[#25D366] px-5 py-3.5 font-semibold text-navy-deep transition-transform hover:-translate-y-0.5"
              >
                <FaWhatsapp className="size-5" />
                Pedir por WhatsApp
              </a>
              <a
                href={mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2.5 whitespace-nowrap rounded-full border border-sand/30 px-5 py-3.5 font-semibold text-sand transition-colors hover:border-lemon hover:text-lemon"
              >
                <Navigation className="size-4.5" />
                Cómo llegar
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
