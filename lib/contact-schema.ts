import { z } from "zod";
import { budgetOptions, countries } from "@/content/contact";
import { services } from "@/content/services";

export const serviceOptions = services.map((s) => s.shortName);

/** Shared by the form (client) and the server action. */
export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  email: z.string().trim().max(200).pipe(z.email("Please enter a valid email")),
  brand: z.string().trim().min(1, "Please enter your brand or company").max(150),
  website: z.string().trim().max(200).optional().or(z.literal("")),
  country: z.enum(countries, { error: "Please choose your country" }),
  services: z.array(z.string()).min(1, "Pick at least one service").max(serviceOptions.length),
  budget: z.enum(budgetOptions, { error: "Please choose a budget range" }),
  message: z.string().trim().max(5000).optional().or(z.literal("")),
  /** Honeypot: real people never see or fill this field */
  fax: z.string().max(0).optional().or(z.literal("")),
});

export type ContactInput = z.infer<typeof contactSchema>;
