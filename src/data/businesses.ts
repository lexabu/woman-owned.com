import { Business, Category, City } from "@/types/business";

/**
 * Every listing here was checked on 2026-11-28 against the business's own website
 * (see the audit table in the PR that introduced this file). Descriptions, services,
 * contact details and social handles repeat only what that website says. Add a listing
 * only after the business's own site or public profile confirms it exists and names a
 * woman founder or owner; cities, categories and all counts below are derived from this list.
 */
export const businesses: Business[] = [
  {
    id: "2",
    name: "Almaza Fine Jewelry",
    slug: "almaza-fine-jewelry",
    description:
      "Family-run jewelry store in Lexington, Kentucky, owned by Maysoon. Sells 21k, 18k and 14k gold and diamond jewelry, and offers made-to-order custom pieces, wedding and engagement rings, engraving, repairs and cleaning, and appraisals.",
    category: "Fashion & Jewelry",
    city: "Lexington",
    state: "Kentucky",
    website: "https://almazafinejewelry.com",
    owner: {
      name: "Maysoon",
    },
    image: "/images/placeholder.svg",
    services: [
      "Custom Jewelry Design",
      "Wedding and Engagement Rings",
      "Engraving",
      "Repairs & Cleaning",
      "Appraisals",
      "21k, 18k and 14k Gold Jewelry",
      "Diamond Jewelry",
    ],
    socialMedia: {
      instagram: "@almazafinejewelry1",
      facebook: "AlmazaFineJewelry",
    },
    contact: {
      address: "3061 Fieldstone Way, Suite 500",
      phone: "+1-859-785-1970",
      email: "almazafinejewelry@gmail.com",
    },
    featured: true,
    createdAt: "2025-01-01",
  },
  {
    id: "3",
    name: "Marais Home",
    slug: "marais-home",
    description:
      "Interior design studio, furniture showroom and online shop in Lexington, Kentucky, founded by designer Katie DesMarais. Offers custom interior design, a showroom at 882 E High St in the Chevy Chase neighborhood, and a shop that ships nationwide.",
    category: "Home & Lifestyle",
    city: "Lexington",
    state: "Kentucky",
    website: "https://shopmaraishome.com",
    owner: {
      name: "Katie DesMarais",
      founderVerified: true,
    },
    image: "/images/placeholder.svg",
    services: [
      "Custom Interior Design",
      "In-Home Design Consultation",
      "Custom Upholstery",
      "Furniture",
      "Lighting",
      "Decor",
      "Textiles",
      "Kitchen & Dining",
    ],
    socialMedia: {
      instagram: "@maraishome",
    },
    contact: {
      address: "882 E High St",
      phone: "+1-859-800-2481",
      email: "hello@shopmaraishome.com",
    },
    featured: true,
    createdAt: "2025-01-01",
  },
  {
    id: "8",
    name: "Something Borrowed Blooms",
    slug: "something-borrowed-blooms",
    description:
      "Silk wedding flower rental service in Lafayette, Louisiana, founded in 2015 by cousins Lauren Bercier and Laken Swan and described on its site as owned and operated by women. Couples rent bouquets, centerpieces and other florals, then return them after the wedding.",
    category: "Home & Lifestyle",
    city: "Lafayette",
    state: "Louisiana",
    website: "https://somethingborrowedblooms.com",
    owner: {
      name: "Lauren Bercier and Laken Swan",
      founderVerified: true,
    },
    image: "/images/placeholder.svg",
    services: [
      "Bridal Bouquets",
      "Bridesmaid Bouquets",
      "Boutonnieres",
      "Centerpieces",
      "Garlands",
      "Corsages",
      "Wedding Decor",
    ],
    socialMedia: {
      instagram: "@sbblooms",
      facebook: "somethingborrowedblooms",
    },
    contact: {
      address: "102 Max Drive",
      phone: "+1-844-879-6222",
      email: "info@sbblooms.com",
    },
    featured: true,
    createdAt: "2025-01-01",
  },
  {
    id: "10",
    name: "Flutter Boutique Lafayette",
    slug: "flutter-boutique-lafayette",
    description:
      "Women's apparel and accessory boutique in Lafayette, Louisiana, opened in 2019 by owner Natalie Guillory and formerly named Swoon Lafayette. Sells clothing, jewelry, accessories and shoes in store and online.",
    category: "Fashion & Jewelry",
    city: "Lafayette",
    state: "Louisiana",
    website: "https://www.flutterlafayette.com/",
    owner: {
      name: "Natalie Guillory",
      founderVerified: true,
    },
    image: "/images/placeholder.svg",
    services: [
      "Women's Apparel",
      "Dresses",
      "Jewelry",
      "Bags, Sunglasses and Scarves",
      "Shoes",
      "Gift Cards",
    ],
    contact: {
      phone: "+1-337-554-8117",
      email: "support@flutterlafayette.com",
    },
    featured: true,
    createdAt: "2025-01-01",
  },
  {
    id: "12",
    name: "Maven Womenswear",
    slug: "maven-womenswear",
    description:
      "Women's clothing boutique in Lafayette, Louisiana, opened in 2012 and founded by Christina Barbier and her husband Daniel; the shop describes itself as family owned and operated. Sells trendy women's clothing and elevated basics in store and online.",
    category: "Fashion & Jewelry",
    city: "Lafayette",
    state: "Louisiana",
    website: "https://mavenwomenswear.com",
    owner: {
      name: "Christina Barbier",
      founderVerified: true,
    },
    image: "/images/placeholder.svg",
    services: ["Women's Clothing", "Dresses", "Tops", "Bottoms", "Sets"],
    socialMedia: {
      instagram: "@mavenwomenswear",
      facebook: "MavenWomenswear",
    },
    contact: {
      address: "1900 Kaliste Saloom Rd, Suite 200",
      phone: "+1-337-704-2668",
    },
    featured: true,
    createdAt: "2025-01-01",
  },
  {
    id: "14",
    name: "Wonderland Performing Arts",
    slug: "wonderland-performing-arts",
    description:
      "Locally owned performing arts academy and youth theater at 2807 Johnston St in Lafayette, Louisiana, founded in 2017 by owner Allison Barron Brandon. Offers acting, dance, musical theatre and storytelling classes for children, teens and adults.",
    category: "Education & Services",
    city: "Lafayette",
    state: "Louisiana",
    website: "https://www.wonderlandperformingarts.com",
    owner: {
      name: "Allison Barron Brandon",
      founderVerified: true,
    },
    image: "/images/placeholder.svg",
    services: [
      "Acting",
      "Dance",
      "Musical Theatre",
      "Storytelling",
      "Private Lessons",
      "After-School Program",
      "Birthday Parties",
      "Facility Rental",
    ],
    socialMedia: {
      instagram: "@wonderlandperformingarts",
      facebook: "wonderlandperformingarts",
    },
    contact: {
      address: "2807 Johnston St",
      phone: "+1-337-534-8014",
      email: "info@wonderlandperformingarts.com",
    },
    featured: true,
    createdAt: "2025-01-01",
  },
  {
    id: "11",
    name: "Amazing Spaces Organizing + Design",
    slug: "amazing-spaces-organizing-design",
    description:
      "Professional organizing and design company in Lafayette, Louisiana, founded in 2003 by Renée Ory. Helps Acadiana homeowners with organizing, packing and unpacking, downsizing and home design services.",
    category: "Home & Lifestyle",
    city: "Lafayette",
    state: "Louisiana",
    website: "https://www.amazingspaces.org/",
    owner: {
      name: "Renée Ory",
      founderVerified: true,
    },
    image: "/images/placeholder.svg",
    services: [
      "Home Organizing",
      "Business Organizing",
      "Packing + Unpacking",
      "Downsizing",
      "Design in a Day",
      "Paint Color Selection",
      "3D Home Documentation",
    ],
    socialMedia: {
      instagram: "@amazing.spaces.organizing",
      facebook: "makeyourspaceamazing",
    },
    contact: {
      phone: "+1-337-296-5506",
    },
    featured: true,
    createdAt: "2025-01-01",
  },
  {
    id: "17",
    name: "Krysten Ledet Interiors",
    slug: "krysten-ledet-interiors",
    description:
      "Full-service luxury interior design and design-build firm in Lafayette, Louisiana, led by founder Krysten Ledet, an NCIDQ-certified interior designer, WELL Accredited Professional and licensed Louisiana general contractor.",
    category: "Home & Lifestyle",
    city: "Lafayette",
    state: "Louisiana",
    website: "https://krystenledetinteriors.com",
    owner: {
      name: "Krysten Ledet",
      founderVerified: true,
    },
    image: "/images/placeholder.svg",
    services: ["Luxury Interior Design", "Design-Build"],
    socialMedia: {
      instagram: "@krysten.ledet.interiors",
      facebook: "krysten.ledet.interiors",
    },
    contact: {
      address: "102 Camille St",
      phone: "+1-504-579-7836",
    },
    featured: true,
    createdAt: "2025-01-01",
  },
  {
    id: "16",
    name: "Preservation Press",
    slug: "preservation-press",
    description:
      "Pressed-flower art studio in Lafayette, Louisiana, founded by Anne C. Venable. Makes herbarium boards, floral collages and prints from hand-pressed botanicals, and preserves wedding bouquets and funeral flowers.",
    category: "Home & Lifestyle",
    city: "Lafayette",
    state: "Louisiana",
    website: "https://www.preserve-press.com/",
    owner: {
      name: "Anne C. Venable",
      founderVerified: true,
    },
    image: "/images/placeholder.svg",
    services: [
      "Herbarium Boards",
      "Floral Collages",
      "Prints",
      "Bouquet Recreations",
      "Wedding Bouquet Preservation",
      "Funeral Flower Preservation",
      "Custom Orders",
    ],
    socialMedia: {
      instagram: "@preservation_press",
      facebook: "Preservation.Press.LLC",
    },
    contact: {
      phone: "+1-337-207-9753",
      email: "hello@preserve-press.com",
    },
    featured: true,
    createdAt: "2025-01-01",
  },
  {
    id: "20",
    name: "Caroline & Company",
    slug: "caroline-company",
    description:
      "Locally owned gift and home décor store in Lafayette, Louisiana, founded in 1997 by Charlotte Cryer and named for her oldest daughter. Sells gifts, home décor, furniture, art, jewelry and baby and children's items, with personalized gifts and a wedding and Mardi Gras registry.",
    category: "Home & Lifestyle",
    city: "Lafayette",
    state: "Louisiana",
    website: "https://www.carolineandco.com/",
    owner: {
      name: "Charlotte Cryer",
      founderVerified: true,
    },
    image: "/images/placeholder.svg",
    services: [
      "Gifts",
      "Home Décor",
      "Furniture",
      "Jewelry",
      "Baby & Children's Items",
      "Personalized Gifts",
      "Wedding & Mardi Gras Registry",
    ],
    socialMedia: {
      instagram: "@carolineandco",
      facebook: "CarolineAndCompany",
    },
    contact: {
      address: "1800 Kaliste Saloom Rd",
      phone: "+1-337-984-3263",
    },
    featured: true,
    createdAt: "2025-01-01",
  },
  {
    id: "18",
    name: "Potty Girl",
    slug: "potty-girl",
    description:
      "Portable restroom and restroom trailer rental company headquartered in Broussard, Louisiana, launched in Lafayette in 2015 by Deborah Young. Rents restrooms for weddings and special events, construction sites, festivals and concerts, and sporting events.",
    category: "Education & Services",
    city: "Broussard",
    state: "Louisiana",
    website: "https://pottygirlrestroom.com/",
    owner: {
      name: "Deborah Young",
      founderVerified: true,
    },
    image: "/images/placeholder.svg",
    services: [
      "Portable Restrooms",
      "Restroom Trailers",
      "ADA Compliant Restrooms",
      "Handwash Stations",
      "Shower Trailers",
      "Roll-Off Dumpsters",
      "Temporary Fencing",
    ],
    socialMedia: {
      facebook: "pottygirlla",
      twitter: "pottygirlla",
    },
    contact: {
      address: "110 Sugarland Dr",
      phone: "+1-337-269-2006",
    },
    featured: true,
    createdAt: "2025-01-01",
  },
  {
    id: "24",
    name: "Bomb Biscuit Atlanta",
    slug: "bomb-biscuit-atlanta",
    description:
      "Biscuit restaurant (Bomb Biscuit Co.) at 519 Memorial Dr SE in Atlanta, started in 2016 as a pop-up Sunday Supper series hosted by Erika Council. Serves biscuit breakfast and brunch dishes made from scratch daily, and takes catering orders.",
    category: "Food & Dining",
    city: "Atlanta",
    state: "Georgia",
    website: "https://www.bombbiscuitatl.com",
    owner: {
      name: "Erika Council",
    },
    image: "/images/placeholder.svg",
    services: ["Biscuit Breakfast & Brunch", "Catering", "Gift Cards"],
    socialMedia: {
      instagram: "@bombbiscuitatl",
      facebook: "bombbiscuitatlanta",
    },
    contact: {
      address: "519 Memorial Dr SE, Suite B-02",
      phone: "+1-678-949-9439",
      email: "info@bombbiscuitatl.com",
    },
    featured: true,
    createdAt: "2025-01-01",
  },
  {
    id: "23",
    name: "Slutty Vegan",
    slug: "sluttyvegan-atl",
    description:
      "Plant-based burger restaurant founded by Pinky Cole in Atlanta in 2018. Began as burgers sold fresh to order over Instagram, grew through a food truck, and opened its first restaurant in October 2018; the site also offers catering and food truck booking.",
    category: "Food & Dining",
    city: "Atlanta",
    state: "Georgia",
    website: "https://sluttyveganatl.com/",
    owner: {
      name: "Pinky Cole",
      founderVerified: true,
    },
    image: "/images/placeholder.svg",
    services: ["Plant-Based Burgers", "Catering", "Food Truck Booking"],
    socialMedia: {
      instagram: "@sluttyveganATL",
    },
    featured: true,
    createdAt: "2025-01-01",
  },
];

const CATEGORY_DEFINITIONS = [
  { name: "Beauty & Wellness", slug: "beauty" },
  { name: "Fashion & Jewelry", slug: "fashion" },
  { name: "Home & Lifestyle", slug: "home" },
  { name: "Food & Dining", slug: "food" },
  { name: "Education & Services", slug: "services" },
] as const;

/** Only categories that currently have a listing, so no empty category page exists. */
export const categories: Category[] = CATEGORY_DEFINITIONS.map((definition) => ({
  ...definition,
  businessCount: businesses.filter((business) => business.category === definition.name).length,
})).filter((category) => category.businessCount > 0);

/** Only cities that currently have a listing, in order of first appearance. */
export const cities: City[] = businesses.reduce<City[]>((all, { city, state }) => {
  const existing = all.find((entry) => entry.name === city && entry.state === state);
  if (existing) {
    existing.businessCount += 1;
  } else {
    all.push({ name: city, slug: city.toLowerCase().replace(/\s+/g, "-"), state, businessCount: 1 });
  }
  return all;
}, []);
