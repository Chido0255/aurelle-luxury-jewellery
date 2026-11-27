import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getProductBySlug, getAllProducts } from "@/lib/db-products";
import { ProductDetailClient } from "@/components/product/ProductDetailClient";

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    return {
      title: "Product Not Found | AURELLE",
    };
  }

  return {
    title: `${product.name} | AURELLE Haute Joaillerie`,
    description: product.description,
    openGraph: {
      title: `${product.name} — AURELLE`,
      description: product.tagline,
      images: [
        {
          url: product.images[0] || "/images/aurelle-hero.jpg",
          width: 800,
          height: 1000,
          alt: product.name,
        },
      ],
    },
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const allProducts = await getAllProducts();
  const related = allProducts.filter(
    (p) => p.slug !== product.slug && (p.category === product.category || p.collection === product.collection)
  );

  return <ProductDetailClient product={product} relatedProducts={related} />;
}
