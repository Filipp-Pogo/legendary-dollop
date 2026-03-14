import { useEffect, useState } from "react";
import { Link } from "react-router";
import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { DivisionLogo } from "./DivisionLogo";
import { subscribeMediaQuery } from "../lib/mediaQuery";
import tennisDivisionImage from "../../assets/website-photos/optimized/tennis-gallery-3.jpg";
import golfDivisionImage from "../../assets/website-photos/optimized/golf-showcase-2.jpg";

const TENNIS_IMG = tennisDivisionImage;
const GOLF_IMG = golfDivisionImage;

function Panel({
  title,
  subtitle,
  image,
  division,
  index,
  to,
  instagramLabel,
  instagramUrl,
}: {
  title: string;
  subtitle: string;
  image: string;
  division: "tennis" | "golf";
  index: number;
  to: string;
  instagramLabel: string;
  instagramUrl: string;
}) {
  const [hovered, setHovered] = useState(false);
  const [touchOptimized, setTouchOptimized] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(hover: none), (pointer: coarse)");
    const syncTouchMode = () => setTouchOptimized(mediaQuery.matches);
    syncTouchMode();
    return subscribeMediaQuery(mediaQuery, syncTouchMode);
  }, []);

  const visualActive = hovered || touchOptimized;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay: index * 0.15 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      className="relative flex-1 min-h-[340px] sm:min-h-[500px] lg:min-h-[600px] overflow-hidden cursor-pointer group"
    >
      <Link to={to} className="absolute inset-0 z-10" aria-label={title} />
      {/* Image */}
      <div
        className="absolute inset-0 transition-transform duration-700 ease-out"
        style={{
          transform: visualActive
            ? touchOptimized
              ? "scale(1.015)"
              : "scale(1.05)"
            : "scale(1)",
        }}
      >
        <ImageWithFallback
          src={image}
          alt={title}
          className="w-full h-full object-cover"
        />
        <div
          className="absolute inset-0 transition-opacity duration-500"
          style={{
            background:
              "linear-gradient(to top, rgba(26,29,33,0.95) 0%, rgba(26,29,33,0.6) 50%, rgba(26,29,33,0.4) 100%)",
            opacity: visualActive ? 0.85 : 1,
          }}
        />
      </div>

      {/* Green accent line at top */}
      <div
        className="absolute top-0 left-0 h-[2px] bg-t1-green-bright transition-all duration-700 ease-out"
        style={{ width: visualActive ? "100%" : "0%" }}
      />

      {/* Content */}
      <div className="relative z-20 h-full flex flex-col justify-end p-6 sm:p-8 lg:p-12 pointer-events-none">
        <DivisionLogo
          division={division}
          className="self-start mb-6 px-4 py-2"
          imageClassName="h-6 lg:h-7"
        />
        <span
          className="font-[Inter] text-[10px] tracking-[0.5em] uppercase text-t1-green-bright mb-4"
          style={{ fontWeight: 400 }}
        >
          {subtitle}
        </span>
        <h2
          className="font-[Oswald] text-t1-text-primary"
          style={{
            fontSize: "clamp(2.5rem, 4vw, 4rem)",
            fontWeight: 700,
            lineHeight: 0.95,
            letterSpacing: "-0.01em",
          }}
        >
          {title}
        </h2>

        {/* Explore link */}
        <div
          className="mt-8 flex items-center gap-4 transition-all duration-500"
          style={{
            opacity: visualActive ? 1 : 0.75,
            transform: visualActive ? "translateX(8px)" : "translateX(0)",
          }}
        >
          <div className="h-[1px] w-8 bg-t1-text-secondary" />
          <span
            className="font-[Inter] text-[10px] tracking-[0.35em] uppercase text-t1-text-secondary"
            style={{ fontWeight: 400 }}
          >
            Explore Program
          </span>
        </div>

        <a
          href={instagramUrl}
          target="_blank"
          rel="noreferrer"
          aria-label={`${title} Instagram (opens in new tab)`}
          className="pointer-events-auto mt-3 inline-flex w-fit items-center font-[Inter] text-[10px] tracking-[0.2em] uppercase text-t1-text-muted hover:text-t1-green-bright transition-colors duration-300"
          style={{ fontWeight: 400 }}
        >
          {instagramLabel}
        </a>
      </div>
    </motion.div>
  );
}

function InstagramLivePanel({
  title,
  handle,
  profileUrl,
  embedUrl,
  cropTop = 182,
}: {
  title: string;
  handle: string;
  profileUrl: string;
  embedUrl: string;
  cropTop?: number;
}) {
  return (
    <div className="bg-t1-slate border border-t1-border">
      <div className="px-5 sm:px-6 pt-5 pb-3 border-b border-t1-border flex items-center justify-between gap-4">
        <span
          className="font-[Inter] text-[10px] tracking-[0.3em] uppercase text-t1-text-secondary"
          style={{ fontWeight: 500 }}
        >
          {title}
        </span>
        <a
          href={profileUrl}
          target="_blank"
          rel="noreferrer"
          aria-label={`${title} Instagram profile (opens in new tab)`}
          className="font-[Inter] text-[10px] tracking-[0.2em] uppercase text-t1-green-bright hover:text-t1-text-primary transition-colors duration-300"
          style={{ fontWeight: 500 }}
        >
          {handle}
        </a>
      </div>

      <div className="px-5 sm:px-6 py-4 border-b border-t1-border">
        <p
          className="font-[Inter] text-[12px] leading-[1.6] text-t1-text-secondary"
          style={{ fontWeight: 300 }}
        >
          Live profile feed from Instagram. Showing the latest grid posts from this account.
        </p>
      </div>

      <div className="relative w-full aspect-[3/2] md:aspect-[5/3] min-h-[260px] sm:min-h-[320px] max-h-[500px] overflow-hidden border-b border-t1-border bg-[#141820]">
        <iframe
          src={embedUrl}
          title={`${title} live Instagram feed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allow="encrypted-media"
          className="absolute left-0 w-full border-0"
          style={{
            top: `-${cropTop}px`,
            height: `calc(100% + ${cropTop + 14}px)`,
          }}
        />
        <div
          className="pointer-events-none absolute top-0 left-0 right-0 h-12"
          style={{
            background:
              "linear-gradient(to bottom, rgba(20,24,32,0.95) 0%, rgba(20,24,32,0.0) 100%)",
          }}
        />
      </div>

      <div className="px-5 sm:px-6 py-4 border-t border-t1-border flex items-center justify-between gap-4">
        <span
          className="font-[Inter] text-[10px] tracking-[0.3em] uppercase text-t1-text-muted"
          style={{ fontWeight: 400 }}
        >
          Live from Instagram
        </span>
        <a
          href={profileUrl}
          target="_blank"
          rel="noreferrer"
          aria-label={`${title} Instagram feed (opens in new tab)`}
          className="font-[Inter] text-[10px] tracking-[0.2em] uppercase text-t1-text-primary hover:text-t1-green-bright transition-colors duration-300"
          style={{ fontWeight: 500 }}
        >
          Open Feed
        </a>
      </div>
    </div>
  );
}

export function SplitIdentitySection() {
  return (
    <section id="academy" className="bg-t1-charcoal">
      {/* Section Label */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 pt-20 sm:pt-24 pb-8">
        <span
          className="font-[Inter] text-[10px] tracking-[0.5em] uppercase text-t1-text-muted"
          style={{ fontWeight: 400 }}
        >
          Two Divisions / One System
        </span>
      </div>

      {/* Panels */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 pb-20 sm:pb-24">
        <div className="flex flex-col lg:flex-row gap-[2px]">
          <Panel
            title="TENNIS"
            subtitle="Competitive Development"
            image={TENNIS_IMG}
            division="tennis"
            index={0}
            to="/tennis"
            instagramLabel="@tier1_performance_pnw"
            instagramUrl="https://www.instagram.com/tier1_performance_pnw/"
          />
          <Panel
            title="GOLF"
            subtitle="Performance Pathway"
            image={GOLF_IMG}
            division="golf"
            index={1}
            to="/golf"
            instagramLabel="@Tier_1_golf"
            instagramUrl="https://www.instagram.com/tier_1_golf/"
          />
        </div>

        <div className="mt-10 sm:mt-12 lg:mt-14">
          <div className="flex items-center justify-between gap-4 mb-6">
            <span
              className="font-[Inter] text-[10px] tracking-[0.45em] uppercase text-t1-text-muted"
              style={{ fontWeight: 400 }}
            >
              Live On Instagram
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-[2px]">
            <InstagramLivePanel
              title="Tennis Instagram"
              handle="@tier1_performance_pnw"
              profileUrl="https://www.instagram.com/tier1_performance_pnw/"
              embedUrl="https://www.instagram.com/tier1_performance_pnw/embed"
              cropTop={180}
            />
            <InstagramLivePanel
              title="Golf Instagram"
              handle="@Tier_1_golf"
              profileUrl="https://www.instagram.com/tier_1_golf/"
              embedUrl="https://www.instagram.com/tier_1_golf/embed"
              cropTop={180}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
