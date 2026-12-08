import { z } from "zod";

export const PRESTATION_TYPES = [
  "Décoration",
  "Conception",
  "Projection 3D",
  "Projet complet",
] as const;

export const LOCALISATION_OPTIONS = [
  "Pays Basque — sur place",
  "À distance",
] as const;

export const projectInquirySchema = z.object({
  nomPrenom: z
    .string()
    .trim()
    .min(2, "Veuillez renseigner votre nom et prénom (min. 2 caractères).")
    .max(120, "Ce champ ne peut pas dépasser 120 caractères."),
  email: z
    .string()
    .trim()
    .email("Veuillez saisir une adresse email valide."),
  telephone: z
    .string()
    .trim()
    .min(8, "Veuillez indiquer un numéro de téléphone valide.")
    .max(30, "Numéro de téléphone trop long."),
  prestationType: z.enum(PRESTATION_TYPES, {
    message: "Veuillez sélectionner le type de prestation souhaité.",
  }),
  localisation: z.enum(LOCALISATION_OPTIONS, {
    message: "Veuillez préciser la localisation de votre projet.",
  }),
  surfaceApprox: z
    .string()
    .trim()
    .max(60, "Surface trop longue.")
    .optional()
    .or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(15, "Parlez-nous brièvement de votre espace et de vos envies (min. 15 caractères).")
    .max(2500, "Votre message ne peut pas dépasser 2500 caractères."),
});

export type ProjectInquiryInput = z.infer<typeof projectInquirySchema>;

export const newsletterSchema = z.object({
  email: z
    .string()
    .trim()
    .email("Veuillez saisir une adresse email valide."),
});

export type NewsletterInput = z.infer<typeof newsletterSchema>;
