import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { MobileTabBar } from "@/components/MobileTabBar";
import { CategoryRow } from "@/components/CategoryRow";
import { PROPERTIES, CATEGORIES } from "@/lib/properties";
import { Search } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "staylonger — Premium long-term rentals in Dehradun" },
      {
        name: "description",
        content:
          "Browse monthly, annual and corporate rentals — fully furnished homes, serviced apartments and student housing. Contact the host on WhatsApp.",
      },
      { property: "og:title", content: "staylonger — Premium long-term rentals" },
      {
        property: "og:description",
        content:
          "Monthly, annual and corporate rentals. Fully furnished homes, premium apartments and student housing.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  const byCategory = (key: string) =>
    PROPERTIES.filter((p) => p.category.includes(key));
  return (
    <div className="min-h-screen bg-background pb-24 sm:pb-12">
      <SiteHeader />

      {/* Hero search (mobile prominent) */}
      <section className="px-4 sm:px-6 pt-4 sm:pt-8">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-center gap-3 h-14 px-5 rounded-full border border-border shadow-[var(--shadow-card)] bg-card">
            <Search className="w-5 h-5" />
            <input
              placeholder="City, neighborhood, landmark or property name"
              className="flex-1 bg-transparent outline-none text-[14px] placeholder:text-muted-foreground"
            />
            <button className="hidden sm:inline-flex h-10 px-5 rounded-full bg-primary text-primary-foreground text-sm font-semibold">
              Search
            </button>
          </div>

          {/* Category pills */}
          <div id="categories" className="mt-6 flex gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0">
            {CATEGORIES.map((c, i) => (
              <a
                key={c.key}
                href={`#cat-${c.key}`}
                className={`shrink-0 px-4 h-10 rounded-full text-[13px] font-semibold inline-flex items-center border ${
                  i === 0 ? "bg-foreground text-background border-foreground" : "bg-card text-foreground border-border"
                }`}
              >
                {c.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl">
        {CATEGORIES.map((c) => (
          <div id={`cat-${c.key}`} key={c.key}>
            <CategoryRow title={c.title} properties={byCategory(c.key)} />
          </div>
        ))}

        <footer className="mt-16 px-4 sm:px-6 py-10 border-t border-border text-sm text-muted-foreground">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <p>© {new Date().getFullYear()} staylonger · Premium long-term rentals</p>
            <p>Dehradun · Mussoorie · Uttarakhand</p>
          </div>
        </footer>
      </div>

      <MobileTabBar />
    </div>
  );
}
