import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Gallery } from "@/components/sections/Gallery";
import { Testimonials } from "@/components/sections/Testimonials";
import { NearbyAttractions } from "@/components/sections/NearbyAttractions";
import { DestinationCTA } from "@/components/sections/DestinationCTA";

/**
 * Home page — composes the section components in the order shown in the design.
 * Each section owns its own layout and pulls copy/imagery from /data, so the
 * page stays a thin, readable table of contents.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Gallery />
      <Testimonials />
      <NearbyAttractions />
      <DestinationCTA />
    </>
  );
}
