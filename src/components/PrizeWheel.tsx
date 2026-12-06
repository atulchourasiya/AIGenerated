import { useEffect, useRef, useState } from "react";

const COLORS = ["#b34d5f", "#7a2739", "#a97c3f", "#8a3242", "#5f1e2d", "#b06044"];

type Props = {
  title: string;
  items: string[];
};

export default function PrizeWheel({ title, items }: Props) {
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const timer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timer.current) window.clearTimeout(timer.current);
    },
    [],
  );

  const segment = 360 / items.length;
  const gradient = `conic-gradient(${items
    .map(
      (_, index) =>
        `${COLORS[index % COLORS.length]} ${index * segment}deg ${
          (index + 1) * segment
        }deg`,
    )
    .join(", ")})`;

  const spin = () => {
    if (spinning) return;

    const index = Math.floor(Math.random() * items.length);
    const center = index * segment + segment / 2;
    const base = rotation - (rotation % 360);
    const target = base + 360 * 5 + (360 - center);

    setRotation(target);
    setSpinning(true);
    setResult(null);

    timer.current = window.setTimeout(() => {
      setSpinning(false);
      setResult(items[index]);
    }, 4200);
  };

  return (
    <div>
      <div className="relative mx-auto aspect-square w-full max-w-[290px]">
        <div
          className="absolute inset-0 overflow-hidden rounded-full border-[6px] border-cream shadow-[0_25px_55px_-30px_rgba(122,39,57,0.75)] transition-transform duration-[4000ms] ease-[cubic-bezier(.16,1,.3,1)]"
          style={{ transform: `rotate(${rotation}deg)`, background: gradient }}
        >
          {items.map((item, index) => (
            <div
              key={item}
              className="absolute inset-0"
              style={{ transform: `rotate(${index * segment + segment / 2}deg)` }}
            >
              <span className="absolute left-1/2 top-[8%] -translate-x-1/2 whitespace-nowrap text-[9px] font-semibold uppercase tracking-wide text-cream/95">
                {item}
              </span>
            </div>
          ))}
        </div>

        <div className="absolute left-1/2 top-0 z-10 -translate-x-1/2 -translate-y-1.5">
          <div className="h-0 w-0 border-l-[9px] border-r-[9px] border-t-[16px] border-l-transparent border-r-transparent border-t-wine drop-shadow" />
        </div>

        <button
          type="button"
          onClick={spin}
          disabled={spinning}
          aria-label="Spin the wheel"
          className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-cream bg-wine text-[10px] font-semibold uppercase tracking-[0.18em] text-cream shadow-xl transition hover:scale-105 active:scale-95 disabled:cursor-wait disabled:opacity-90"
        >
          {spinning ? "…" : "spin"}
        </button>
      </div>

      <p className="mt-5 min-h-[1.75rem] text-center font-serif text-lg text-wine">
        {result ? `tonight: ${result}` : title}
      </p>
    </div>
  );
}
