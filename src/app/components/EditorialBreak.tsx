import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import editorialImage from "../../assets/website-photos/optimized/tennis-gallery-8.jpg";

const EDITORIAL_IMG = editorialImage;

export function EditorialBreak() {
  return (
    <section className="relative h-[60vh] lg:h-[70vh] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <ImageWithFallback
          src={EDITORIAL_IMG}
          alt="Athletic training"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-t1-charcoal/70" />
      </div>

      {/* Content */}
      <div className="relative h-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 flex items-center">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="h-[1px] w-16 bg-t1-green-bright mb-8" />
            <blockquote
              className="font-[Oswald] text-t1-text-primary"
              style={{
                fontSize: "clamp(1.8rem, 3.5vw, 3rem)",
                fontWeight: 500,
                lineHeight: 1.15,
                letterSpacing: "-0.01em",
              }}
            >
              &ldquo;WE DON&rsquo;T BUILD RECREATIONAL PLAYERS.
              <br />
              WE BUILD <span className="text-t1-green-bright">COMPETITORS</span>
              .&rdquo;
            </blockquote>
            <div className="mt-8 flex items-center gap-4">
              <div className="h-[1px] w-6 bg-t1-text-muted" />
              <span
                className="font-[Inter] text-[10px] tracking-[0.4em] uppercase text-t1-text-secondary"
                style={{ fontWeight: 400 }}
              >
                Tier 1 Performance Academy
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Large background text */}
      <div className="absolute bottom-0 right-0 pointer-events-none select-none overflow-hidden">
        <span
          className="font-[Oswald] text-white/[0.02] block translate-x-8 translate-y-4"
          style={{
            fontSize: "clamp(8rem, 18vw, 16rem)",
            fontWeight: 700,
            lineHeight: 0.85,
          }}
        >
          T1
        </span>
      </div>
    </section>
  );
}
