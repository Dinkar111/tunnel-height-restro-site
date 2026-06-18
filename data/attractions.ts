import type { Attraction } from "@/types";
import { photo } from "@/lib/images";

export const attractions: Attraction[] = [
  {
    id: "kalu-pandey-dada",
    name: "Kalu Pandey Dada",
    description: "An infinity-edge pool framed by the open valley sky.",
    image: photo("1571896349842-33c89424de2d", 600),
  },
  {
    id: "nagdhunga-tunnel",
    name: "Nagdhunga Tunnel",
    description: "Calm lakeside boating just a short drive down the hill.",
    image: photo("1530541930197-ff16ac917b0e", 600),
  },
  {
    id: "nagdhunga-resort",
    name: "Nagdhunga Tunnel",
    description: "Stay overnight and wake to a sea of clouds below you.",
    image: photo("1564013799919-ab600027ffc6", 600),
  },
];

/** Highlighted reasons shown in the "Perfect Place to Unwind" section. */
export const unwindFeatures: string[] = [
  "Large group capacity of upto 200 guests",
  "Restaurant & Picnic Spot",
  "Birthdays and events spot",
  "Best scenic panoramic view",
  "Parking Available",
];
