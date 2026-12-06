import { motion } from "framer-motion";
import { Lock } from "lucide-react";
import { useState } from "react";
import type { FormEvent } from "react";
import { content } from "../data/love";

/**
 * Lightweight passphrase screen. This is client-side only: it keeps a casual
 * visitor out, but anyone who reads the source can find the phrase. For real
 * privacy, gate the page at the host (e.g. Vercel password protection) or via
 * a serverless function.
 */
export default function PasswordGate({ onUnlock }: { onUnlock: () => void }) {
  const [value, setValue] = useState("");
  const [error, setError] = useState(false);
  const { privacy, couple } = content;

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (value.trim().toLowerCase() === privacy.passphrase.toLowerCase()) {
      onUnlock();
    } else {
      setError(true);
    }
  };

  return (
    <div className="paper-grain flex min-h-svh items-center justify-center bg-cream px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-sm rounded-3xl border border-wine/10 bg-white/60 p-8 text-center shadow-[0_40px_80px_-60px_rgba(42,33,28,0.7)] backdrop-blur-sm"
      >
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-rose/10 text-rose">
          <Lock className="h-5 w-5" strokeWidth={1.6} />
        </div>
        <h1 className="mt-5 font-serif text-3xl text-ink">Just for you</h1>
        <p className="mt-2 text-sm leading-relaxed text-ink/60">
          This little corner is private. Say the magic words to come in.
        </p>

        <form onSubmit={submit} className="mt-6 space-y-3">
          <label htmlFor="passphrase" className="sr-only">
            Passphrase
          </label>
          <input
            id="passphrase"
            type="password"
            value={value}
            onChange={(event) => {
              setValue(event.target.value);
              setError(false);
            }}
            placeholder={`for ${couple.them.toLowerCase()}`}
            autoComplete="off"
            className="w-full rounded-xl border border-wine/15 bg-cream px-4 py-3 text-center text-sm text-ink outline-none transition placeholder:text-ink/30 focus:border-rose/50 focus:ring-2 focus:ring-rose/15"
          />
          {error && (
            <p className="text-xs text-rose">
              Sorry🙁 Only Gargi💓 has access to Atul's heart.
            </p>
          )}
          <button
            type="submit"
            className="w-full rounded-xl bg-wine px-4 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-cream transition hover:bg-rose"
          >
            open
          </button>
        </form>

        <p className="mt-5 text-[10px] uppercase tracking-[0.18em] text-ink/35">
          hint: {privacy.hint}
        </p>
      </motion.div>
    </div>
  );
}
