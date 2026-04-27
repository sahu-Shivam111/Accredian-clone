import { pgTable, serial, text, integer } from "drizzle-orm/pg-core";

export const testimonialsTable = pgTable("testimonials", {
  id: serial("id").primaryKey(),
  quote: text("quote").notNull(),
  authorName: text("author_name").notNull(),
  authorTitle: text("author_title").notNull(),
  company: text("company").notNull(),
  rating: integer("rating").notNull(),
});

export type Testimonial = typeof testimonialsTable.$inferSelect;
