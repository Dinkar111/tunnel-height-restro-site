"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { galleryCategories, galleryItems } from "@/data/gallery";
import type { GalleryCategory } from "@/types";
import { cn } from "@/lib/cn";

export function Gallery() {
  const [active, setActive] = useState<GalleryCategory>("all");

  const items = useMemo(
    () =>
      active === "all"
        ? galleryItems
        : galleryItems.filter((item) => item.category === active),
    [active],
  );

  return (
    <section id="gallery" className="py-20 sm:py-24">
      <Container>
        <SectionHeading title="Gallery"/>

        <div className="mt-12 flex flex-wrap justify-center gap-2">
          {galleryCategories.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => setActive(category.id)}
              className={cn(
                "rounded-full px-8 py-2 text-sm transition-colors cursor-pointer",
                active === category.id
                  ? "bg-brand text-white hover:bg-brand/50"
                  : "border border-brand text-brand",
              )}
            >
              {category.label}
            </button>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3">
          {items.map((item) => (
            <div
              key={item.id}
              className="relative aspect-[4/3] overflow-hidden "
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(min-width: 768px) 33vw, 50vw"
                className="object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
