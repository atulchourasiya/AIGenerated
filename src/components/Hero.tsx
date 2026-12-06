import { motion } from "framer-motion";
import { ChevronDown, Heart } from "lucide-react";
import { content } from "../data/love";
import { formatDate, pad, splitDuration, useNow } from "../lib/time";

export default function Hero() {
  const { couple, hero } = content;
  const now = useNow();
  const since = new Date(couple.togetherSince).getTime();
  const elapsed = splitDuration(now - since);

  const units = [
    { value: elapsed.days, label: "days" },
    { value: elapsed.hours, label: "hours" },
    { value: elapsed.minutes, label: "minutes" },
    { value: elapsed.seconds, label: "seconds" },
  ];

  return (
    <section
      id="top"
      className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-6 pb-16 pt-20 text-center"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-blush/45 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-20 bottom-10 h-80 w-80 rounded-full bg-gold/15 blur-3xl"
      />

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="flex items-center gap-3 text-[10px] uppercase tracking-[0.35em] text-wine/60"
      >
        <span className="h-px w-6 bg-gold/70" />
        {hero.eyebrow}
        <span className="h-px w-6 bg-gold/70" />
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="relative mt-8"
      >
        <div
          aria-hidden
          className="absolute -inset-2.5 rounded-t-[999px] rounded-b-[36px] border border-gold/40"
        />
        <div className="relative h-[330px] w-[250px] overflow-hidden rounded-t-[999px] rounded-b-[26px] border-[5px] border-cream bg-paper shadow-[0_35px_70px_-35px_rgba(122,39,57,0.65)] sm:h-[410px] sm:w-[310px]">
          <img
            src={hero.image}
            alt={hero.imageAlt}
            fetchPriority="high"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-wine/35 via-transparent to-transparent" />
          <span className="absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-cream/90 px-3 py-1 font-hand text-lg text-wine shadow-sm">
            {hero.imageNote}
          </span>
        </div>
        <Heart
          aria-hidden
          className="animate-drift absolute -right-7 top-10 h-5 w-5 text-rose/70"
          fill="currentColor"
          strokeWidth={0}
        />
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.35 }}
        className="mt-9 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-serif text-4xl leading-tight text-ink sm:text-5xl"
      >
        <span>{couple.you}</span>
        <Heart
          className="h-5 w-5 text-rose sm:h-6 sm:w-6"
          fill="currentColor"
          strokeWidth={0}
        />
        <span>{couple.them}</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="mt-4 max-w-md font-serif text-lg italic leading-relaxed text-ink/70 sm:text-xl"
      >
        {hero.title}
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="mt-9"
      >
        <p className="text-[10px] uppercase tracking-[0.28em] text-ink/45">
          together since {formatDate(couple.togetherSince)}
        </p>
        <div className="mt-3 flex items-center justify-center gap-2">
          {units.map((unit) => (
            <div
              key={unit.label}
              className="min-w-[64px] rounded-xl border border-wine/10 bg-white/55 px-3 py-2 backdrop-blur-sm sm:min-w-[76px]"
            >
              <p className="font-serif text-xl tabular-nums text-wine sm:text-2xl">
                {unit.label === "days" ? unit.value : pad(unit.value)}
              </p>
              <p className="mt-0.5 text-[8px] uppercase tracking-[0.2em] text-ink/45">
                {unit.label}
              </p>
            </div>
          ))}
        </div>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.75 }}
        className="mt-7 text-xs tracking-[0.2em] text-ink/45"
      >
        {hero.subtitle}
      </motion.p>

      <a
        href="#story"
        aria-label="Scroll to our story"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full p-2 text-wine/60 transition hover:text-wine"
      >
        <ChevronDown className="h-5 w-5 animate-bounce" />
      </a>
    </section>
  );
}
