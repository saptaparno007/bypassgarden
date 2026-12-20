const photo = (id, width = 1000) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

export const contactDetails = {
  businessName: "Bypass Garden Nursery",
  primaryPhone: "8482010939",
  secondaryPhone: "8420448384",
  whatsappNumber: "918482010939",
  email: "hello@bypassgarden.com",
  address: "18/2 Kalikapur, Singhabari, Kolkata - 700099, West Bengal",
  instagramUrl: "https://www.instagram.com/bypassgardennursery?avpt=Z3RodW0zMTlqZDMx",
  facebookUrl: "https://www.facebook.com/share/1FWiMNEYxC/",
  hours: "Open daily · 8:00 AM – 7:00 PM",
  mapsEmbedUrl: "https://maps.google.com/maps?q=18/2%20Kalikapur,%20Singhabari,%20Kolkata%20700099,%20West%20Bengal&t=&z=16&ie=UTF8&iwloc=&output=embed",
  mapsDirectionsUrl: "https://www.google.com/maps/search/?api=1&query=18%2F2+Kalikapur+Singhabari+Kolkata+700099+West+Bengal",
};

export const whatsappUrl = (message) =>
  `https://wa.me/${contactDetails.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const defaultWhatsAppMessage =
  "Hi Bypass Garden Nursery, I would like to enquire about plants.";

export const categories = [
  {
    name: "Indoor Foliage",
    slug: "indoor",
    image: photo("photo-1501004318641-b39e6451bec6"),
    description: "Leafy companions for quieter corners.",
  },
  {
    name: "Flowering & Balcony",
    slug: "flowering",
    image: photo("photo-1490750967868-88aa4486c946"),
    description: "Colour for your windowsill and balcony.",
  },
  {
    name: "Outdoor & Fruit",
    slug: "outdoor",
    image: photo("photo-1416879595882-3373a0480b5b"),
    description: "Grow a little shade, fruit and wonder.",
  },
  {
    name: "Pots, Soil & Care",
    slug: "pots-care",
    image: photo("photo-1485955900006-10f4d324d411"),
    description: "The thoughtful essentials for growing well.",
  },
];

export const plants = [
  { id: "monstera", name: "Monstera Deliciosa", category: "indoor", image: photo("photo-1614594975525-e45190c55d0b"), badge: "Bestseller", size: "8-inch pot", price: 650, light: "Bright, indirect", water: "Weekly" },
  { id: "snake-plant", name: "Snake Plant", category: "indoor", image: photo("photo-1593691509543-c55fb32e5cee"), badge: "Low light", size: "6-inch pot", price: 420, light: "Low to bright", water: "Every 2 weeks" },
  { id: "peace-lily", name: "Peace Lily", category: "indoor", image: photo("photo-1593691509543-c55fb32e5cee"), size: "6-inch pot", price: 380, light: "Indirect light", water: "Keep moist" },
  { id: "rubber-plant", name: "Rubber Plant", category: "indoor", image: photo("photo-1509423350716-97f9360b4e09"), size: "8-inch pot", price: 720, light: "Bright, indirect", water: "Weekly" },
  { id: "pothos", name: "Golden Pothos", category: "indoor", image: photo("photo-1497250681960-ef046c08a56e"), badge: "Easy care", size: "Hanging pot", price: 280, light: "Low to bright", water: "Weekly" },
  { id: "zz-plant", name: "ZZ Plant", category: "indoor", image: photo("photo-1509423350716-97f9360b4e09"), size: "6-inch pot", price: 550, light: "Low to bright", water: "Every 2 weeks" },
  { id: "anthurium", name: "Red Anthurium", category: "flowering", image: photo("photo-1490750967868-88aa4486c946"), badge: "In bloom", size: "6-inch pot", price: 480, light: "Bright, indirect", water: "Twice weekly" },
  { id: "hibiscus", name: "Hibiscus", category: "flowering", image: photo("photo-1497250681960-ef046c08a56e"), size: "8-inch pot", price: 350, light: "Full sun", water: "Daily in summer" },
  { id: "bougainvillea", name: "Bougainvillea", category: "flowering", image: photo("photo-1490750967868-88aa4486c946"), size: "Grow bag", price: 520, light: "Full sun", water: "When dry" },
  { id: "jasmine", name: "Mogra Jasmine", category: "flowering", image: photo("photo-1523438885200-e635ba2c371e"), size: "6-inch pot", price: 320, light: "Morning sun", water: "Regular" },
  { id: "areca-palm", name: "Areca Palm", category: "outdoor", image: photo("photo-1518531933037-91b2f5f229cc"), badge: "Bestseller", size: "10-inch pot", price: 850, light: "Filtered sun", water: "Twice weekly" },
  { id: "lemon", name: "Lemon Plant", category: "outdoor", image: photo("photo-1591857177580-dc82b9ac4e1e"), size: "Grow bag", price: 680, light: "Full sun", water: "Regular" },
  { id: "curry-leaf", name: "Curry Leaf Plant", category: "outdoor", image: photo("photo-1416879595882-3373a0480b5b"), size: "8-inch pot", price: 240, light: "Full sun", water: "When dry" },
  { id: "ficus", name: "Ficus Bonsai", category: "outdoor", image: photo("photo-1485955900006-10f4d324d411"), size: "6-inch pot", price: 950, light: "Bright, filtered", water: "Keep lightly moist" },
  { id: "terracotta", name: "Terracotta Planter", category: "pots-care", image: photo("photo-1485955900006-10f4d324d411"), size: "8-inch diameter", price: 180, light: "—", water: "—" },
  { id: "potting-mix", name: "Everyday Potting Mix", category: "pots-care", image: photo("photo-1416879595882-3373a0480b5b"), size: "5 kg bag", price: 220, light: "—", water: "—" },
];

export const services = [
  {
    id: "balcony",
    title: "Balcony & Terrace Garden Setup",
    description: "A greener balcony, planned around your light, space and everyday routine. We help with plant selection, pots, soil and a practical layout.",
    image: photo("photo-1416879595882-3373a0480b5b"),
    points: ["On-site space and sunlight assessment", "Plants suited to Kolkata's seasons", "Pots, soil and setup guidance"],
  },
  {
    id: "office",
    title: "Corporate & Office Plant Supply",
    description: "Welcoming greenery for workspaces, reception areas and shared corners, with choices that fit your interiors and care schedule.",
    image: photo("photo-1497250681960-ef046c08a56e"),
    points: ["Indoor plant recommendations", "One-time and recurring supply", "Care guidance for your team"],
  },
  {
    id: "gifting",
    title: "Event & Wedding Bulk Gifting",
    description: "Living gifts with a little more meaning. Choose from easy-care plants and thoughtful presentation for celebrations and gatherings.",
    image: photo("photo-1490750967868-88aa4486c946"),
    points: ["Small plants for guest favours", "Bulk selections and rate lists", "Presentation options on request"],
  },
  {
    id: "repotting",
    title: "Repotting & Soil Care",
    description: "Give established plants a fresh start with the right pot, airy soil mix and a gentle hand. Bring your plant in or ask us about support.",
    image: photo("photo-1485955900006-10f4d324d411"),
    points: ["Repotting for indoor and outdoor plants", "Soil blends selected for your plant", "Simple after-care advice"],
  },
];

export const galleryImages = [
  { src: photo("photo-1416879595882-3373a0480b5b"), alt: "Rows of leafy plants growing in the nursery", tall: true },
  { src: photo("photo-1501004318641-b39e6451bec6"), alt: "Sunlight falling across a collection of green plants" },
  { src: photo("photo-1485955900006-10f4d324d411"), alt: "Potted plants arranged in a bright greenhouse" },
  { src: photo("photo-1490750967868-88aa4486c946"), alt: "Fresh flowering plants in soft daylight", tall: true },
  { src: photo("photo-1497250681960-ef046c08a56e"), alt: "Close-up of lush green foliage" },
];
