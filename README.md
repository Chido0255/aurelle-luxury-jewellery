# AURELLE — Haute Joaillerie E-Commerce Experience

> *"Made to become part of your story."*  
> **Concept project created by IAD Tech Limited** as a portfolio demonstration of sophisticated commercial digital experiences.

---

## 1. Brand Concept & Identity

- **Brand:** AURELLE
- **Industry:** Contemporary Luxury Fine Jewellery & High Joaillerie
- **Positioning:** Timeless elegance, architectural form, sustainable craftsmanship, and personal expression.
- **Brand Personality:** Understated, confident, tactile, and emotionally engaging. Modern luxury with references to classic Parisian and British goldsmithing.
- **Tagline:** *"Made to become part of your story."*

---

## 2. Visual Direction & Design System

The visual design avoids generic e-commerce templates, cheap-looking gold gradients, and cluttered layouts. Key design tenets include:

- **Color Palette:**
  - **Deep Charcoal / Obsidian (`#121212`, `#181716`):** Provides depth, quiet sophistication, and dramatic contrast.
  - **Champagne Gold (`#C5A880`, `#DFCAAD`, `#9C7F5A`):** Refined, subtle, and warm without harsh yellow or neon sheen.
  - **Warm Ivory / Alabaster (`#FAF8F5`, `#F5F2EB`, `#E8E3DA`):** Editorial, airy, and tactile paper-like backgrounds.
  - **Soft Neutral Taupe (`#7A746A`, `#8C857B`):** Clean and modern typography hierarchies.
- **Typography:**
  - **Display Serif:** Cormorant Garamond (refined, classical proportions).
  - **Body Sans-Serif:** Montserrat (clean, modern legibility).
- **Art Direction:**
  - High-impact editorial photography and jewelry still lifes.
  - Smooth secondary image hover reveals.
  - Generous whitespace and architectural layout discipline.
  - Subtle micro-interactions and transitions.

---

## 3. Technologies Used

- **Framework:** Next.js 16 (App Router)
- **UI Library:** React 19
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS with custom design tokens
- **Database & ORM:** PostgreSQL with Drizzle ORM
- **Icons:** Lucide React
- **Fonts:** Next.js Google Fonts (`Cormorant_Garamond`, `Montserrat`)

---

## 4. Main Features

1. **Homepage:**
   - Rotating editorial announcement bar with international concierge hotline.
   - Cinematic hero campaign with chiaroscuro lighting and dual CTAs.
   - Curated collection highlights (Solstice, Aurelia, L'Étoile, Lumière).
   - Best-selling pieces with live hover imagery and direct actions.
   - Brand philosophy & editorial essay.
   - Interactive 4-stage goldsmithing craft narrative.
   - Signature packaging unboxing showcase.
   - Press endorsements from Vogue, Financial Times, and Harper's Bazaar.
2. **Collections & Shop (`/shop`):**
   - Category filtering (All, Rings, Necklaces, Earrings, Bracelets, High Jewellery).
   - Metal filtering (18k Champagne Gold, White Gold, Rose Gold, Platinum).
   - Price & novelty sorting (Featured, Newest, Low to High, High to Low).
   - Column grid toggle (3 columns vs. 4 columns).
   - Responsive mobile slide-out filter drawer.
3. **Product Details (`/shop/[slug]`):**
   - Multi-angle high-resolution gallery with thumbnail switcher.
   - Metal variant picker (Champagne Gold, White Gold, Rose Gold, Platinum).
   - Size selector with interactive **Ring Size Guide Modal**.
   - Optional **Complimentary Laser Engraving** with live text preview.
   - Quantity adjustments and Add to Bag with instant cart drawer reveal.
   - Expandable specification accordions (Atelier Specs, Gemstones, Shipping).
   - Complete The Look / Related creations.
4. **Interactive Shopping Bag / Cart Drawer:**
   - Slide-over drawer with real-time subtotals and count badge.
   - Complimentary Insured Shipping meter ($500 threshold).
   - Complimentary luxury velvet box & ribbon toggle.
   - Privilege discount code support (e.g. `AURELLE10` for 10% off).
   - Multi-currency conversion (USD `$`, GBP `£`, EUR `€`).
5. **Private Wishlist (`/wishlist`):**
   - Persistent favorites with instant add-to-bag.
6. **Live Instant Search Modal:**
   - Real-time product search with keyword shortcuts and suggestions.
7. **Our Story (`/story`):**
   - The Genesis, Lost-Wax Goldsmithing narrative, and 100% Recycled Gold ethical charter.
8. **Bespoke Commissions (`/bespoke`):**
   - Step-by-step custom commission roadmap.
   - Interactive brief submission form stored in PostgreSQL database.
9. **Salons & Contact (`/contact`):**
   - Mayfair London, Place Vendôme Paris, and Madison Ave New York salons.
   - Salon appointment booking form and comprehensive FAQ accordion.
10. **Demonstration Checkout (`/checkout`):**
    - Realistic luxury order flow generating receipt references (e.g. `AUR-2026-XXXXXX`).
11. **IAD Portfolio Presentation:**
    - Discreet floating portfolio badge and informative modal detailing creative direction, tech stack, and demonstration status.

---

## 5. Local Setup Instructions

### Prerequisites
- Node.js 18+ or 20+
- PostgreSQL database (or local Docker container)

### Step-by-Step

1. Clone or extract the project repository:
   ```bash
   git clone <repo-url>
   cd aurelle-luxury-jewellery
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure Environment Variables in `.env`:
   ```env
   DATABASE_URL="postgresql://postgres:postgres@127.0.0.1:5432/app_db"
   ```

4. Push schema to PostgreSQL database:
   ```bash
   npx drizzle-kit push
   ```

5. Run the development server:
   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 6. Deployment Instructions (Vercel)

1. Push your repository to GitHub.
2. Import the project into **Vercel** (`https://vercel.com`).
3. In the project settings, provide the `DATABASE_URL` environment variable pointing to a production PostgreSQL database (such as Neon, Supabase, or AWS RDS).
4. Deploy. Vercel automatically runs `npm run build` and optimizes static and server-rendered routes.

---

## 7. IAD Tech Limited Attribution

This e-commerce experience was created as a concept showcase project by **IAD Tech Limited**.
- **Portfolio Notice:** All product names, descriptions, prices, and salon stories are fictional demonstration assets. No actual monetary transactions are executed.
