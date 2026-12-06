import { motion } from "framer-motion";
import { content } from "../data/love";
import { formatDate, pad, splitDuration, useNow } from "../lib/time";

export default function Countdown() {
  const { countdown } = content;
  const now = useNow();
  const diff = new Date(countdown.target).getTime() - now;
  const elapsed = diff <= 0;
  const left = splitDuration(diff);

  const units = [
    { value: left.days.toString(), label: "days" },
    { value: pad(left.hours), label: "hours" },
    { value: pad(left.minutes), label: "minutes" },
    { value: pad(left.seconds), label: "seconds" },
  ];

  return (
    <section
      id="countdown"
      className="relative overflow-hidden bg-wine px-5 py-24 text-cream sm:px-8"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full border border-cream/10"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full border border-cream/10"
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto max-w-3xl text-center"
      >
        <p className="text-[10px] uppercase tracking-[0.35em] text-cream/55">
          the next chapter
        </p>
        <h2 className="mt-3 font-serif text-4xl leading-tight sm:text-5xl">
          Counting down to us
        </h2>
        <p className="mt-3 text-sm text-cream/65">
          {countdown.label} · {formatDate(countdown.target)}
        </p>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {units.map((unit) => (
            <div
              key={unit.label}
              className="rounded-2xl border border-cream/15 bg-cream/5 px-3 py-5 backdrop-blur-sm"
            >
              <p className="font-serif text-4xl tabular-nums text-cream sm:text-5xl">
                {elapsed ? "00" : unit.value}
              </p>
              <p className="mt-2 text-[9px] uppercase tracking-[0.22em] text-cream/50">
                {unit.label}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-8 font-hand text-2xl text-blush">
          {elapsed ? "today is the day." : countdown.note}
        </p>
      </motion.div>
    </section>
  );
}
