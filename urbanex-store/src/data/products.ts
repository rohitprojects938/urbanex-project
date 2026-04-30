export type ProductCategory = "watch" | "sneaker";

export type Product = {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  category: ProductCategory;
  badge?: string;
  price: number;
  oldPrice: number;
  image: string;
  gallery: string[];
  tagline: string;
  description: string;
  specs: string[];
  materials: string;
};

export const products: Product[] = [
  {
    id: "watch-rolex-land-dweller",
    slug: "watch-rolex-land-dweller",
    name: "Rolex Women Land Dweller",
    shortName: "Land Dweller",
    category: "watch",
    badge: "NEW",
    price: 8499,
    oldPrice: 9999,
    image: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=900&q=80",
    ],
    tagline: "Refined polish with a warm gold case finish.",
    description:
      "A collector-led timepiece with quiet confidence, sculpted lugs, and a balanced dial designed for daily elegance.",
    specs: ["Automatic movement", "Scratch-resistant crystal", "Water resistant finish"],
    materials: "Brushed steel, warm gold accents, leather strap",
  },
  {
    id: "watch-michael-kors-parker",
    slug: "watch-michael-kors-parker",
    name: "Michael Kors Parker MK3727",
    shortName: "Parker MK3727",
    category: "watch",
    badge: "LIMITED",
    price: 7299,
    oldPrice: 9499,
    image: "https://images.unsplash.com/photo-1434056886845-dac89ffe9b56?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1434056886845-dac89ffe9b56?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1434056886845-dac89ffe9b56?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1508057198894-247b23fe5ade?auto=format&fit=crop&w=900&q=80",
    ],
    tagline: "Crystal-set detail for after-dark dressing.",
    description:
      "High-polish luxury with a slim silhouette, crystal detailing, and a versatile case that transitions from day wear to evening events.",
    specs: ["Quartz precision", "Crystal-set bezel", "Slim bracelet profile"],
    materials: "Polished alloy, mineral crystal, premium clasp",
  },
  {
    id: "watch-tommy-decker",
    slug: "watch-tommy-decker",
    name: "Tommy Hilfiger Decker",
    shortName: "Decker",
    category: "watch",
    badge: "BESTSELLER",
    price: 6899,
    oldPrice: 8999,
    image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=900&q=80",
    ],
    tagline: "Clean chronograph lines for modern pace.",
    description:
      "Designed for collectors who prefer an athletic stance, the Decker pairs a confident bezel with understated dial detailing.",
    specs: ["Chronograph detailing", "Statement bezel", "Comfort strap"],
    materials: "Steel housing, textured strap, multi-layer dial",
  },
  {
    id: "watch-tissot-automatic",
    slug: "watch-tissot-automatic",
    name: "Tissot Automatic Leather",
    shortName: "Automatic Leather",
    category: "watch",
    badge: "LIMITED",
    price: 9199,
    oldPrice: 9999,
    image: "https://images.unsplash.com/photo-1490367532201-b9bc1dc483f6?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1490367532201-b9bc1dc483f6?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1490367532201-b9bc1dc483f6?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80",
    ],
    tagline: "Mechanical character with supple leather depth.",
    description:
      "An elevated automatic watch for restrained wardrobes, pairing exposed craftsmanship with heritage-inspired proportions.",
    specs: ["Automatic movement", "Exhibition-inspired dial", "Full-grain leather strap"],
    materials: "Steel case, full-grain leather, sapphire-coated glass",
  },
  {
    id: "watch-rolex-submariner-black",
    slug: "watch-rolex-submariner-black",
    name: "Rolex Submariner Black",
    shortName: "Submariner Black",
    category: "watch",
    badge: "BESTSELLER",
    price: 9599,
    oldPrice: 9999,
    image: "https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=900&q=80",
    ],
    tagline: "Diver heritage sharpened in deep black gloss.",
    description:
      "A bold Submariner expression pairing dark dial contrast with collector-grade proportion and enduring bracelet polish.",
    specs: ["Diver-inspired bezel", "Automatic movement", "High-contrast dial"],
    materials: "Stainless steel, ceramic bezel, sapphire crystal",
  },
  {
    id: "watch-omega-seamaster-silver",
    slug: "watch-omega-seamaster-silver",
    name: "Omega Seamaster Silver",
    shortName: "Seamaster Silver",
    category: "watch",
    badge: "LIMITED",
    price: 8799,
    oldPrice: 9899,
    image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1490367532201-b9bc1dc483f6?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=900&q=80",
    ],
    tagline: "Cool silver detailing with marine-bred precision.",
    description:
      "The Seamaster Silver balances polished surfaces, technical confidence, and a calm monochrome dial for modern collectors.",
    specs: ["Wave-textured dial", "Automatic calibre", "Integrated steel bracelet"],
    materials: "Brushed steel, sapphire crystal, engraved caseback",
  },
  {
    id: "sneaker-aether-runner",
    slug: "sneaker-aether-runner",
    name: "Urbanex Aether Runner",
    shortName: "Aether Runner",
    category: "sneaker",
    badge: "LIMITED",
    price: 5899,
    oldPrice: 7999,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=900&q=80",
    ],
    tagline: "Performance shape with gallery-level restraint.",
    description:
      "A sculpted runner with tailored cushioning, soft suede layering, and a premium outsole designed for city movement.",
    specs: ["Featherweight midsole", "Suede and mesh upper", "All-day cushioning"],
    materials: "Suede, technical mesh, molded rubber outsole",
  },
  {
    id: "sneaker-noir-court",
    slug: "sneaker-noir-court",
    name: "Urbanex Noir Court",
    shortName: "Noir Court",
    category: "sneaker",
    badge: "BESTSELLER",
    price: 4999,
    oldPrice: 6999,
    image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1543508282-6319a3e2621f?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&w=900&q=80",
    ],
    tagline: "Refined court profile in softened monochrome.",
    description:
      "Minimal from every angle, the Noir Court brings tailored proportions, soft leather panels, and a clean low-top profile.",
    specs: ["Low profile silhouette", "Padded collar", "Minimal outsole branding"],
    materials: "Tumbled leather, suede trim, cushioned rubber sole",
  },
  {
    id: "sneaker-sandstone-velocity",
    slug: "sneaker-sandstone-velocity",
    name: "Urbanex Sandstone Velocity",
    shortName: "Sandstone Velocity",
    category: "sneaker",
    badge: "NEW",
    price: 5399,
    oldPrice: 7499,
    image: "https://images.unsplash.com/photo-1605348532760-6753d2c43329?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1605348532760-6753d2c43329?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1608667508764-33cf0726b13a?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=900&q=80",
    ],
    tagline: "Warm neutral tones for understated rotation.",
    description:
      "Built for quiet impact, the Sandstone Velocity blends tonal suede and soft cushioning into a versatile everyday statement.",
    specs: ["Neutral suede palette", "Responsive foam base", "Breathable underlay"],
    materials: "Premium suede, foam core, engineered textile",
  },
  {
    id: "sneaker-obsidian-stride",
    slug: "sneaker-obsidian-stride",
    name: "Urbanex Obsidian Stride",
    shortName: "Obsidian Stride",
    category: "sneaker",
    badge: "LIMITED",
    price: 6299,
    oldPrice: 8499,
    image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1600269452121-4f2416e55c28?auto=format&fit=crop&w=900&q=80",
    ],
    tagline: "Precision cushioning wrapped in obsidian tones.",
    description:
      "A premium runner shaped for collectors, pairing deep tonal layering with a sculpted sole and elevated fit.",
    specs: ["Dual-density sole", "Collector colorway", "Padded heel support"],
    materials: "Nubuck leather, performance textile, sculpted outsole",
  },
  {
    id: "sneaker-nike-airmax-90",
    slug: "sneaker-nike-airmax-90",
    name: "Nike Air Max 90",
    shortName: "Air Max 90",
    category: "sneaker",
    badge: "NEW",
    price: 5699,
    oldPrice: 7899,
    image: "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1605348532760-6753d2c43329?auto=format&fit=crop&w=900&q=80",
    ],
    tagline: "Iconic air cushioning refined for everyday rotation.",
    description:
      "An enduring street silhouette with layered paneling, visible air comfort, and confident color blocking for daily wear.",
    specs: ["Visible Air unit", "Layered leather upper", "Padded collar"],
    materials: "Leather, mesh, molded rubber outsole",
  },
  {
    id: "sneaker-adidas-ultraboost",
    slug: "sneaker-adidas-ultraboost",
    name: "Adidas Ultraboost",
    shortName: "Ultraboost",
    category: "sneaker",
    badge: "BESTSELLER",
    price: 5999,
    oldPrice: 8199,
    image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1608667508764-33cf0726b13a?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=900&q=80",
    ],
    tagline: "Responsive comfort with a cleaner premium stance.",
    description:
      "Ultraboost brings high-return cushioning, knit flexibility, and a polished runner profile that moves easily from travel to city wear.",
    specs: ["Boost cushioning", "Sock-like knit upper", "Stabilized heel cage"],
    materials: "Primeknit textile, foam midsole, rubber outsole",
  },
];

export const watches = products.filter((product) => product.category === "watch");
export const sneakers = products.filter((product) => product.category === "sneaker");
export const bestSellers = [products[0], products[4], products[5], products[8], products[9], products[11]];

export const testimonials = [
  {
    id: "review-1",
    name: "Aarav Mehta",
    title: "Private Client",
    quote: "Urbanex feels like a luxury editorial turned into a storefront. The finish quality exceeded expectation.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: "review-2",
    name: "Sana Kapoor",
    title: "Creative Director",
    quote: "The watches carry a quiet confidence. Packaging, material feel, and service all felt deliberate.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: "review-3",
    name: "Rohan Malhotra",
    title: "Collector",
    quote: "I bought the sneakers for travel and ended up wearing them everywhere. Premium without trying too hard.",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80",
  },
];

export const trustHighlights = [
  {
    title: "Free Shipping",
    description: "Complimentary priority delivery on every order.",
  },
  {
    title: "Secure Checkout",
    description: "Protected payments with trusted encryption.",
  },
  {
    title: "Premium Quality",
    description: "Curated materials and collector-grade finishing.",
  },
  {
    title: "24/7 Support",
    description: "Dedicated concierge for delivery and product care.",
  },
];

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}
