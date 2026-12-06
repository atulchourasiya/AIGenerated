import { motion } from "framer-motion";
import {
  Coffee,
  Compass,
  Heart,
  Home,
  Laugh,
  Moon,
  Music2,
  Sparkles,
  Star,
  Sun,
  type LucideIcon,
} from "lucide-react";
import { content, type ReasonIcon } from "../data/love";
import SectionTitle from "./SectionTitle";

const icons: Record<ReasonIcon, LucideIcon> = {
  heart: Heart,
  sparkles: Sparkles,
  coffee: Coffee,
  music: Music2,
  sun: Sun,
  moon: Moon,
  home: Home,
  laugh: Laugh,
  star: Star,
  compass: Compass,
};

export default function Reasons() {
  const { reasons } = content;

  return (
    <section id="reasons" className="relative py-24">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <SectionTitle
          eyebrow="a few reasons"
          title="Things I love about you"
          subtitle="I could write a hundred of these. Here are the ones I keep coming back to."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason, index) => {
            const Icon = icons[reason.icon];

            return (
              <motion.article
                key={reason.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.55,
                  delay: Math.min(index * 0.06, 0.35),
                }}
                className="group rounded-2xl border border-wine/10 bg-white/55 p-6 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-rose/25 hover:bg-white/80 hover:shadow-[0_25px_45px_-35px_rgba(122,39,57,0.55)]"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-rose/10 text-rose transition group-hover:bg-rose group-hover:text-cream">
                  <Icon className="h-5 w-5" strokeWidth={1.6} />
                </div>
                <h3 className="mt-4 font-serif text-2xl text-ink">
                  {reason.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/60">
                  {reason.text}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
