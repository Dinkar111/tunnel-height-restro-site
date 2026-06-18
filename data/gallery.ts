import type { GalleryCategory, GalleryItem } from "@/types";
import { photo } from "@/lib/images";

/** Filter pills shown above the gallery grid. */
export const galleryCategories: { id: GalleryCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "venue", label: "Venue" },
  { id: "events", label: "Events" },
  { id: "dining", label: "Dining" },
  { id: "nature", label: "Nature" },
];

export const galleryItems: GalleryItem[] = [
  {
    id: "g1",
    src: photo("1464366400600-7168b8af9bc3", 700),
    alt: "Outdoor reception set up at dusk",
    category: "events",
  },
  {
    id: "g2",
    src: photo("1519671482749-fd09be7ccebf", 700),
    alt: "Guest enjoying the valley terrace",
    category: "venue",
  },
  {
    id: "g3",
    src: photo("1414235077428-338989a2e8c0", 700),
    alt: "Plated dinner service",
    category: "dining",
  },
  {
    id: "g4",
    src: photo("1506905925346-21bda4d32df4", 700),
    alt: "Layered valley mountains at sunrise",
    category: "nature",
  },
  {
    id: "g5",
    src: photo("1530103862676-de8c9debad1d", 700),
    alt: "Friends celebrating with drinks",
    category: "events",
  },
  {
    id: "g6",
    src: photo("1467003909585-2f8a72700288", 700),
    alt: "Chef-prepared seasonal dish",
    category: "dining",
  },
];
