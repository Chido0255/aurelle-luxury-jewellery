export interface InitialProduct {
  slug: string;
  name: string;
  tagline: string;
  category: "rings" | "necklaces" | "earrings" | "bracelets" | "high-jewellery";
  collection: "L'Étoile" | "Solstice" | "Aurelia" | "Éternité" | "Lumière";
  price: number;
  compareAtPrice?: number;
  description: string;
  story: string;
  materials: string[];
  gemstone: string;
  caratWeight?: string;
  details: string[];
  availableSizes: string[];
  images: string[];
  isBestseller?: boolean;
  isNew?: boolean;
  isFeatured?: boolean;
  stock: number;
  rating: string;
  reviewCount: number;
}

export const INITIAL_PRODUCTS: InitialProduct[] = [
  {
    slug: "solstice-pave-solitaire-ring",
    name: "Solstice Pavé Solitaire Ring",
    tagline: "A continuum of light captured in architectural 18k champagne gold.",
    category: "rings",
    collection: "Solstice",
    price: 3450,
    compareAtPrice: 3800,
    description:
      "Sculpted with pure tension and grace, the Solstice Pavé Solitaire cradles a certified round brilliant diamond within an elevated bezel. The knife-edge band features pavé diamonds micro-set under 40x magnification, creating an uninterrupted halo of light on the hand.",
    story:
      "Conceived in our London Mayfair atelier, the Solstice ring represents celestial symmetry. Inspired by the soft solstice sun over limestone architecture, each curve is balanced to millimeter perfection.",
    materials: ["18k Champagne Gold", "18k White Gold", "18k Rose Gold", "Platinum 950"],
    gemstone: "Conflict-Free Natural Diamond (VS1 / Colour E)",
    caratWeight: "1.15 ct Center + 0.35 ct Pavé",
    details: [
      "100% Recycled 18-karat solid gold",
      "Hand-selected conflict-free diamond certified GIA",
      "Micro-pavé gallery setting for maximum light entrance",
      "Official British Hallmarking at London Assay Office",
      "Comfort-fit contoured band profile"
    ],
    availableSizes: ["4.5", "5.0", "5.5", "6.0", "6.5", "7.0", "7.5", "8.0"],
    images: [
      "https://images.pexels.com/photos/30541170/pexels-photo-30541170.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800&w=1000",
      "https://images.pexels.com/photos/30541169/pexels-photo-30541169.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800&w=1000",
      "https://images.pexels.com/photos/30541186/pexels-photo-30541186.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800&w=1000",
      "https://images.pexels.com/photos/30541171/pexels-photo-30541171.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800&w=1000"
    ],
    isBestseller: true,
    isFeatured: true,
    isNew: false,
    stock: 6,
    rating: "4.9",
    reviewCount: 28
  },
  {
    slug: "aurelia-sculptural-collar-pendant",
    name: "Aurelia Sculptural Collar Pendant",
    tagline: "Liquid gold curvature embracing an emerald-cut centerpiece.",
    category: "necklaces",
    collection: "Aurelia",
    price: 4800,
    description:
      "A seamless organic silhouette cast in heavy 18k solid gold. Designed to rest flush upon the collarbone, the Aurelia Pendant features an emerald-cut center stone set in a floating architectural frame, suspended from a custom hand-linked trace chain.",
    story:
      "The Aurelia collection began with tactile clay maquettes hand-formed by our creative director. It mirrors natural erosion and organic fluid lines, balancing heft with weightless wearability.",
    materials: ["18k Champagne Gold", "18k White Gold", "18k Rose Gold"],
    gemstone: "Emerald-Cut Diamond (VVS2 / Colour F)",
    caratWeight: "1.40 ct Total Weight",
    details: [
      "Solid 18k gold casting with hand-burnished mirror finish",
      "Custom safety deployment clasp with hidden safety catch",
      "Adjustable 16\" to 18\" chain length",
      "Ethically mined traceable gemstone",
      "Individually numbered atelier hallmark"
    ],
    availableSizes: ["16 inch (40cm)", "18 inch (45cm)", "20 inch (50cm)"],
    images: [
      "https://images.pexels.com/photos/32797482/pexels-photo-32797482.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800&w=1000",
      "https://images.pexels.com/photos/32382395/pexels-photo-32382395.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800&w=1000",
      "https://images.pexels.com/photos/1458867/pexels-photo-1458867.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800&w=1000"
    ],
    isBestseller: true,
    isFeatured: true,
    isNew: false,
    stock: 4,
    rating: "5.0",
    reviewCount: 19
  },
  {
    slug: "letoile-cascade-drop-earrings",
    name: "L'Étoile Cascade Drop Earrings",
    tagline: "Articulated diamond drops that catch every subtle gesture.",
    category: "earrings",
    collection: "L'Étoile",
    price: 2950,
    compareAtPrice: 3200,
    description:
      "Articulated links create effortless movement in the L'Étoile Cascade Drops. Featuring graduating brilliant-cut diamonds anchored by tapered gold finials, these earrings offer supreme comfort from morning salons to gala evenings.",
    story:
      "Named for the starry canopy over the Seine, L'Étoile captures nocturnal romance. Every articulation is linked with microscopic gold pins allowing kinetic fluid motion.",
    materials: ["18k Champagne Gold", "18k White Gold"],
    gemstone: "Graduating Brilliant Diamonds (VS1 / Colour F)",
    caratWeight: "1.80 ct Pair Total",
    details: [
      "Triple articulated linkage for organic sway",
      "Secure luxury friction posts with silicone-backed gold backs",
      "Hand-polished mirror finish edges",
      "Ultra-light hollowed backplate for all-day comfort",
      "Supplied in signature AURELLE velvet presentation case"
    ],
    availableSizes: ["Standard Drop (42mm)"],
    images: [
      "https://images.pexels.com/photos/20033873/pexels-photo-20033873.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800&w=1000",
      "https://images.pexels.com/photos/33837743/pexels-photo-33837743.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800&w=1000",
      "https://images.pexels.com/photos/34501351/pexels-photo-34501351.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800&w=1000"
    ],
    isBestseller: false,
    isFeatured: true,
    isNew: true,
    stock: 5,
    rating: "4.8",
    reviewCount: 14
  },
  {
    slug: "eternite-sculpted-eternity-band",
    name: "Éternité Sculpted Eternity Band",
    tagline: "A continuous ribbon of 18k gold set with baguette diamonds.",
    category: "rings",
    collection: "Éternité",
    price: 2650,
    description:
      "An enduring statement of devotion. The Éternité band alternates baguette diamonds with polished sculptural gold bars, offering a tactile rhythm that stacks effortlessly beside solitary rings or stands commanding alone.",
    story:
      "Crafted without beginning or end, the Éternité Band reinterprets the traditional eternity ring with architectural brutalism softened by golden warmth.",
    materials: ["18k Champagne Gold", "18k White Gold", "18k Rose Gold", "Platinum 950"],
    gemstone: "Hand-Cut Baguette Diamonds",
    caratWeight: "0.95 ct Total Weight",
    details: [
      "Flush-channel stone setting preventing snagging",
      "Silky interior radius for unmatched finger comfort",
      "Solid cast without hollows or filler alloys",
      "Complimentary inside-band laser engraving included"
    ],
    availableSizes: ["4.5", "5.0", "5.5", "6.0", "6.5", "7.0", "7.5", "8.0", "8.5"],
    images: [
      "https://images.pexels.com/photos/30541177/pexels-photo-30541177.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800&w=1000",
      "https://images.pexels.com/photos/30541174/pexels-photo-30541174.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800&w=1000",
      "https://images.pexels.com/photos/30541176/pexels-photo-30541176.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800&w=1000"
    ],
    isBestseller: true,
    isFeatured: true,
    isNew: false,
    stock: 8,
    rating: "4.9",
    reviewCount: 31
  },
  {
    slug: "lumiere-emerald-cut-statement-necklace",
    name: "Lumière Emerald-Cut Statement Necklace",
    tagline: "Exquisite Colombian emerald framed in graduated pavé diamonds.",
    category: "high-jewellery",
    collection: "Lumière",
    price: 12800,
    compareAtPrice: 14200,
    description:
      "The pinnacle of our high jewellery atelier. A museum-grade 2.80 ct natural Colombian emerald exhibits lush inner green fire, embraced by an octagonal halo of step-cut and round brilliant diamonds set in solid Platinum 950.",
    story:
      "Requires over 85 hours of master bench goldsmithing. Sourced ethically from the historic Muzo mines and certified untreated, this masterpiece embodies singular French-inspired grand luxury.",
    materials: ["Platinum 950", "18k Champagne Gold Accent"],
    gemstone: "Natural Colombian Emerald & Conflict-Free Diamonds",
    caratWeight: "2.80 ct Center Emerald + 1.65 ct Diamonds",
    details: [
      "Accompanied by SSEF and Gübelin gemstone heritage certificates",
      "Master jewelers' signature and serial plaque on clasp",
      "Individually articulated platinum mesh chain",
      "Includes bespoke high-security leather travel trunk"
    ],
    availableSizes: ["17 inch choker collar (43cm)"],
    images: [
      "https://images.pexels.com/photos/32988525/pexels-photo-32988525.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800&w=1000",
      "https://images.pexels.com/photos/35528695/pexels-photo-35528695.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800&w=1000",
      "https://images.pexels.com/photos/32988538/pexels-photo-32988538.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800&w=1000"
    ],
    isBestseller: false,
    isFeatured: true,
    isNew: true,
    stock: 2,
    rating: "5.0",
    reviewCount: 8
  },
  {
    slug: "aurelia-ribbon-cuff-bracelet",
    name: "Aurelia Ribbon Gold Cuff Bracelet",
    tagline: "A sculpted contour of heavy 18k gold that flexes over the wrist.",
    category: "bracelets",
    collection: "Aurelia",
    price: 3900,
    description:
      "Weighing a substantial 32 grams of solid recycled gold, the Ribbon Cuff curves organically around the wrist. Discreet internal spring tension enables an easy slip-on mechanism without visible hinges or clumsy clasps.",
    story:
      "Designed as personal armor. The hand-burnished satin finish contrasts with mirror-beveled perimeters, catching candlelight with understated nobility.",
    materials: ["18k Champagne Gold", "18k Rose Gold", "18k White Gold"],
    gemstone: "Flush-Set Secret Diamond on Inside Cuff",
    caratWeight: "0.08 ct Secret Diamond",
    details: [
      "32 grams solid 18k gold weight",
      "Ergonomic elliptical anatomy matching wrist contour",
      "Secret 'AURELLE' inner inscription and diamond setting",
      "Lifetime re-polishing and maintenance included"
    ],
    availableSizes: ["Small (15cm wrist)", "Medium (16.5cm wrist)", "Large (18cm wrist)"],
    images: [
      "https://images.pexels.com/photos/32382395/pexels-photo-32382395.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800&w=1000",
      "https://images.pexels.com/photos/30541186/pexels-photo-30541186.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800&w=1000",
      "https://images.pexels.com/photos/32797482/pexels-photo-32797482.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800&w=1000"
    ],
    isBestseller: true,
    isFeatured: false,
    isNew: false,
    stock: 5,
    rating: "4.9",
    reviewCount: 22
  },
  {
    slug: "solstice-diamond-huggie-hoops",
    name: "Solstice Diamond Huggie Hoops",
    tagline: "Everyday modern refinement with double-row micro pavé.",
    category: "earrings",
    collection: "Solstice",
    price: 1450,
    description:
      "The quintessential everyday luxury earring. Dual rows of hand-selected round brilliant diamonds follow the gentle curve of our champagne gold huggie hoop, engineered with a reassuring click-lock closure.",
    story:
      "Engineered for 24-hour seamless comfort. Sleep, travel, and celebrate without taking them off.",
    materials: ["18k Champagne Gold", "18k White Gold", "18k Rose Gold"],
    gemstone: "Natural Pavé Diamonds (VS Clarity)",
    caratWeight: "0.48 ct Pair Total",
    details: [
      "Patented secure click-latch closure",
      "12mm inner diameter, 4mm profile thickness",
      "Solid 18k gold posts hypoallergenic for sensitive ears",
      "Micro-bead pavé setting by master diamond setter"
    ],
    availableSizes: ["12mm Petite", "15mm Medium"],
    images: [
      "https://images.pexels.com/photos/19394248/pexels-photo-19394248.png?auto=compress&cs=tinysrgb&dpr=2&h=800&w=1000",
      "https://images.pexels.com/photos/20033873/pexels-photo-20033873.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800&w=1000",
      "https://images.pexels.com/photos/37304728/pexels-photo-37304728.png?auto=compress&cs=tinysrgb&dpr=2&h=800&w=1000"
    ],
    isBestseller: true,
    isFeatured: false,
    isNew: false,
    stock: 12,
    rating: "4.9",
    reviewCount: 43
  },
  {
    slug: "letoile-diamond-tennis-bracelet",
    name: "L'Étoile Diamond Tennis Bracelet",
    tagline: "A seamless flow of brilliant diamonds set in minimalist four-prong cups.",
    category: "bracelets",
    collection: "L'Étoile",
    price: 6200,
    compareAtPrice: 6800,
    description:
      "A modern classic reimagined. Low-profile four-prong basket settings allow each diamond to sit flat against the skin, avoiding rolling and maximizing brilliance under natural daylight.",
    story:
      "Each diamond is individually matched for color, cut grade, and optical fire by our head gemologist before assembly.",
    materials: ["18k Champagne Gold", "18k White Gold", "Platinum 950"],
    gemstone: "Natural Round Brilliant Diamonds (Colour E-F / VVS)",
    caratWeight: "3.20 ct Total Weight",
    details: [
      "Double figure-eight safety catches on hidden tongue clasp",
      "Low profile design for stacking alongside watches",
      "Solid recycled precious metal casting",
      "Complimentary sizing adjustment available prior to delivery"
    ],
    availableSizes: ["6.5 inch (16.5cm)", "7.0 inch (17.8cm)", "7.5 inch (19cm)"],
    images: [
      "https://images.pexels.com/photos/30541186/pexels-photo-30541186.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800&w=1000",
      "https://images.pexels.com/photos/32382395/pexels-photo-32382395.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800&w=1000",
      "https://images.pexels.com/photos/30541171/pexels-photo-30541171.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800&w=1000"
    ],
    isBestseller: false,
    isFeatured: true,
    isNew: true,
    stock: 3,
    rating: "5.0",
    reviewCount: 16
  },
  {
    slug: "lumiere-tahitian-pearl-drop-necklace",
    name: "Lumière Tahitian Pearl Drop Necklace",
    tagline: "Rare peacock lustre pearl suspended from an architectural gold chevron.",
    category: "necklaces",
    collection: "Lumière",
    price: 2150,
    description:
      "Featuring a magnificent 11mm Tahitian cultured pearl with iridescent peacock green and violet overtones. The pearl is suspended from a hand-sculpted 18k gold chevron that rests lightly against the décolletage.",
    story:
      "Cultivated sustainably in the turquoise lagoons of French Polynesia, each pearl is hand-selected for its mirror-like nacre and singular organic character.",
    materials: ["18k Champagne Gold", "18k White Gold"],
    gemstone: "Cultured Tahitian Pearl & Brilliant Diamond Accent",
    caratWeight: "11mm Pearl + 0.12 ct Diamond",
    details: [
      "Grade AAA South Sea / Tahitian Pearl",
      "Solid 18k diamond-cut trace chain with lobster catch",
      "Silky satin finish chevron with diamond pavé accent",
      "Gentle pearl care polishing cloth included"
    ],
    availableSizes: ["18 inch with 16 inch jump ring (45cm / 40cm)"],
    images: [
      "https://images.pexels.com/photos/9322933/pexels-photo-9322933.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800&w=1000",
      "https://images.pexels.com/photos/32797482/pexels-photo-32797482.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800&w=1000",
      "https://images.pexels.com/photos/1458867/pexels-photo-1458867.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800&w=1000"
    ],
    isBestseller: false,
    isFeatured: false,
    isNew: true,
    stock: 7,
    rating: "4.8",
    reviewCount: 11
  },
  {
    slug: "solstice-architectural-dome-ring",
    name: "Solstice Architectural Dome Ring",
    tagline: "A tactile volume of solid gold punctuated by brilliant diamond flush settings.",
    category: "rings",
    collection: "Solstice",
    price: 2200,
    description:
      "Generously proportioned yet hollowed internally for ergonomic everyday weight. Five brilliant diamonds are flush-set irregularly like distant stars across the sculpted convex surface.",
    story:
      "A tribute to modern Scandinavian and Brutalist architecture, this piece plays with light reflections across its soft curving horizon.",
    materials: ["18k Champagne Gold", "18k Yellow Gold", "18k White Gold"],
    gemstone: "Gypsy Flush-Set Diamonds (Colour F / VS)",
    caratWeight: "0.45 ct Total Weight",
    details: [
      "Solid 18k gold cast with sculpted comfort fit interior",
      "Tapered shank for natural finger flexion",
      "Polished high gloss surface with brushed interior",
      "Accompanied by Certificate of Authenticity"
    ],
    availableSizes: ["5.0", "5.5", "6.0", "6.5", "7.0", "7.5", "8.0", "8.5"],
    images: [
      "https://images.pexels.com/photos/30541171/pexels-photo-30541171.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800&w=1000",
      "https://images.pexels.com/photos/30541174/pexels-photo-30541174.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800&w=1000",
      "https://images.pexels.com/photos/30541170/pexels-photo-30541170.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800&w=1000"
    ],
    isBestseller: false,
    isFeatured: true,
    isNew: false,
    stock: 9,
    rating: "4.9",
    reviewCount: 20
  },
  {
    slug: "aurelia-statement-choker-necklace",
    name: "Aurelia Statement Collar Choker",
    tagline: "Hand-forged rigid collar necklace in solid 18k champagne gold.",
    category: "high-jewellery",
    collection: "Aurelia",
    price: 9400,
    compareAtPrice: 10200,
    description:
      "A masterwork of goldsmithing technique. Hand-forged on an anvil to achieve an anatomical curve that rests effortlessly upon the clavicle, terminating in two pavé-set diamond finials.",
    story:
      "Featured in our Autumn/Winter editorial campaign, the Aurelia Collar evokes ancient torque necklaces translated into clean 21st-century sculptural luxury.",
    materials: ["18k Champagne Gold", "Platinum 950"],
    gemstone: "Pavé Diamonds on Terminal Finials",
    caratWeight: "1.10 ct Pavé Diamonds",
    details: [
      "Over 45 grams solid 18k recycled gold",
      "Hand-formed spring tension allows gentle opening",
      "Atelier master jeweler stamp & London assay mark",
      "Delivered in custom handcrafted Italian leather presentation case"
    ],
    availableSizes: ["Standard Clavicle Fit (38cm internal circumference)"],
    images: [
      "/images/aurelle-hero.jpg",
      "https://images.pexels.com/photos/32382395/pexels-photo-32382395.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800&w=1000",
      "https://images.pexels.com/photos/32797482/pexels-photo-32797482.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800&w=1000"
    ],
    isBestseller: false,
    isFeatured: true,
    isNew: true,
    stock: 2,
    rating: "5.0",
    reviewCount: 9
  },
  {
    slug: "eternite-baroque-pearl-earrings",
    name: "Éternité Baroque Pearl Drop Earrings",
    tagline: "Natural Australian baroque pearls suspended from diamond-encrusted hoops.",
    category: "earrings",
    collection: "Éternité",
    price: 1850,
    description:
      "Celebrating the organic poetry of natural asymmetry. Two hand-matched Australian baroque pearls hang from delicate 18k champagne gold huggie hoops set with conflict-free micro-diamonds. Each pair is uniquely one of a kind.",
    story:
      "In a world of mass production, nature remains the ultimate sculptor. No two baroque pearls are identical, making each pair an intimate personal talisman.",
    materials: ["18k Champagne Gold", "18k White Gold"],
    gemstone: "Natural Baroque Pearls & Micro-Pavé Diamonds",
    caratWeight: "0.22 ct Diamonds + Matched Baroque Pearls",
    details: [
      "Detachable pearl drops allow hoops to be worn alone",
      "High natural lustre with silver and rose iridescence",
      "Solid 18k click-latch closure",
      "Supplied with luxury velvet storage envelope"
    ],
    availableSizes: ["Approx. 35mm total drop length"],
    images: [
      "https://images.pexels.com/photos/19394248/pexels-photo-19394248.png?auto=compress&cs=tinysrgb&dpr=2&h=800&w=1000",
      "https://images.pexels.com/photos/34501351/pexels-photo-34501351.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800&w=1000",
      "https://images.pexels.com/photos/37618156/pexels-photo-37618156.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800&w=1000"
    ],
    isBestseller: true,
    isFeatured: false,
    isNew: false,
    stock: 6,
    rating: "4.9",
    reviewCount: 25
  }
];
