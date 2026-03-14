import { motion } from "motion/react";
import { lazy, Suspense } from "react";
import { Link } from "react-router";
import { ArrowRight, MapPin } from "lucide-react";
import { HeroSection } from "../components/HeroSection";
import { SplitIdentitySection } from "../components/SplitIdentitySection";
import { EditorialBreak } from "../components/EditorialBreak";
import { PhotoCarousel } from "../components/PhotoCarousel";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { aplFeaturePhotos } from "../data/websitePhotoSets";
import seattleSkyline from "../../assets/locations/seattle-skyline.jpg";

const WOODINVILLE_IMG = seattleSkyline;
const MarqueeSection = lazy(() =>
  import("../components/MarqueeSection").then((module) => ({
    default: module.MarqueeSection,
  })),
);
const AlumniSuccessSection = lazy(() =>
  import("../components/AlumniSuccessSection").then((module) => ({
    default: module.AlumniSuccessSection,
  })),
);

export function HomePage() {
  return (
    <>
      {/* 1. Hero */}
      <HeroSection />

      {/* Summer Banner */}
      <section className="bg-[#102169] border-y border-t1-border">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 py-10 lg:py-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
          >
            <div className="lg:col-span-8">
              <span
                className="font-[Inter] text-[10px] tracking-[0.45em] uppercase text-sky-300 block"
                style={{ fontWeight: 500 }}
              >
                Summer 2026
              </span>
              <h2
                className="font-[Oswald] text-white mt-2"
                style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)", fontWeight: 700, lineHeight: 0.95 }}
              >
                SUMMER TRAINING IS LIVE
              </h2>
              <p
                className="font-[Inter] text-zinc-100 mt-4"
                style={{ fontSize: "1rem", fontWeight: 300, lineHeight: 1.6 }}
              >
                View all summer programs, schedules, class pathways, and registration details in one place.
              </p>
            </div>
            <div className="lg:col-span-4 lg:justify-self-end">
              <Link
                to="/summer#summer-training"
                className="inline-flex items-center gap-3 font-[Inter] text-[10px] tracking-[0.28em] uppercase text-t1-charcoal bg-lime-300 px-7 py-4 hover:bg-lime-200 transition-colors duration-300 group"
                style={{ fontWeight: 600 }}
              >
                Go To Summer Section
                <ArrowRight
                  size={14}
                  className="group-hover:translate-x-1 transition-transform duration-300"
                />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Division Overview */}
      <SplitIdentitySection />

      <Suspense fallback={<div className="h-16 bg-t1-charcoal border-y border-t1-border" />}>
        <MarqueeSection />
      </Suspense>

      {/* 3. Athletic Performance Lab Overview */}
      <section className="bg-t1-slate py-24 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-5 flex flex-col justify-center">
              <motion.span
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="font-[Inter] text-[10px] tracking-[0.5em] uppercase text-t1-green-bright block mb-6"
                style={{ fontWeight: 400 }}
              >
                Shared Performance Engine
              </motion.span>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="font-[Oswald] text-t1-text-primary mb-8"
                style={{
                  fontSize: "clamp(2rem, 3.5vw, 3.5rem)",
                  fontWeight: 700,
                  lineHeight: 0.95,
                }}
              >
                ATHLETIC
                <br />
                PERFORMANCE <span className="text-t1-green-bright">LAB</span>
              </motion.h2>
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="font-[Inter] text-t1-text-secondary mb-8"
                style={{ fontSize: "13px", fontWeight: 300, lineHeight: 1.8 }}
              >
                The Athletic Performance Lab powers both Tennis and Golf
                divisions. Movement assessment, strength development, speed
                training, and injury prevention — all built around the specific
                demands of each sport.
              </motion.p>
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <Link
                  to="/apl"
                  className="inline-flex items-center gap-3 font-[Inter] text-[10px] tracking-[0.3em] uppercase text-t1-text-primary border border-t1-text-primary/30 px-6 py-3 hover:border-t1-green-bright hover:text-t1-green-bright transition-colors duration-300 group"
                  style={{ fontWeight: 500 }}
                >
                  Explore the Lab
                  <ArrowRight
                    size={14}
                    className="group-hover:translate-x-1 transition-transform duration-300"
                  />
                </Link>
              </motion.div>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="lg:col-span-6 lg:col-start-7"
            >
              <PhotoCarousel
                slides={aplFeaturePhotos}
                aspectClassName="aspect-[4/3]"
                itemClassName="basis-full"
                prioritizeFirstSlide
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. Full-Time Academy Overview */}
      <section className="bg-t1-charcoal py-24 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-[Inter] text-[10px] tracking-[0.5em] uppercase text-t1-green-bright block mb-6"
            style={{ fontWeight: 400 }}
          >
            Full-Time Academy
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-[Oswald] text-t1-text-primary mb-16"
            style={{
              fontSize: "clamp(2rem, 3.5vw, 3.5rem)",
              fontWeight: 700,
              lineHeight: 0.95,
            }}
          >
            IMMERSIVE DEVELOPMENT
          </motion.h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-[2px]">
            {/* FT Tennis */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-t1-slate p-8 lg:p-12 group hover:bg-t1-slate-light transition-colors duration-300"
            >
              <span
                className="font-[Inter] text-[10px] tracking-[0.4em] uppercase text-t1-green-bright block mb-4"
                style={{ fontWeight: 400 }}
              >
                Now Enrolling
              </span>
              <h3
                className="font-[Oswald] text-t1-text-primary mb-4"
                style={{
                  fontSize: "clamp(1.5rem, 2.5vw, 2rem)",
                  fontWeight: 700,
                  lineHeight: 1,
                }}
              >
                FULL-TIME TENNIS
              </h3>
              <div className="h-[1px] w-8 bg-t1-green-bright mb-4 group-hover:w-14 transition-all duration-500" />
              <p
                className="font-[Inter] text-[12px] text-t1-text-secondary mb-8"
                style={{ fontWeight: 300, lineHeight: 1.7 }}
              >
                Daily immersive training with 20+ hours per week on court,
                integrated Athletic Performance Lab sessions, USTA tournament
                travel, college recruiting support, and coordinated academics.
              </p>
              <Link
                to="/tennis#fulltime"
                className="inline-flex items-center gap-2 font-[Inter] text-[10px] tracking-[0.25em] uppercase text-t1-text-secondary hover:text-t1-green-bright transition-colors duration-300"
                style={{ fontWeight: 400 }}
              >
                Learn More <ArrowRight size={12} />
              </Link>
            </motion.div>

            {/* FT Golf */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-t1-slate p-8 lg:p-12 group hover:bg-t1-slate-light transition-colors duration-300 relative"
            >
              <span
                className="font-[Inter] text-[10px] tracking-[0.4em] uppercase text-amber-400 block mb-4"
                style={{ fontWeight: 400 }}
              >
                Launching September 2026
              </span>
              <h3
                className="font-[Oswald] text-t1-text-primary mb-4"
                style={{
                  fontSize: "clamp(1.5rem, 2.5vw, 2rem)",
                  fontWeight: 700,
                  lineHeight: 1,
                }}
              >
                FULL-TIME GOLF
              </h3>
              <div className="h-[1px] w-8 bg-t1-green-bright mb-4 group-hover:w-14 transition-all duration-500" />
              <p
                className="font-[Inter] text-[12px] text-t1-text-secondary mb-8"
                style={{ fontWeight: 300, lineHeight: 1.7 }}
              >
                Daily training structure, APL integration, structured
                competition plan, and full recruiting support. Founding class
                forming now.
              </p>
              <Link
                to="/golf#fulltime"
                className="inline-flex items-center gap-2 font-[Inter] text-[10px] tracking-[0.25em] uppercase text-t1-text-secondary hover:text-t1-green-bright transition-colors duration-300"
                style={{ fontWeight: 400 }}
              >
                Learn More <ArrowRight size={12} />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      <Suspense
        fallback={<section className="bg-t1-charcoal py-16 lg:py-20 border-y border-t1-border" />}
      >
        <AlumniSuccessSection />
      </Suspense>

      <EditorialBreak />

      {/* 5. Results Snapshot */}
      <section className="bg-t1-charcoal py-24 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-[Inter] text-[10px] tracking-[0.5em] uppercase text-t1-text-muted block mb-6"
            style={{ fontWeight: 400 }}
          >
            Results & Milestones
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-[Oswald] text-t1-text-primary mb-16"
            style={{
              fontSize: "clamp(2rem, 3.5vw, 3.5rem)",
              fontWeight: 700,
              lineHeight: 0.95,
            }}
          >
            COMPETITIVE <span className="text-t1-green-bright">RESULTS</span>
          </motion.h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Tennis Results */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span
                className="font-[Oswald] text-[14px] tracking-[0.15em] text-t1-green-bright block mb-6"
                style={{ fontWeight: 600 }}
              >
                TENNIS
              </span>
              <div className="space-y-0 border-t border-t1-border">
                {[
                  { stat: "9", label: "US Number Ones" },
                  { stat: "17", label: "Gold Balls" },
                  { stat: "80+", label: "College Scholarships" },
                  { stat: "3", label: "World Top 10s" },
                ].map((item, i) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between py-4 border-b border-t1-border"
                  >
                    <span
                      className="font-[Inter] text-[12px] text-t1-text-secondary"
                      style={{ fontWeight: 300 }}
                    >
                      {item.label}
                    </span>
                    <span
                      className="font-[Oswald] text-[20px] text-t1-text-primary"
                      style={{ fontWeight: 700 }}
                    >
                      {item.stat}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Golf Results */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <span
                className="font-[Oswald] text-[14px] tracking-[0.15em] text-t1-green-bright block mb-6"
                style={{ fontWeight: 600 }}
              >
                GOLF
              </span>
              <div className="bg-t1-slate p-8 border border-t1-border">
                <span
                  className="font-[Inter] text-[10px] tracking-[0.4em] uppercase text-amber-400 block mb-4"
                  style={{ fontWeight: 400 }}
                >
                  Founding Class &mdash; September 2026
                </span>
                <h3
                  className="font-[Oswald] text-t1-text-primary mb-4"
                  style={{ fontSize: "1.4rem", fontWeight: 700, lineHeight: 1 }}
                >
                  BUILDING THE FOUNDATION
                </h3>
                <p
                  className="font-[Inter] text-[12px] text-t1-text-secondary mb-6"
                  style={{ fontWeight: 300, lineHeight: 1.7 }}
                >
                  Golf is forming its inaugural class. Junior
                  Development programs are active with Full-Time launching in
                  September. Early athletes shape the culture.
                </p>
                <Link
                  to="/golf"
                  className="inline-flex items-center gap-2 font-[Inter] text-[10px] tracking-[0.25em] uppercase text-t1-green-bright hover:text-t1-text-primary transition-colors duration-300"
                  style={{ fontWeight: 500 }}
                >
                  Explore Golf <ArrowRight size={12} />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 6. Locations Snapshot */}
      <section className="bg-t1-slate py-24 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-[Inter] text-[10px] tracking-[0.5em] uppercase text-t1-green-bright block mb-6"
            style={{ fontWeight: 400 }}
          >
            Training Locations
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-[Oswald] text-t1-text-primary mb-16"
            style={{
              fontSize: "clamp(2rem, 3.5vw, 3.5rem)",
              fontWeight: 700,
              lineHeight: 0.95,
            }}
          >
            TWO MARKETS
          </motion.h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-[2px]">
            {/* Woodinville */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative overflow-hidden group"
            >
              <div className="aspect-[16/9]">
                <ImageWithFallback
                  src={WOODINVILLE_IMG}
                  alt="Woodinville facility"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-t1-charcoal/90 via-t1-charcoal/40 to-transparent" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <div className="flex items-center gap-2 mb-3">
                  <MapPin size={12} className="text-t1-green-bright" />
                  <span
                    className="font-[Inter] text-[10px] tracking-[0.3em] uppercase text-t1-green-bright"
                    style={{ fontWeight: 400 }}
                  >
                    Washington
                  </span>
                </div>
                <h3
                  className="font-[Oswald] text-t1-text-primary mb-2"
                  style={{ fontSize: "1.8rem", fontWeight: 700, lineHeight: 1 }}
                >
                  WOODINVILLE
                </h3>
                <p
                  className="font-[Inter] text-[11px] text-t1-text-secondary"
                  style={{ fontWeight: 300 }}
                >
                  Tennis &bull; Golf &bull; Full-Time &bull; APL
                </p>
              </div>
            </motion.div>

          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-8 flex justify-end"
          >
            <Link
              to="/locations"
              className="inline-flex items-center gap-3 font-[Inter] text-[10px] tracking-[0.25em] uppercase text-t1-text-secondary hover:text-t1-green-bright transition-colors duration-300 group"
              style={{ fontWeight: 400 }}
            >
              View All Locations
              <ArrowRight
                size={12}
                className="group-hover:translate-x-1 transition-transform duration-300"
              />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 7. Final CTA */}
      <section className="bg-t1-charcoal py-24 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="font-[Oswald] text-t1-text-primary"
                style={{
                  fontSize: "clamp(2rem, 3.5vw, 3.5rem)",
                  fontWeight: 700,
                  lineHeight: 0.95,
                }}
              >
                READY TO START YOUR
                <br />
                <span className="text-t1-green-bright">EVALUATION</span>?
              </motion.h2>
            </div>
            <div className="lg:col-span-4 lg:col-start-9 flex lg:justify-end">
              <Link
                to="/evaluation"
                className="inline-flex items-center gap-3 font-[Inter] text-[11px] tracking-[0.3em] uppercase text-t1-charcoal bg-t1-text-primary px-8 py-4 hover:bg-t1-green-bright transition-colors duration-300 group"
                style={{ fontWeight: 500 }}
              >
                Schedule Evaluation
                <ArrowRight
                  size={14}
                  className="group-hover:translate-x-1 transition-transform duration-300"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
