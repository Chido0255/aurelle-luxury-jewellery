import { getAllProducts } from "@/lib/db-products";
import { HeroSection } from "@/components/home/HeroSection";
import { FeaturedCollections } from "@/components/home/FeaturedCollections";
import { BestSellersSection } from "@/components/home/BestSellersSection";
import { BrandPhilosophy } from "@/components/home/BrandPhilosophy";
import { EditorialCampaign } from "@/components/home/EditorialCampaign";
import { CraftsmanshipSection } from "@/components/home/CraftsmanshipSection";
import { BespokeTeaser } from "@/components/home/BespokeTeaser";
import { PackagingSection } from "@/components/home/PackagingSection";
import { PressTestimonials } from "@/components/home/PressTestimonials";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const allProducts = await getAllProducts();

  // Curate bestsellers and featured items for the homepage
  const bestsellers = allProducts.filter((p) => p.isBestseller || p.isFeatured);

  return (
    <div className="bg-[#FAF8F5]">
      {/* 1. Cinematic Editorial Hero */}
      <HeroSection />

      {/* 2. Featured Architectural Collections */}
      <FeaturedCollections />

      {/* 3. Best-Selling Masterpieces */}
      <BestSellersSection products={bestsellers.length > 0 ? bestsellers : allProducts} />

      {/* 4. Brand Philosophy & Intimate Craftsmanship Quote */}
      <BrandPhilosophy />

      {/* 5. Editorial Campaign & Autumn/Winter Lookbook */}
      <EditorialCampaign />

      {/* 6. The Art of Goldsmithing & Step-by-Step Bench Journey */}
      <CraftsmanshipSection />

      {/* 7. Bespoke Concierge & Private Salon Invitation */}
      <BespokeTeaser />

      {/* 8. Signature Unboxing & Heirloom Packaging */}
      <PackagingSection />

      {/* 9. Press Accolades & Critical Acclaim */}
      <PressTestimonials />
    </div>
  );
}
