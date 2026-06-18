import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { attractions } from "@/data/attractions";

export function NearbyAttractions() {
  return (
    <section id="attractions" className="py-20 sm:py-24">
      <Container>
        <SectionHeading
          title="Nearby Attractions"
        />
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {attractions.map((attraction) => (
            <article key={attraction.id} className="group">
              <h3 className="mt-4 text-lg text-brand">
                {attraction.name}
              </h3>
              <div className="relative h-70 w-full overflow-hidden ">
                <Image
                  src={attraction.image}
                  alt={attraction.name}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
