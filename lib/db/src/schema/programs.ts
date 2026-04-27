import { pgTable, serial, text, integer } from "drizzle-orm/pg-core";

export const programsTable = pgTable("programs", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  category: text("category").notNull(),
  description: text("description").notNull(),
  durationWeeks: integer("duration_weeks").notNull(),
  format: text("format").notNull(),
  level: text("level").notNull(),
  outcomes: text("outcomes").array().notNull().default([]),
});

export type Program = typeof programsTable.$inferSelect;
