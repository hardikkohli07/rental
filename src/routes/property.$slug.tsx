import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Share, Heart, MapPin, Star, BedDouble, Bath, Square, Sofa, Car, Building2, Compass, CalendarClock, MessageCircle, Check } from "lucide-react";
import { findProperty, formatINR, waLink, PROPERTIES, type Property } from "@/lib/properties";
import { ImageGallery } from "@/components/ImageGallery";
import { AmenityIcon } from "@/components/AmenityIcon";

export const Route = createFileRoute("/property/$slug")({
  loader: ({ params }) => {
    const property = findProperty(params.slug);
    if (!property) throw notFound();
    return { property };
  },
  head: ({ loaderData }) => {
    const p = loaderData?.property;
    if (!p) return { meta: [{ title: "Property — staylonger" }] };
    const title = `${p.name} — ${p.type} in ${p.area}, ${p.city}`;
    const description = `${p.shortDescription} ${formatINR(p.monthlyRent)} / month · ${p.leaseDuration}.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:image", content: p.cover },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:image", content: p.cover },
      ],
    };
  },
  component: PropertyPage,
  errorComponent: ({ error }) => (
    <div role="alert" className="p-8 text-center">Couldn't load this property: {error.message}</div>
  ),
  notFoundComponent: () => (
    <div className="p-12 text-center">
      <p className="text-lg font-semibold">Property not found</p>
      <Link to="/" className="text-primary underline mt-2 inline-block">Back to all rentals</Link>
    </div>
  ),
});

function PropertyPage() {
  const { property: p } = Route.useLoaderData() as { property: Property };

  const message = `Hello, I am interested in the property "${p.name}". Could you provide more information regarding rent and availability?`;
  const wa = waLink(p.whatsapp, message);

  const monthlyTotal = p.rentBreakdown
    .filter((r) => r.amount && r.label.toLowerCase() !== "security deposit")
    .reduce((s, r) => s + (r.amount ?? 0), 0);

  return (
    <div className="min-h-screen bg-background pb-32 sm:pb-12">
      {/* Top bar */}
      <div className="sticky top-0 z-30 bg-background/95 backdrop-blur border-b border-border">
        <div className="mx-auto max-w-5xl px-4 h-14 flex items-center justify-between">
          <Link to="/" aria-label="Back" className="grid place-items-center w-10 h-10 rounded-full hover:bg-secondary">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div className="flex items-center gap-1">
            <button aria-label="Share" className="grid place-items-center w-10 h-10 rounded-full hover:bg-secondary">
              <Share className="w-5 h-5" />
            </button>
            <button aria-label="Save" className="grid place-items-center w-10 h-10 rounded-full hover:bg-secondary">
              <Heart className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        {/* Gallery */}
        <div className="pt-2 sm:pt-6">
          <ImageGallery images={p.gallery} alt={p.name} />
        </div>

        {/* Header */}
        <section className="mt-6">
          <h1 className="text-[24px] sm:text-[30px] font-bold tracking-tight leading-tight">
            {p.name}
          </h1>
          <p className="mt-1 text-[15px] text-muted-foreground">
            {p.type} · {p.area}, {p.city}, {p.state}
          </p>
          <p className="mt-1 text-[14px] text-muted-foreground">
            {p.specs.bedrooms} bedrooms · {p.specs.bathrooms} bathrooms · {p.specs.carpetArea}
          </p>
        </section>

        <hr className="my-6 border-border" />

        {/* Highlights */}
        <section className="space-y-5">
          <Highlight icon={<Star className="w-5 h-5" />} title="Verified listing" body="Personally owned and managed by the host." />
          <Highlight icon={<MapPin className="w-5 h-5" />} title="Unbeatable location" body={`${p.area}, ${p.city} — close to schools, hospitals and offices.`} />
          <Highlight icon={<CalendarClock className="w-5 h-5" />} title={p.leaseDuration} body="Flexible long-term leases for families, students and corporates." />
        </section>

        <hr className="my-6 border-border" />

        {/* Rent breakdown */}
        <section>
          <h2 className="text-[20px] font-bold mb-3">Monthly rent breakdown</h2>
          <div className="rounded-2xl border border-border overflow-hidden">
            {p.rentBreakdown.map((r, i) => (
              <div key={i} className={`flex items-center justify-between px-4 py-3 text-[14px] ${i !== p.rentBreakdown.length - 1 ? "border-b border-border" : ""}`}>
                <span className="text-foreground">{r.label}</span>
                <span className="text-foreground font-medium flex items-center gap-2">
                  {r.included && <Check className="w-4 h-4 text-primary" />}
                  {r.amount != null ? formatINR(r.amount) : r.note}
                </span>
              </div>
            ))}
            <div className="flex items-center justify-between px-4 py-3 bg-secondary text-[14px]">
              <span className="font-semibold">Total monthly cost</span>
              <span className="font-bold">{formatINR(monthlyTotal)} + electricity</span>
            </div>
          </div>
        </section>

        <hr className="my-6 border-border" />

        {/* Specs */}
        <section>
          <h2 className="text-[20px] font-bold mb-3">Property overview</h2>
          <div className="grid grid-cols-2 gap-3 text-[14px]">
            <Spec icon={<BedDouble className="w-4 h-4" />} label={`${p.specs.bedrooms} bedrooms`} />
            <Spec icon={<Bath className="w-4 h-4" />} label={`${p.specs.bathrooms} bathrooms`} />
            <Spec icon={<Square className="w-4 h-4" />} label={`Carpet ${p.specs.carpetArea}`} />
            <Spec icon={<Square className="w-4 h-4" />} label={`Built-up ${p.specs.builtUpArea}`} />
            <Spec icon={<Sofa className="w-4 h-4" />} label={p.specs.furnishing} />
            <Spec icon={<Car className="w-4 h-4" />} label={`Parking · ${p.specs.parking}`} />
            <Spec icon={<Building2 className="w-4 h-4" />} label={`Floor ${p.specs.floor}`} />
            <Spec icon={<Compass className="w-4 h-4" />} label={`${p.specs.facing} facing`} />
          </div>
        </section>

        <hr className="my-6 border-border" />

        {/* Description */}
        <section>
          <h2 className="text-[20px] font-bold mb-3">About this rental</h2>
          <p className="text-[15px] leading-relaxed text-foreground whitespace-pre-line">
            {p.description}
          </p>
        </section>

        <hr className="my-6 border-border" />

        {/* Rooms */}
        <section>
          <h2 className="text-[20px] font-bold mb-3">Where you'll live</h2>
          <div className="flex gap-3 overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-3 sm:gap-4">
            {p.rooms.map((r, i) => (
              <div key={i} className="min-w-[68%] sm:min-w-0 shrink-0">
                <div className="aspect-square rounded-2xl overflow-hidden bg-secondary">
                  <img src={r.image} alt={r.title} loading="lazy" className="w-full h-full object-cover" />
                </div>
                <p className="mt-2 font-semibold text-[15px]">{r.title}</p>
                <p className="text-[13px] text-muted-foreground">{r.subtitle}</p>
              </div>
            ))}
          </div>
        </section>

        <hr className="my-6 border-border" />

        {/* Amenities */}
        <section>
          <h2 className="text-[20px] font-bold mb-3">What this place offers</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6 text-[15px]">
            {p.amenities.map((a, i) => (
              <li key={i} className={`flex items-center gap-4 ${a.unavailable ? "text-muted-foreground line-through" : ""}`}>
                <AmenityIcon name={a.icon} className="w-5 h-5" />
                <span>{a.label}</span>
              </li>
            ))}
          </ul>
        </section>

        <hr className="my-6 border-border" />

        {/* Location */}
        <section>
          <h2 className="text-[20px] font-bold mb-1">Where you'll be</h2>
          <p className="text-[14px] text-muted-foreground mb-3">{p.area}, {p.city}, {p.state}</p>
          <div className="rounded-2xl overflow-hidden border border-border aspect-[4/3] sm:aspect-[16/9]">
            <iframe
              title="map"
              src={`https://www.google.com/maps?q=${encodeURIComponent(p.mapQuery)}&output=embed`}
              className="w-full h-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <ul className="mt-4 divide-y divide-border rounded-2xl border border-border">
            {p.nearby.map((n, i) => (
              <li key={i} className="flex items-center justify-between px-4 py-3 text-[14px]">
                <div>
                  <p className="font-medium">{n.name}</p>
                  <p className="text-muted-foreground text-[12px]">{n.category}</p>
                </div>
                <span className="text-muted-foreground">{n.distance}</span>
              </li>
            ))}
          </ul>
        </section>

        <hr className="my-6 border-border" />

        {/* Other listings */}
        <section className="mb-8">
          <h2 className="text-[20px] font-bold mb-3">More rentals you may like</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {PROPERTIES.filter((x) => x.slug !== p.slug).slice(0, 4).map((x) => (
              <Link key={x.slug} to="/property/$slug" params={{ slug: x.slug }} className="block">
                <div className="aspect-square rounded-xl overflow-hidden bg-secondary">
                  <img src={x.cover} alt={x.name} loading="lazy" className="w-full h-full object-cover" />
                </div>
                <p className="mt-2 text-[13px] font-semibold line-clamp-1">{x.name}</p>
                <p className="text-[12px] text-muted-foreground">{formatINR(x.monthlyRent)}/mo</p>
              </Link>
            ))}
          </div>
        </section>
      </div>

      {/* Sticky bottom CTA */}
      <div className="fixed bottom-0 inset-x-0 z-40 bg-card border-t border-border">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
          <div className="leading-tight">
            <p className="text-[16px] font-bold">
              <span className="underline underline-offset-4">{formatINR(p.monthlyRent)}</span>
              <span className="font-normal text-muted-foreground"> / month</span>
            </p>
            <p className="text-[12px] text-muted-foreground">
              {p.leaseDuration} · Deposit {formatINR(p.securityDeposit)}
            </p>
          </div>
          <a
            href={wa}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 h-12 px-5 sm:px-7 rounded-xl bg-primary text-primary-foreground font-semibold shadow-[var(--shadow-card)] hover:bg-[var(--rausch-dark)] transition"
          >
            <MessageCircle className="w-4 h-4" />
            Contact on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}

function Highlight({ icon, title, body }: { icon: React.ReactNode; title: string; body: string }) {
  return (
    <div className="flex items-start gap-4">
      <div className="mt-0.5">{icon}</div>
      <div>
        <p className="font-semibold text-[15px]">{title}</p>
        <p className="text-[14px] text-muted-foreground">{body}</p>
      </div>
    </div>
  );
}

function Spec({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="flex items-center gap-2 rounded-xl border border-border px-3 py-2.5">
      {icon}
      <span>{label}</span>
    </div>
  );
}