# Investor AI Operations Platform

A Next.js 15 POC that demonstrates three AI system levels for a private investment, asset management, or investor relations business:

- **Investor FAQ Assistant:** Approved answers for firm overview, strategies, eligibility, document requests, meetings, and compliance boundaries.
- **Investor Relations Copilot:** Strategy comparison, investor context summary, and professional follow-up drafts.
- **Controlled Workflow Agent:** Simulated investor qualification, mock CRM creation, meeting request preparation, compliance guardrails, and action logs.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Local shadcn-style UI primitives
- Anthropic Claude API
- Mock strategy data in `data-property.json`
- Mock investor FAQ data in `data-faq.json`

## Pages

- `/` positioning page
- `/demo` interactive FAQ, copilot, and workflow demos
- `/admin` mock dashboard for investor inquiries, conversations, meetings, and AI action logs

## Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

The app works without an API key by returning mock AI responses. To use Claude, set:

```bash
ANTHROPIC_API_KEY=your_key_here
ANTHROPIC_MODEL=claude-3-5-haiku-latest
```

## Demo Flow

1. Open `/demo` and start with **Investor FAQ Demo**:
   `What investment strategies are available?`
2. Switch to **AI Assistant Demo**:
   `Can you compare the private credit and secondaries strategies for a family office?`
3. Switch to **AI Workflow Demo**:
   `Pre-qualify a family office investor, create a mock CRM record, and prepare a meeting request.`

## Notes

The CRM, data room, email, calendar, reporting, and compliance systems are mocked for the POC. The API route at `app/api/chat/route.ts` is intentionally small and can be extended later with real tools, permissioning, audit logs, retrieval, auth, and production observability.

To edit demo strategy data, update `data-property.json`. To edit investor FAQ answers, update `data-faq.json`.
