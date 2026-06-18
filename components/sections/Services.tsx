import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { DragScroll } from "@/components/ui/DragScroll";
import { services } from "@/data/services";

export function Services() {
  return (
    <section id="services" className="py-16 sm:py-20">
      <Container>
        <div className="text-center">
          <h2 className="text-3xl text-brand sm:text-4xl">
            Our <span className="font-display italic font-normal">Services</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-muted">
            Celebrate every occasion at Tunnel Height. From birthdays, weddings,
            and anniversaries to picnics, reunions, and corporate events, we
            offer a beautiful setting, great food, and memorable experiences for
            all.
          </p>
        </div>

        {/* Drag-to-slide carousel — no controls, scrollbar hidden */}
        <DragScroll className="mt-10 flex gap-5 pb-2">
          {services.map((service) => (
            <article
              key={service.id}
              className="w-[80%] shrink-0 sm:w-[46%] lg:w-[31%]"
            >
              <div className="relative aspect-4/3 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  draggable={false}
                  sizes="(min-width: 1024px) 31vw, (min-width: 640px) 46vw, 80vw"
                  className="object-cover"
                />
              </div>
              <h3 className="mt-4 text-xl text-brand">
                {service.title}
              </h3>
            </article>
          ))}
        </DragScroll>
      </Container>
    </section>
  );
}
