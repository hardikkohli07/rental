import { Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import type { Property } from "@/lib/properties";
import { formatINR } from "@/lib/properties";

export function PropertyCard({ property }: { property: Property }) {
  return (
    <Link
      to="/property/$slug"
      params={{ slug: property.slug }}
      className="group block min-w-[78%] sm:min-w-0 snap-start"
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-secondary">
        <img
          src={property.cover}
          alt={property.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        {property.badge && (
          <span className="absolute top-3 left-3 bg-card/95 backdrop-blur text-[12px] font-semibold px-3 py-1 rounded-full shadow-[var(--shadow-soft)]">
            {property.badge}
          </span>
        )}
        <button
          aria-label="Save"
          onClick={(e) => e.preventDefault()}
          className="absolute top-3 right-3 grid place-items-center w-9 h-9 rounded-full bg-card/90 backdrop-blur hover:bg-card"
        >
          <Heart className="w-4 h-4" />
        </button>
      </div>
      <div className="mt-3 px-0.5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-[15px] leading-tight line-clamp-1">
            {property.name}
          </h3>
        </div>
        <p className="text-[13px] text-muted-foreground line-clamp-1">
          {property.type} · {property.area}, {property.city}
        </p>
        <p className="text-[13px] text-muted-foreground line-clamp-1">
          {property.shortDescription}
        </p>
        <p className="mt-1 text-[14px]">
          <span className="font-semibold">{formatINR(property.monthlyRent)}</span>
          <span className="text-muted-foreground"> / month</span>
        </p>
      </div>
    </Link>
  );
}