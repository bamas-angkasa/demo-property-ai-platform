import Link from "next/link";
import { Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold text-slate-950">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
            <Building2 className="h-4 w-4" />
          </span>
          Investor<span className="text-blue-600">AI</span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
          <Link href="/#features" className="hover:text-blue-600">Features</Link>
          <Link href="/demo" className="hover:text-blue-600">Demo</Link>
          <Link href="/admin" className="hover:text-blue-600">Admin</Link>
        </nav>
        <Button asChild size="sm">
          <Link href="/demo">Get Started</Link>
        </Button>
      </div>
    </header>
  );
}
