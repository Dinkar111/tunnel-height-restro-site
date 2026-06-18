import type { NavLink } from "@/types";

/** Global site metadata and navigation, kept in one editable place. */
export const site = {
  name: "Tunnel Height",
  tagline: "Celebrate Above the City",
  description: "Restaurant & events venue with stunning valley views.",
  contact: {
    email: "hello@tunnelheight.com",
    phone: "01-8893783",
    address: "Thankot, Kathmandu",
  },
  socials: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "Facebook", href: "https://facebook.com" },
    { label: "WhatsApp", href: "https://wa.me/0" },
  ],
} as const;

/** Links shown in the footer row. */
export const footerLinks: NavLink[] = [
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
  { label: "Services", href: "#services" },
];

export const navLinks: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Attractions", href: "#attractions" },
  { label: "Contact", href: "#contact" },
];
