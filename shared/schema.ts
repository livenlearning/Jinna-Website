import { sql } from "drizzle-orm";
import { pgTable, text, varchar, json } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const networks = pgTable("networks", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  logoUrl: text("logo_url").notNull(),
  order: text("order"),
});

export const shows = pgTable("shows", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  role: text("role").notNull(),
  coverUrl: text("cover_url").notNull(),
  description: text("description").notNull(),
  responsibilities: json("responsibilities").$type<string[]>().notNull(),
  mainImage: text("main_image").notNull(),
  galleryImages: json("gallery_images").$type<string[]>().notNull(),
  tags: json("tags").$type<string[]>().notNull(),
  order: text("order"),
});

export const profile = pgTable("profile", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  title: text("title").notNull(),
  bio: text("bio").notNull(),
  profileImageUrl: text("profile_image_url").notNull(),
  skills: json("skills").$type<string[]>().notNull(),
});

export const insertNetworkSchema = createInsertSchema(networks).omit({
  id: true,
});

export const insertShowSchema = createInsertSchema(shows).omit({
  id: true,
});

export const insertProfileSchema = createInsertSchema(profile).omit({
  id: true,
});

export type InsertNetwork = z.infer<typeof insertNetworkSchema>;
export type Network = typeof networks.$inferSelect;

export type InsertShow = z.infer<typeof insertShowSchema>;
export type Show = typeof shows.$inferSelect;

export type InsertProfile = z.infer<typeof insertProfileSchema>;
export type Profile = typeof profile.$inferSelect;
