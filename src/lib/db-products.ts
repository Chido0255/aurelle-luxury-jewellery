import { isDatabaseConfigured } from "@/db";
import { products, newsletterSubscribers, enquiries, mockOrders, type Product, type NewProduct } from "@/db/schema";
import { INITIAL_PRODUCTS } from "@/data/products";
import { eq, desc, asc, ilike, or } from "drizzle-orm";
import { sql } from "drizzle-orm";

let isDbInitialized = false;
let db: ReturnType<typeof import("drizzle-orm/node-postgres").drizzle> | null = null;

async function getDb() {
  if (!isDatabaseConfigured()) {
    throw new Error("Database not configured");
  }

  if (!db) {
    const { drizzle } = await import("drizzle-orm/node-postgres");
    const { Pool } = await import("pg");
    const databaseUrl = process.env.DATABASE_URL!;
    const pool = new Pool({ connectionString: databaseUrl });
    db = drizzle(pool);
  }

  return db;
}

export async function ensureDatabaseReady() {
  if (isDbInitialized) return;

  if (!isDatabaseConfigured()) {
    return; // Skip initialization if no database
  }

  try {
    const database = await getDb();

    // Ensure tables exist using raw SQL schema setup if drizzle push hasn't run yet
    await database.execute(sql`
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
    const countResult = await database.execute(sql`SELECT count(*)::int as count FROM products`);
    const count = Number(countResult.rows[0]?.count ?? 0);

    if (count === 0) {
      // Seed initial products
      for (const item of INITIAL_PRODUCTS) {
        await database.insert(products).values({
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

function mapInitialProduct(p: typeof INITIAL_PRODUCTS[0], idx: number): Product {
  return {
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
  };
}

export async function getAllProducts(): Promise<Product[]> {
  if (!isDatabaseConfigured()) {
    return INITIAL_PRODUCTS.map(mapInitialProduct);
  }

  try {
    await ensureDatabaseReady();
    const database = await getDb();
    const result = await database.select().from(products).orderBy(desc(products.isFeatured), asc(products.id));
    if (result.length > 0) return result;
  } catch (e) {
    console.warn("Falling back to INITIAL_PRODUCTS memory list:", e);
  }

  // Fallback to initial products if DB read fails
  return INITIAL_PRODUCTS.map(mapInitialProduct);
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  if (!isDatabaseConfigured()) {
    const found = INITIAL_PRODUCTS.find((p) => p.slug === slug);
    if (!found) return null;
    return mapInitialProduct(found, 0);
  }

  try {
    await ensureDatabaseReady();
    const database = await getDb();
    const result = await database.select().from(products).where(eq(products.slug, slug)).limit(1);
    if (result.length > 0) return result[0];
  } catch (e) {
    console.warn("DB fetch by slug fallback:", e);
  }

  const found = INITIAL_PRODUCTS.find((p) => p.slug === slug);
  if (!found) return null;

  return mapInitialProduct(found, 0);
}