import { pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

export const projectInquiries = pgTable("project_inquiries", {
  id: serial("id").primaryKey(),
  nomPrenom: text("nom_prenom").notNull(),
  email: text("email").notNull(),
  telephone: text("telephone").notNull(),
  prestationType: text("prestation_type").notNull(),
  localisation: text("localisation").notNull(),
  surfaceApprox: text("surface_approx"),
  message: text("message").notNull(),
  status: text("status").default("nouvelle").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const newsletterSubscribers = pgTable("newsletter_subscribers", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const consultationRequests = pgTable("consultation_requests", {
  id: serial("id").primaryKey(),
  slot: text("slot").notNull().unique(),
  channel: text("channel").notNull(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  note: text("note"),
  status: text("status").default("à confirmer").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export type ProjectInquiry = typeof projectInquiries.$inferSelect;
export type NewProjectInquiry = typeof projectInquiries.$inferInsert;
export type NewsletterSubscriber = typeof newsletterSubscribers.$inferSelect;
