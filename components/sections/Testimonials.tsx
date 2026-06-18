import { Container } from "@/components/ui/Container";
import { testimonials } from "@/data/testimonials";

const ink = "text-[#2b3052]";

function Stars({ rating }: { rating: number }) {
  return (
    <div className={`flex gap-1 ${ink}`} aria-label={`${rating} out of 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} aria-hidden>
          {i < rating ? "★" : "☆"}
        </span>
      ))}
    </div>
  );
}

export function Testimonials() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="rounded-[3rem] bg-accent/70 px-8 py-14 sm:rounded-full sm:px-16 sm:py-16 lg:px-24">
          {/* Heading with oversized quote mark */}
          <div className="flex items-start justify-center gap-2">
            <span
              className={`font-display text-6xl leading-[0.7] ${ink}`}
              aria-hidden
            >
              &ldquo;
            </span>
            <h2 className={`text-3xl font-semibold sm:text-5xl ${ink}`}>
              What Our{" "}
              <span className="font-display italic font-normal">Guests</span> Say
            </h2>
          </div>

          {/* Three testimonials */}
          <div className="mt-12 grid gap-10 sm:mt-16 sm:grid-cols-3">
            {testimonials.map((t) => (
              <figure key={t.id} className="flex flex-col gap-3">
                <Stars rating={t.rating} />
                <blockquote className={`text-lg leading-snug ${ink}`}>
                  {t.quote}
                </blockquote>
                <figcaption className={`text-sm font-semibold ${ink}`}>
                  -{t.name}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
