import { Heart } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";

type Props = {
  cover: string;
  message: string;
};

export default function ScratchCard({ cover, message }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);
  const last = useRef<{ x: number; y: number } | null>(null);
  const moves = useRef(0);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    if (!canvas || !parent) return;

    const width = parent.clientWidth;
    const height = parent.clientHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);

    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.scale(dpr, dpr);

    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, "#7a2739");
    gradient.addColorStop(0.55, "#a8404f");
    gradient.addColorStop(1, "#b34d5f");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    for (let i = 0; i < 46; i += 1) {
      ctx.beginPath();
      ctx.arc(
        Math.random() * width,
        Math.random() * height,
        Math.random() * 2 + 0.4,
        0,
        Math.PI * 2,
      );
      ctx.fillStyle = "rgba(250,245,236,0.13)";
      ctx.fill();
    }

    ctx.fillStyle = "rgba(250,245,236,0.92)";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "600 12px Inter, system-ui, sans-serif";
    ctx.fillText(cover.toUpperCase(), width / 2, height / 2 + 30);

    ctx.font = "26px Georgia, serif";
    ctx.fillText("♥", width / 2, height / 2 - 12);
  }, [cover]);

  const position = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  };

  const check = () => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let scratched = 0;
    let total = 0;

    for (let i = 3; i < data.length; i += 4 * 12) {
      total += 1;
      if (data[i] < 40) scratched += 1;
    }

    if (total > 0 && scratched / total > 0.42) setRevealed(true);
  };

  const start = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    if (revealed) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    drawing.current = true;
    const point = position(event);
    last.current = point;

    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(point.x, point.y, 19, 0, Math.PI * 2);
    ctx.fill();
  };

  const move = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    if (!drawing.current || revealed) return;
    const point = position(event);
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx || !last.current) return;

    ctx.globalCompositeOperation = "destination-out";
    ctx.lineWidth = 38;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(last.current.x, last.current.y);
    ctx.lineTo(point.x, point.y);
    ctx.stroke();

    last.current = point;
    moves.current += 1;
    if (moves.current % 16 === 0) check();
  };

  const stop = () => {
    drawing.current = false;
    last.current = null;
  };

  return (
    <div>
      <div className="relative aspect-[16/11] w-full overflow-hidden rounded-3xl border border-wine/10 bg-gradient-to-br from-wine to-rose shadow-inner">
        <div className="absolute inset-0 flex flex-col items-center justify-center px-7 text-center">
          <Heart
            className="h-6 w-6 text-cream/80"
            fill="currentColor"
            strokeWidth={0}
          />
          <p className="mt-4 max-w-sm font-serif text-xl italic leading-relaxed text-cream sm:text-2xl">
            {message}
          </p>
        </div>

        <canvas
          ref={canvasRef}
          onPointerDown={start}
          onPointerMove={move}
          onPointerUp={stop}
          onPointerLeave={stop}
          onPointerCancel={stop}
          aria-label="Scratch the card to reveal a secret message"
          role="img"
          className={`absolute inset-0 h-full w-full cursor-crosshair touch-none transition-opacity duration-700 ${
            revealed ? "pointer-events-none opacity-0" : "opacity-100"
          }`}
        />
      </div>
      <p className="mt-3 text-center text-[10px] uppercase tracking-[0.25em] text-ink/45">
        {revealed ? "there it is ♥" : "drag your finger across the card"}
      </p>
    </div>
  );
}
