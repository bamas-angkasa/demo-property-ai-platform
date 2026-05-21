import Link from "next/link";
import {
  ArrowRight,
  Bot,
  BrainCircuit,
  CalendarCheck,
  CheckCircle2,
  DatabaseZap,
  MessagesSquare,
  ShieldCheck,
  Workflow
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const integrationHighlights = [
  { icon: MessagesSquare, text: "Chat UI and lead capture" },
  { icon: CalendarCheck, text: "Mock viewing schedule" },
  { icon: ShieldCheck, text: "Human escalation path" },
  { icon: DatabaseZap, text: "Extensible data layer" }
];

const features = [
  {
    icon: Bot,
    title: "AI Chatbot",
    body: "Instant FAQ answers, office hours, viewing requirements, availability checks, and basic lead capture."
  },
  {
    icon: BrainCircuit,
    title: "AI Assistant",
    body: "Consultative recommendations, listing comparisons, conversation summaries, and follow-up drafts."
  },
  {
    icon: Workflow,
    title: "AI Agent",
    body: "Simulated workflow execution for qualification, CRM lead creation, scheduling, and follow-up."
  }
];

export default function Home() {
  return (
    <main>
      <SiteHeader />
      <section className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
        <div>
          <Badge>Next-gen AI for real estate</Badge>
          <h1 className="mt-6 max-w-3xl text-5xl font-bold leading-[1.05] text-white sm:text-6xl">
            Property AI Demo Platform
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            A polished POC showing three levels of property automation: a fast FAQ chatbot, a consultative AI assistant,
            and an AI agent that simulates lead qualification, CRM actions, viewing schedules, and follow-ups.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/demo">
                Explore Demo
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link href="/admin">View Mock Admin</Link>
            </Button>
          </div>
          <div className="mt-10 grid max-w-2xl gap-3 sm:grid-cols-3">
            {["Claude-ready API", "Mock CRM flow", "Vercel deployable"].map((item) => (
              <div key={item} className="flex items-center gap-2 text-sm text-slate-300">
                <CheckCircle2 className="h-4 w-4 text-neon-cyan" />
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="glass-panel cyan-top rounded-2xl p-4 shadow-glow">
            <div className="rounded-xl border border-slate-800 bg-slate-950/65 p-5">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-neon-cyan">Live workflow preview</p>
                  <h2 className="mt-2 text-2xl font-semibold text-white">Friday viewing scheduled</h2>
                </div>
                <DatabaseZap className="h-8 w-8 text-neon-cyan" />
              </div>
              <div className="mt-6 space-y-4">
                {[
                  ["Search", "2 matches found under $3,000"],
                  ["Qualify", "Budget, timing, and intent confirmed"],
                  ["CRM", "Lead record created"],
                  ["Calendar", "Friday 2:30 PM held"]
                ].map(([label, text]) => (
                  <div key={label} className="flex items-center gap-4 rounded-xl border border-slate-800 bg-slate-900/60 p-4">
                    <span className="h-2.5 w-2.5 rounded-full bg-neon-cyan shadow-glow" />
                    <div>
                      <p className="font-mono text-xs uppercase tracking-widest text-slate-400">{label}</p>
                      <p className="mt-1 text-sm text-slate-100">{text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="border-y border-slate-800/70 bg-obsidian-900/70 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Badge>Three demo tiers</Badge>
            <h2 className="mt-4 text-3xl font-bold text-white">Show chatbot vs assistant vs agent clearly</h2>
            <p className="mt-4 text-slate-300">
              The client can see the difference between answering questions, providing staff-like assistance, and
              executing a complete workflow with mock integrations.
            </p>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <Card key={feature.title} className="cyan-top">
                  <CardContent className="p-6">
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-cyan-400/15 text-neon-cyan">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 text-xl font-semibold text-white">{feature.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-slate-300">{feature.body}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div className="glass-panel rounded-2xl p-6">
          <div
            className="aspect-[4/3] rounded-xl border border-slate-800 bg-cover bg-center"
            style={{
              backgroundImage:
                "linear-gradient(135deg, rgba(34,211,238,.18), rgba(15,23,42,.35)), url('https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1200&q=80')"
            }}
          />
        </div>
        <div className="flex flex-col justify-center">
          <Badge>POC positioning</Badge>
          <h2 className="mt-4 text-4xl font-bold text-white">Validate the flow before real integrations</h2>
          <p className="mt-5 text-lg leading-8 text-slate-300">
            The demo uses mock property data and mock actions today, then can evolve into real CRM, MLS, SMS, and
            calendar integrations once the concept is approved.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {integrationHighlights.map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-3 text-slate-200">
                <Icon className="h-5 w-5 text-neon-cyan" />
                {text}
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-800 py-10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-4 text-sm text-slate-400 sm:px-6 md:flex-row lg:px-8">
          <p>
            <span className="font-bold text-white">Prop<span className="text-neon-cyan">AI</span></span> Technologies
          </p>
          <p>POC for property AI automation, mock integrations, and client validation.</p>
        </div>
      </footer>
    </main>
  );
}
