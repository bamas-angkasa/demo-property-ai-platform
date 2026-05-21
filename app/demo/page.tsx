import { DemoConsole } from "@/components/demo-console";
import { SiteHeader } from "@/components/site-header";
import { Badge } from "@/components/ui/badge";

export default function DemoPage() {
  return (
    <main>
      <SiteHeader />
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-3xl">
          <Badge>Interactive client demo</Badge>
          <h1 className="mt-4 text-4xl font-bold text-slate-950 sm:text-5xl">AI property automation demos</h1>
          <p className="mt-4 text-lg leading-8 text-slate-600">
            Switch between the chatbot, assistant, and agent to demonstrate increasing levels of intelligence and
            workflow ownership.
          </p>
        </div>
        <DemoConsole />
      </section>
    </main>
  );
}
