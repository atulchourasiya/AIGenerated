import { motion, useReducedMotion } from "framer-motion";
import { Heart, Lock } from "lucide-react";
import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { content } from "../data/love";

export default function EnvelopeIntro({ onOpen }: { onOpen: () => void }) {
  const [opening, setOpening] = useState(false);
  const [value, setValue] = useState("");
  const [error, setError] = useState(false);
  const reduce = useReducedMotion();
  const { couple, privacy } = content;

  useEffect(() => {
    if (!opening) return;
    const delay = reduce ? 250 : 1300;
    const id = window.setTimeout(onOpen, delay);
    return () => window.clearTimeout(id);
  }, [opening, onOpen, reduce]);

  const open = (event?: FormEvent) => {
    event?.preventDefault();
    if (opening) return;
    if (value.trim() === privacy.passphrase) {
      setError(false);
      setOpening(true);
    } else {
      setError(true);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={
        reduce
          ? { opacity: 0, transition: { duration: 0.3 } }
          : {
              y: "-100%",
              transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] },
            }
      }
      className="paper-grain fixed inset-0 z-50 flex flex-col items-center justify-center gap-6 overflow-hidden bg-cream px-6"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/20"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[24rem] w-[24rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/15"
      />

      <div className="relative z-10 text-center">
        <p className="text-[10px] uppercase tracking-[0.35em] text-wine/55">
          a letter for
        </p>
        <p className="mt-2 font-hand text-5xl text-wine sm:text-6xl">
          {couple.them}
        </p>
      </div>

      <motion.button
        type="button"
        onClick={() => void open()}
        aria-label="Open the letter"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="group relative z-10 h-[230px] w-[340px] max-w-full [perspective:1200px] focus:outline-none"
      >
        {/* envelope back */}
        <div className="absolute inset-0 rounded-xl bg-[#eadcc4] shadow-[0_35px_70px_-30px_rgba(122,39,57,0.55)]" />

        {/* letter sliding out */}
        <motion.div
          animate={{ y: opening ? -112 : 0 }}
          transition={{
            duration: reduce ? 0 : 0.85,
            delay: reduce ? 0 : 0.25,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="absolute inset-x-7 bottom-4 top-7 z-10 rounded-md bg-cream px-6 py-5 text-left shadow-[0_10px_25px_-15px_rgba(42,33,28,0.5)]"
        >
          <p className="font-hand text-2xl text-wine/85">My dearest,</p>
          <div className="mt-3 space-y-2">
            <span className="block h-px w-full bg-ink/10" />
            <span className="block h-px w-11/12 bg-ink/10" />
            <span className="block h-px w-10/12 bg-ink/10" />
            <span className="block h-px w-8/12 bg-ink/10" />
          </div>
          <p className="mt-4 font-hand text-xl text-rose/80">open me x</p>
        </motion.div>

        {/* front pocket */}
        <div className="absolute inset-0 z-20 overflow-hidden rounded-xl">
          <div
            className="absolute inset-0 bg-[#e4d3b8]"
            style={{ clipPath: "polygon(0 0, 50% 46%, 0 100%)" }}
          />
          <div
            className="absolute inset-0 bg-[#ddc9aa]"
            style={{ clipPath: "polygon(100% 0, 50% 46%, 100% 100%)" }}
          />
          <div
            className="absolute inset-0 bg-[#e9dac1]"
            style={{ clipPath: "polygon(0 100%, 50% 46%, 100% 100%)" }}
          />
        </div>

        {/* flap */}
        <motion.div
          animate={{ rotateX: opening ? -175 : 0 }}
          transition={{
            duration: reduce ? 0 : 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{ transformOrigin: "top center", backfaceVisibility: "hidden" }}
          className="absolute inset-x-0 top-0 z-30 h-[58%]"
        >
          <div
            className="absolute inset-0 bg-[#e7d6ba] shadow-sm"
            style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)" }}
          />
        </motion.div>

        {/* wax seal */}
        <motion.div
          animate={{
            opacity: opening ? 0 : 1,
            scale: opening ? 1.5 : 1,
          }}
          transition={{ duration: reduce ? 0 : 0.35 }}
          className="absolute left-1/2 top-[57%] z-40 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-wine text-cream shadow-lg ring-4 ring-wine/15"
        >
          <Heart className="h-6 w-6" fill="currentColor" strokeWidth={0} />
        </motion.div>

      </motion.button>

      <div className="relative z-10 w-full max-w-xs text-center">
        <p className="text-[10px] uppercase tracking-[0.28em] text-ink/40">
          {opening ? "opening…" : "enter the secret word to open"}
        </p>

        {!opening && (
          <form onSubmit={open} className="mt-4 space-y-2">
            <label htmlFor="letter-password" className="sr-only">
              Secret word
            </label>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-wine/40" />
              <input
                id="letter-password"
                type="password"
                value={value}
                onChange={(event) => {
                  setValue(event.target.value);
                  setError(false);
                }}
                placeholder="secret word"
                autoComplete="off"
                className="w-full rounded-full border border-wine/15 bg-white/70 py-3 pl-10 pr-4 text-center text-sm text-ink outline-none transition placeholder:text-ink/30 focus:border-rose/50 focus:ring-2 focus:ring-rose/15"
              />
            </div>
            {error && (
              <p className="text-xs text-rose">Sorry🙁 Only Gargi💓 has access to Atul's heart.</p>
            )}
            <button
              type="submit"
              className="w-full rounded-full bg-wine px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-cream transition hover:bg-rose"
            >
              open the letter
            </button>
          </form>
        )}
      </div>

      <p className="relative z-10 max-w-xs text-center text-xs leading-relaxed text-ink/35">
        best opened somewhere quiet, with your favourite song on.
      </p>
    </motion.div>
  );
}
