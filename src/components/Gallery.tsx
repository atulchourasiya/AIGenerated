import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { content } from "../data/love";
import SectionTitle from "./SectionTitle";

export default function Gallery() {
  const { gallery } = content;
  const [active, setActive] = useState<number | null>(null);
  const scroller = useRef<HTMLDivElement>(null);

  const nudge = (direction: number) => {
    scroller.current?.scrollBy({ left: direction * 320, behavior: "smooth" });
  };

  useEffect(() => {
    if (active === null) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
      if (event.key === "ArrowRight") {
        setActive((current) =>
          current === null ? current : (current + 1) % gallery.length,
        );
      }
      if (event.key === "ArrowLeft") {
        setActive((current) =>
          current === null
            ? current
            : (current - 1 + gallery.length) % gallery.length,
        );
      }
    };

    window.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [active, gallery.length]);

  const step = (direction: number) => {
    setActive((current) =>
      current === null
        ? current
        : (current + direction + gallery.length) % gallery.length,
    );
  };

  return (
    <section id="photos" className="relative py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionTitle
          eyebrow="the camera roll"
          title="A few of my favourite frames"
          subtitle="Swipe through. I could look at these forever, but I am biased."
        />
      </div>

      <div
        ref={scroller}
        className="scrollbar-hide mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:px-8"
      >
        {gallery.map((item, index) => (
          <motion.button
            key={item.image}
            type="button"
            onClick={() => setActive(index)}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: Math.min(index * 0.05, 0.3) }}
            className="group relative aspect-[3/4] w-[72vw] max-w-[290px] shrink-0 snap-center overflow-hidden rounded-3xl border-[3px] border-cream bg-paper text-left shadow-[0_25px_50px_-35px_rgba(42,33,28,0.6)] focus:outline-none focus-visible:ring-2 focus-visible:ring-rose"
            aria-label={`Open photo: ${item.caption}`}
          >
            <img
              src={item.image}
              alt={item.caption}
              loading="lazy"
              className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/65 via-transparent to-transparent" />
            <span className="absolute bottom-4 left-4 right-4 font-hand text-2xl text-cream">
              {item.caption}
            </span>
          </motion.button>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => nudge(-1)}
          aria-label="Previous photos"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-wine/15 bg-white/60 text-wine transition hover:bg-white"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <span className="text-[10px] uppercase tracking-[0.25em] text-ink/40">
          drag to wander
        </span>
        <button
          type="button"
          onClick={() => nudge(1)}
          aria-label="More photos"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-wine/15 bg-white/60 text-wine transition hover:bg-white"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Photo viewer"
            className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/92 p-4 backdrop-blur-sm"
          >
            <button
              type="button"
              onClick={() => setActive(null)}
              aria-label="Close photo"
              className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-cream/10 text-cream transition hover:bg-cream/20"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                step(-1);
              }}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-cream/10 text-cream transition hover:bg-cream/20 sm:left-8"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <motion.figure
              key={gallery[active].image}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              onClick={(event) => event.stopPropagation()}
              className="flex max-h-[86vh] flex-col items-center"
            >
              <img
                src={gallery[active].image}
                alt={gallery[active].caption}
                className="max-h-[78vh] max-w-full rounded-2xl object-contain shadow-2xl"
              />
              <figcaption className="mt-4 font-hand text-2xl text-cream/90">
                {gallery[active].caption}
              </figcaption>
            </motion.figure>

            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                step(1);
              }}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-cream/10 text-cream transition hover:bg-cream/20 sm:right-8"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
