import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { PageHero } from "../components/PageHero";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { tennisCoachHeadshots } from "../data/coachImages";
import { subscribeMediaQuery } from "../lib/mediaQuery";
import coachesHeroImage from "../../assets/website-photos/optimized/golf-woodinville-401.jpg";

const HERO_IMG = coachesHeroImage;

interface CoachData {
  id: string;
  name: string;
  role: string;
  image: string;
  bio?: string[];
}

const coaches: CoachData[] = [...tennisCoachHeadshots];

function CoachCard({
  coach,
  index,
  touchOptimized,
  onNameClick,
}: {
  coach: CoachData;
  index: number;
  touchOptimized: boolean;
  onNameClick: (coach: CoachData) => void;
}) {
  const [hovered, setHovered] = useState(false);
  const visualActive = hovered || touchOptimized;
  const hasBio = Boolean(coach.bio?.length);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: index * 0.06 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => {
        if (hasBio) onNameClick(coach);
      }}
      onKeyDown={(event) => {
        if (!hasBio) return;
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onNameClick(coach);
        }
      }}
      role={hasBio ? "button" : undefined}
      tabIndex={hasBio ? 0 : undefined}
      aria-label={hasBio ? `Open biography for ${coach.name}` : undefined}
      className={`relative overflow-hidden group ${hasBio ? "cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-t1-green-bright/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#10141d]" : ""}`}
    >
      <div className="relative aspect-[3/4] overflow-hidden">
        <ImageWithFallback
          src={coach.image}
          alt={coach.name}
          className="w-full h-full object-cover transition-transform duration-700"
          style={{
            transform: visualActive
              ? touchOptimized
                ? "scale(1.015)"
                : "scale(1.04)"
              : "scale(1)",
          }}
        />
        <div
          className="absolute inset-0 transition-opacity duration-300"
          style={{
            background:
              "linear-gradient(to top, rgba(26,29,33,0.95) 0%, rgba(26,29,33,0.35) 40%, rgba(26,29,33,0.1) 100%)",
            opacity: visualActive ? 1 : 0.85,
          }}
        />
        <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
          {hasBio ? (
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                onNameClick(coach);
              }}
              className="font-[Oswald] text-t1-text-primary text-left hover:text-t1-green-bright transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-t1-green-bright/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#10141d]"
              style={{
                fontSize: "clamp(1.25rem, 1.8vw, 1.7rem)",
                fontWeight: 700,
                lineHeight: 1,
              }}
              aria-label={`Open biography for ${coach.name}`}
            >
              {coach.name}
            </button>
          ) : (
            <h3
              className="font-[Oswald] text-t1-text-primary"
              style={{
                fontSize: "clamp(1.25rem, 1.8vw, 1.7rem)",
                fontWeight: 700,
                lineHeight: 1,
              }}
            >
              {coach.name}
            </h3>
          )}
          <span
            className="font-[Inter] text-[10px] tracking-[0.35em] uppercase text-t1-green-bright mt-2 block"
            style={{ fontWeight: 400 }}
          >
            {coach.role}
          </span>
        </div>
        <div
          className="absolute top-0 left-0 h-[2px] bg-t1-green-bright transition-all duration-700"
          style={{ width: visualActive ? "100%" : "0%" }}
        />
      </div>
    </motion.div>
  );
}

export function CoachesPage() {
  const [touchOptimized, setTouchOptimized] = useState(false);
  const [selectedCoachId, setSelectedCoachId] = useState<string | null>(null);

  const selectedCoach = selectedCoachId
    ? coaches.find((coach) => coach.id === selectedCoachId && coach.bio)
    : null;

  useEffect(() => {
    const mediaQuery = window.matchMedia("(hover: none), (pointer: coarse)");
    const sync = () => setTouchOptimized(mediaQuery.matches);
    sync();
    return subscribeMediaQuery(mediaQuery, sync);
  }, []);

  useEffect(() => {
    if (!selectedCoach) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedCoachId(null);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedCoach]);

  return (
    <>
      <PageHero
        label="Tier 1 Performance"
        title="COACHING STAFF"
        subtitle="Meet the full Tennis coaching team."
        image={HERO_IMG}
      />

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
            Tennis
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
            11 TENNIS COACHES
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[2px]">
            {coaches.map((coach, i) => (
              <CoachCard
                key={coach.id}
                coach={coach}
                index={i}
                touchOptimized={touchOptimized}
                onNameClick={(selected) => setSelectedCoachId(selected.id)}
              />
            ))}
          </div>

        </div>
      </section>

      {selectedCoach?.bio && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[120] bg-[#0b0f16]/80 backdrop-blur-[2px] p-4 sm:p-6 lg:p-8 flex items-center justify-center"
          onClick={() => setSelectedCoachId(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedCoach.name} biography`}
        >
          <motion.article
            initial={{ opacity: 0, y: 12, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.24 }}
            className="w-full max-w-4xl max-h-[86vh] overflow-y-auto border border-t1-border bg-t1-slate p-6 lg:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 mb-6">
              <div>
                <p
                  className="font-[Inter] text-[10px] tracking-[0.3em] uppercase text-t1-green-bright mb-2"
                  style={{ fontWeight: 500 }}
                >
                  About
                </p>
                <h3
                  className="font-[Oswald] text-t1-text-primary"
                  style={{ fontSize: "clamp(1.5rem, 2.2vw, 2rem)", fontWeight: 600, lineHeight: 1 }}
                >
                  {selectedCoach.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCoachId(null)}
                className="font-[Inter] text-[10px] tracking-[0.25em] uppercase text-t1-text-secondary hover:text-t1-text-primary transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-t1-green-bright/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#10141d] px-2 py-1"
                style={{ fontWeight: 500 }}
                aria-label="Close biography"
              >
                Close
              </button>
            </div>

            <div className="space-y-5 pr-1">
              {selectedCoach.bio.map((paragraph) => (
                <p
                  key={paragraph}
                  className="font-[Inter] text-[13px] text-t1-text-secondary"
                  style={{ fontWeight: 300, lineHeight: 1.75 }}
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </motion.article>
        </motion.div>
      )}
    </>
  );
}
