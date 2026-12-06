import { Heart } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";

type HeartPiece = {
  id: number;
  x: number;
  size: number;
  duration: number;
  drift: number;
  tone: string;
};

const TONES = ["text-rose", "text-wine", "text-gold"];

export default function HeartBurst() {
  const [hearts, setHearts] = useState<HeartPiece[]>([]);
  const idRef = useRef(0);
  const timers = useRef<number[]>([]);

  const burst = useCallback(() => {
    const batch: HeartPiece[] = Array.from({ length: 10 }, () => ({
      id: idRef.current++,
      x: 8 + Math.random() * 84,
      size: 13 + Math.random() * 17,
      duration: 2.4 + Math.random() * 1.6,
      drift: -35 + Math.random() * 70,
      tone: TONES[Math.floor(Math.random() * TONES.length)],
    }));

    setHearts((current) => [...current, ...batch]);

    const id = window.setTimeout(() => {
      setHearts((current) =>
        current.filter((heart) => !batch.some((piece) => piece.id === heart.id)),
      );
    }, 4400);

    timers.current.push(id);
  }, []);

  useEffect(
    () => () => {
      timers.current.forEach((id) => window.clearTimeout(id));
    },
    [],
  );

  return (
    <>
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-40 overflow-hidden"
      >
        {hearts.map((heart) => (
          <span
            key={heart.id}
            className={`animate-float-up absolute bottom-0 ${heart.tone}`}
            style={
              {
                left: `${heart.x}%`,
                "--d": `${heart.duration}s`,
                "--r": `${heart.drift}deg`,
                "--s": heart.size / 20,
                "--o": 0.9,
              } as CSSProperties
            }
          >
            <Heart
              style={{ width: heart.size, height: heart.size }}
              fill="currentColor"
              strokeWidth={0}
            />
          </span>
        ))}
      </div>

      <button
        type="button"
        onClick={burst}
        aria-label="Send some love"
        title="Send some love"
        className="fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-cream/60 bg-wine text-cream shadow-lg transition hover:scale-105 active:scale-95"
      >
        <Heart className="h-5 w-5" fill="currentColor" strokeWidth={0} />
      </button>
    </>
  );
}
