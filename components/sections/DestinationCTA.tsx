import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { site } from "@/data/site";
import { photo } from "@/lib/images";

/** "Planning Your Next Celebration?" — yellow card fading into a hill photo. */
export function DestinationCTA() {
  return (
    <section className="pb-16 sm:pb-20">
      <Container>
        <div className="relative overflow-hidden rounded-t-4xl bg-accent">
          {/* Landscape anchored to the bottom of the card */}
          <Image
            src={photo("1426604966848-d7adac402bff", 1600)}
            alt="Green hills rolling into the valley"
            fill
            sizes="(min-width: 1152px) 1152px, 100vw"
            className="object-cover object-bottom"
          />
          {/* Yellow wash: solid at the top, fading to reveal the hills below */}
          <div className="absolute inset-0 bg-linear-to-b from-accent from-15% via-accent/60 to-transparent to-75%" />

          <div className="relative px-6 pt-14 pb-72 text-center sm:pb-80">
            <h2 className="text-3xl leading-tight text-brand sm:text-4xl">
              Planning Your
              <br />
              Next{" "}
              <span className="font-display italic font-normal">
                Celebration?
              </span>
            </h2>
            <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-[#3a3f2a] sm:text-base">
              Whether it&apos;s a wedding, picnic, birthday, or family
              gathering, we&apos;re ready to help make it special.
            </p>
            <div className="mt-8">
              <Button href={`tel:${site.contact.phone.replace(/\s/g, "")}`}>
                Call Now
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
