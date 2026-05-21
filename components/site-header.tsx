import Link from "next/link";
import { Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-obsidian-950/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold text-white">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-400/15 text-neon-cyan">
            <Building2 className="h-4 w-4" />
          </span>
          Prop<span className="text-neon-cyan">AI</span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
          <Link href="/#features" className="hover:text-neon-cyan">Features</Link>
          <Link href="/demo" className="hover:text-neon-cyan">Demo</Link>
          <Link href="/admin" className="hover:text-neon-cyan">Admin</Link>
        </nav>
        <Button asChild size="sm">
          <Link href="/demo">Get Started</Link>
        </Button>
      </div>
    </header>
  );
}
