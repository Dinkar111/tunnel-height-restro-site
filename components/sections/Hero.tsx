import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ScallopDivider } from "@/components/ui/ScallopDivider";
import { BrandMark } from "@/components/layout/BrandMark";
import { site } from "@/data/site";

export function Hero() {
  return (
    <section id="home" className="relative w-full overflow-hidden">
      <div className="relative aspect-1366/1062 w-full">
        <Image
          src="/images/HERO_BG.png"
          alt="Hilltop venue overlooking the valley"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        {/* Subtle scrim only at the very top to keep the mark legible */}
        <div className="absolute inset-x-0 top-0 h-40 bg-linear-to-b from-black/25 to-transparent" />
        <ScallopDivider className="absolute inset-x-0 bottom-0 z-10" />
      </div>

      <Container className="absolute inset-0 z-20 flex flex-col items-center pt-[5%] text-center text-white">
        <BrandMark size={86} tone="light" />
        <p className="mt- text-xs font-medium uppercase tracking-[0.15em] text-accent sm:text-sm">
          Tunnel Height Restro
        </p>

        <h1 className="mt-6 max-w-3xl text-3xl font-Regular leading-[1.1] text-accent md:text-5xl">
          Celebrate Above the City
          <br className="hidden sm:block" /> with{" "}
          <span className="font-display italic font-normal">Stunning Valley</span>{" "}
          Views
        </h1>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <Button href={`tel:${site.contact.phone.replace(/\s/g, "")}`}>
            Call Now
          </Button>
          <Button href="#gallery" variant="outline">
            View Highlights
          </Button>
        </div>
      </Container>
    </section>
  );
}
