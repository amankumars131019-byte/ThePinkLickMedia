import type { ClientLogo } from "./types";
import { showPlaceholders } from "@/lib/env";

export const clientsSection = {
  label: "Our clients",
  heading: "Brands that trust us to grow",
  builtForLabel: "Built for",
  builtFor: ["D2C Brands", "Real Estate", "Clinics", "Cafes & Restaurants", "Coaches", "SaaS"],
};

/**
 * Logos of REAL clients only. Until there are 4 or more, the site shows the
 * "Built for" strip instead of the logo grid.
 * Add logos to /public/clients/ and reference them here, e.g.
 * { name: "Acme", logo: { src: "/clients/acme.svg", alt: "Acme", width: 160, height: 48 } }
 */
export const realClients: ClientLogo[] = [];

const placeholderClients: ClientLogo[] = [
  { name: "[Client 1]" },
  { name: "[Client 2]" },
  { name: "[Client 3]" },
  { name: "[Client 4]" },
  { name: "[Client 5]" },
  { name: "[Client 6]" },
];

export const clients: ClientLogo[] = realClients.length > 0 ? realClients : showPlaceholders ? placeholderClients : [];
export const showClientLogos = clients.length >= 4;
