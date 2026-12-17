export const studio = {
  name: "Premkatha Studio",
  specialty: "Wedding Photography & Films",
  tagline: "Capture Your Special Moments",
  headline: "Your Wedding, Our Cinematic Story",
  motto: "Turning Moments Into Timeless Memories",
  areas: ["All Odisha", "All India"],
};

export const nav = [
  ["/", "Home"],
  ["/about", "About Us"],
  ["/services", "Services"],
  ["/packages", "Packages"],
  ["/portfolio", "Portfolio"],
  ["/films", "Films"],
  ["/gallery", "Gallery"],
  ["/contact", "Contact"],
  ["/book", "Book Now"],
] as const;

export const events = [
  {
    id: "mehendi",
    name: "Mehendi",
    image: "mehendi",
    description: "Intricate henna, bright colours and time with your closest friends.",
  },
  {
    id: "marriage",
    name: "Marriage",
    image: "petals",
    description: "The rituals, the family portraits and the quiet looks in between.",
  },
  {
    id: "reception",
    name: "Reception",
    image: "reception",
    description: "From the first dance to the last song with your favourite people.",
  },
  {
    id: "ring-ceremony",
    name: "Ring Ceremony",
    image: "rings",
    description: "The exchange of rings and the reactions on both sides of the family.",
  },
  {
    id: "birthday",
    name: "Birthday Party",
    image: "birthday",
    description: "The wishes, the candles and everyone gathered around the cake.",
  },
] as const;

export const coverage = [
  {
    name: "Photography",
    features: [
      "High-quality images",
      "Candid and traditional shots",
      "Creative photography",
      "All event photos",
    ],
  },
  {
    name: "Videography",
    features: ["Cinematic wedding films", "Highlight film", "Full event coverage", "All event videos"],
  },
];

export const packages = [
  {
    id: "silver",
    name: "Silver",
    price: 15000,
    days: "1 Day",
    occasions: "Wedding",
    features: [
      "Team 2 + 2",
      "Edited photos",
      "Luxury album · 40 sheets (1 pc)",
      "Premium photo frame",
      "Social media reels",
      "Trailer video",
      "Cinematic video",
      "Complimentary gift",
    ],
  },
  {
    id: "gold",
    name: "Gold",
    price: 30000,
    days: "2 Days",
    occasions: "Haldi/Mehendi and Wedding",
    features: [
      "Day 1 · Team 4 + 1",
      "Day 2 · Team 2 + 2",
      "Edited photos",
      "Online gallery",
      "Luxury album · 50 sheets",
      "Social media reels",
      "Trailer video",
      "Cinematic video (5–7 minutes)",
      "Drone coverage",
      "Complimentary gift",
    ],
  },
  {
    id: "platinum",
    name: "Platinum",
    price: 50000,
    days: "3 Days",
    occasions: "Engagement, Haldi/Mehendi and Wedding",
    features: [
      "Day 1 · Team 4 + 1",
      "Day 2 · Team 4 + 1",
      "Day 3 · Team 2 + 2 + 1D",
      "Edited photos",
      "Luxury albums · 30 sheets (2 pcs)",
      "Premium photo frame",
      "Social media reels",
      "Trailer video",
      "Cinematic videos",
      "Complimentary gifts",
    ],
  },
] as const;

export const reasons = [
  "Professional service",
  "Experienced team",
  "On-time delivery",
  "Latest equipment",
  "Premium quality",
  "Cinematic storytelling",
  "Complimentary gifts in eligible packages",
  "All Odisha service",
  "All India service",
];

export function rupees(price: number) {
  return "₹" + price.toLocaleString("en-IN");
}
