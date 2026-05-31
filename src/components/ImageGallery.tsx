import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export function ImageGallery({ images, alt }: { images: string[]; alt: string }) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "ArrowRight") setIndex((i) => (i + 1) % images.length);
      if (e.key === "ArrowLeft") setIndex((i) => (i - 1 + images.length) % images.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, images.length]);

  return (
    <>
      {/* Mobile: full-bleed swipeable carousel */}
      <div className="sm:hidden -mx-4 relative">
        <div
          className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar"
          onScroll={(e) => {
            const el = e.currentTarget;
            const i = Math.round(el.scrollLeft / el.clientWidth);
            setIndex(i);
          }}
        >
          {images.map((src, i) => (
            <button
              key={i}
              onClick={() => { setIndex(i); setOpen(true); }}
              className="shrink-0 w-screen aspect-[4/3] snap-start"
            >
              <img src={src} alt={`${alt} ${i + 1}`} className="w-full h-full object-cover" loading={i === 0 ? "eager" : "lazy"} />
            </button>
          ))}
        </div>
        <div className="absolute bottom-3 right-3 bg-foreground/70 text-background text-[12px] font-semibold px-2.5 py-1 rounded-full">
          {index + 1} / {images.length}
        </div>
      </div>

      {/* Desktop: mosaic */}
      <div className="hidden sm:grid grid-cols-4 grid-rows-2 gap-2 rounded-2xl overflow-hidden h-[420px]">
        <button onClick={() => { setIndex(0); setOpen(true); }} className="col-span-2 row-span-2 relative">
          <img src={images[0]} alt={alt} className="w-full h-full object-cover" />
        </button>
        {images.slice(1, 5).map((src, i) => (
          <button key={i} onClick={() => { setIndex(i + 1); setOpen(true); }} className="relative">
            <img src={src} alt={`${alt} ${i + 2}`} className="w-full h-full object-cover" />
          </button>
        ))}
      </div>

      {open && (
        <div className="fixed inset-0 z-50 bg-foreground/95 flex items-center justify-center">
          <button onClick={() => setOpen(false)} className="absolute top-4 right-4 text-background p-2" aria-label="Close">
            <X className="w-6 h-6" />
          </button>
          <button
            onClick={() => setIndex((i) => (i - 1 + images.length) % images.length)}
            className="absolute left-4 text-background p-2"
            aria-label="Previous"
          >
            <ChevronLeft className="w-8 h-8" />
          </button>
          <img src={images[index]} alt={`${alt} ${index + 1}`} className="max-h-[85vh] max-w-[92vw] object-contain" />
          <button
            onClick={() => setIndex((i) => (i + 1) % images.length)}
            className="absolute right-4 text-background p-2"
            aria-label="Next"
          >
            <ChevronRight className="w-8 h-8" />
          </button>
          <div className="absolute bottom-4 text-background text-sm">
            {index + 1} / {images.length}
          </div>
        </div>
      )}
    </>
  );
}