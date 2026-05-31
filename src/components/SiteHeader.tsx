import { Link } from "@tanstack/react-router";
import { Search, Menu, Home } from "lucide-react";
import { useState } from "react";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 bg-background/95 backdrop-blur border-b border-border">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center gap-3">
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <span className="grid place-items-center w-8 h-8 rounded-full bg-primary text-primary-foreground">
            <Home className="w-4 h-4" />
          </span>
          <span className="font-extrabold tracking-tight text-[17px]">staylonger</span>
        </Link>

        <Link
          to="/"
          className="flex-1 ml-2 flex items-center gap-3 h-12 px-4 rounded-full border border-border shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-card)] transition"
        >
          <Search className="w-4 h-4 text-foreground" />
          <div className="flex flex-col leading-tight">
            <span className="text-[13px] font-semibold">Start your search</span>
            <span className="text-[11px] text-muted-foreground hidden sm:block">
              City · Neighborhood · Landmark
            </span>
          </div>
        </Link>

        <button
          aria-label="Menu"
          onClick={() => setOpen((v) => !v)}
          className="grid place-items-center w-11 h-11 rounded-full border border-border hover:shadow-[var(--shadow-soft)]"
        >
          <Menu className="w-5 h-5" />
        </button>
      </div>
      {open && (
        <div className="absolute right-4 top-16 mt-2 w-56 rounded-2xl border border-border bg-card shadow-[var(--shadow-card)] py-2 text-sm">
          <Link to="/" className="block px-4 py-2 hover:bg-secondary">Explore</Link>
          <a href="#categories" className="block px-4 py-2 hover:bg-secondary">Categories</a>
          <a href="https://wa.me/919876543210" className="block px-4 py-2 hover:bg-secondary">Contact on WhatsApp</a>
        </div>
      )}
    </header>
  );
}