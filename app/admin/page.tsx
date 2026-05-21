import {
  Bot,
  CalendarDays,
  Download,
  Filter,
  MessageSquareText,
  Settings,
  UsersRound
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { actionLogs, appointments, conversations, leads } from "@/lib/mock-data";

function statusTone(status: string) {
  if (status === "Qualified") return "green";
  if (status === "Followed up") return "amber";
  return "cyan";
}

export default function AdminPage() {
  return (
    <main>
      <SiteHeader />
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
          <div>
            <Badge>Enterprise admin</Badge>
            <h1 className="mt-4 text-4xl font-bold text-white sm:text-5xl">Operational Overview</h1>
            <p className="mt-3 text-lg text-slate-300">Real-time management of your AI-driven property ecosystem.</p>
          </div>
          <div className="flex gap-3">
            <Button variant="secondary">
              <Filter className="h-4 w-4" />
              Filter
            </Button>
            <Button>
              <Download className="h-4 w-4" />
              Export Reports
            </Button>
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,1.55fr)_minmax(320px,0.75fr)]">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <UsersRound className="h-5 w-5 text-neon-cyan" />
                Active Leads
              </CardTitle>
              <Badge>24 new today</Badge>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[720px] text-left">
                  <thead className="bg-slate-900/70 font-mono text-xs uppercase tracking-widest text-slate-300">
                    <tr>
                      <th className="px-6 py-4">Lead name</th>
                      <th className="px-6 py-4">Contact</th>
                      <th className="px-6 py-4">Property interest</th>
                      <th className="px-6 py-4">Budget</th>
                      <th className="px-6 py-4">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leads.map((lead) => (
                      <tr key={lead.contact} className="border-t border-slate-800">
                        <td className="px-6 py-5">
                          <div className="flex items-center gap-3">
                            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-cyan-400/40 bg-cyan-400/15 text-sm font-semibold text-cyan-200">
                              {lead.initials}
                            </span>
                            <span className="font-semibold text-slate-100">{lead.name}</span>
                          </div>
                        </td>
                        <td className="px-6 py-5 text-slate-300">{lead.contact}</td>
                        <td className="px-6 py-5 text-slate-300">{lead.interest}</td>
                        <td className="px-6 py-5 text-slate-300">{lead.budget}</td>
                        <td className="px-6 py-5">
                          <Badge tone={statusTone(lead.status) as "cyan" | "green" | "amber"}>{lead.status}</Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CalendarDays className="h-5 w-5 text-neon-cyan" />
                Upcoming Viewings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              {appointments.map((appointment, index) => (
                <div key={appointment.title} className="relative border-l border-slate-700 pl-6">
                  <span className="absolute -left-1.5 top-1 h-3 w-3 rounded-full bg-neon-cyan shadow-glow" />
                  <p className="font-mono text-xs uppercase tracking-widest text-neon-cyan">
                    {index === 0 ? "Today" : appointment.time}
                  </p>
                  <h3 className="mt-2 font-semibold text-white">{appointment.title}</h3>
                  <p className="text-sm text-slate-400">With: {appointment.person}</p>
                </div>
              ))}
              <Button variant="secondary" className="w-full">Schedule New Appointment</Button>
            </CardContent>
          </Card>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <Card className="cyan-top">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bot className="h-5 w-5 text-neon-cyan" />
                Autonomous Agent Logs
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              {actionLogs.map((log) => {
                const Icon = log.icon;
                return (
                  <div key={`${log.actor}-${log.time}`} className="flex gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-cyan-400/30 bg-cyan-400/10 text-neon-cyan">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-semibold text-white">
                        {log.actor} <span className="ml-2 font-mono text-xs font-normal text-slate-500">{log.time}</span>
                      </p>
                      <p className="mt-1 text-slate-300">{log.action}</p>
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <MessageSquareText className="h-5 w-5 text-slate-300" />
                Conversational Insights
              </CardTitle>
              <Badge>View all</Badge>
            </CardHeader>
            <CardContent className="space-y-4">
              {conversations.map((conversation) => (
                <div key={conversation.title} className="rounded-xl border border-slate-800 bg-slate-950/40 p-4">
                  <div className="flex justify-between gap-3">
                    <h3 className="font-semibold text-white">{conversation.title}</h3>
                    <span className="text-xs text-slate-500">{conversation.time}</span>
                  </div>
                  <p className="mt-3 text-sm italic leading-6 text-slate-300">"{conversation.summary}"</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {conversation.tags.map((tag) => (
                      <Badge key={tag} tone={tag === "Human needed" ? "rose" : "slate"}>{tag}</Badge>
                    ))}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="mt-12 flex items-center justify-between border-t border-slate-800 pt-8 text-sm text-slate-400">
          <p>
            <span className="font-bold text-white">Prop<span className="text-neon-cyan">AI</span></span> Technologies
          </p>
          <p className="flex items-center gap-2">
            <Settings className="h-4 w-4" />
            Mock admin data only
          </p>
        </div>
      </section>
    </main>
  );
}
