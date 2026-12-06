import { motion } from "framer-motion";

type Props = {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
};

export default function SectionTitle({
  eyebrow,
  title,
  subtitle,
  align = "center",
}: Props) {
  const centered = align === "center";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={centered ? "text-center" : "text-left"}
    >
      <div
        className={`flex items-center gap-3 ${
          centered ? "justify-center" : "justify-start"
        }`}
      >
        <span className="h-px w-8 bg-gold/70" />
        <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-wine/70">
          {eyebrow}
        </span>
        <span className="h-px w-8 bg-gold/70" />
      </div>

      <h2 className="mt-4 font-serif text-4xl leading-[1.1] text-ink sm:text-5xl">
        {title}
      </h2>

      {subtitle && (
        <p
          className={`mt-4 max-w-xl text-sm leading-relaxed text-ink/60 sm:text-base ${
            centered ? "mx-auto" : ""
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
