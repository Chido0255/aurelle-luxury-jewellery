import { pgTable, serial, text, integer, boolean, timestamp, jsonb, numeric } from "drizzle-orm/pg-core";

export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  tagline: text("tagline").notNull(),
  category: text("category").notNull(), // 'rings' | 'necklaces' | 'earrings' | 'bracelets' | 'high-jewellery'
  collection: text("collection").notNull(), // "L'Étoile", "Solstice", "Aurelia", "Éternité", "Lumière"
  price: integer("price").notNull(), // in USD dollars
  compareAtPrice: integer("compare_at_price"),
  description: text("description").notNull(),
  story: text("story").notNull(),
  materials: jsonb("materials").$type<string[]>().notNull(),
  gemstone: text("gemstone").notNull(),
  caratWeight: text("carat_weight"),
  details: jsonb("details").$type<string[]>().notNull(),
  availableSizes: jsonb("available_sizes").$type<string[]>().notNull(),
  images: jsonb("images").$type<string[]>().notNull(),
  isBestseller: boolean("is_bestseller").default(false),
  isNew: boolean("is_new").default(false),
  isFeatured: boolean("is_featured").default(false),
  stock: integer("stock").default(8),
  rating: numeric("rating", { precision: 2, scale: 1 }).default("4.9"),
  reviewCount: integer("review_count").default(12),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const newsletterSubscribers = pgTable("newsletter_subscribers", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  source: text("source").default("website_footer"),
  subscribedAt: timestamp("subscribed_at").defaultNow().notNull(),
});

export const enquiries = pgTable("enquiries", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  category: text("category").notNull(), // 'Bespoke Commission' | 'Private Salon Appointment' | 'Product Sizing' | 'VIP Concierge'
  preferredSalon: text("preferred_salon"), // 'London Mayfair' | 'Paris Place Vendôme' | 'New York Madison'
  message: text("message").notNull(),
  status: text("status").default("new"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const mockOrders = pgTable("mock_orders", {
  id: serial("id").primaryKey(),
  orderNumber: text("order_number").notNull().unique(),
  customerName: text("customer_name").notNull(),
  customerEmail: text("customer_email").notNull(),
  customerPhone: text("customer_phone"),
  shippingAddress: text("shipping_address").notNull(),
  city: text("city").notNull(),
  country: text("country").notNull(),
  items: jsonb("items").notNull(),
  subtotal: integer("subtotal").notNull(),
  giftPackaging: boolean("gift_packaging").default(true),
  engravingText: text("engraving_text"),
  status: text("status").default("confirmed"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type Product = typeof products.$inferSelect;
export type NewProduct = typeof products.$inferInsert;
export type NewsletterSubscriber = typeof newsletterSubscribers.$inferSelect;
export type Enquiry = typeof enquiries.$inferSelect;
export type MockOrder = typeof mockOrders.$inferSelect;
