import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { unwindFeatures } from "@/data/attractions";
import { photo } from "@/lib/images";

/** "The Perfect Place to Unwind" — intro copy, a highlighted feature card and
 *  a pair of lifestyle images. */
export function About() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="lg:pr-10">
            <h2 className="text-3xl font-Regular text-brand sm:text-4xl">
              The <span className="font-display italic font-normal">Perfect</span>{" "}
              Place to Unwind
            </h2>
            <p className="mt-4 max-w-md leading-relaxed text-brand/80">
              Nestled among the hills, Tunnel Height offers breathtaking views,
              delicious food, and a peaceful escape for family gatherings,
              picnics, and celebrations.
            </p>
          </div>

          {/* Single highlight card, blue text — with a divider rule on desktop */}
          <div className="lg:border-l lg:border-brand/30 lg:pl-12">
            <ul className="space-y-1 rounded-2xl bg-accent/45 px-7 py-6">
              {unwindFeatures.map((feature) => (
                <li
                  key={feature}
                  className="py-1.5 text-base font-semibold text-brand"
                >
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          <div className="relative h-64 overflow-hidden rounded-4xl sm:h-72">
            <Image
              src={photo("1519671482749-fd09be7ccebf", 700)}
              alt="Evening lights on the terrace"
              fill
              sizes="(min-width: 640px) 33vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="relative h-64 overflow-hidden rounded-4xl sm:col-span-2 sm:h-72">
            <Image
              src={photo("1414235077428-338989a2e8c0", 1400)}
              alt="Guests enjoying the valley panorama"
              fill
              sizes="(min-width: 640px) 66vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
