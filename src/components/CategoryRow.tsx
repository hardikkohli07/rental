import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { Property } from "@/lib/properties";
import { PropertyCard } from "./PropertyCard";

export function CategoryRow({
  title,
  properties,
}: {
  title: string;
  properties: Property[];
}) {
  if (properties.length === 0) return null;
  return (
    <section className="mt-10 first:mt-6">
      <div className="flex items-center justify-between mb-3 px-4 sm:px-6">
        <h2 className="text-[20px] sm:text-[22px] font-bold tracking-tight">
          {title}
        </h2>
        <Link to="/" className="text-foreground" aria-label="See all">
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
      <div className="flex gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory px-4 sm:px-6 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-6 sm:overflow-visible">
        {properties.map((p) => (
          <PropertyCard key={p.slug} property={p} />
        ))}
      </div>
    </section>
  );
}