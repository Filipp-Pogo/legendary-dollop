import { motion } from "motion/react";

const words = [
  "DISCIPLINE",
  "EXCELLENCE",
  "ACCOUNTABILITY",
  "MASTERY",
  "COMMITMENT",
  "PRECISION",
  "GRIT",
  "FOCUS",
];

export function MarqueeSection() {
  const doubled = [...words, ...words];

  return (
    <section className="bg-t1-charcoal border-y border-t1-border py-8 lg:py-10 overflow-hidden">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative"
      >
        <div className="flex animate-marquee whitespace-nowrap">
          {doubled.map((word, i) => (
            <div key={`${word}-${i}`} className="flex items-center shrink-0">
              <span
                className="font-[Oswald] text-t1-text-primary/[0.07] mx-6 lg:mx-10 select-none"
                style={{
                  fontSize: "clamp(3rem, 6vw, 5rem)",
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                }}
              >
                {word}
              </span>
              <div className="w-2 h-2 bg-t1-green-bright/20 shrink-0" />
            </div>
          ))}
        </div>

        {/* Foreground accent text */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <span
            className="font-[Inter] text-[10px] tracking-[0.6em] uppercase text-t1-text-muted"
            style={{ fontWeight: 300 }}
          >
            The Standard Is The Standard
          </span>
        </div>
      </motion.div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-marquee {
            animation-duration: 80s;
          }
        }
      `}</style>
    </section>
  );
}
