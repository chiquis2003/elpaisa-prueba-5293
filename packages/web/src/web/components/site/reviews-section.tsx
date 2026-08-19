import { Star } from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import { business, reviews } from "../../lib/business";

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} de 5 estrellas`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={`size-4 ${
            i <= rating ? "fill-lemon text-lemon" : "fill-transparent text-ink/25"
          }`}
        />
      ))}
    </div>
  );
}

export function ReviewsSection() {
  return (
    <section id="opiniones" className="scroll-mt-20 bg-sand py-20 md:py-28">
      <div className="container-x">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div data-reveal-group>
            <p className="reveal font-serif text-lg italic text-teal-dark">
              Lo que dice la gente
            </p>
            <h2 className="reveal mt-2 text-[clamp(2.4rem,7vw,4rem)] text-navy">
              Opiniones reales
            </h2>
          </div>
          <div className="reveal flex items-center gap-4 rounded-2xl border border-navy/10 bg-white px-5 py-4 shadow-[0_16px_36px_-28px_rgba(6,42,60,.7)]">
            <FcGoogle className="size-9" />
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display text-3xl leading-none text-navy">
                  {business.rating}
                </span>
                <Stars rating={4.5} />
              </div>
              <p className="text-xs text-ink/60">
                {business.reviewCount} opiniones en Google
              </p>
            </div>
          </div>
        </div>

        <div className="mt-11 grid gap-6 md:grid-cols-3" data-reveal-group>
          {reviews.map((review) => (
            <figure
              key={review.author}
              className="reveal flex flex-col rounded-[22px] bg-white p-6 shadow-[0_20px_45px_-32px_rgba(6,42,60,.65)] transition-transform duration-500 hover:-translate-y-1.5"
            >
              <div className="flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-full bg-teal/15 font-semibold text-teal-dark">
                  {review.initials}
                </span>
                <div>
                  <figcaption className="font-semibold text-navy">
                    {review.author}
                  </figcaption>
                  <p className="text-xs text-ink/55">{review.time}</p>
                </div>
              </div>
              <div className="mt-4">
                <Stars rating={review.rating} />
              </div>
              <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-ink/75">
                {review.text}
              </blockquote>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
