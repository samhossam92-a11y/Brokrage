export interface Broker {
  id: string;
  name: { en: string; ar: string };
  role: { en: string; ar: string };
  specialization: "Residential" | "Investment" | "Advisory";
  buy_or_rent: "Buy" | "Rent" | "Both";
  investment_types: ("Offices" | "Retail" | "Pharmacies")[];
  areas: string[];
  payment_support: "Cash" | "Installments" | "Both";
  communication_style: "Calm" | "Fast" | "Analytical";
  experience_level: "Mid" | "Senior";
  image: string;
  rating: number;
}

export const brokers: Broker[] = [
  {
    id: "1",
    name: { en: "Ahmed Mostafa", ar: "أحمد مصطفى" },
    role: { en: "Residential Expert", ar: "خبير سكني" },
    specialization: "Residential",
    buy_or_rent: "Both",
    investment_types: [],
    areas: ["nasr_city", "heliopolis"],
    payment_support: "Installments",
    communication_style: "Calm",
    experience_level: "Senior",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=256&h=256",
    rating: 4.9
  },
  {
    id: "2",
    name: { en: "Mohamed Ali", ar: "محمد علي" },
    role: { en: "Investment Consultant", ar: "مستشار استثمار" },
    specialization: "Investment",
    buy_or_rent: "Buy",
    investment_types: ["Offices", "Retail"],
    areas: ["new_cairo", "new_capital"],
    payment_support: "Cash",
    communication_style: "Analytical",
    experience_level: "Senior",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=256&h=256",
    rating: 5.0
  },
  {
    id: "3",
    name: { en: "Kareem Hassan", ar: "كريم حسن" },
    role: { en: "Residential Specialist", ar: "متخصص سكني" },
    specialization: "Residential",
    buy_or_rent: "Both",
    investment_types: [],
    areas: ["shorouk", "madinaty"],
    payment_support: "Both",
    communication_style: "Fast",
    experience_level: "Mid",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=256&h=256",
    rating: 4.8
  }
];
