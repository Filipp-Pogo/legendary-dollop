import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { MapPin, ArrowRight } from "lucide-react";
import { subscribeMediaQuery } from "../lib/mediaQuery";
import facility52 from "../../assets/facilities/WSC52.jpg";
import facility113 from "../../assets/facilities/WSC113.jpg";
import facility112 from "../../assets/facilities/WSC112.jpg";
import facility116 from "../../assets/facilities/WSC116.jpg";
import portlandSkyline from "../../assets/locations/portland-skyline.jpg";
import seattleSkyline from "../../assets/locations/seattle-skyline.jpg";

const BEAVERTON_IMG = facility112;

const PNW_IMG = facility116;

const SEATTLE_HERO_IMG = seattleSkyline;
const PORTLAND_HERO_IMG = portlandSkyline;
const FACILITY_1 = facility52;
const FACILITY_2 = facility113;

const SHOW_PNW_LOCATIONS = false;

export function LocationsPage() {
  const [blendRatio, setBlendRatio] = useState(0.52);
  const [isInteracting, setIsInteracting] = useState(false);
  const [isAutoFlow, setIsAutoFlow] = useState(true);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const rafRef = useRef<number | null>(null);
  const pendingBlendRef = useRef(blendRatio);

  const clamp = (value: number, min: number, max: number) =>
    Math.min(max, Math.max(min, value));

  const updateBlendRatio = (nextRatio: number) => {
    pendingBlendRef.current = clamp(nextRatio, 0.18, 0.82);
    if (rafRef.current !== null) return;
    rafRef.current = requestAnimationFrame(() => {
      setBlendRatio(pendingBlendRef.current);
      rafRef.current = null;
    });
  };

  const setBlendByClientX = (clientX: number, rect: DOMRect) => {
    const ratio = clamp((clientX - rect.left) / rect.width, 0.18, 0.82);
    updateBlendRatio(ratio);
  };

  useEffect(() => {
    const mediaQuery = window.matchMedia("(hover: none), (pointer: coarse)");
    const sync = () => setIsTouchDevice(mediaQuery.matches);
    sync();
    return subscribeMediaQuery(mediaQuery, sync);
  }, []);

  useEffect(() => {
    if (!isAutoFlow || isInteracting || isTouchDevice) {
      return;
    }

    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = 0.52 + Math.sin(elapsed / 1500) * 0.16;
      setBlendRatio(ratio);
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [isAutoFlow, isInteracting, isTouchDevice]);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const seamTop = clamp(blendRatio * 100 - 2.5, 18, 82);
  const seamBottom = clamp(blendRatio * 100 + 2.5, 18, 82);

  return (
    <>
      <section
        className="relative h-[70vh] lg:h-[80vh] w-full overflow-hidden bg-t1-charcoal"
        onPointerEnter={() => {
          if (SHOW_PNW_LOCATIONS) setIsInteracting(true);
        }}
        onPointerMove={(event) => {
          if (!SHOW_PNW_LOCATIONS || isTouchDevice) return;
          const rect = event.currentTarget.getBoundingClientRect();
          setBlendByClientX(event.clientX, rect);
        }}
        onPointerLeave={() => {
          if (SHOW_PNW_LOCATIONS) setIsInteracting(false);
        }}
      >
        <div className="absolute inset-0">
          <ImageWithFallback
            src={SEATTLE_HERO_IMG}
            alt="Seattle location"
            className="w-full h-full object-cover opacity-40"
          />
          {SHOW_PNW_LOCATIONS && (
            <div
              className="absolute inset-0 transition-[clip-path] duration-300"
              style={{
                clipPath: `polygon(${seamTop}% 0, 100% 0, 100% 100%, ${seamBottom}% 100%)`,
              }}
            >
              <ImageWithFallback
                src={PORTLAND_HERO_IMG}
                alt="Portland location"
                className="w-full h-full object-cover opacity-45"
              />
            </div>
          )}

          {SHOW_PNW_LOCATIONS && (
            <>
              <div
                className="absolute top-0 bottom-0 w-[2px] bg-t1-green-bright/80 pointer-events-none transition-[left] duration-300"
                style={{ left: `${blendRatio * 100}%` }}
              />
              <div
                className="absolute top-0 bottom-0 w-36 pointer-events-none transition-[left] duration-300"
                style={{
                  left: `calc(${blendRatio * 100}% - 72px)`,
                  background:
                    "linear-gradient(90deg, rgba(59,130,246,0) 0%, rgba(59,130,246,0.24) 50%, rgba(59,130,246,0) 100%)",
                }}
              />
            </>
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-t1-charcoal via-t1-charcoal/45 to-t1-charcoal/25" />
        </div>

        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "120px 120px",
          }}
        />

        <div className="relative h-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 flex flex-col justify-end pb-20 lg:pb-28">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="font-[Inter] text-[10px] tracking-[0.5em] uppercase text-t1-green-bright block mb-6"
            style={{ fontWeight: 400 }}
          >
            Tier 1 Performance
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
            LOCATIONS
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="font-[Inter] text-t1-text-secondary max-w-lg mt-6"
            style={{ fontSize: "14px", fontWeight: 300, lineHeight: 1.7 }}
          >
            Tier 1 operates inside partner facilities. Purpose-built training environments designed for competitive athlete development.
          </motion.p>

          {SHOW_PNW_LOCATIONS && (
            <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <button
              type="button"
              onClick={() => {
                setIsAutoFlow(false);
                setBlendRatio(0.32);
              }}
              className="px-4 py-2 border border-t1-border bg-t1-charcoal/65 hover:border-t1-green-bright text-t1-text-primary font-[Inter] text-[10px] tracking-[0.25em] uppercase transition-colors"
              style={{ fontWeight: 500 }}
            >
              Seattle Focus
            </button>
            <button
              type="button"
              onClick={() => {
                setIsAutoFlow(false);
                setBlendRatio(0.68);
              }}
              className="px-4 py-2 border border-t1-border bg-t1-charcoal/65 hover:border-t1-green-bright text-t1-text-primary font-[Inter] text-[10px] tracking-[0.25em] uppercase transition-colors"
              style={{ fontWeight: 500 }}
            >
              Portland Focus
            </button>
            <button
              type="button"
              onClick={() => {
                setIsAutoFlow(false);
                setBlendRatio(0.52);
              }}
              className="px-4 py-2 border border-t1-border bg-t1-charcoal/65 hover:border-t1-green-bright text-t1-text-primary font-[Inter] text-[10px] tracking-[0.25em] uppercase transition-colors"
              style={{ fontWeight: 500 }}
            >
              Blend 50/50
            </button>
            <button
              type="button"
              onClick={() => setIsAutoFlow(true)}
              className={`px-4 py-2 border bg-t1-charcoal/65 hover:border-t1-green-bright text-t1-text-primary font-[Inter] text-[10px] tracking-[0.25em] uppercase transition-colors ${
                isAutoFlow ? "border-t1-green-bright" : "border-t1-border"
              }`}
              style={{ fontWeight: 500 }}
            >
              Auto Flow
            </button>
          </motion.div>
          )}

          {SHOW_PNW_LOCATIONS && (
            <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.0 }}
            className="mt-5 sm:hidden max-w-xs"
          >
            <label
              htmlFor="location-blend-slider"
              className="font-[Inter] text-[10px] tracking-[0.28em] uppercase text-t1-text-secondary block mb-2"
              style={{ fontWeight: 500 }}
            >
              Blend Control
            </label>
            <input
              id="location-blend-slider"
              type="range"
              min={18}
              max={82}
              value={Math.round(blendRatio * 100)}
              onChange={(event) => {
                setIsAutoFlow(false);
                setBlendRatio(Number(event.target.value) / 100);
              }}
              className="w-full accent-[#3B82F6]"
              aria-label="Blend Seattle and Portland location visuals"
            />
            <div className="mt-2 flex items-center justify-between font-[Inter] text-[9px] tracking-[0.24em] uppercase text-t1-text-muted">
              <span>Seattle</span>
              <span>Portland</span>
            </div>
          </motion.div>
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

        {SHOW_PNW_LOCATIONS && (
          <>
            <div className="pointer-events-none absolute bottom-6 left-8 lg:left-16 font-[Inter] text-[10px] tracking-[0.35em] uppercase text-t1-text-primary/70">
              Seattle
            </div>
            <div className="pointer-events-none absolute bottom-6 right-8 lg:right-16 font-[Inter] text-[10px] tracking-[0.35em] uppercase text-t1-text-primary/70">
              Portland
            </div>
            <div
              className={`pointer-events-none absolute hidden sm:block top-[calc(5rem+0.75rem)] right-8 lg:right-16 font-[Inter] text-[10px] tracking-[0.35em] uppercase ${
                isInteracting || isAutoFlow ? "text-t1-green-bright/90" : "text-t1-text-muted"
              }`}
              style={{ fontWeight: 400 }}
            >
              {isInteracting
                ? "Blending Live"
                : isAutoFlow
                  ? "Auto Flow Active"
                  : "Move Cursor To Blend"}
            </div>

            <div
              className="pointer-events-none absolute top-[calc(5rem+0.75rem)] left-1/2 -translate-x-1/2 rounded-full border border-t1-border bg-t1-charcoal/65 px-4 py-2 font-[Inter] text-[10px] tracking-[0.3em] uppercase text-t1-text-secondary"
              style={{ fontWeight: 500 }}
            >
              Seattle x Portland
            </div>
          </>
        )}
      </section>

      {/* Overview */}
      <section className="bg-t1-slate py-24 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5">
              <motion.span
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="font-[Inter] text-[10px] tracking-[0.5em] uppercase text-t1-green-bright block mb-6"
                style={{ fontWeight: 400 }}
              >
                Partner Facility Model
              </motion.span>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="font-[Oswald] text-t1-text-primary mb-8"
                style={{ fontSize: "clamp(2rem, 3.5vw, 3.5rem)", fontWeight: 700, lineHeight: 0.95 }}
              >
                BUILT TO SCALE
              </motion.h2>
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="font-[Inter] text-t1-text-secondary"
                style={{ fontSize: "13px", fontWeight: 300, lineHeight: 1.8 }}
              >
                Tier 1 Performance operates within established sports club
                facilities, bringing our coaching system, performance lab
                infrastructure, and competitive programming into environments
                that already serve athletic communities. This model allows us to
                scale into new markets while maintaining quality.
              </motion.p>
            </div>
            <div className="lg:col-span-6 lg:col-start-7 flex items-end">
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="grid grid-cols-2 gap-0 w-full border-t border-t1-border"
              >
                {[
                  { num: "1", label: "Active Markets" },
                  { num: "2", label: "Sports Divisions" },
                  { num: "10+", label: "Tennis Courts, Driving Range, Gyms, Golf Simulators" },
                  { num: "1", label: "Caliber Sports Network" },
                ].map((s) => (
                  <div key={s.label} className="py-5 pr-6 border-b border-t1-border">
                    <span className="font-[Oswald] text-t1-text-primary block" style={{ fontSize: "2rem", fontWeight: 700, lineHeight: 1 }}>{s.num}</span>
                    <span className="font-[Inter] text-[10px] tracking-[0.2em] uppercase text-t1-text-muted mt-1 block" style={{ fontWeight: 400 }}>{s.label}</span>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Woodinville */}
      <section className="bg-t1-charcoal py-24 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-7"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-[2px]">
                <div className="relative overflow-hidden group">
                  <ImageWithFallback src={FACILITY_1} alt="Indoor courts" className="w-full aspect-[4/3] object-cover group-hover:scale-[1.02] transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-t1-charcoal/60 to-transparent" />
                  <span className="absolute bottom-4 left-4 font-[Inter] text-[10px] tracking-[0.3em] uppercase text-t1-text-secondary" style={{ fontWeight: 400 }}>Indoor Courts</span>
                </div>
                <div className="relative overflow-hidden group">
                  <ImageWithFallback src={FACILITY_2} alt="Performance gym" className="w-full aspect-[4/3] object-cover group-hover:scale-[1.02] transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-t1-charcoal/60 to-transparent" />
                  <span className="absolute bottom-4 left-4 font-[Inter] text-[10px] tracking-[0.3em] uppercase text-t1-text-secondary" style={{ fontWeight: 400 }}>Performance Lab</span>
                </div>
              </div>
            </motion.div>

            <div className="lg:col-span-4 lg:col-start-9 flex flex-col justify-center">
              <div className="flex items-center gap-2 mb-4">
                <MapPin size={14} className="text-t1-green-bright" />
                <span className="font-[Inter] text-[10px] tracking-[0.3em] uppercase text-t1-green-bright" style={{ fontWeight: 400 }}>Washington</span>
              </div>
              <h2 className="font-[Oswald] text-t1-text-primary mb-2" style={{ fontSize: "clamp(2rem, 3vw, 3rem)", fontWeight: 700, lineHeight: 1 }}>WOODINVILLE</h2>
              <span className="font-[Inter] text-[10px] tracking-[0.3em] uppercase text-t1-green-bright block mb-8" style={{ fontWeight: 400 }}>Active — Flagship Location</span>

              <div className="space-y-3">
                {[
                  "Tennis",
                  "Golf",
                  "Full-Time Academy House",
                  "Athletic Performance Lab",
                  "8 Indoor Courts and 1 Outdoor Court",
                  "Performance Gym",
                  "Recovery Suite",
                ].map((f) => (
                  <div key={f} className="flex items-center gap-3">
                    <div className="w-1 h-1 bg-t1-green-bright shrink-0" />
                    <span className="font-[Inter] text-[12px] text-t1-text-secondary" style={{ fontWeight: 300 }}>{f}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Beaverton */}
      {SHOW_PNW_LOCATIONS && (
      <section className="bg-t1-slate py-24 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-4 flex flex-col justify-center">
              <div className="flex items-center gap-2 mb-4">
                <MapPin size={14} className="text-amber-400" />
                <span className="font-[Inter] text-[10px] tracking-[0.3em] uppercase text-amber-400" style={{ fontWeight: 400 }}>Oregon</span>
              </div>
              <h2 className="font-[Oswald] text-t1-text-primary mb-2" style={{ fontSize: "clamp(2rem, 3vw, 3rem)", fontWeight: 700, lineHeight: 1 }}>BEAVERTON</h2>
              <span className="font-[Inter] text-[10px] tracking-[0.3em] uppercase text-amber-400 block mb-8" style={{ fontWeight: 400 }}>Tennis + FTA Launching September 2026</span>

              <div className="space-y-3">
                {[
                  "Tennis",
                  "Full-Time Tennis Academy",
                  "Athletic Performance Lab",
                  "Indoor Courts",
                  "Performance Gym",
                ].map((f) => (
                  <div key={f} className="flex items-center gap-3">
                    <div className="w-1 h-1 bg-amber-400 shrink-0" />
                    <span className="font-[Inter] text-[12px] text-t1-text-secondary" style={{ fontWeight: 300 }}>{f}</span>
                  </div>
                ))}
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-7 lg:col-start-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-[2px]">
                <div className="relative overflow-hidden group">
                  <ImageWithFallback src={BEAVERTON_IMG} alt="Beaverton facility" className="w-full aspect-[4/3] object-cover group-hover:scale-[1.02] transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-t1-charcoal/60 to-transparent" />
                  <span className="absolute bottom-4 left-4 font-[Inter] text-[10px] tracking-[0.3em] uppercase text-t1-text-secondary" style={{ fontWeight: 400 }}>Facility Exterior</span>
                </div>
                <div className="relative overflow-hidden group">
                  <ImageWithFallback src={PNW_IMG} alt="Tennis courts" className="w-full aspect-[4/3] object-cover group-hover:scale-[1.02] transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-t1-charcoal/60 to-transparent" />
                  <span className="absolute bottom-4 left-4 font-[Inter] text-[10px] tracking-[0.3em] uppercase text-t1-text-secondary" style={{ fontWeight: 400 }}>Court Access</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      )}

      {/* Future Markets Note */}
      <section className="bg-t1-charcoal py-16">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-start gap-3"
          >
            <div className="w-1 h-1 bg-t1-text-muted mt-2 shrink-0" />
            <p className="font-[Inter] text-[11px] text-t1-text-muted" style={{ fontWeight: 300, lineHeight: 1.6 }}>
              Tier 1 Performance&apos;s partner facility model is designed for expansion into additional Pacific Northwest and national markets. Location announcements are made through official channels.
            </p>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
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
                style={{ fontSize: "clamp(2rem, 3.5vw, 3.5rem)", fontWeight: 700, lineHeight: 0.95 }}
              >
                TRAIN AT
                <br />
                <span className="text-t1-green-bright">TIER 1</span>
              </motion.h2>
            </div>
            <div className="lg:col-span-4 lg:col-start-9 flex lg:justify-end">
              <Link
                to="/evaluation"
                className="inline-flex items-center gap-3 font-[Inter] text-[11px] tracking-[0.3em] uppercase text-t1-charcoal bg-t1-text-primary px-8 py-4 hover:bg-t1-green-bright transition-colors duration-300 group"
                style={{ fontWeight: 500 }}
              >
                Schedule Evaluation
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
