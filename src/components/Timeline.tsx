import { motion } from "framer-motion";
import { content } from "../data/love";
import { formatDate } from "../lib/time";
import SectionTitle from "./SectionTitle";

export default function Timeline() {
  const { timeline } = content;

  return (
    <section
      id="story"
      className="relative mx-auto max-w-5xl scroll-mt-10 px-5 py-24 sm:px-8"
    >
      <SectionTitle
        eyebrow="our story"
        title="The moments that made us"
        subtitle="Not the highlight reel — the real one. The small days I keep going back to."
      />

      <div className="relative mt-16">
        <div
          aria-hidden
          className="absolute bottom-0 left-3 top-2 w-px bg-gradient-to-b from-transparent via-rose/25 to-transparent md:left-1/2"
        />

        {timeline.map((item, index) => {
          const onLeft = index % 2 === 0;

          return (
            <motion.article
              key={`${item.date}-${item.title}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className={`relative mb-12 pl-10 sm:pl-14 md:mb-20 md:w-1/2 md:pl-0 ${
                onLeft ? "md:pr-14" : "md:ml-auto md:pl-14"
              }`}
            >
              <span
                aria-hidden
                className={`absolute left-[6px] top-3 h-3 w-3 rounded-full border-2 border-cream bg-rose shadow-[0_0_0_4px_rgba(179,77,95,0.15)] ${
                  onLeft
                    ? "md:left-auto md:right-0 md:translate-x-1/2"
                    : "md:left-0 md:-translate-x-1/2"
                }`}
              />

              <div className="overflow-hidden rounded-2xl border border-ink/5 bg-white/60 shadow-[0_25px_50px_-35px_rgba(42,33,28,0.55)] backdrop-blur-sm">
                {item.image && (
                  <div className="overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover transition duration-700 hover:scale-[1.03]"
                    />
                  </div>
                )}
                <div className="p-5 sm:p-6">
                  <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-wine/60">
                    {formatDate(item.date)}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/65">
                    {item.text}
                  </p>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
