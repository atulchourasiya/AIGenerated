import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { content } from "../data/love";
import SectionTitle from "./SectionTitle";

export default function LoveLetter() {
  const { letter, couple } = content;

  return (
    <section id="letter" className="relative py-24">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <SectionTitle
          eyebrow="a letter"
          title="Some things I wanted to say properly"
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="paper-grain relative mt-12 overflow-hidden rounded-[28px] border border-gold/25 bg-[#fbf7ee] px-6 py-10 shadow-[0_45px_80px_-55px_rgba(42,33,28,0.7)] sm:px-14 sm:py-14"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-blush/40 blur-2xl"
          />

          <div className="relative z-10">
            <p className="font-hand text-3xl text-wine">{letter.salutation}</p>

            <div className="mt-6 space-y-5">
              {letter.paragraphs.map((paragraph, index) => (
                <motion.p
                  key={paragraph.slice(0, 24)}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.6, delay: index * 0.08 }}
                  className={`font-serif text-lg leading-[1.8] text-ink/80 sm:text-xl ${
                    index === 0
                      ? "first-letter:float-left first-letter:mr-2 first-letter:font-serif first-letter:text-6xl first-letter:leading-[0.8] first-letter:text-wine"
                      : ""
                  }`}
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>

            <div className="mt-9 flex items-end justify-between gap-4">
              <div>
                <p className="font-hand text-2xl text-wine/80">
                  {letter.signoff},
                </p>
                <p className="font-hand text-3xl text-rose">{couple.you}</p>
              </div>
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-wine text-cream shadow-inner">
                <Heart className="h-5 w-5" fill="currentColor" strokeWidth={0} />
              </div>
            </div>

            <p className="mt-9 border-t border-dashed border-wine/20 pt-5 font-hand text-xl text-ink/55">
              {letter.ps}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
