/**
 * Shared domain types for the Tunnel Height site.
 * Data files in /data are typed against these so content edits stay safe.
 */

export type NavLink = {
  label: string;
  href: string;
};

export type Service = {
  id: string;
  title: string;
  description: string;
  image: string;
};

export type GalleryCategory =
  | "all"
  | "venue"
  | "events"
  | "dining"
  | "nature";

export type GalleryItem = {
  id: string;
  src: string;
  alt: string;
  category: Exclude<GalleryCategory, "all">;
};

export type Testimonial = {
  id: string;
  name: string;
  quote: string;
  rating: number; // 1–5
};

export type Attraction = {
  id: string;
  name: string;
  description: string;
  image: string;
};

export type Feature = string;
