import Anthropic from "@anthropic-ai/sdk";
import { NextResponse } from "next/server";
import { faqKnowledge, faqs, properties } from "@/lib/mock-data";

type ChatMode = "chatbot" | "assistant" | "agent";

type RequestBody = {
  mode?: ChatMode;
  message?: string;
};

const maxTokensByMode: Record<ChatMode, number> = {
  chatbot: 220,
  assistant: 420,
  agent: 560
};

function findMatches(message: string) {
  const lower = message.toLowerCase();
  const budgetMatch = lower.match(/(?:under|below|budget|maximum|max|kurang dari|dibawah)\s*(?:rp|idr)?\s*([0-9.,]+)\s*(b|bn|billion|m|million|jt|juta|miliar)?/i);
  const budget = budgetMatch ? parseBudgetToIdr(budgetMatch[1], budgetMatch[2]) : Number.POSITIVE_INFINITY;

  return properties.filter((property) => {
    const wantsLocation =
      ["bsd", "scbd", "jakarta", "bekasi", "cikarang", "bali", "ubud", "surabaya", "tangerang"].find((location) =>
        lower.includes(location)
      );
    const wantsParking = lower.includes("parking") || lower.includes("carport") || lower.includes("garage");
    const wantsPet = lower.includes("pet");
    const wantsTwoBed = lower.includes("2") || lower.includes("two");
    const wantsHouse = lower.includes("house");
    const wantsApartment = lower.includes("apartment");
    const wantsRent = lower.includes("rent") || lower.includes("sewa");
    const wantsSale = lower.includes("sale") || lower.includes("buy") || lower.includes("jual") || lower.includes("beli");

    return (
      property.available &&
      property.price <= budget &&
      (!wantsLocation || property.location.toLowerCase().includes(wantsLocation)) &&
      (!wantsTwoBed || (property.bedrooms ?? 0) >= 2) &&
      (!wantsParking || property.features.some((feature) => /parking|carport|garage/i.test(feature))) &&
      (!wantsPet || property.features.some((feature) => /pet/i.test(feature))) &&
      (!wantsHouse || property.type === "House") &&
      (!wantsApartment || property.type === "Apartment") &&
      (!wantsRent || property.status === "For Rent") &&
      (!wantsSale || property.status === "For Sale")
    );
  });
}

function parseBudgetToIdr(rawAmount: string, rawUnit?: string) {
  const amount = Number(rawAmount.replace(/\./g, "").replace(",", "."));
  const unit = rawUnit?.toLowerCase();

  if (!Number.isFinite(amount)) return Number.POSITIVE_INFINITY;
  if (unit && ["b", "bn", "billion", "miliar"].includes(unit)) return amount * 1_000_000_000;
  if (unit && ["m", "million", "jt", "juta"].includes(unit)) return amount * 1_000_000;

  return amount;
}

function findFaq(message: string) {
  const lower = message.toLowerCase();
  return faqs.find((faq) =>
    faq.keywords.some((keyword) => lower.includes(keyword.toLowerCase()))
  );
}

function fallbackResponse(mode: ChatMode, message: string) {
  const matches = findMatches(message);
  const best = matches[0] ?? properties.find((property) => property.available);

  if (mode === "chatbot") {
    const faq = findFaq(message);

    if (faq && !/available|availability|stock|listing|property|unit/i.test(message)) {
      return faq.answer;
    }

    if (matches.length > 0 || /available|availability|stock|listing|property|unit/i.test(message)) {
      const listings = (matches.length > 0 ? matches : properties.filter((property) => property.available))
        .slice(0, 3)
        .map((property) => `${property.name} (${property.status}) - ${property.priceLabel} in ${property.location}`)
        .join("\n");

      return `Here are available matching properties from the mock database:\n${listings}\n\nFor lead capture, please share your name, phone number, budget, and preferred viewing time.`;
    }

    return "I can answer configured FAQs, check mock property availability, and collect basic lead details. For negotiation, legal, financing, or custom contract questions, escalate to human agent.";
  }

  if (mode === "assistant") {
    const comparison = matches
      .slice(0, 3)
      .map(
        (property) =>
          `- ${property.name}: ${property.priceLabel}, ${property.bedrooms ?? "N/A"}BR/${property.bathrooms ?? "N/A"}BA, ${property.location}, ${property.features.join(", ")}. ${property.summary}`
      )
      .join("\n");

    return `Based on your needs, I would start with ${best?.name}. It fits the strongest mix of budget, location, and availability.\n\n${comparison || "I did not find an exact match, but Luxury Apartment SCBD is the closest available option for a premium rental demo."}\n\nSuggested follow-up email:\nSubject: Your property shortlist\n\nHi there,\n\nI found a strong match for your requirements and can arrange a viewing window this week. The best fit is ${best?.name} at ${best?.priceLabel}.\n\nWould Friday afternoon work for a tour?`;
  }

  return `Agent plan completed.\n\n1. Understood goal: ${message}\n2. Searched listings and selected ${best?.name} as the top match.\n3. Qualified lead: budget and intent look strong, viewing requested this week.\n4. Created mock CRM lead with interest in ${best?.name}.\n5. Checked mock calendar: Friday 2:30 PM is open.\n6. Scheduled mock viewing for Friday at 2:30 PM.\n7. Drafted follow-up: "Thanks for your interest. You are confirmed for a Friday viewing at ${best?.name}. Please bring ID and any questions about lease terms."`;
}

function systemPrompt(mode: ChatMode) {
  const propertyJson = JSON.stringify(properties, null, 2);
  const faq = faqKnowledge.join("\n");

  if (mode === "chatbot") {
    return `You are a concise real estate FAQ chatbot. Answer only from this FAQ and property data. If a question requires judgment, financing, legal advice, or negotiation, say "Escalate to human agent."\n\nFAQ:\n${faq}\n\nProperties:\n${propertyJson}`;
  }

  if (mode === "assistant") {
    return `You are a consultative AI property assistant. Use the mock listing data to recommend properties, compare listings, summarize conversations, and draft follow-up emails. Keep answers concise and practical.\n\nProperties:\n${propertyJson}`;
  }

  return `You are an AI agent demo for a property business. Simulate workflow execution without calling real tools. Cover goal understanding, property search, lead qualification, mock CRM creation, mock calendar check, viewing schedule, and follow-up message.\n\nProperties:\n${propertyJson}`;
}

export async function POST(request: Request) {
  const body = (await request.json()) as RequestBody;
  const requestedMode = body.mode ?? "chatbot";
  const mode: ChatMode = ["chatbot", "assistant", "agent"].includes(requestedMode)
    ? requestedMode
    : "chatbot";
  const message = body.message?.trim() ?? "";

  if (!message) {
    return NextResponse.json({ response: "Please enter a message to start the demo." });
  }

  const configuredFaq = mode === "chatbot" ? findFaq(message) : undefined;
  if (configuredFaq && !/available|availability|stock|listing|property|unit/i.test(message)) {
    return NextResponse.json({ response: configuredFaq.answer, source: "faq" });
  }

  if (!process.env.ANTHROPIC_API_KEY) {
    return NextResponse.json({ response: fallbackResponse(mode, message), source: "mock" });
  }

  try {
    const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
    const result = await anthropic.messages.create({
      model: process.env.ANTHROPIC_MODEL ?? "claude-3-5-haiku-latest",
      max_tokens: maxTokensByMode[mode],
      system: systemPrompt(mode),
      messages: [{ role: "user", content: message }]
    });

    const text = result.content
      .map((block) => (block.type === "text" ? block.text : ""))
      .join("\n")
      .trim();

    return NextResponse.json({ response: text || fallbackResponse(mode, message), source: "claude" });
  } catch {
    return NextResponse.json({ response: fallbackResponse(mode, message), source: "mock" });
  }
}
