import { db } from "@/db";
import { products, newsletterSubscribers, enquiries, mockOrders, type Product, type NewProduct } from "@/db/schema";
import { INITIAL_PRODUCTS } from "@/data/products";
import { eq, desc, asc, ilike, or } from "drizzle-orm";
import { sql } from "drizzle-orm";

let isDbInitialized = false;

export async function ensureDatabaseReady() {
  if (isDbInitialized) return;

  try {
    // Ensure tables exist using raw SQL schema setup if drizzle push hasn't run yet
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS products (
        id SERIAL PRIMARY KEY,
        slug TEXT NOT NULL UNIQUE,
        name TEXT NOT NULL,
        tagline TEXT NOT NULL,
        category TEXT NOT NULL,
        collection TEXT NOT NULL,
        price INTEGER NOT NULL,
        compare_at_price INTEGER,
        description TEXT NOT NULL,
        story TEXT NOT NULL,
        materials JSONB NOT NULL,
        gemstone TEXT NOT NULL,
        carat_weight TEXT,
        details JSONB NOT NULL,
        available_sizes JSONB NOT NULL,
        images JSONB NOT NULL,
        is_bestseller BOOLEAN DEFAULT FALSE,
        is_new BOOLEAN DEFAULT FALSE,
        is_featured BOOLEAN DEFAULT FALSE,
        stock INTEGER DEFAULT 8,
        rating NUMERIC(2,1) DEFAULT '4.9',
        review_count INTEGER DEFAULT 12,
        created_at TIMESTAMP DEFAULT NOW() NOT NULL
      );

      CREATE TABLE IF NOT EXISTS newsletter_subscribers (
        id SERIAL PRIMARY KEY,
        email TEXT NOT NULL UNIQUE,
        source TEXT DEFAULT 'website_footer',
        subscribed_at TIMESTAMP DEFAULT NOW() NOT NULL
      );

      CREATE TABLE IF NOT EXISTS enquiries (
        id SERIAL PRIMARY KEY,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        phone TEXT,
        category TEXT NOT NULL,
        preferred_salon TEXT,
        message TEXT NOT NULL,
        status TEXT DEFAULT 'new',
        created_at TIMESTAMP DEFAULT NOW() NOT NULL
      );

      CREATE TABLE IF NOT EXISTS mock_orders (
        id SERIAL PRIMARY KEY,
        order_number TEXT NOT NULL UNIQUE,
        customer_name TEXT NOT NULL,
        customer_email TEXT NOT NULL,
        customer_phone TEXT,
        shipping_address TEXT NOT NULL,
        city TEXT NOT NULL,
        country TEXT NOT NULL,
        items JSONB NOT NULL,
        subtotal INTEGER NOT NULL,
        gift_packaging BOOLEAN DEFAULT TRUE,
        engraving_text TEXT,
        status TEXT DEFAULT 'confirmed',
        created_at TIMESTAMP DEFAULT NOW() NOT NULL
      );
    `);

    // Check if products table has rows
    const countResult = await db.execute(sql`SELECT count(*)::int as count FROM products`);
    const count = Number(countResult.rows[0]?.count ?? 0);

    if (count === 0) {
      // Seed initial products
      for (const item of INITIAL_PRODUCTS) {
        await db.insert(products).values({
          slug: item.slug,
          name: item.name,
          tagline: item.tagline,
          category: item.category,
          collection: item.collection,
          price: item.price,
          compareAtPrice: item.compareAtPrice,
          description: item.description,
          story: item.story,
          materials: item.materials,
          gemstone: item.gemstone,
          caratWeight: item.caratWeight,
          details: item.details,
          availableSizes: item.availableSizes,
          images: item.images,
          isBestseller: item.isBestseller ?? false,
          isNew: item.isNew ?? false,
          isFeatured: item.isFeatured ?? false,
          stock: item.stock,
          rating: item.rating,
          reviewCount: item.reviewCount,
        }).onConflictDoNothing();
      }
    }

    isDbInitialized = true;
  } catch (error) {
    console.error("Error initializing database tables/seed:", error);
  }
}

export async function getAllProducts(): Promise<Product[]> {
  try {
    await ensureDatabaseReady();
    const result = await db.select().from(products).orderBy(desc(products.isFeatured), asc(products.id));
    if (result.length > 0) return result;
  } catch (e) {
    console.warn("Falling back to INITIAL_PRODUCTS memory list:", e);
  }

  // Fallback to initial products if DB read fails
  return INITIAL_PRODUCTS.map((p, idx) => ({
    id: idx + 1,
    slug: p.slug,
    name: p.name,
    tagline: p.tagline,
    category: p.category,
    collection: p.collection,
    price: p.price,
    compareAtPrice: p.compareAtPrice ?? null,
    description: p.description,
    story: p.story,
    materials: p.materials,
    gemstone: p.gemstone,
    caratWeight: p.caratWeight ?? null,
    details: p.details,
    availableSizes: p.availableSizes,
    images: p.images,
    isBestseller: p.isBestseller ?? false,
    isNew: p.isNew ?? false,
    isFeatured: p.isFeatured ?? false,
    stock: p.stock,
    rating: p.rating,
    reviewCount: p.reviewCount,
    createdAt: new Date(),
  }));
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  try {
    await ensureDatabaseReady();
    const result = await db.select().from(products).where(eq(products.slug, slug)).limit(1);
    if (result.length > 0) return result[0];
  } catch (e) {
    console.warn("DB fetch by slug fallback:", e);
  }

  const found = INITIAL_PRODUCTS.find((p) => p.slug === slug);
  if (!found) return null;

  return {
    id: 1,
    slug: found.slug,
    name: found.name,
    tagline: found.tagline,
    category: found.category,
    collection: found.collection,
    price: found.price,
    compareAtPrice: found.compareAtPrice ?? null,
    description: found.description,
    story: found.story,
    materials: found.materials,
    gemstone: found.gemstone,
    caratWeight: found.caratWeight ?? null,
    details: found.details,
    availableSizes: found.availableSizes,
    images: found.images,
    isBestseller: found.isBestseller ?? false,
    isNew: found.isNew ?? false,
    isFeatured: found.isFeatured ?? false,
    stock: found.stock,
    rating: found.rating,
    reviewCount: found.reviewCount,
    createdAt: new Date(),
  };
}
