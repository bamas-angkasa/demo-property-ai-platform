import {
  Bot,
  CalendarCheck,
  ClipboardCheck,
  FileText,
  Mail,
  Search,
  ShieldCheck,
  UserCheck
} from "lucide-react";
import rawPropertyData from "@/data-property.json";
import rawFaqData from "@/data-faq.json";

type RawInvestmentStrategy = {
  id: string;
  title: string;
  type: string;
  status: string;
  minimum_commitment_usd: number;
  target_profile: string;
  focus: {
    region: string;
    sector: string;
    stage: string;
  };
  availability: boolean;
  features: string[];
  description: string;
  relationship_manager: {
    name: string;
    email: string;
  };
};

type RawFaq = {
  id: string;
  question: string;
  answer: string;
  keywords: string[];
};

export type InvestmentStrategy = {
  id: string;
  name: string;
  type: string;
  status: string;
  minimumCommitment: number;
  minimumCommitmentLabel: string;
  focus: string;
  targetProfile: string;
  available: boolean;
  features: string[];
  summary: string;
  relationshipManager: {
    name: string;
    email: string;
  };
};

export type Faq = {
  id: string;
  question: string;
  answer: string;
  keywords: string[];
};

function formatUsd(value: number) {
  return `$${value.toLocaleString("en-US")}`;
}

export const investmentStrategies: InvestmentStrategy[] = (
  rawPropertyData.properties as unknown as RawInvestmentStrategy[]
).map((strategy) => ({
  id: strategy.id,
  name: strategy.title,
  type: strategy.type,
  status: strategy.status,
  minimumCommitment: strategy.minimum_commitment_usd,
  minimumCommitmentLabel: formatUsd(strategy.minimum_commitment_usd),
  focus: `${strategy.focus.stage} | ${strategy.focus.region}`,
  targetProfile: strategy.target_profile,
  available: strategy.availability,
  features: strategy.features,
  summary: strategy.description,
  relationshipManager: strategy.relationship_manager
}));

// Backward-compatible alias for existing components while the POC evolves.
export const properties = investmentStrategies;

export const faqs: Faq[] = rawFaqData.faqs as unknown as RawFaq[];

export const leads = [
  {
    name: "Jonathan Lee",
    contact: "jonathan.lee@familyoffice.example",
    interest: "Private Credit Income Strategy",
    status: "New",
    budget: "$500K+",
    initials: "JL"
  },
  {
    name: "Sarah Wijaya",
    contact: "sarah.w@capital.example",
    interest: "Southeast Asia Growth Equity Fund",
    status: "Qualified",
    budget: "$1M+",
    initials: "SW"
  },
  {
    name: "Michael Tan",
    contact: "michael.tan@institution.example",
    interest: "Secondaries Opportunity Program",
    status: "Followed up",
    budget: "$5M+",
    initials: "MT"
  },
  {
    name: "Anita Prasetyo",
    contact: "anita.p@holdings.example",
    interest: "Real Assets Co-Investment Mandate",
    status: "Compliance review",
    budget: "$750K+",
    initials: "AP"
  }
];

export const appointments = [
  { title: "Investor Qualification Call", person: "Jonathan Lee", time: "Today, 2:30 PM" },
  { title: "Private Credit Strategy Review", person: "Sarah Wijaya", time: "Tomorrow, 10:00 AM" },
  { title: "Secondaries Data Room Follow-up", person: "Michael Tan", time: "Friday, 4:15 PM" }
];

export const conversations = [
  {
    title: "Family Office Inquiry #342",
    summary:
      "Prospective investor asked about private credit risk controls, reporting cadence, and minimum commitment. High intent, needs relationship manager follow-up.",
    tags: ["High intent", "Private credit", "IR review"],
    time: "2h ago"
  },
  {
    title: "Institutional DD Request",
    summary:
      "Assistant clarified requested materials and flagged that data room access requires permission approval before documents are shared.",
    tags: ["Due diligence", "Permissioned"],
    time: "5h ago"
  },
  {
    title: "Performance Question",
    summary:
      "AI avoided return promises and escalated the request for historical performance discussion to a human reviewer.",
    tags: ["Compliance", "Human needed"],
    time: "Today"
  }
];

export const actionLogs = [
  {
    actor: "Assistant Copilot",
    time: "09:42 AM",
    action: "Matched family office inquiry to private credit and secondaries materials, then flagged suitability review.",
    icon: Search
  },
  {
    actor: "IR Workflow",
    time: "08:15 AM",
    action: "Created mock CRM investor profile and scheduled qualification call for Jonathan Lee.",
    icon: CalendarCheck
  },
  {
    actor: "Compliance Guardrail",
    time: "Yesterday",
    action: "Escalated a performance-related question before any personalized investment guidance was provided.",
    icon: ShieldCheck
  }
];

export const agentSteps = [
  { id: "understand", label: "Understand investor request", icon: Bot },
  { id: "search", label: "Search approved knowledge base", icon: FileText },
  { id: "qualify", label: "Pre-qualify investor profile", icon: UserCheck },
  { id: "crm", label: "Create mock CRM investor record", icon: ClipboardCheck },
  { id: "calendar", label: "Prepare meeting request", icon: CalendarCheck },
  { id: "followup", label: "Draft compliant follow-up", icon: Mail }
];

export const faqKnowledge = faqs.map((faq) => `${faq.question} ${faq.answer}`);
