import type { Service } from "@/types";
import { photo } from "@/lib/images";

export const services: Service[] = [
  {
    id: "picnics-excursion",
    title: "Picnics & Excursion",
    description:
      "Guided valley walks and scenic picnic spots to reconnect with the outdoors.",
    image: photo("1441974231531-c6227db76b6e", 600),
  },
  {
    id: "weddings-receptions",
    title: "Weddings & Receptions",
    description:
      "An open-air hilltop backdrop and full-service planning for your big day.",
    image: photo("1519225421980-715cb0215aed", 600),
  },
  {
    id: "birthday-family",
    title: "Birthdays & Family events",
    description:
      "Warm, intimate gatherings with tailored menus for every celebration.",
    image: photo("1530103862676-de8c9debad1d", 600),
  },
  {
    id: "corporate-events",
    title: "Corporate Events",
    description:
      "Off-sites, team dinners and launch parties with a view that impresses.",
    image: photo("1492684223066-81342ee5ff30", 600),
  },
];
