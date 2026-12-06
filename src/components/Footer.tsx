import { Heart } from "lucide-react";
import { content } from "../data/love";

export default function Footer() {
  const { footer, couple } = content;
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-wine/10 bg-[#f4ead9] px-6 py-16 text-center">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blush/40 blur-3xl"
      />

      <div className="relative mx-auto max-w-lg">
        <Heart
          className="mx-auto h-5 w-5 text-rose"
          fill="currentColor"
          strokeWidth={0}
        />
        <p className="mt-5 font-serif text-2xl italic leading-snug text-ink/80">
          {footer.line}
        </p>
        <p className="mt-4 font-hand text-3xl text-wine">
          {couple.you} & {couple.them}
        </p>

        <a
          href="#top"
          className="mt-8 inline-block text-[10px] uppercase tracking-[0.3em] text-ink/45 underline-offset-4 transition hover:text-wine hover:underline"
        >
          back to the top
        </a>

        <p className="mt-6 text-[10px] uppercase tracking-[0.28em] text-ink/35">
          {footer.note} · {year}
        </p>
      </div>
    </footer>
  );
}
