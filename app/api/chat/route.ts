import Anthropic from "@anthropic-ai/sdk";
import { NextResponse } from "next/server";
import { faqKnowledge, faqs, investmentStrategies } from "@/lib/mock-data";

type ChatMode = "chatbot" | "assistant" | "agent";

type RequestBody = {
  mode?: ChatMode;
  message?: string;
};

const maxTokensByMode: Record<ChatMode, number> = {
  chatbot: 220,
  assistant: 440,
  agent: 580
};

function parseCommitmentToUsd(rawAmount: string, rawUnit?: string) {
  const amount = Number(rawAmount.replace(/,/g, ""));
  const unit = rawUnit?.toLowerCase();

  if (!Number.isFinite(amount)) return Number.POSITIVE_INFINITY;
  if (unit && ["m", "mm", "million"].includes(unit)) return amount * 1_000_000;
  if (unit && ["k", "thousand"].includes(unit)) return amount * 1_000;

  return amount;
}

function findMatches(message: string) {
  const lower = message.toLowerCase();
  const commitmentMatch = lower.match(
    /(?:minimum|commitment|ticket|allocate|allocation|budget)\s*\$?\s*([0-9,]+)\s*(k|m|mm|million|thousand)?/i
  );
  const commitment = commitmentMatch
    ? parseCommitmentToUsd(commitmentMatch[1], commitmentMatch[2])
    : Number.POSITIVE_INFINITY;

  return investmentStrategies.filter((strategy) => {
    const wantsCredit = /credit|income|yield|debt|secured/i.test(lower);
    const wantsGrowth = /growth|equity|technology|consumer|healthcare/i.test(lower);
    const wantsSecondaries = /secondary|secondaries|shorter duration|mature/i.test(lower);
    const wantsRealAssets = /real asset|infrastructure|logistics|co-invest|coinvest/i.test(lower);
    const wantsInstitutional = /institution|institutional|family office|hnw|accredited|qualified/i.test(lower);

    return (
      strategy.available &&
      strategy.minimumCommitment <= commitment &&
      (!wantsCredit || strategy.type === "Private Credit") &&
      (!wantsGrowth || strategy.type === "Growth Equity") &&
      (!wantsSecondaries || strategy.type === "Secondaries") &&
      (!wantsRealAssets || strategy.type === "Real Assets") &&
      (!wantsInstitutional || /investor|family office|institutional|qualified/i.test(strategy.targetProfile))
    );
  });
}

function findFaq(message: string) {
  const lower = message.toLowerCase();
  return faqs.find((faq) => faq.keywords.some((keyword) => lower.includes(keyword.toLowerCase())));
}

function fallbackResponse(mode: ChatMode, message: string) {
  const matches = findMatches(message);
  const best = matches[0] ?? investmentStrategies.find((strategy) => strategy.available);

  if (mode === "chatbot") {
    const faq = findFaq(message);

    if (faq && !/strategy|fund|available|offering|minimum|commitment/i.test(message)) {
      return faq.answer;
    }

    if (matches.length > 0 || /strategy|fund|available|offering|minimum|commitment/i.test(message)) {
      const strategies = (matches.length > 0 ? matches : investmentStrategies.filter((strategy) => strategy.available))
        .slice(0, 3)
        .map(
          (strategy) =>
            `${strategy.name} (${strategy.type}) - minimum ${strategy.minimumCommitmentLabel}. ${strategy.summary}`
        )
        .join("\n");

      return `Here are relevant approved mock strategies:\n${strategies}\n\nFor investor qualification, please collect investor type, jurisdiction, approximate allocation size, investment objective, and preferred meeting time. Compliance-sensitive questions should be escalated to a human reviewer.`;
    }

    return "I can answer approved investor FAQs, summarize mock strategies, collect preliminary qualification details, and route compliance-sensitive questions to a human reviewer.";
  }

  if (mode === "assistant") {
    const comparison = matches
      .slice(0, 3)
      .map(
        (strategy) =>
          `- ${strategy.name}: ${strategy.type}, minimum ${strategy.minimumCommitmentLabel}, ${strategy.focus}. ${strategy.summary}`
      )
      .join("\n");

    return `Based on the investor context, I would start with ${best?.name}. It appears most relevant based on the stated interest, but this is not investment advice and should be reviewed by investor relations/compliance.\n\n${comparison || "I did not find an exact match, but Private Credit Income Strategy is a useful mock example for income-oriented investors."}\n\nDraft follow-up:\nSubject: Follow-up on your investment inquiry\n\nDear investor,\n\nThank you for your interest. Based on our initial discussion, we can share approved high-level materials and arrange a call with investor relations to understand your objectives, investor profile, jurisdiction, and suitability requirements.\n\nPlease let us know a convenient time for a short introductory call.`;
  }

  return `Agent workflow completed.\n\n1. Understood investor request: ${message}\n2. Searched approved strategy and FAQ knowledge base.\n3. Pre-qualified investor profile: investor type, allocation size, objective, and jurisdiction should be confirmed.\n4. Created mock CRM investor record with interest in ${best?.name}.\n5. Prepared meeting request for investor relations review.\n6. Flagged compliance guardrails: no personalized advice, return promises, tax advice, or suitability decision.\n7. Drafted follow-up: "Thank you for your inquiry. We can arrange an introductory call with investor relations and share approved materials after permission review."`;
}

function systemPrompt(mode: ChatMode) {
  const strategyJson = JSON.stringify(investmentStrategies, null, 2);
  const faq = faqKnowledge.join("\n");

  if (mode === "chatbot") {
    return `You are a concise investor communication assistant for a private investment and asset management firm. Answer only from this FAQ and approved strategy data. Do not provide personalized investment advice, return guarantees, legal advice, tax advice, or suitability decisions. Escalate compliance-sensitive questions to a human reviewer.\n\nFAQ:\n${faq}\n\nApproved strategy data:\n${strategyJson}`;
  }

  if (mode === "assistant") {
    return `You are an AI investor relations assistant. Use the mock strategy data to answer investor inquiries, compare strategies at a high level, summarize conversation context, and draft professional follow-up emails. Be careful, compliant, and avoid personalized investment advice.\n\nApproved strategy data:\n${strategyJson}`;
  }

  return `You are an AI operations agent demo for investor relations. Simulate workflow execution only. Cover request understanding, approved knowledge search, investor pre-qualification, mock CRM record creation, meeting request preparation, compliance guardrails, and follow-up drafting. Do not imply real transactions or advice.\n\nApproved strategy data:\n${strategyJson}`;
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
  if (configuredFaq && !/strategy|fund|available|offering|minimum|commitment/i.test(message)) {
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
