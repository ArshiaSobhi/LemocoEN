export type TasteMetric = {
  label: string;
  value: number; // 1-5 scale
  description: string;
};

export type Product = {
  id: string;
  name: string;
  tag: string;
  shortDescription: string;
  description: string[];
  species: string;
  origin: string;
  tasteProfile: TasteMetric[];
  servingSuggestion: string;
  priceTier: string;
  useCases: string[];
  sizeOptions: string[];
  availabilityNote: string;
  storageInfo: string;
  image: string;
  imageAlt: string;
  intensityCategory: "Mild" | "Medium" | "Intense";
  occasionTags: string[];
};

export const products: Product[] = [
  {
    id: "imperial-ossetra",
    name: "Lemoco Imperial Ossetra",
    tag: "Best Seller",
    shortDescription:
      "Golden-brown grains with buttery texture, gentle salinity and a nutty finish.",
    description: [
      "Imperial Ossetra is our reference point for elegance. Its golden hues and firm, consistent pearls offer a refined richness that works beautifully both as a first course and as the centerpiece of an evening.",
      "Serve simply – on blinis with cultured butter or on lightly toasted brioche – and pair with a dry champagne or a mineral-driven white wine.",
    ],
    species: "Ossetra",
    origin: "Selected farms across the Caspian basin",
    tasteProfile: [
      { label: "Salinity", value: 3, description: "Medium" },
      { label: "Creaminess", value: 4, description: "High" },
      { label: "Intensity", value: 3, description: "Medium" },
      { label: "Finish", value: 5, description: "Long, nutty" },
    ],
    servingSuggestion: "Perfect with champagne and warm blinis.",
    priceTier: "€€€",
    useCases: ["Intimate dinners", "Gifting", "Restaurant service"],
    sizeOptions: ["30g", "50g", "100g", "250g"],
    availabilityNote: "Limited seasonal availability.",
    storageInfo: "Keep refrigerated at 0–2°C. Consume within 48 hours of opening.",
    image: "/images/product.png",
    imageAlt: "Tin of Lemoco Imperial Ossetra caviar",
    intensityCategory: "Medium",
    occasionTags: ["Fine dining", "Gifting", "Events"],
  },
  {
    id: "classic-reserve",
    name: "Lemoco Classic Reserve",
    tag: "Chef’s Choice",
    shortDescription:
      "Balanced caviar with clean salinity, subtle creaminess and universal appeal.",
    description: [
      "Classic Reserve is designed to be approachable without compromising on precision. Its darker grains, consistent texture and balanced flavor make it a reliable choice for canapés, larger events or discreet home service.",
      "Pair with chilled vodka, crisp white wines or serve simply alongside crème fraîche and toasted brioche.",
    ],
    species: "Hybrid (Siberian & Russian sturgeon)",
    origin: "Sustainable farms in France and Italy",
    tasteProfile: [
      { label: "Salinity", value: 4, description: "Medium-high" },
      { label: "Creaminess", value: 3, description: "Medium" },
      { label: "Intensity", value: 3, description: "Balanced" },
      { label: "Finish", value: 3, description: "Clean" },
    ],
    servingSuggestion: "Ideal for larger gatherings and everyday luxury.",
    priceTier: "€€",
    useCases: ["Catered events", "Home dining", "Restaurant service"],
    sizeOptions: ["30g", "50g", "100g", "250g", "500g"],
    availabilityNote: "Available year-round with 48h dispatch.",
    storageInfo: "Store between 0–2°C. Enjoy within 24–48 hours once opened.",
    image: "/images/product.png",
    imageAlt: "Tin of Lemoco Classic Reserve caviar",
    intensityCategory: "Medium",
    occasionTags: ["Home", "Events", "Fine dining"],
  },
  {
    id: "noir-selection",
    name: "Lemoco Noir Sélection",
    tag: "Limited Batch",
    shortDescription:
      "Dark, expressive caviar with a pronounced marine depth for acquired palates.",
    description: [
      "Noir Sélection leans into intensity. Its deeper color and firmer bite deliver a more emphatic experience, best suited to guests who already enjoy caviar and seek a bolder profile.",
      "Serve alongside chilled vodka or use for chef’s tasting menus where contrast and depth are the goal.",
    ],
    species: "Siberian sturgeon",
    origin: "Cold-water farms in Northern Europe",
    tasteProfile: [
      { label: "Salinity", value: 3, description: "Medium" },
      { label: "Creaminess", value: 2, description: "Low-medium" },
      { label: "Intensity", value: 5, description: "High" },
      { label: "Finish", value: 4, description: "Deep, lingering" },
    ],
    servingSuggestion: "Pair with neat vodka or mineral-driven white wines.",
    priceTier: "€€€€",
    useCases: ["Chef’s tastings", "Experienced connoisseurs", "Pairing flights"],
    sizeOptions: ["30g", "50g", "100g"],
    availabilityNote: "Released in limited seasonal batches.",
    storageInfo: "Keep at 0–2°C. Consume within 24 hours after opening.",
    image: "/images/product.png",
    imageAlt: "Tin of Lemoco Noir Sélection caviar",
    intensityCategory: "Intense",
    occasionTags: ["Fine dining", "Events"],
  },
  {
    id: "azure-amur",
    name: "Lemoco Azure Amur",
    tag: "Chef's Tasting",
    shortDescription:
      "Luminous pearls with bright salinity and a cool mineral finish, ideal for amuse-bouches.",
    description: [
      "Azure Amur leans into freshness. Its mid-sized grains burst with a clean maritime note that refreshes palates between courses.",
      "Pair with icy vodka service or pour alongside saline-forward martinis for a modern tasting arc.",
    ],
    species: "Amur sturgeon",
    origin: "Northern Chinese sustainable farms",
    tasteProfile: [
      { label: "Salinity", value: 4, description: "Bright" },
      { label: "Creaminess", value: 2, description: "Light" },
      { label: "Intensity", value: 3, description: "Crisp" },
      { label: "Finish", value: 3, description: "Mineral" },
    ],
    servingSuggestion: "Serve atop iced spoons or cucumber rondelles.",
    priceTier: "€€",
    useCases: ["Chef tastings", "Cocktail pairings"],
    sizeOptions: ["30g", "50g", "100g"],
    availabilityNote: "Available year-round in limited allocations.",
    storageInfo: "Keep between 0–2°C. Consume within 24 hours of opening.",
    image: "/images/product.png",
    imageAlt: "Tin of Lemoco Azure Amur caviar",
    intensityCategory: "Medium",
    occasionTags: ["Fine dining", "Events"],
  },
  {
    id: "golden-reserve",
    name: "Lemoco Golden Reserve",
    tag: "Limited Batch",
    shortDescription:
      "Amber-toned pearls with buttery layers and a lingering toasted brioche finish.",
    description: [
      "Golden Reserve is curated for hosts who love a rounded, almost pastry-like expression. It offers a plush mouthfeel with just enough snap to feel vibrant.",
      "Present with warm blinis, cultured butter and sea-salt butter wafers for a decadent first course.",
    ],
    species: "Ossetra",
    origin: "Caspian-influenced farms in Azerbaijan",
    tasteProfile: [
      { label: "Salinity", value: 3, description: "Balanced" },
      { label: "Creaminess", value: 5, description: "Silky" },
      { label: "Intensity", value: 4, description: "Deep" },
      { label: "Finish", value: 5, description: "Toasted" },
    ],
    servingSuggestion: "Pair with blanc de blanc champagnes or aged chardonnay.",
    priceTier: "€€€€",
    useCases: ["Fine dining", "Gifting", "Events"],
    sizeOptions: ["30g", "50g", "100g", "250g"],
    availabilityNote: "Released twice per year in curated drops.",
    storageInfo: "Keep at 0–2°C. Enjoy within 36 hours of opening.",
    image: "/images/product.png",
    imageAlt: "Tin of Lemoco Golden Reserve caviar",
    intensityCategory: "Intense",
    occasionTags: ["Fine dining", "Gifting"],
  },
  {
    id: "pearl-du-soir",
    name: "Lemoco Perle du Soir",
    tag: "Evening Favourite",
    shortDescription:
      "Dark mahogany grains with elegant spice and cocoa notes for late service.",
    description: [
      "Perle du Soir was created for candlelit dinners. The deeper color hides an aromatic complexity reminiscent of cacao husk and roasted nuts.",
      "Serve with toasted sourdough points, crème fraîche and shavings of frozen vodka for drama.",
    ],
    species: "Siberian sturgeon",
    origin: "Nordic cold-water farms",
    tasteProfile: [
      { label: "Salinity", value: 3, description: "Medium" },
      { label: "Creaminess", value: 3, description: "Balanced" },
      { label: "Intensity", value: 4, description: "Spiced" },
      { label: "Finish", value: 4, description: "Lingering" },
    ],
    servingSuggestion: "Ideal for late-evening pairings with Armagnac or neat whisky.",
    priceTier: "€€€",
    useCases: ["After-hours", "Private salons"],
    sizeOptions: ["30g", "50g", "100g"],
    availabilityNote: "Available September–March with pre-order.",
    storageInfo: "Keep between 0–2°C. Consume within 24 hours.",
    image: "/images/product.png",
    imageAlt: "Tin of Lemoco Perle du Soir caviar",
    intensityCategory: "Intense",
    occasionTags: ["Fine dining", "Events"],
  },
  {
    id: "celeste-hybrid",
    name: "Lemoco Céleste Hybrid",
    tag: "Sommelier Pick",
    shortDescription:
      "Hybrid pearls bringing floral aromatics with a restrained saline backbone.",
    description: [
      "Céleste Hybrid bridges Ossetra richness with Siberian clarity, delivering floral aromatics prized by sommeliers.",
      "It pairs beautifully with aromatic whites, skin-contact wines or premium sake flights.",
    ],
    species: "Hybrid (Ossetra x Siberian)",
    origin: "Boutique farms in Northern Italy",
    tasteProfile: [
      { label: "Salinity", value: 3, description: "Gentle" },
      { label: "Creaminess", value: 4, description: "Velvety" },
      { label: "Intensity", value: 3, description: "Balanced" },
      { label: "Finish", value: 4, description: "Floral" },
    ],
    servingSuggestion: "Serve alongside aromatic whites or chilled sake.",
    priceTier: "€€€",
    useCases: ["Wine pairings", "Tasting menus"],
    sizeOptions: ["30g", "50g", "100g", "200g"],
    availabilityNote: "Produced in rotating micro-batches.",
    storageInfo: "Keep at 0–2°C, consume within 36 hours once opened.",
    image: "/images/product.png",
    imageAlt: "Tin of Lemoco Céleste Hybrid caviar",
    intensityCategory: "Medium",
    occasionTags: ["Fine dining", "Events"],
  },
  {
    id: "velvet-baerii",
    name: "Lemoco Velvet Baerii",
    tag: "Everyday Luxury",
    shortDescription:
      "Supple grains with hazelnut sweetness designed for relaxed home dining.",
    description: [
      "Velvet Baerii is our most approachable selection. It brings a nutty sweetness and forgiving texture that works for larger gatherings.",
      "Serve with simple accompaniments—crème fraîche, new potatoes, or lightly smoked fish.",
    ],
    species: "Baerii",
    origin: "Aquitaine, France",
    tasteProfile: [
      { label: "Salinity", value: 2, description: "Soft" },
      { label: "Creaminess", value: 4, description: "Velvet" },
      { label: "Intensity", value: 2, description: "Gentle" },
      { label: "Finish", value: 3, description: "Nutty" },
    ],
    servingSuggestion: "Perfect for sharing boards or brunch service.",
    priceTier: "€€",
    useCases: ["Home dining", "Events"],
    sizeOptions: ["30g", "50g", "100g", "250g", "500g"],
    availabilityNote: "Always available with 48h notice.",
    storageInfo: "Keep at 0–2°C. Consume within 48 hours of opening.",
    image: "/images/product.png",
    imageAlt: "Tin of Lemoco Velvet Baerii caviar",
    intensityCategory: "Mild",
    occasionTags: ["Home", "Events"],
  },
  {
    id: "royal-beluga",
    name: "Lemoco Royal Beluga",
    tag: "Heritage",
    shortDescription:
      "Large pearlescent grains with deep umami and a satin-like finish for statement service.",
    description: [
      "Royal Beluga is saved for milestone moments. The pearls are large, luminous and release waves of umami reminiscent of roasted seaweed and butter.",
      "Present tableside with mother-of-pearl spoons and chilled crystal for maximum impact.",
    ],
    species: "Beluga",
    origin: "Caspi Sea heritage program",
    tasteProfile: [
      { label: "Salinity", value: 4, description: "Assertive" },
      { label: "Creaminess", value: 5, description: "Satin" },
      { label: "Intensity", value: 5, description: "Profound" },
      { label: "Finish", value: 5, description: "Enduring" },
    ],
    servingSuggestion: "Serve solo with chilled spoons and vintage champagne.",
    priceTier: "€€€€€",
    useCases: ["Prestige gifting", "Headline dinners"],
    sizeOptions: ["30g", "50g", "100g", "250g"],
    availabilityNote: "Strictly allocation based with waitlist.",
    storageInfo: "Keep at 0–2°C. Enjoy within 24 hours of opening.",
    image: "/images/product.png",
    imageAlt: "Tin of Lemoco Royal Beluga caviar",
    intensityCategory: "Intense",
    occasionTags: ["Fine dining", "Gifting"],
  },
  {
    id: "lumineux-selection",
    name: "Lemoco Lumineux Sélection",
    tag: "Events",
    shortDescription:
      "Bright, approachable caviar designed for large-format entertaining without compromise.",
    description: [
      "Lumineux Sélection keeps service effortless during high-traffic events. It balances clarity, gentle salinity and a forgiving texture that stands up to buffet pacing.",
      "Pair with miniature cones, buttered potatoes or seafood towers.",
    ],
    species: "Hybrid",
    origin: "Western European farms",
    tasteProfile: [
      { label: "Salinity", value: 3, description: "Bright" },
      { label: "Creaminess", value: 3, description: "Supple" },
      { label: "Intensity", value: 3, description: "Approachable" },
      { label: "Finish", value: 3, description: "Clean" },
    ],
    servingSuggestion: "Ideal for canapés, towers and roaming trays.",
    priceTier: "€€",
    useCases: ["Events", "Catering", "Home"],
    sizeOptions: ["30g", "50g", "100g", "250g", "500g"],
    availabilityNote: "Stocked in larger volumes for qualified partners.",
    storageInfo: "Keep at 0–2°C. Consume within 48 hours after opening.",
    image: "/images/product.png",
    imageAlt: "Tin of Lemoco Lumineux Sélection caviar",
    intensityCategory: "Medium",
    occasionTags: ["Events", "Home"],
  },
];

export const intensityFilters = ["Mild", "Medium", "Intense"] as const;
export const occasionFilters = [
  "Home",
  "Fine dining",
  "Gifting",
  "Events",
] as const;
export const speciesFilters = [
  "Ossetra",
  "Beluga",
  "Siberian",
  "Baerii",
  "Amur",
  "Hybrid",
] as const;
export const sortOptions = [
  "Recommended",
  "Price tier: Low to high",
  "Intensity: Low to high",
] as const;
