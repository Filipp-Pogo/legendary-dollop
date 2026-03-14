import { motion } from "motion/react";
import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { OptimizedVideo } from "./OptimizedVideo";

export function HeroSection() {
  return (
    <section className="relative h-[100svh] w-full overflow-hidden bg-t1-charcoal">
      {/* Background Video */}
      <div className="absolute inset-0">
        <OptimizedVideo
          src="/videos/tennisdronegolf.mp4"
          imageAlt=""
          containerClassName="absolute inset-0"
          imageClassName="w-full h-full object-cover opacity-35"
          videoClassName="absolute inset-[1px] w-[calc(100%-2px)] h-[calc(100%-2px)] object-cover opacity-35"
          eagerLoad
          showPosterFallback={false}
          deferSourceMs={1200}
          revealVideoDelayMs={1800}
          tapToPlayOnMobile
          tapPrompt="Play motion"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-t1-charcoal via-t1-charcoal/60 to-t1-charcoal/40" />
      </div>

      {/* Subtle grid texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "120px 120px",
        }}
      />

      {/* Content */}
      <div className="relative h-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 flex flex-col justify-end pb-20 sm:pb-24 lg:pb-32">
        {/* Small label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mb-8"
        >
          <span
            className="font-[Inter] text-[10px] tracking-[0.5em] uppercase text-t1-green-bright"
            style={{ fontWeight: 400 }}
          >
            Elite Tennis and Golf Development
          </span>
        </motion.div>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="font-[Oswald] text-t1-text-primary max-w-5xl"
          style={{
            fontSize: "clamp(3rem, 8vw, 7.5rem)",
            fontWeight: 700,
            lineHeight: 0.92,
            letterSpacing: "-0.02em",
          }}
        >
          TIER 1
          <br />
          <span className="text-t1-green-bright">PERFORMANCE</span>
        </motion.h1>

        {/* Two CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="flex flex-col sm:flex-row gap-4 mt-10 sm:mt-12"
        >
          <Link
            to="/tennis"
            className="inline-flex w-full sm:w-auto justify-center items-center gap-3 font-[Inter] text-[10px] tracking-[0.24em] uppercase text-t1-charcoal bg-t1-text-primary px-8 py-4 hover:bg-t1-green-bright transition-colors duration-300 group"
            style={{ fontWeight: 500 }}
          >
            Enter Tennis
            <ArrowRight
              size={14}
              className="group-hover:translate-x-1 transition-transform duration-300"
            />
          </Link>
          <Link
            to="/golf"
            className="inline-flex w-full sm:w-auto justify-center items-center gap-3 font-[Inter] text-[10px] tracking-[0.24em] uppercase text-t1-text-primary border border-t1-text-primary/30 px-8 py-4 hover:border-t1-green-bright hover:text-t1-green-bright transition-colors duration-300 group"
            style={{ fontWeight: 500 }}
          >
            Enter Golf
            <ArrowRight
              size={14}
              className="group-hover:translate-x-1 transition-transform duration-300"
            />
          </Link>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.8 }}
          className="hidden sm:flex absolute bottom-8 right-8 lg:right-16 flex-col items-center gap-3"
        >
          <span
            className="font-[Inter] text-[9px] tracking-[0.4em] uppercase text-t1-text-muted"
            style={{ fontWeight: 400, writingMode: "vertical-rl" }}
          >
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-[1px] h-8 bg-t1-text-muted"
          />
        </motion.div>
      </div>
    </section>
  );
}
