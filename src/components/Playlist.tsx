import { motion } from "framer-motion";
import { ArrowUpRight, Music2 } from "lucide-react";
import { content } from "../data/love";
import SectionTitle from "./SectionTitle";

export default function Playlist() {
  const { playlist } = content;

  return (
    <section id="songs" className="relative py-24">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <SectionTitle
          eyebrow="our soundtrack"
          title="Songs that sound like us"
          subtitle="Press play wherever you listen, and think of me. I will be thinking of you."
        />

        <motion.ul
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mt-12 divide-y divide-wine/10 overflow-hidden rounded-2xl border border-wine/10 bg-white/55 backdrop-blur-sm"
        >
          {playlist.map((song, index) => (
            <li key={song.title}>
              <a
                href={song.url}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-4 px-5 py-5 transition hover:bg-white/80 sm:px-7"
              >
                <span className="w-6 font-serif text-sm text-wine/45">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-rose/10 text-rose transition group-hover:bg-rose group-hover:text-cream">
                  <Music2 className="h-4 w-4" strokeWidth={1.8} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-serif text-xl text-ink">
                    {song.title}
                  </span>
                  <span className="block truncate text-xs uppercase tracking-[0.16em] text-ink/45">
                    {song.artist}
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-wine/40 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-wine" />
              </a>
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
