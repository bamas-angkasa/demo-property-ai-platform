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
import { agentSteps, faqs, investmentStrategies } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

type Mode = "chatbot" | "assistant" | "agent";
type Message = { role: "user" | "ai"; content: string };
type StepState = "pending" | "running" | "completed";

const tabs: Array<{ id: Mode; label: string; icon: typeof Bot; prompt: string }> = [
  {
    id: "chatbot",
    label: "Investor FAQ Demo",
    icon: MessageSquare,
    prompt: "What investment strategies are available?"
  },
  {
    id: "assistant",
    label: "AI Assistant Demo",
    icon: BrainCircuit,
    prompt: "Can you compare the private credit and secondaries strategies for a family office?"
  },
  {
    id: "agent",
    label: "AI Workflow Demo",
    icon: Bot,
    prompt: "Pre-qualify a family office investor, create a mock CRM record, and prepare a meeting request."
  }
];

const intro: Record<Mode, Message[]> = {
  chatbot: [
    {
      role: "ai",
      content: "Hi. I can answer approved investor FAQs, explain high-level strategy information, and route sensitive questions for human review."
    }
  ],
  assistant: [
    {
      role: "ai",
      content: "Share the investor type, objective, allocation range, and topic. I can compare strategies, summarize context, and draft professional follow-up."
    }
  ],
  agent: [
    {
      role: "ai",
      content: "Give me an investor operations goal. I will simulate qualification, CRM update, meeting request, compliance checks, and follow-up."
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
      <Card className="overflow-hidden">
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
                      ? "border-blue-600 bg-blue-50 text-blue-700"
                      : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50"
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
              <ActiveIcon className="h-5 w-5 text-blue-600" />
              {activeTab.label}
            </CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="min-h-[480px] space-y-5 rounded-2xl bg-slate-50 p-5">
            {messages[mode].map((message, index) => (
              <div
                key={`${message.role}-${index}`}
                className={cn("flex", message.role === "user" ? "justify-end" : "justify-start")}
              >
                <div
                  className={cn(
                    "max-w-[86%] whitespace-pre-line rounded-2xl px-4 py-3 text-sm leading-6",
                    message.role === "user"
                      ? "bg-blue-600 text-white shadow-sm"
                      : "bg-white text-slate-800 shadow-sm ring-1 ring-slate-200"
                  )}
                >
                  {message.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex items-center gap-2 text-sm text-blue-600">
                <Loader2 className="h-4 w-4 animate-spin" />
                Reviewing approved investor materials...
              </div>
            )}
          </div>
          <form onSubmit={submit} className="flex flex-col gap-3 sm:flex-row">
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              className="min-h-12 flex-1 rounded-lg border border-slate-200 bg-white px-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-4 focus:ring-blue-100"
              placeholder="Ask about strategies, eligibility, documents, or investor workflows..."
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
                className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-600 hover:border-blue-600 hover:text-blue-600"
              >
                {tab.prompt}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      <aside className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Sparkles className="h-5 w-5 text-blue-600" />
              Strategy Context
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {investmentStrategies.slice(0, 3).map((strategy) => (
              <div key={strategy.id} className="rounded-xl bg-slate-50 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold text-slate-950">{strategy.name}</p>
                    <p className="mt-1 text-sm text-slate-500">
                      {strategy.type} | Min. {strategy.minimumCommitmentLabel}
                    </p>
                  </div>
                  <Badge tone={strategy.available ? "green" : "rose"}>
                    {strategy.available ? "Open" : "Closed"}
                  </Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <MessageSquare className="h-5 w-5 text-blue-600" />
              Investor FAQ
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
                className="w-full rounded-lg bg-slate-50 px-3 py-2 text-left text-sm text-slate-600 transition hover:bg-blue-50 hover:text-blue-700"
              >
                {faq.question}
              </button>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <CalendarClock className="h-5 w-5 text-blue-600" />
              Workflow Simulation
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {agentSteps.map((step) => {
              const Icon = step.icon;
              const state = stepStates[step.id];
              return (
                <div key={step.id} className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">
                  <span
                    className={cn(
                      "flex h-9 w-9 items-center justify-center rounded-lg border",
                      state === "completed" && "border-emerald-200 bg-emerald-50 text-emerald-600",
                      state === "running" && "border-blue-200 bg-blue-50 text-blue-600",
                      state === "pending" && "border-slate-200 bg-white text-slate-400"
                    )}
                  >
                    {state === "completed" ? <CheckCircle2 className="h-4 w-4" /> : <Icon className="h-4 w-4" />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-slate-800">{step.label}</p>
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
              <div className="space-y-2 border-t border-slate-100 pt-3">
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
