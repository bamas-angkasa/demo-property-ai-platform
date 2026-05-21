import {
  Bot,
  CalendarCheck,
  ClipboardCheck,
  Home,
  Mail,
  Search,
  UserCheck
} from "lucide-react";
import rawPropertyData from "@/data-property.json";
import rawFaqData from "@/data-faq.json";

type RawProperty = {
  id: string;
  title: string;
  type: string;
  status: string;
  price_idr?: number;
  price_idr_per_month?: number;
  price_idr_per_night?: number;
  price_idr_per_year?: number;
  location: {
    city: string;
    area: string;
    province: string;
  };
  bedrooms?: number;
  bathrooms?: number;
  availability: boolean;
  features: string[];
  description: string;
  agent: {
    name: string;
    phone: string;
  };
};

type RawFaq = {
  id: string;
  question: string;
  answer: string;
  keywords: string[];
};

export type Property = {
  id: string;
  name: string;
  type: string;
  status: string;
  price: number;
  priceLabel: string;
  location: string;
  bedrooms?: number;
  bathrooms?: number;
  available: boolean;
  features: string[];
  summary: string;
  agent: {
    name: string;
    phone: string;
  };
};

export type Faq = {
  id: string;
  question: string;
  answer: string;
  keywords: string[];
};

function formatIdr(value: number) {
  if (value >= 1_000_000_000) {
    return `Rp ${(value / 1_000_000_000).toFixed(value % 1_000_000_000 === 0 ? 0 : 2)}B`;
  }

  if (value >= 1_000_000) {
    return `Rp ${(value / 1_000_000).toFixed(value % 1_000_000 === 0 ? 0 : 0)}M`;
  }

  return `Rp ${value.toLocaleString("id-ID")}`;
}

function getPrice(property: RawProperty) {
  if (typeof property.price_idr_per_month === "number") {
    return {
      value: property.price_idr_per_month,
      label: `${formatIdr(property.price_idr_per_month)} / month`
    };
  }

  if (typeof property.price_idr_per_night === "number") {
    return {
      value: property.price_idr_per_night,
      label: `${formatIdr(property.price_idr_per_night)} / night`
    };
  }

  if (typeof property.price_idr_per_year === "number") {
    return {
      value: property.price_idr_per_year,
      label: `${formatIdr(property.price_idr_per_year)} / year`
    };
  }

  const salePrice = property.price_idr ?? 0;

  return {
    value: salePrice,
    label: formatIdr(salePrice)
  };
}

export const properties: Property[] = (rawPropertyData.properties as unknown as RawProperty[]).map((property) => {
  const price = getPrice(property);

  return {
    id: property.id,
    name: property.title,
    type: property.type,
    status: property.status,
    price: price.value,
    priceLabel: price.label,
    location: `${property.location.area}, ${property.location.city}, ${property.location.province}`,
    bedrooms: property.bedrooms,
    bathrooms: property.bathrooms,
    available: property.availability,
    features: property.features,
    summary: property.description,
    agent: property.agent
  };
});

export const faqs: Faq[] = rawFaqData.faqs as unknown as RawFaq[];

export const leads = [
  {
    name: "John Doe",
    contact: "john.d@email.com",
    interest: "Luxury Apartment SCBD",
    status: "New",
    budget: "Rp 30M/mo",
    initials: "JD"
  },
  {
    name: "Sarah Richards",
    contact: "s.richards@domain.com",
    interest: "Modern Minimalist House BSD",
    status: "Qualified",
    budget: "Rp 3B",
    initials: "SR"
  },
  {
    name: "Michael Kline",
    contact: "m.kline@web.net",
    interest: "Industrial Warehouse Cikarang",
    status: "Followed up",
    budget: "Rp 1B/yr",
    initials: "MK"
  },
  {
    name: "Alice Wong",
    contact: "alice.w@tech.co",
    interest: "Villa Ubud Bali",
    status: "New",
    budget: "Rp 5M/night",
    initials: "AW"
  }
];

export const appointments = [
  { title: "SCBD Apartment Viewing", person: "Robert Chen", time: "Today, 2:30 PM" },
  { title: "BSD House Tour", person: "Anita Ray", time: "Tomorrow, 10:00 AM" },
  { title: "Cikarang Warehouse Walkthrough", person: "Marcus Brown", time: "Friday, 4:15 PM" }
];

export const conversations = [
  {
    title: "SCBD Apartment Prospect Chat #342",
    summary: "Lead is primarily concerned with gym access, pet policy, and viewing times. High intent, ready to tour.",
    tags: ["High intent", "Pets", "Parking"],
    time: "2h ago"
  },
  {
    title: "Commercial Inquiry: Office Space",
    summary: "Assistant clarified lease duration and parking requirements. Lead requested floor plans by email.",
    tags: ["Commercial", "Docs sent"],
    time: "5h ago"
  },
  {
    title: "Resale Valuation: West Side",
    summary: "AI provided initial market comparison. Seller is comparing with other agencies and needs human follow-up.",
    tags: ["Human needed"],
    time: "Today"
  }
];

export const actionLogs = [
  {
    actor: "Agent Alpha",
    time: "09:42 AM",
    action: "Executed search for available Jakarta and BSD properties and identified 2 strong matches.",
    icon: Search
  },
  {
    actor: "Agent Beta",
    time: "08:15 AM",
    action: "Scheduled viewing for John Doe at Luxury Apartment SCBD this Friday.",
    icon: CalendarCheck
  },
  {
    actor: "Agent Alpha",
    time: "Yesterday",
    action: "Sent follow-up nurture sequence to 15 qualified leads from last week's open house.",
    icon: Mail
  }
];

export const agentSteps = [
  { id: "understand", label: "Understand goal", icon: Bot },
  { id: "search", label: "Search matching properties", icon: Home },
  { id: "qualify", label: "Qualify lead", icon: UserCheck },
  { id: "crm", label: "Create mock CRM lead", icon: ClipboardCheck },
  { id: "calendar", label: "Schedule mock viewing", icon: CalendarCheck },
  { id: "followup", label: "Generate follow-up", icon: Mail }
];

export const faqKnowledge = faqs.map((faq) => `${faq.question} ${faq.answer}`);
