export type RentItem = {
  label: string;
  amount?: number;
  note?: string;
  included?: boolean;
};

export type Room = {
  title: string;
  subtitle: string;
  image: string;
};

export type Amenity = {
  icon: string; // lucide name
  label: string;
  unavailable?: boolean;
};

export type NearbyPlace = {
  name: string;
  category: string;
  distance: string;
};

export type Property = {
  slug: string;
  name: string;
  type: string;
  area: string;
  city: string;
  state: string;
  shortDescription: string;
  description: string;
  monthlyRent: number;
  securityDeposit: number;
  leaseDuration: string;
  cover: string;
  gallery: string[];
  badge?: string;
  category: string[]; // e.g. ["featured","family"]
  specs: {
    bedrooms: number;
    bathrooms: number;
    carpetArea: string;
    builtUpArea: string;
    furnishing: string;
    parking: string;
    floor: string;
    balconies: number;
    facing: string;
    age: string;
  };
  rentBreakdown: RentItem[];
  rooms: Room[];
  amenities: Amenity[];
  nearby: NearbyPlace[];
  whatsapp: string; // E.164 without +
  mapQuery: string;
};

const WA = "919876543210";

const IMG = (id: string, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const PROPERTIES: Property[] = [
  {
    slug: "zen-fuji-retreat",
    name: "Zen Fuji Retreat — 2BHK 桜",
    type: "2 BHK Furnished Apartment",
    area: "Rajpur Road",
    city: "Dehradun",
    state: "Uttarakhand",
    shortDescription:
      "Boutique Japanese-inspired apartment with mountain & valley views.",
    description:
      "Escape to the foothills of Mussoorie and discover Zen Fuji Retreat, a boutique stay where Japanese serenity meets Himalayan charm. Fully furnished with cherry blossom murals, sage green panels and a lantern-lit balcony overlooking the valley.",
    monthlyRent: 27500,
    securityDeposit: 50000,
    leaseDuration: "Minimum 12 months",
    cover: IMG("photo-1505691938895-1758d7feb511"),
    gallery: [
      IMG("photo-1505691938895-1758d7feb511"),
      IMG("photo-1560448204-e02f11c3d0e2"),
      IMG("photo-1493809842364-78817add7ffb"),
      IMG("photo-1522708323590-d24dbb6b0267"),
      IMG("photo-1600585154340-be6161a56a0c"),
      IMG("photo-1600566753190-17f0baa2a6c3"),
    ],
    badge: "Featured",
    category: ["featured", "premium", "family"],
    specs: {
      bedrooms: 2,
      bathrooms: 2,
      carpetArea: "950 sq.ft",
      builtUpArea: "1,150 sq.ft",
      furnishing: "Fully Furnished",
      parking: "1 covered",
      floor: "3rd of 5",
      balconies: 2,
      facing: "North-East",
      age: "2 years",
    },
    rentBreakdown: [
      { label: "Base Rent", amount: 25000 },
      { label: "Maintenance Charges", amount: 2000 },
      { label: "Water Charges", amount: 500 },
      { label: "Electricity", note: "As per actual meter usage" },
      { label: "Internet", note: "Included", included: true },
      { label: "Security Deposit", amount: 50000, note: "Refundable" },
    ],
    rooms: [
      {
        title: "Bedroom 1",
        subtitle: "1 king bed",
        image: IMG("photo-1505693416388-ac5ce068fe85"),
      },
      {
        title: "Bedroom 2",
        subtitle: "1 king bed",
        image: IMG("photo-1522771739844-6a9f6d5f14af"),
      },
      {
        title: "Living Room",
        subtitle: "2 sofas · valley view",
        image: IMG("photo-1493809842364-78817add7ffb"),
      },
      {
        title: "Kitchen",
        subtitle: "Modular · gas stove",
        image: IMG("photo-1556909114-f6e7ad7d3136"),
      },
    ],
    amenities: [
      { icon: "Wifi", label: "High-speed WiFi" },
      { icon: "Mountain", label: "Mountain view" },
      { icon: "Trees", label: "Valley view" },
      { icon: "UtensilsCrossed", label: "Modular kitchen" },
      { icon: "Car", label: "Free parking on premises" },
      { icon: "Zap", label: "Power backup" },
      { icon: "ShieldCheck", label: "24x7 security" },
      { icon: "Camera", label: "CCTV surveillance" },
      { icon: "Wind", label: "Air conditioning" },
      { icon: "Sofa", label: "Fully furnished" },
      { icon: "Bath", label: "Geyser in all baths" },
      { icon: "Flame", label: "Piped gas", unavailable: true },
    ],
    nearby: [
      { name: "Welham Girls' School", category: "School", distance: "1.2 km" },
      { name: "Doon School", category: "School", distance: "2.4 km" },
      { name: "Max Super Speciality Hospital", category: "Hospital", distance: "3.1 km" },
      { name: "Pacific Mall", category: "Shopping", distance: "4.0 km" },
      { name: "Mussoorie Lake", category: "Attraction", distance: "22 km" },
    ],
    whatsapp: WA,
    mapQuery: "Rajpur Road, Dehradun, Uttarakhand",
  },
  {
    slug: "malsi-glass-cottage",
    name: "Malsi Glass Cottage",
    type: "3 BHK Independent Cottage",
    area: "Malsi",
    city: "Dehradun",
    state: "Uttarakhand",
    shortDescription: "Lantern-lit glass cottage tucked into the forest line.",
    description:
      "A romantic glass-and-timber cottage with sweeping garden views, wraparound balcony and warm interiors. Ideal for families seeking a long stay close to nature.",
    monthlyRent: 65000,
    securityDeposit: 130000,
    leaseDuration: "Minimum 11 months",
    cover: IMG("photo-1512917774080-9991f1c4c750"),
    gallery: [
      IMG("photo-1512917774080-9991f1c4c750"),
      IMG("photo-1600585154526-990dced4db0d"),
      IMG("photo-1600607687939-ce8a6c25118c"),
      IMG("photo-1600566753376-12c8ab7fb75b"),
    ],
    badge: "Premium",
    category: ["featured", "premium", "family"],
    specs: {
      bedrooms: 3,
      bathrooms: 3,
      carpetArea: "1,800 sq.ft",
      builtUpArea: "2,200 sq.ft",
      furnishing: "Fully Furnished",
      parking: "2 covered",
      floor: "Independent",
      balconies: 3,
      facing: "South",
      age: "4 years",
    },
    rentBreakdown: [
      { label: "Base Rent", amount: 60000 },
      { label: "Maintenance & Gardening", amount: 4000 },
      { label: "Water", amount: 1000 },
      { label: "Electricity", note: "As per actual usage" },
      { label: "Internet", note: "Included", included: true },
      { label: "Security Deposit", amount: 130000, note: "Refundable" },
    ],
    rooms: [
      { title: "Master Bedroom", subtitle: "1 king bed", image: IMG("photo-1505693416388-ac5ce068fe85") },
      { title: "Bedroom 2", subtitle: "1 queen bed", image: IMG("photo-1540518614846-7eded433c457") },
      { title: "Living Room", subtitle: "Garden view", image: IMG("photo-1600210492486-724fe5c67fb0") },
    ],
    amenities: [
      { icon: "Wifi", label: "High-speed WiFi" },
      { icon: "Trees", label: "Private garden" },
      { icon: "Car", label: "Covered parking" },
      { icon: "Flame", label: "Fireplace" },
      { icon: "ShieldCheck", label: "Gated security" },
      { icon: "Wind", label: "Air conditioning" },
      { icon: "WashingMachine", label: "Laundry" },
      { icon: "Briefcase", label: "Workspace" },
    ],
    nearby: [
      { name: "Dehradun Zoo", category: "Attraction", distance: "0.8 km" },
      { name: "MDDA Park", category: "Park", distance: "1.0 km" },
      { name: "Pacific Mall", category: "Shopping", distance: "5.5 km" },
    ],
    whatsapp: WA,
    mapQuery: "Malsi, Dehradun, Uttarakhand",
  },
  {
    slug: "scholars-nest-2bhk",
    name: "Scholars' Nest",
    type: "2 BHK Student Apartment",
    area: "GMS Road",
    city: "Dehradun",
    state: "Uttarakhand",
    shortDescription: "Quiet, study-ready apartment near major universities.",
    description:
      "Purpose-built for students and young professionals. Includes high-speed internet, dedicated study desks and a fully equipped kitchen.",
    monthlyRent: 18500,
    securityDeposit: 36000,
    leaseDuration: "Academic year (11 months)",
    cover: IMG("photo-1502672260266-1c1ef2d93688"),
    gallery: [
      IMG("photo-1502672260266-1c1ef2d93688"),
      IMG("photo-1522708323590-d24dbb6b0267"),
      IMG("photo-1560448204-e02f11c3d0e2"),
    ],
    badge: "Available Now",
    category: ["available", "student"],
    specs: {
      bedrooms: 2,
      bathrooms: 2,
      carpetArea: "780 sq.ft",
      builtUpArea: "920 sq.ft",
      furnishing: "Semi-Furnished",
      parking: "1 open",
      floor: "2nd of 4",
      balconies: 1,
      facing: "East",
      age: "3 years",
    },
    rentBreakdown: [
      { label: "Base Rent", amount: 17000 },
      { label: "Maintenance", amount: 1000 },
      { label: "Water", amount: 500 },
      { label: "Electricity", note: "As per meter" },
      { label: "Internet", note: "Included", included: true },
      { label: "Security Deposit", amount: 36000, note: "Refundable" },
    ],
    rooms: [
      { title: "Bedroom 1", subtitle: "1 single bed · study desk", image: IMG("photo-1540518614846-7eded433c457") },
      { title: "Bedroom 2", subtitle: "1 single bed · study desk", image: IMG("photo-1505691938895-1758d7feb511") },
    ],
    amenities: [
      { icon: "Wifi", label: "Fibre WiFi" },
      { icon: "Briefcase", label: "Study desks" },
      { icon: "UtensilsCrossed", label: "Kitchen" },
      { icon: "ShieldCheck", label: "Security" },
      { icon: "Car", label: "Parking" },
      { icon: "WashingMachine", label: "Washing machine" },
    ],
    nearby: [
      { name: "DIT University", category: "University", distance: "1.5 km" },
      { name: "UPES Campus", category: "University", distance: "8 km" },
      { name: "Pacific Mall", category: "Shopping", distance: "2.2 km" },
    ],
    whatsapp: WA,
    mapQuery: "GMS Road, Dehradun, Uttarakhand",
  },
  {
    slug: "corporate-suite-101",
    name: "Sahastradhara Corporate Suite",
    type: "1 BHK Serviced Apartment",
    area: "Sahastradhara",
    city: "Dehradun",
    state: "Uttarakhand",
    shortDescription: "Move-in ready suite for executives on long assignments.",
    description:
      "Hotel-grade serviced apartment with weekly housekeeping, executive desk, and concierge support. Perfect for corporate relocations.",
    monthlyRent: 42000,
    securityDeposit: 84000,
    leaseDuration: "3 to 12 months",
    cover: IMG("photo-1600596542815-ffad4c1539a9"),
    gallery: [
      IMG("photo-1600596542815-ffad4c1539a9"),
      IMG("photo-1505693416388-ac5ce068fe85"),
      IMG("photo-1556909114-f6e7ad7d3136"),
    ],
    badge: "Corporate",
    category: ["corporate", "premium", "available"],
    specs: {
      bedrooms: 1,
      bathrooms: 1,
      carpetArea: "650 sq.ft",
      builtUpArea: "780 sq.ft",
      furnishing: "Fully Furnished",
      parking: "1 covered",
      floor: "5th of 8",
      balconies: 1,
      facing: "North",
      age: "1 year",
    },
    rentBreakdown: [
      { label: "Base Rent", amount: 38000 },
      { label: "Housekeeping (weekly)", amount: 3000 },
      { label: "Maintenance", amount: 1000 },
      { label: "Internet & DTH", note: "Included", included: true },
      { label: "Electricity", note: "As per meter" },
      { label: "Security Deposit", amount: 84000, note: "Refundable" },
    ],
    rooms: [
      { title: "Master Bedroom", subtitle: "1 queen bed", image: IMG("photo-1505693416388-ac5ce068fe85") },
      { title: "Living + Workspace", subtitle: "Executive desk", image: IMG("photo-1493809842364-78817add7ffb") },
    ],
    amenities: [
      { icon: "Wifi", label: "Business-grade WiFi" },
      { icon: "Briefcase", label: "Executive workspace" },
      { icon: "Sparkles", label: "Weekly housekeeping" },
      { icon: "Dumbbell", label: "Gym access" },
      { icon: "Car", label: "Covered parking" },
      { icon: "ShieldCheck", label: "24x7 security" },
    ],
    nearby: [
      { name: "IT Park", category: "Office", distance: "2.5 km" },
      { name: "Max Hospital", category: "Hospital", distance: "4 km" },
      { name: "Sahastradhara Springs", category: "Attraction", distance: "3 km" },
    ],
    whatsapp: WA,
    mapQuery: "Sahastradhara Road, Dehradun, Uttarakhand",
  },
];

export const CATEGORIES: { key: string; title: string }[] = [
  { key: "featured", title: "Featured rentals" },
  { key: "available", title: "Available now" },
  { key: "premium", title: "Premium apartments" },
  { key: "family", title: "Family homes" },
  { key: "student", title: "Student housing" },
  { key: "corporate", title: "Corporate rentals" },
];

export const findProperty = (slug: string) =>
  PROPERTIES.find((p) => p.slug === slug);

export const formatINR = (n: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(n);

export const waLink = (number: string, message: string) =>
  `https://wa.me/${number}?text=${encodeURIComponent(message)}`;