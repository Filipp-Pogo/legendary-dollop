import { motion } from "motion/react";
import { useState } from "react";
import { Link } from "react-router";
import { PageHero } from "../components/PageHero";
import { SubNavigation } from "../components/SubNavigation";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { ArrowRight } from "lucide-react";
import { DivisionLogo } from "../components/DivisionLogo";
import { PhotoCarousel } from "../components/PhotoCarousel";
import {
  golfShowcasePhotos,
  golfTrainingPhotos,
} from "../data/websitePhotoSets";
import golfHeroVideo from "../../assets/videos/golf-hero.mp4";
import golfHeroPoster from "../../assets/website-photos/optimized/golf-showcase-1.jpg";

const HERO_IMG = golfHeroPoster;
const COURT_RESERVE_URL = "https://app.courtreserve.com/Online/Account/LogIn/6689";

const subNavItems = [
  { label: "Overview", id: "overview" },
  { label: "Player Development", id: "junior" },
  { label: "Full-Time Golf", id: "fulltime" },
  { label: "Competition Model", id: "competition" },
  { label: "Golf Coaches", id: "golf-coaches" },
  { label: "Golf Location", id: "golf-location" },
  { label: "Schedule Evaluation", href: "/evaluation?sport=golf" },
];

const golfPathwayStages = [
  {
    id: "junior-foundations",
    name: "FOUNDATIONS",
    label: "FOUNDATIONS",
    ages: "Typical Age Range: 5-9",
    sessions: "N/A",
    groupMax: "N/A",
    duration: "N/A",
    color: "#ef4444",
    desc: "Focus on basic movement skills, coordination, balance, and a play-based introduction to golf in a fun, low-pressure environment.",
    detail:
      "Athletes develop fundamental golf skills including putting, chipping, and basic full swing mechanics. Emphasis remains on athletic development, confidence, and enjoyment. Competition remains informal and game-based.",
    focus: [
      "Basic movement, coordination, and balance",
      "Putting, chipping, and intro full swing mechanics",
      "Confidence and enjoyment first",
      "Informal, game-based competition only",
    ],
  },
  {
    id: "prep",
    name: "TIER 1 PREP",
    label: "PREP",
    ages: "Age 10-12",
    sessions: "3x per week",
    groupMax: "6 Max",
    duration: "1.5 hours",
    color: "#f97316",
    desc: "Athletes begin structured practice habits, build consistency, and learn basic course management. Training remains the priority over results.",
    detail:
      "Local and developmentally appropriate competition may be introduced while skill acquisition and training quality stay central.",
    focus: [
      "Structured practice habits",
      "Consistency and basic course management",
      "Training first, results second",
      "Local developmental competition",
    ],
  },
  {
    id: "junior-academy",
    name: "TIER 1 JUNIOR ACADEMY",
    label: "JUNIOR ACADEMY",
    ages: "Age 12-15",
    sessions: "3x per week",
    groupMax: "6 Max",
    duration: "1.5 hours",
    color: "#3B82F6",
    desc: "Athletes build technical reliability under pressure, improve physical capacity, and develop focus and goal setting habits.",
    detail:
      "Tournament schedules are structured and intentional, with training volume and quality still outweighing competition volume.",
    focus: [
      "Technical reliability under pressure",
      "Physical capacity development",
      "Focus and goal setting",
      "Structured tournament planning",
    ],
  },
  {
    id: "academy",
    name: "TIER 1 ACADEMY",
    label: "ACADEMY",
    ages: "Age 15-18",
    sessions: "3x per week",
    groupMax: "6 Max",
    duration: "1.5 hours",
    color: "#eab308",
    desc: "Athletes train with intent to compete at a high regional or national level through advanced technical, physical, and mental development.",
    detail:
      "Training includes individualized fitness and recovery planning, mental performance development, and competition modeling.",
    focus: [
      "High-level regional and national preparation",
      "Advanced technical training",
      "Individualized fitness and recovery",
      "Mental performance and competition modeling",
    ],
  },
  {
    id: "full-time-golf-academy",
    name: "TIER 1 FULL-TIME GOLF ACADEMY",
    label: "FULL-TIME",
    ages: "Primary Focus Program",
    sessions: "Year-round",
    groupMax: "Performance Cohort",
    duration: "Managed training blocks",
    color: "#22c55e",
    desc: "Athletes who make golf their primary focus train year-round in a high-performance environment.",
    detail:
      "Training volume and intensity are carefully managed, competition is planned strategically, and preventative breaks and recovery are built into the yearly cycle.",
    focus: [
      "Year-round high-performance structure",
      "Strategic competition planning",
      "Managed training volume and intensity",
      "Preventative breaks and recovery cycle",
    ],
  },
];

export function GolfPage() {
  const [activePathwayId, setActivePathwayId] = useState<string>(golfPathwayStages[0].id);

  return (
    <>
      <PageHero
        label="Tier 1 Performance — Golf"
        title="GOLF"
        subtitle="A data-driven, competition-focused golf development program built on measurable progress. From fundamentals through elite-level tournament play."
        image={HERO_IMG}
        video={golfHeroVideo}
      />

      <SubNavigation items={subNavItems} divisionLabel="Golf" />

      {/* Logo Banner */}
      <section className="bg-t1-charcoal py-10 lg:py-12 border-b border-t1-border">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex items-center justify-center"
          >
            <DivisionLogo
              division="golf"
              className="px-5 py-3"
              imageClassName="h-8 lg:h-10"
            />
          </motion.div>
        </div>
      </section>

      {/* 3.1 Overview */}
      <section id="overview" className="bg-t1-slate py-24 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-6"
            >
              <PhotoCarousel
                slides={golfShowcasePhotos}
                aspectClassName="aspect-[4/5]"
                itemClassName="basis-full"
              />
            </motion.div>

            <div className="lg:col-span-5 lg:col-start-8 flex flex-col justify-center">
              <motion.span
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="font-[Inter] text-[10px] tracking-[0.5em] uppercase text-t1-green-bright block mb-6"
                style={{ fontWeight: 400 }}
              >
                Division Philosophy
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
                DATA-DRIVEN
                <br />
                PRECISION
              </motion.h2>
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="space-y-4"
              >
                <p
                  className="font-[Inter] text-t1-text-secondary"
                  style={{ fontSize: "13px", fontWeight: 300, lineHeight: 1.8 }}
                >
                  Tier 1 Golf integrates Uneekor technologies, GSPro
                  simulators, and structured competitive scheduling to develop
                  complete golfers. Every metric is tracked, and every session
                  builds toward measurable improvement across indoor, outdoor,
                  and APL training environments.
                </p>
                <p
                  className="font-[Inter] text-t1-text-secondary"
                  style={{ fontSize: "13px", fontWeight: 300, lineHeight: 1.8 }}
                >
                  Led by Daniel Jarvie and Stella Kim, the Golf program brings
                  the same structured accountability model that defines Tier 1
                  Tennis to competitive junior golf development.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="grid grid-cols-2 gap-0 mt-12 border-t border-t1-border"
              >
                {[
                  { num: "3", label: "Main Training Areas" },
                  { num: "34", label: "Outdoor Bays" },
                  { num: "4", label: "Indoor Simulators" },
                  { num: "3.5", label: "Acres Of Short Game Area" },
                ].map((s) => (
                  <div key={s.label} className="py-5 pr-6 border-b border-t1-border">
                    <span
                      className="font-[Oswald] text-t1-text-primary block"
                      style={{ fontSize: "2rem", fontWeight: 700, lineHeight: 1 }}
                    >
                      {s.num}
                    </span>
                    <span
                      className="font-[Inter] text-[10px] tracking-[0.2em] uppercase text-t1-text-muted mt-1 block"
                      style={{ fontWeight: 400 }}
                    >
                      {s.label}
                    </span>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 3.2 Player Development Pathway */}
      <section id="junior" className="bg-t1-charcoal py-24 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-[Inter] text-[10px] tracking-[0.5em] uppercase text-t1-green-bright block mb-6"
            style={{ fontWeight: 400 }}
          >
            Player Development Pathway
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
            GOLF PLAYER
            <br />
            DEVELOPMENT PATHWAY
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-[Inter] text-[12px] text-t1-text-secondary mb-10 max-w-5xl"
            style={{ fontWeight: 300, lineHeight: 1.7 }}
          >
            The Tier 1 Golf Player Development Pathway is directly mapped to stages outlined in Golf&apos;s American Development Model (ADM). Each stage reflects recommended athletic, technical, mental, and competitive priorities based on biological and emotional readiness, not just chronological age.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mb-8"
          >
            <a
              href={COURT_RESERVE_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Register in Court Reserve (opens in new tab)"
              className="inline-flex items-center gap-3 font-[Inter] text-[10px] tracking-[0.24em] uppercase text-t1-text-secondary hover:text-t1-green-bright transition-colors duration-300"
              style={{ fontWeight: 400 }}
            >
              Register in Court Reserve
            </a>
          </motion.div>

          <div className="space-y-0 border-t border-t1-border">
            {golfPathwayStages.map((stage, i) => {
              const isActive = activePathwayId === stage.id;
              const stageMeta = stage.sessions === "N/A" ? stage.ages : `${stage.ages} — ${stage.sessions}`;

              return (
                <motion.div
                  key={stage.id}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="border-b border-t1-border"
                >
                  <button
                    type="button"
                    onClick={() => setActivePathwayId((prev) => (prev === stage.id ? "" : stage.id))}
                    className={`w-full text-left grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 py-7 transition-colors duration-300 ${isActive ? "bg-t1-slate/25" : "hover:bg-t1-slate/20"}`}
                    aria-expanded={isActive}
                    aria-controls={`golf-pathway-panel-${stage.id}`}
                  >
                    <div className="lg:col-span-3 flex items-start gap-4">
                      <div className="w-3 h-3 mt-1 shrink-0" style={{ backgroundColor: stage.color }} />
                      <div>
                        <span
                          className="font-[Oswald] text-[18px] tracking-[0.05em] block"
                          style={{ fontWeight: 600, color: stage.color }}
                        >
                          {stage.label}
                        </span>
                        <span
                          className="font-[Inter] text-[10px] tracking-[0.3em] uppercase text-t1-text-muted mt-1 block"
                          style={{ fontWeight: 400 }}
                        >
                          {stageMeta}
                        </span>
                      </div>
                    </div>

                    <div className="lg:col-span-4">
                      <p
                        className="font-[Inter] text-[12px] text-t1-text-secondary"
                        style={{ fontWeight: 300, lineHeight: 1.7 }}
                      >
                        {stage.desc}
                      </p>
                    </div>

                    <div className="lg:col-span-5">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2">
                        {stage.focus.map((item, j) => (
                          <div key={j} className="flex items-start gap-3 py-1">
                            <div className="w-1 h-1 bg-t1-green-bright mt-2 shrink-0" />
                            <span
                              className="font-[Inter] text-[12px] text-t1-text-secondary"
                              style={{ fontWeight: 300, lineHeight: 1.6 }}
                            >
                              {item}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </button>

                  {isActive && (
                    <div
                      id={`golf-pathway-panel-${stage.id}`}
                      className="px-4 lg:px-7 pb-8 pt-1 border-t border-t1-border bg-t1-slate/10"
                    >
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8">
                        <div className="lg:col-span-3">
                          <p className="font-[Oswald] text-[0.9rem] tracking-[0.08em] text-t1-text-primary uppercase mb-2" style={{ fontWeight: 600 }}>
                            {stage.name}
                          </p>
                          <div className="space-y-1">
                            <p className="font-[Inter] text-[11px] text-t1-text-secondary" style={{ fontWeight: 300 }}>Group Size: {stage.groupMax}</p>
                            <p className="font-[Inter] text-[11px] text-t1-text-secondary" style={{ fontWeight: 300 }}>Schedule: {stage.sessions}</p>
                            <p className="font-[Inter] text-[11px] text-t1-text-secondary" style={{ fontWeight: 300 }}>Session Length: {stage.duration}</p>
                          </div>
                        </div>
                        <div className="lg:col-span-9">
                          <p className="font-[Inter] text-[12px] text-t1-text-secondary mb-3" style={{ fontWeight: 300, lineHeight: 1.7 }}>
                            {stage.detail}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-t1-slate py-24 lg:py-32 border-y border-t1-border">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            <div className="lg:col-span-7">
              <motion.span
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="font-[Inter] text-[10px] tracking-[0.5em] uppercase text-t1-green-bright block mb-6"
                style={{ fontWeight: 400 }}
              >
                WHY TIER 1
              </motion.span>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="font-[Oswald] text-t1-text-primary mb-8"
                style={{ fontSize: "clamp(2rem, 3vw, 3rem)", fontWeight: 700, lineHeight: 0.95 }}
              >
                Coaching matters.
                <br />
                Systems matter more.
              </motion.h2>
              <div className="space-y-4">
                <p
                  className="font-[Inter] text-[12px] text-t1-text-secondary"
                  style={{ fontWeight: 300, lineHeight: 1.7 }}
                >
                  There are many ways to run a session. Building a player requires structure.
                </p>
                <p
                  className="font-[Inter] text-[12px] text-t1-text-secondary"
                  style={{ fontWeight: 300, lineHeight: 1.7 }}
                >
                  At Tier 1, development follows defined standards. Progression is earned, not assumed.
                </p>
                <p
                  className="font-[Inter] text-[12px] text-t1-text-secondary"
                  style={{ fontWeight: 300, lineHeight: 1.7 }}
                >
                  Repetition shapes technique. Technique shapes results. Early foundations save time.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-t1-charcoal border border-t1-border p-6 lg:p-7">
                <p
                  className="font-[Oswald] text-t1-text-primary"
                  style={{ fontSize: "1.6rem", fontWeight: 600, lineHeight: 1.05 }}
                >
                  Technique compounds. So do mistakes.
                </p>
                <p
                  className="font-[Inter] text-[10px] tracking-[0.3em] uppercase text-t1-green-bright mt-5"
                  style={{ fontWeight: 400 }}
                >
                  Clarity. Consistency. Progression.
                </p>
              </div>

              <div className="mt-8">
                <Link
                  to="/evaluation?sport=golf"
                  className="inline-flex items-center gap-3 font-[Inter] text-[10px] tracking-[0.3em] uppercase text-t1-charcoal bg-t1-text-primary px-8 py-4 hover:bg-t1-green-bright transition-colors duration-300 group"
                  style={{ fontWeight: 500 }}
                >
                  Schedule Evaluation
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-t1-slate py-20 lg:py-24 border-y border-t1-border">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16">
          <PhotoCarousel
            title="GOLF TRAINING GALLERY"
            subtitle="Golf-labeled photos from training sessions, range work, and technology-supported development."
            slides={golfTrainingPhotos}
            aspectClassName="aspect-[16/10]"
          />
        </div>
      </section>

      {/* 3.3 Full-Time Golf */}
      <section id="fulltime" className="bg-t1-slate py-24 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5">
              <motion.span
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="font-[Inter] text-[10px] tracking-[0.5em] uppercase text-amber-400 block mb-6"
                style={{ fontWeight: 400 }}
              >
                Launching September 2026
              </motion.span>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="font-[Oswald] text-t1-text-primary mb-6"
                style={{
                  fontSize: "clamp(2rem, 3vw, 3rem)",
                  fontWeight: 700,
                  lineHeight: 0.95,
                }}
              >
                FULL-TIME
                <br />
                GOLF ACADEMY
              </motion.h2>
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="font-[Inter] text-[12px] text-t1-text-secondary mb-8"
                style={{ fontWeight: 300, lineHeight: 1.7 }}
              >
                <span
                  className="block font-[Oswald] text-t1-green-bright uppercase mb-3"
                  style={{ fontSize: "1rem", fontWeight: 600, letterSpacing: "0.08em", lineHeight: 1.1 }}
                >
                  Only Full-Time Golf Program In The PNW
                </span>
                The Full-Time Golf Academy is forming its founding class with
                daily structured training, APL integration, competition
                planning, and full recruiting support built into the model from
                the ground up.
              </motion.p>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <div className="space-y-0 border-t border-t1-border">
                {[
                  { title: "DAILY STRUCTURE", desc: "Practice rounds, range sessions, short game work, and performance lab training integrated into a daily schedule." },
                  { title: "APL INTEGRATION", desc: "Golf-specific strength, rotational power, and mobility programming through the Athletic Performance Lab." },
                  { title: "COMPETITION PLAN", desc: "Strategic tournament scheduling across regional and national circuits, with on-site coaching support." },
                  { title: "RECRUITING SUPPORT", desc: "Timeline management, showcase tournament selection, and professional communication coaching." },
                ].map((item, i) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.08 }}
                    className="py-6 border-b border-t1-border"
                  >
                    <h3
                      className="font-[Oswald] text-t1-text-primary mb-2"
                      style={{ fontSize: "0.95rem", fontWeight: 600, letterSpacing: "0.08em", lineHeight: 1.2 }}
                    >
                      {item.title}
                    </h3>
                    <p
                      className="font-[Inter] text-[12px] text-t1-text-secondary"
                      style={{ fontWeight: 300, lineHeight: 1.7 }}
                    >
                      {item.desc}
                    </p>
                  </motion.div>
                ))}
              </div>
              <div className="mt-8">
                <Link
                  to="/apply"
                  className="inline-flex items-center gap-3 font-[Inter] text-[10px] tracking-[0.3em] uppercase text-t1-charcoal bg-t1-text-primary px-8 py-4 hover:bg-t1-green-bright transition-colors duration-300 group"
                  style={{ fontWeight: 500 }}
                >
                  Apply Now for Training
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3.4 Competition Model */}
      <section id="competition" className="bg-t1-charcoal py-24 lg:py-32">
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
                Competition Model
              </motion.span>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="font-[Oswald] text-t1-text-primary mb-8"
                style={{ fontSize: "clamp(2rem, 3vw, 3rem)", fontWeight: 700, lineHeight: 0.95 }}
              >
                STRATEGIC
                <br />
                COMPETITION
              </motion.h2>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <div className="space-y-0">
                {[
                  { title: "REGIONAL EVENTS", desc: "Pacific Northwest junior circuit as the foundation for competitive development and ranking progression." },
                  { title: "NATIONAL PATHWAY", desc: "AJGA, PGA Junior Tour, and national championship exposure for elite-level athletes." },
                  { title: "RECRUITING EXPOSURE", desc: "Tournament selection optimized for college coach visibility and recruiting timeline alignment." },
                ].map((item, i) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.08 }}
                    className="py-6 border-b border-t1-border"
                  >
                    <h3
                      className="font-[Oswald] text-t1-text-primary mb-2"
                      style={{ fontSize: "0.95rem", fontWeight: 600, letterSpacing: "0.08em", lineHeight: 1.2 }}
                    >
                      {item.title}
                    </h3>
                    <p
                      className="font-[Inter] text-[12px] text-t1-text-secondary"
                      style={{ fontWeight: 300, lineHeight: 1.7 }}
                    >
                      {item.desc}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Golf Photo Banner */}
      <section className="bg-t1-charcoal py-20 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16">
          <PhotoCarousel
            title="RANGE + COMPETITION DETAIL"
            subtitle="Additional golf gallery moments across swing work, course prep, and competitive standards."
            slides={[...golfShowcasePhotos, ...golfTrainingPhotos]}
            aspectClassName="aspect-[18/10]"
            itemClassName="basis-[92%] sm:basis-1/2 xl:basis-1/3"
          />
        </div>
      </section>

      {/* 3.6 Golf Coaches */}
      <section id="golf-coaches" className="bg-t1-charcoal py-24 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-[Inter] text-[10px] tracking-[0.5em] uppercase text-t1-green-bright block mb-6"
            style={{ fontWeight: 400 }}
          >
            Golf Coaches
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-[Oswald] text-t1-text-primary mb-16"
            style={{ fontSize: "clamp(2rem, 3vw, 3rem)", fontWeight: 700, lineHeight: 0.95 }}
          >
            DIVISION STAFF
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-[2px]">
            {[
              {
                name: "DANIEL JARVIE",
                role: "Golf Coach",
                image: null,
                creds: [
                  "Coaching profile coming soon",
                  "Program details coming soon",
                  "Competitive background coming soon",
                  "Specialty focus coming soon",
                ],
              },
              {
                name: "STELLA KIM",
                role: "Golf Coach",
                image: null,
                creds: [
                  "Coaching profile coming soon",
                  "Program details coming soon",
                  "Competitive background coming soon",
                  "Specialty focus coming soon",
                ],
              },
            ].map((coach, i) => (
              <motion.div
                key={coach.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="relative overflow-hidden group"
              >
                <div className="relative aspect-[3/4] overflow-hidden">
                  {coach.image ? (
                    <ImageWithFallback
                      src={coach.image}
                      alt={coach.name}
                      className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700"
                    />
                  ) : (
                    <div className="w-full h-full bg-[#10151b] flex items-center justify-center">
                      <span
                        className="font-[Inter] uppercase text-t1-text-muted text-center px-4"
                        style={{ fontSize: "10px", fontWeight: 400, letterSpacing: "0.28em" }}
                      >
                        Photo Coming Soon
                      </span>
                    </div>
                  )}
                  <div
                    className="absolute inset-0"
                    style={{
                      background: "linear-gradient(to top, rgba(26,29,33,0.95) 0%, rgba(26,29,33,0.3) 40%, rgba(26,29,33,0.1) 100%)",
                    }}
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
                    <h3 className="font-[Oswald] text-t1-text-primary" style={{ fontSize: "1.5rem", fontWeight: 700, lineHeight: 1 }}>
                      {coach.name}
                    </h3>
                    <span className="font-[Inter] text-[10px] tracking-[0.35em] uppercase text-t1-green-bright mt-2 block" style={{ fontWeight: 400 }}>
                      {coach.role}
                    </span>
                    <div className="mt-4 space-y-1">
                      {coach.creds.map((c, j) => (
                        <div key={j} className="flex items-center gap-2">
                          <div className="w-1 h-1 bg-t1-green-bright shrink-0" />
                          <span className="font-[Inter] text-[10px] text-t1-text-secondary" style={{ fontWeight: 300 }}>{c}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="absolute top-0 left-0 h-[2px] bg-t1-green-bright w-0 group-hover:w-full transition-all duration-700" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3.7 Golf Location */}
      <section id="golf-location" className="bg-t1-slate py-24 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-[Inter] text-[10px] tracking-[0.5em] uppercase text-t1-green-bright block mb-6"
            style={{ fontWeight: 400 }}
          >
            Golf Location
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-[Oswald] text-t1-text-primary mb-16"
            style={{ fontSize: "clamp(2rem, 3vw, 3rem)", fontWeight: 700, lineHeight: 0.95 }}
          >
            WOODINVILLE ONLY
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-t1-charcoal p-8 lg:p-12 border border-t1-border max-w-2xl"
          >
            <span className="font-[Inter] text-[10px] tracking-[0.3em] uppercase text-t1-green-bright block mb-4" style={{ fontWeight: 400 }}>Active</span>
            <h3 className="font-[Oswald] text-t1-text-primary mb-1" style={{ fontSize: "1.5rem", fontWeight: 700, lineHeight: 1 }}>WOODINVILLE</h3>
            <span className="font-[Inter] text-[11px] text-t1-text-muted block mb-6" style={{ fontWeight: 300 }}>Washington</span>
            <div className="space-y-2">
              {["Driving Range & Short Game Area", "On-Course Training Access", "Performance Lab (APL)", "Indoor Practice Facility"].map((f) => (
                <div key={f} className="flex items-center gap-3">
                  <div className="w-1 h-1 bg-t1-green-bright shrink-0" />
                  <span className="font-[Inter] text-[12px] text-t1-text-secondary" style={{ fontWeight: 300 }}>{f}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

    </>
  );
}
