import { motion } from "motion/react";
import type { ReactNode } from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { OptimizedVideo } from "./OptimizedVideo";

interface PageHeroProps {
  label: string;
  title: string;
  subtitle?: string;
  image: string;
  video?: string;
  heroControl?: ReactNode;
}

export function PageHero({
  label,
  title,
  subtitle,
  image,
  video,
  heroControl,
}: PageHeroProps) {
  return (
    <section className="relative h-[72svh] sm:h-[70vh] lg:h-[80vh] w-full overflow-hidden bg-t1-charcoal">
      {/* Background */}
      <div className="absolute inset-0">
        {video ? (
          <OptimizedVideo
            src={video}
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
        ) : (
          <ImageWithFallback
            src={image}
            alt={title}
            className="w-full h-full object-cover opacity-35"
            loading="eager"
            fetchPriority="high"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-t1-charcoal via-t1-charcoal/50 to-t1-charcoal/30" />
      </div>

      {/* Grid texture */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "120px 120px",
        }}
      />

      {heroControl && (
        <div className="absolute inset-x-0 top-0 z-20 pt-20 sm:pt-24 lg:pt-28">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 flex justify-end">
            {heroControl}
          </div>
        </div>
      )}

      {/* Content */}
      <div className="relative h-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 flex flex-col justify-end pb-[4.5rem] sm:pb-20 lg:pb-28">
        <motion.span
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="font-[Inter] text-[10px] tracking-[0.35em] sm:tracking-[0.5em] uppercase text-t1-green-bright block mb-5 sm:mb-6"
          style={{ fontWeight: 400 }}
        >
          {label}
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-[Oswald] text-t1-text-primary max-w-4xl"
          style={{
            fontSize: "clamp(2.5rem, 7vw, 6rem)",
            fontWeight: 700,
            lineHeight: 0.92,
            letterSpacing: "-0.02em",
          }}
        >
          {title}
        </motion.h1>

        {subtitle && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="font-[Inter] text-t1-text-secondary max-w-lg mt-4 sm:mt-6"
            style={{ fontSize: "14px", fontWeight: 300, lineHeight: 1.7 }}
          >
            {subtitle}
          </motion.p>
        )}

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="origin-left mt-10"
        >
          <div className="h-[1px] w-24 bg-t1-green-bright" />
        </motion.div>
      </div>
    </section>
  );
}
