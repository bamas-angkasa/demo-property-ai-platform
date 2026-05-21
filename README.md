# Property AI Demo Platform

A Next.js 15 POC that demonstrates three AI system levels for a real estate/property business:

- **Chatbot:** FAQs, availability, office hours, viewing process, required documents, and basic lead capture.
- **AI Assistant:** Recommendations, listing comparison, conversation summary, and follow-up drafts.
- **AI Agent:** Simulated workflow for lead qualification, mock CRM creation, mock viewing schedule, and follow-up.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Local shadcn-style UI primitives
- Anthropic Claude API
- Mock property data in `data-property.json`
- Mock FAQ data in `data-faq.json`

## Pages

- `/` landing page
- `/demo` interactive chatbot, assistant, and agent demos
- `/admin` mock dashboard for leads, conversations, appointments, and AI action logs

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

1. Open `/demo` and start with **Chatbot Demo**:
   `Do you have available apartments in SCBD?`
2. Switch to **AI Assistant Demo**:
   `Can you recommend a 2-bedroom apartment for rent in SCBD with gym and pet friendly policy?`
3. Switch to **AI Agent Demo**:
   `Find the best matching Jakarta property, qualify me as a lead, and schedule a viewing this Friday.`

## Notes

The CRM, SMS, calendar, and database integrations are mocked for the POC. The API route at `app/api/chat/route.ts` is intentionally small and can be extended later with real tools, persistence, auth, and production observability.

To edit demo inventory, update `data-property.json`. To edit chatbot FAQ answers, update `data-faq.json`.
