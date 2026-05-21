"use client";

import { FormEvent, useMemo, useState } from "react";
import {
  Bot,
  BrainCircuit,
  CalendarClock,
  CheckCircle2,
  Loader2,
  MessageSquare,
  Play,
  Send,
  Sparkles
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { agentSteps, faqs, properties } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

type Mode = "chatbot" | "assistant" | "agent";
type Message = { role: "user" | "ai"; content: string };
type StepState = "pending" | "running" | "completed";

const tabs: Array<{ id: Mode; label: string; icon: typeof Bot; prompt: string }> = [
  {
    id: "chatbot",
    label: "Chatbot Demo",
    icon: MessageSquare,
    prompt: "Do you have available apartments in SCBD?"
  },
  {
    id: "assistant",
    label: "AI Assistant Demo",
    icon: BrainCircuit,
    prompt: "Can you recommend a 2-bedroom apartment for rent in SCBD with gym and pet friendly policy?"
  },
  {
    id: "agent",
    label: "AI Agent Demo",
    icon: Bot,
    prompt: "Find the best matching Jakarta property, qualify me as a lead, and schedule a viewing this Friday."
  }
];

const intro: Record<Mode, Message[]> = {
  chatbot: [
    {
      role: "ai",
      content: "Hi. I can answer property FAQs, availability, office hours, viewing steps, and capture basic lead details."
    }
  ],
  assistant: [
    {
      role: "ai",
      content: "Tell me your budget, location, bedrooms, and must-have amenities. I can recommend, compare, summarize, and draft follow-up."
    }
  ],
  agent: [
    {
      role: "ai",
      content: "Give me an outcome. I will simulate the full lead workflow from search to CRM update, viewing schedule, and follow-up."
    }
  ]
};

export function DemoConsole() {
  const [mode, setMode] = useState<Mode>("chatbot");
  const [messages, setMessages] = useState<Record<Mode, Message[]>>(intro);
  const [input, setInput] = useState(tabs[0].prompt);
  const [loading, setLoading] = useState(false);
  const [stepStates, setStepStates] = useState<Record<string, StepState>>(
    Object.fromEntries(agentSteps.map((step) => [step.id, "pending"]))
  );
  const [logs, setLogs] = useState<string[]>([]);

  const activeTab = useMemo(() => tabs.find((tab) => tab.id === mode)!, [mode]);
  const ActiveIcon = activeTab.icon;

  function changeMode(nextMode: Mode) {
    setMode(nextMode);
    setInput(tabs.find((tab) => tab.id === nextMode)?.prompt ?? "");
  }

  async function runAgentAnimation() {
    setLogs([]);
    setStepStates(Object.fromEntries(agentSteps.map((step) => [step.id, "pending"])));

    for (const step of agentSteps) {
      setStepStates((current) => ({ ...current, [step.id]: "running" }));
      setLogs((current) => [`${step.label} started`, ...current]);
      await new Promise((resolve) => setTimeout(resolve, 420));
      setStepStates((current) => ({ ...current, [step.id]: "completed" }));
      setLogs((current) => [`${step.label} completed`, ...current]);
    }
  }

  async function submit(event?: FormEvent<HTMLFormElement>) {
    event?.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || loading) return;

    setMessages((current) => ({
      ...current,
      [mode]: [...current[mode], { role: "user", content: trimmed }]
    }));
    setInput("");
    setLoading(true);

    if (mode === "agent") {
      void runAgentAnimation();
    }

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode, message: trimmed })
      });
      const data = (await response.json()) as { response: string };
      setMessages((current) => ({
        ...current,
        [mode]: [...current[mode], { role: "ai", content: data.response }]
      }));
    } catch {
      setMessages((current) => ({
        ...current,
        [mode]: [...current[mode], { role: "ai", content: "The demo API could not be reached. Please try again." }]
      }));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
      <Card className="cyan-top overflow-hidden">
        <CardHeader className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => changeMode(tab.id)}
                  className={cn(
                    "flex items-center gap-2 rounded-lg border px-3 py-2 text-sm font-semibold transition",
                    mode === tab.id
                      ? "border-neon-cyan bg-cyan-400/15 text-neon-cyan shadow-glow"
                      : "border-slate-700 bg-slate-900/40 text-slate-300 hover:border-cyan-400/60"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>
          <div>
            <Badge>{mode}</Badge>
            <CardTitle className="mt-3 flex items-center gap-2">
              <ActiveIcon className="h-5 w-5 text-neon-cyan" />
              {activeTab.label}
            </CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="min-h-[440px] space-y-4 rounded-xl border border-slate-800 bg-obsidian-950/45 p-4">
            {messages[mode].map((message, index) => (
              <div
                key={`${message.role}-${index}`}
                className={cn("flex", message.role === "user" ? "justify-end" : "justify-start")}
              >
                <div
                  className={cn(
                    "max-w-[86%] whitespace-pre-line rounded-2xl px-4 py-3 text-sm leading-6",
                    message.role === "user"
                      ? "bg-neon-cyan text-slate-950"
                      : "border border-slate-700 bg-slate-900/75 text-slate-100"
                  )}
                >
                  {message.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex items-center gap-2 text-sm text-cyan-200">
                <Loader2 className="h-4 w-4 animate-spin" />
                Thinking through the property data...
              </div>
            )}
          </div>
          <form onSubmit={submit} className="flex flex-col gap-3 sm:flex-row">
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              className="min-h-12 flex-1 rounded-lg border border-slate-700 bg-slate-950/60 px-4 text-sm text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-neon-cyan focus:shadow-glow"
              placeholder="Ask the demo..."
            />
            <Button type="submit" className="min-h-12">
              <Send className="h-4 w-4" />
              Send
            </Button>
          </form>
          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  changeMode(tab.id);
                  setInput(tab.prompt);
                }}
                className="rounded-full border border-slate-700 px-3 py-1.5 text-xs text-slate-300 hover:border-neon-cyan hover:text-neon-cyan"
              >
                {tab.prompt}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      <aside className="space-y-6">
        <Card className="cyan-top">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Sparkles className="h-5 w-5 text-neon-cyan" />
              Demo Context
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {properties.slice(0, 3).map((property) => (
              <div key={property.id} className="rounded-xl border border-slate-800 bg-slate-950/40 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold text-slate-50">{property.name}</p>
                    <p className="mt-1 text-sm text-slate-400">
                      {property.priceLabel} | {property.bedrooms ?? "N/A"}BR | {property.location}
                    </p>
                  </div>
                  <Badge tone={property.available ? "green" : "rose"}>
                    {property.available ? "Available" : "Waitlist"}
                  </Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <MessageSquare className="h-5 w-5 text-neon-cyan" />
              FAQ Quick Ask
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {faqs.slice(0, 5).map((faq) => (
              <button
                key={faq.id}
                onClick={() => {
                  changeMode("chatbot");
                  setInput(faq.question);
                }}
                className="w-full rounded-lg border border-slate-800 bg-slate-950/40 px-3 py-2 text-left text-sm text-slate-300 transition hover:border-neon-cyan hover:text-neon-cyan"
              >
                {faq.question}
              </button>
            ))}
          </CardContent>
        </Card>

        <Card className="cyan-top">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <CalendarClock className="h-5 w-5 text-neon-cyan" />
              Agent Workflow
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {agentSteps.map((step) => {
              const Icon = step.icon;
              const state = stepStates[step.id];
              return (
                <div key={step.id} className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-950/40 p-3">
                  <span
                    className={cn(
                      "flex h-9 w-9 items-center justify-center rounded-lg border",
                      state === "completed" && "border-emerald-400/40 bg-emerald-400/15 text-emerald-200",
                      state === "running" && "border-cyan-400/50 bg-cyan-400/15 text-cyan-200",
                      state === "pending" && "border-slate-700 bg-slate-900 text-slate-400"
                    )}
                  >
                    {state === "completed" ? <CheckCircle2 className="h-4 w-4" /> : <Icon className="h-4 w-4" />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-slate-100">{step.label}</p>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">{state}</p>
                  </div>
                </div>
              );
            })}
            <Button variant="secondary" className="w-full" onClick={() => submit()}>
              <Play className="h-4 w-4" />
              Run Current Goal
            </Button>
            {logs.length > 0 && (
              <div className="space-y-2 border-t border-slate-800 pt-3">
                {logs.slice(0, 4).map((log, index) => (
                  <p key={`${log}-${index}`} className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    {log}
                  </p>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </aside>
    </div>
  );
}
