import { Link } from "@tanstack/react-router";
import { Search, Heart, MessageCircle } from "lucide-react";

export function MobileTabBar({ whatsappHref }: { whatsappHref?: string }) {
  return (
    <nav className="sm:hidden fixed bottom-0 inset-x-0 z-30 bg-card/95 backdrop-blur border-t border-border">
      <div className="grid grid-cols-3 h-16 text-[11px]">
        <Link to="/" className="flex flex-col items-center justify-center gap-1 text-primary">
          <Search className="w-5 h-5" />
          <span className="font-semibold">Explore</span>
        </Link>
        <button className="flex flex-col items-center justify-center gap-1 text-muted-foreground">
          <Heart className="w-5 h-5" />
          <span>Saved</span>
        </button>
        <a
          href={whatsappHref ?? "https://wa.me/919876543210"}
          target="_blank"
          rel="noreferrer"
          className="flex flex-col items-center justify-center gap-1 text-muted-foreground"
        >
          <MessageCircle className="w-5 h-5" />
          <span>Contact</span>
        </a>
      </div>
    </nav>
  );
}