import { motion } from "motion/react";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { PageHero } from "../components/PageHero";
import { SubNavigation } from "../components/SubNavigation";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { ArrowRight, ChevronDown } from "lucide-react";
import { DivisionLogo } from "../components/DivisionLogo";
import { PhotoCarousel } from "../components/PhotoCarousel";
import website2Video from "../../assets/videos/website2.mp4";
import tennisHeroIndoor from "../../assets/tennis/hero-indoor-center.jpg";
import { tennisCoachHeadshots } from "../data/coachImages";
import {
  aplFeaturePhotos,
  tennisActionPhotos,
  tennisFacilitiesPhotos,
  tennisFtaPhotos,
  tennisGalleryPhotos,
} from "../data/websitePhotoSets";
import facility112 from "../../assets/facilities/WSC112.jpg";
import facility113 from "../../assets/facilities/WSC113.jpg";
import facility114 from "../../assets/facilities/WSC114.jpg";
import facility116 from "../../assets/facilities/WSC116.jpg";
import facility117 from "../../assets/facilities/WSC117.jpg";
import facility99 from "../../assets/facilities/WSC99.jpg";
import facility88 from "../../assets/facilities/WSC88.jpg";
import facilityHouseInterior998 from "../../assets/website-photos/optimized/facilities-20240918-998.jpg";

const TennisPathwayDiagram = lazy(() =>
  import("../components/TennisPathwayDiagram").then((module) => ({
    default: module.TennisPathwayDiagram,
  })),
);

const HERO_IMG = tennisHeroIndoor;

const subNavItems = [
  { label: "Overview", id: "overview" },
  { label: "Facilities", id: "facilities" },
  { label: "Academy Programs", id: "programs" },
  { label: "Full-Time Tennis", id: "fulltime" },
  { label: "College Pathway", id: "college" },
  { label: "Tennis Coaches", id: "tennis-coaches" },
  { label: "Tennis Locations", id: "tennis-locations" },
  { label: "Schedule Evaluation", href: "/evaluation?sport=tennis" },
];

const academyPrograms = [
  {
    name: "Tier 1 Foundations",
    ages: "Ages 5-10",
    requirement: "Coach Approval Required | Minimum 2 Days/Week",
    paragraphs: [
      "Tier 1 Foundations is for intermediate players ages 5-8, combining Red and Orange ball training to build a strong technical and tactical base. Players will develop consistent groundstrokes, proper footwork, and refined serve and volley technique using the continental grip.",
      "The class also emphasizes shot selection, court positioning, and point construction, while fostering focus, discipline, and sportsmanship on and off the court.",
    ],
  },
  {
    name: "Tier 1 Junior Academy Prep",
    ages: "Ages 8-12",
    requirement: "Coach Approval Required | Minimum 2 Days/Week",
    paragraphs: [
      "Junior Academy Prep bridges Orange Ball into Green Ball and early competitive tennis for committed players ages 8-12. Training builds controlled pace, rally consistency, and balanced offense and defense through structured, purpose-driven work.",
      "Players develop early ball contact, spacing, recovery, and efficient movement while learning point construction and pattern recognition. Coaching reinforces discipline, decision-making, and emotional control so athletes can compete confidently as the game speeds up.",
    ],
  },
  {
    name: "Tier 1 High School Training",
    ages: "Ages 12+",
    requirement: "Coach Approval Required | Minimum 2 Days/Week",
    paragraphs: [
      "Designed for competitive middle and high school players, this program supports athletes actively competing in tournaments and preparing for high-level match play. Training focuses on advanced serve and return skills, strategic point construction, and tactical decision-making. Sessions emphasize match play scenarios, mental toughness, and developing patterns that match each player's style-helping them perform consistently under pressure.",
    ],
  },
  {
    name: "Tier 1 Junior Academy",
    ages: "Ages 11+",
    requirement: "Coach Approval Required | Minimum 2 Days/Week",
    paragraphs: [
      "An elite-level program for advanced players targeting sectional, national, or collegiate competition. The training emphasizes precision, tactical versatility, and mental resilience in a high-accountability, performance-driven environment.",
    ],
  },
  {
    name: "Tier 1 After School Academy",
    ages: "Ages 11+",
    requirement: "Coach Approval Required | Minimum 3 Days/Week",
    paragraphs: [
      "An elite level training program for advanced players aiming to compete at the sectional, national, or collegiate level. The program is designed for athletes who are fully committed to high performance development and consistent, intentional training.",
      "Sessions emphasize precision, tactical versatility, and execution under pressure. Players are challenged to control pace, depth, and direction while adapting their game plans to different opponents and match situations. Training environments are fast paced and competitive, closely simulating tournament conditions.",
      "Mental resilience and accountability are core elements of the program. Athletes are expected to train with focus, manage adversity, and take ownership of their preparation and performance, setting the foundation for success at the highest levels of junior and collegiate tennis.",
    ],
  },
  {
    name: "Tier 1 Full-Time Academy",
    ages: "Ages 11+",
    requirement: "",
    paragraphs: [
      "Our Tier 1 Full-Time Academy delivers a comprehensive development program integrating personalized physical conditioning, technical skill refinement, tactical strategy training, and mental performance coaching-all tailored to each player's unique strengths and development stage. Players engage in multiple daily training blocks including structured drill sessions, match play against peers and external opponents, mental preparation exercises, and tournament travel opportunities with our coaching staff 4-6 times yearly, creating the complete developmental environment needed for serious tennis advancement.",
    ],
  },
];

const trainingAndLearningBlocks = [
  {
    title: "FULL-TIME LEARNING",
    bullets: [
      "Our comprehensive academic program is designed to work seamlessly alongside elite tennis training.",
      "Includes supervised study sessions and personalized academic support.",
      "Flexible scheduling accomodates tournament travel and training demands.",
      "Helps athletes build time management, independence, and discipline — essential traits for college success.",
      "We maintain close communication with schools to coordinate coursework and monitor student progress.",
      "The result: a balanced, high-performance lifestyle that prepares players for both university academics and athletics.",
    ],
    nestedBullets: [] as string[],
  },
  {
    title: "SPECIALIZED FACILITIES",
    bullets: [
      "Purpose-built space for student-athletes to thrive academically and socially.",
      "Equipped with:",
      "Designed for seamless transitions between structured learning and relaxed downtime.",
      "Encourages both productivity and camaraderie, helping athletes grow on and off the court.",
      "Reflects our mission to develop well-rounded, high-achieving young people.",
    ],
    nestedBullets: [
      "Comfortable workstations",
      "High-speed internet",
      "Academic tools and resources for focused study",
    ],
  },
  {
    title: "LOUNGE SPACES",
    bullets: [
      "Built-in space for recovery and fun between training sessions is key to our holistic athlete development.",
      "Communal lounge areas support:",
      "Helps athletes stay mentally fresh and avoid burnout.",
      "Supports a balanced lifestyle, which is essential for both performance and long-term love of the sport.",
    ],
    nestedBullets: [
      "Team bonding and friendship",
      "A strong sense of belonging within the academy community",
      "Relaxation through recovery tools, recreational games, or just socializing",
    ],
  },
  {
    title: "WALKING DISTANCE TO COURTS",
    bullets: [
      "Just steps from the FTA House, creating an integrated training and learning environment.",
      "Maximizes efficiency and convenience — no commuting needed between sessions.",
      "Allows for smooth transitions between:",
      "Saves athletes time and energy, keeping the daily schedule focused and productive.",
      "Reinforces our core philosophy: academic and athletic excellence go hand in hand.",
    ],
    nestedBullets: [
      "On-court training",
      "Academic work",
      "Recovery and downtime",
    ],
  },
];

const sampleTrainingDay = [
  "Feeding/Footwork: 7:30am - 8:00am",
  "Drilling: 8:00am - 10:00am",
  "School/Lunch: 10:00am - 1:00pm",
  "Match Play: 1:00pm - 3:00pm",
  "Fitness: 3:00 - 4:00pm",
];

const fullTimeComponents = [
  "18 Hours of weekly Tennis",
  "8 Sets per week",
  "Technical Stroke Production",
  "Sports Psychology Meetings.",
  "Nutrition",
  "Tennis Specific Athletic Development",
];

const pricingRows = [
  {
    tier: "Full-Time Academy",
    pricing: "$29,500.00 (includes 2 semesters)",
    dropIn: "N/A",
    includes: "Full-time tennis training and academic programs",
  },
  {
    tier: "Weekly",
    pricing: "$900.00 per week",
    dropIn: "Tennis and fitness included",
    includes: "Intensive tennis training and conditioning",
  },
  {
    tier: "Full Day",
    pricing: "$200.00 per day",
    dropIn: "Tennis only",
    includes: "Full-day tennis training",
  },
  {
    tier: "Half Day",
    pricing: "$120.00 per day",
    dropIn: "Tennis only",
    includes: "Half-day tennis training",
  },
];

type BallTone = "red" | "orange" | "green" | "yellow" | "white";

const ballToneStyles: Record<BallTone, { fill: string; stroke: string }> = {
  red: { fill: "#ef4444", stroke: "#7f1d1d" },
  orange: { fill: "#f97316", stroke: "#7c2d12" },
  green: { fill: "#84cc16", stroke: "#365314" },
  yellow: { fill: "#fde047", stroke: "#713f12" },
  white: { fill: "#f8fafc", stroke: "#334155" },
};

const programBallLegend: Array<{ label: string; tones: BallTone[] }> = [
  { label: "Foundations", tones: ["red", "orange"] },
  { label: "Academy Prep", tones: ["orange", "green"] },
  { label: "Junior Academy", tones: ["yellow"] },
  { label: "After School", tones: ["yellow"] },
  { label: "Full-Time", tones: ["white"] },
];

const programBallMap: Record<string, BallTone[]> = {
  "Tier 1 Foundations": ["red", "orange"],
  "Tier 1 Junior Academy Prep": ["orange", "green"],
  "Tier 1 High School Training": ["yellow"],
  "Tier 1 Junior Academy": ["yellow"],
  "Tier 1 After School Academy": ["yellow"],
  "Tier 1 Full-Time Academy": ["white"],
};

const facilitiesSummaryCards = [
  {
    title: "8 Indoor Courts and 1 Outdoor Court",
    description:
      "Train on 8 indoor courts and 1 outdoor court built for year-round development. With professional-grade surfaces, our courts are the battleground where skills are sharpened and champions are made.",
    image: facility99,
    alt: "Indoor tennis courts",
  },
  {
    title: "Full-Time Academy House",
    description:
      "The FTA is a unique, on-site academy house designed specifically with athletes in mind. Spanning 1,300 square feet, this space offers everything an athlete could need for study, peak performance, and relaxation.",
    image: facilityHouseInterior998,
    alt: "Academy house interior",
  },
  {
    title: "Comprehensive Fitness Facility",
    description:
      "Our expansive fitness facility is equipped with modern training equipment, catering to every aspect of an athlete's conditioning. From strength training to recovery, it is designed for tennis-specific fitness regimes.",
    image: facility114,
    alt: "Fitness training facility",
  },
  {
    title: "Located in the Heart of the Northwest",
    description:
      "Our academy is situated in a prime location, accessible and surrounded by the inspiring landscapes of the Northwest, making it an ideal destination for serious athletes.",
    image: facility116,
    alt: "Pacific Northwest training location",
  },
];

const facilitiesDetailCards = [
  {
    title: "8 INDOOR COURTS AND 1 OUTDOOR COURT",
    description:
      "Experience unparalleled training conditions on our 8 indoor courts and 1 outdoor court, available for year-round development. With professional tournament-grade surfaces and exceptional lighting, our facility provides the consistent playing environment serious athletes need to develop precision and technique. These courts serve as the foundation of our academy's success, where daily drilling, match play, and specialized training transform promising players into champions ready to compete at the highest levels.",
    image: facility99,
    alt: "Indoor courts at Tier 1",
  },
  {
    title: "ACADEMY HOUSE",
    description:
      "The Full Time Academy House serves as a comprehensive support hub where tennis athletes can recover, relax, and maintain academic progress between training sessions. Our dedicated facility features specialized recovery rooms, comfortable study spaces with high-speed Wi-Fi, and a vibrant athlete lounge complete with ping pong, mini gym, and social areas to foster community. Students enjoy all the amenities needed for peak performance and academic success during daytime hours, creating the ideal environment to balance the rigorous demands of elite tennis development with essential downtime and educational growth.",
    image: facility88,
    alt: "Tier 1 academy house",
  },
  {
    title: "FITNESS FACILITIES",
    description:
      "Our comprehensive fitness facility offers athletes everything they need for complete physical conditioning and recovery in a clean, well-maintained environment. The spacious gym houses an extensive selection of free weights, cardio equipment, and functional training stations designed to build tennis-specific strength, endurance, and mobility. Athletes benefit from our holistic approach to training that includes recovery amenities like a relaxing sauna, ensuring players can maintain peak performance throughout their development and competitive seasons.",
    image: facility117,
    alt: "Fitness and recovery area",
  },
];

function ProgramBall({ tone }: { tone: BallTone }) {
  const colors = ballToneStyles[tone];
  return (
    <svg viewBox="0 0 100 100" className="h-7 w-7" aria-hidden>
      <circle cx="50" cy="50" r="45" fill={colors.fill} />
      <path d="M16 20 C44 30 44 70 16 80" fill="none" stroke={colors.stroke} strokeWidth="6" />
      <path d="M84 20 C56 30 56 70 84 80" fill="none" stroke={colors.stroke} strokeWidth="6" />
    </svg>
  );
}

function ProgramBallLegend() {
  return (
    <div className="mt-6">
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-3">
        {programBallLegend.map((item) => (
          <div key={item.label} className="border border-t1-border bg-t1-slate-light/50 p-3">
            <div className="flex items-center gap-2">
              {item.tones.map((tone, idx) => (
                <ProgramBall key={`${item.label}-${tone}-${idx}`} tone={tone} />
              ))}
            </div>
            <p
              className="font-[Inter] text-t1-text-primary mt-2"
              style={{ fontSize: "0.8rem", fontWeight: 500, lineHeight: 1.3 }}
            >
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function TennisPage() {
  const [openProgramIndex, setOpenProgramIndex] = useState(0);
  const [selectedCoachId, setSelectedCoachId] = useState<string | null>(null);
  const modalRef = useRef<HTMLElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const selectedCoach = selectedCoachId
    ? tennisCoachHeadshots.find((coach) => coach.id === selectedCoachId && coach.bio)
    : null;

  useEffect(() => {
    if (!selectedCoach) return;

    previousFocusRef.current = document.activeElement as HTMLElement;
    requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedCoachId(null);
        return;
      }

      if (event.key !== "Tab" || !modalRef.current) return;

      const focusableElements = Array.from(
        modalRef.current.querySelectorAll<HTMLElement>(
          "button:not([disabled]), a[href], input, select, textarea, [tabindex]:not([tabindex='-1'])",
        ),
      );

      if (focusableElements.length === 0) return;

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];
      const activeElement = document.activeElement;

      if (event.shiftKey && activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [selectedCoach]);

  return (
    <>
      <PageHero
        label="Tier 1 Performance — Tennis"
        title="TENNIS"
        subtitle="Building complete competitors through a proven long-term development model. From Future Stars to the Full-Time Academy, every athlete follows a structured pathway to reach their highest potential on and off the court."
        image={HERO_IMG}
        video={website2Video}
      />

      <SubNavigation
        items={subNavItems}
        divisionLabel="Tennis"
      />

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
              division="tennis"
              className="px-5 py-3"
              imageClassName="h-8 lg:h-10"
            />
          </motion.div>
        </div>
      </section>

      {/* 2.1 Overview */}
      <section id="overview" className="bg-t1-slate py-24 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-5">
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
                SYSTEM-DRIVEN
                <br />
                DEVELOPMENT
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
                  Tier 1 Tennis follows the USTA American Development Model,
                  providing age-appropriate training that prioritizes long-term
                  athlete development over short-term results. Our coaching staff
                  builds individualized development plans that integrate technical,
                  tactical, physical, and mental training into every stage of the pathway.
                </p>
                <p
                  className="font-[Inter] text-t1-text-secondary"
                  style={{ fontSize: "13px", fontWeight: 300, lineHeight: 1.8 }}
                >
                  Athletes don&apos;t just hit balls — they follow a structured
                  progression model. From red ball introduction through national
                  junior competition, each level has clear benchmarks, competitive
                  expectations, and development goals. Players advance when they&apos;re
                  ready, not when a calendar says so.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="mt-12 border-t border-t1-border"
              >
                <div className="grid grid-cols-2 gap-0">
                  {[
                    { num: "17", label: "Gold Balls" },
                    { num: "1", label: "World number 1" },
                    { num: "80+", label: "Collegiate commits" },
                    { num: "10+", label: "Nationally recognized coaches" },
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
                </div>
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
                aspectClassName="aspect-[4/5]"
                itemClassName="basis-full"
                prioritizeFirstSlide
              />
            </motion.div>
          </div>

          <div className="mt-14">
            <PhotoCarousel
              title="ON-COURT ACTION"
              subtitle="Real match moments, speed points, and tournament reps from Tier 1 athletes."
              slides={tennisActionPhotos}
              aspectClassName="aspect-[15/10]"
            />
          </div>
        </div>
      </section>

      {/* 2.2 Facilities */}
      <section id="facilities" className="bg-t1-charcoal py-24 lg:py-32 border-y border-t1-border">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-[Oswald] text-t1-text-primary text-center mb-14"
            style={{
              fontSize: "clamp(2rem, 3.5vw, 3.5rem)",
              fontWeight: 700,
              letterSpacing: "0.12em",
              lineHeight: 0.95,
            }}
          >
            COMPREHENSIVE FACILITIES
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-[2px]">
            {facilitiesSummaryCards.map((item, i) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="bg-[#0f1216] border border-t1-border"
              >
                <ImageWithFallback
                  src={item.image}
                  alt={item.alt}
                  className="w-full aspect-[4/3] object-cover"
                />
                <div className="p-6 lg:p-7">
                  <h3
                    className="font-[Inter] text-t1-text-primary text-center"
                    style={{ fontSize: "1.05rem", fontWeight: 500, lineHeight: 1.45 }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="font-[Inter] text-[12px] text-t1-text-secondary text-center mt-5"
                    style={{ fontWeight: 300, lineHeight: 1.7 }}
                  >
                    {item.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {facilitiesDetailCards.map((item, i) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="bg-[#0f1216] border border-t1-border overflow-hidden"
              >
                <ImageWithFallback
                  src={item.image}
                  alt={item.alt}
                  className="w-full aspect-[16/10] object-cover"
                />
                <div className="p-7">
                  <h3
                    className="font-[Oswald] text-t1-text-primary"
                    style={{
                      fontSize: "clamp(2.1rem, 4vw, 3.2rem)",
                      fontWeight: 700,
                      letterSpacing: "0.08em",
                      lineHeight: 0.95,
                    }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="font-[Inter] text-[13px] text-t1-text-secondary mt-5"
                    style={{ fontWeight: 300, lineHeight: 1.75 }}
                  >
                    {item.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>

          <div className="mt-14">
            <PhotoCarousel
              title="FACILITIES GALLERY"
              subtitle="Additional facility photos across courts, academy house, and training spaces."
              slides={tennisFacilitiesPhotos}
              aspectClassName="aspect-[16/10]"
            />
          </div>
        </div>
      </section>

      {/* 2.3 Academy Programs */}
      <section id="programs" className="bg-t1-charcoal py-24 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-[Inter] text-[10px] tracking-[0.5em] uppercase text-t1-green-bright block mb-6"
            style={{ fontWeight: 400 }}
          >
            Academy Programs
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
            ACADEMY PATHWAY
          </motion.h2>

          <p
            className="font-[Inter] text-[13px] text-t1-text-secondary mb-10"
            style={{ fontWeight: 300, lineHeight: 1.7 }}
          >
            A WSC Membership is required to book classes and programs.
          </p>

          <p
            className="font-[Inter] text-[10px] tracking-[0.25em] uppercase text-t1-text-muted mb-8"
            style={{ fontWeight: 400 }}
          >
            Hover (desktop) or tap (mobile) a program to expand details.
          </p>

          <div className="mb-12">
            <Suspense
              fallback={
                <div className="border border-t1-border bg-t1-slate/50 p-8 min-h-[280px] animate-pulse" />
              }
            >
              <TennisPathwayDiagram />
            </Suspense>
            <ProgramBallLegend />
          </div>

          <div className="bg-t1-slate border border-t1-border p-8 lg:p-12 mb-12">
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
                <motion.h3
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="font-[Oswald] text-t1-text-primary mb-8"
                  style={{
                    fontSize: "clamp(2rem, 3vw, 3rem)",
                    fontWeight: 700,
                    lineHeight: 0.95,
                  }}
                >
                  Coaching matters.
                  <br />
                  Systems matter more.
                </motion.h3>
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
                    to="/evaluation?sport=tennis"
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

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {academyPrograms.map((program, i) => (
              <motion.div
                key={program.name}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                onMouseEnter={() => setOpenProgramIndex(i)}
                className={`bg-t1-slate p-6 lg:p-7 border transition-colors duration-300 cursor-pointer ${
                  openProgramIndex === i
                    ? "border-t1-green-bright/70 bg-t1-slate-light"
                    : "border-t1-border hover:border-t1-green-bright/40"
                }`}
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenProgramIndex((current) => (current === i ? -1 : i))
                  }
                  className="w-full text-left"
                >
                  {!!programBallMap[program.name]?.length && (
                    <div className="flex items-center gap-2 mb-4">
                      {programBallMap[program.name].map((tone, idx) => (
                        <ProgramBall key={`${program.name}-${tone}-${idx}`} tone={tone} />
                      ))}
                    </div>
                  )}
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3
                        className="font-[Oswald] text-t1-text-primary"
                        style={{ fontSize: "1.8rem", fontWeight: 600, lineHeight: 1 }}
                      >
                        {program.name}
                      </h3>
                      <p
                        className="font-[Inter] text-[12px] text-t1-text-primary mt-3"
                        style={{ fontWeight: 600 }}
                      >
                        {program.ages}
                      </p>
                      {program.requirement && (
                        <p
                          className="font-[Inter] text-[12px] text-t1-text-secondary mt-2"
                          style={{ fontWeight: 300, lineHeight: 1.6 }}
                        >
                          {program.requirement}
                        </p>
                      )}
                    </div>
                    <ChevronDown
                      size={20}
                      className={`text-t1-green-bright mt-1 transition-transform duration-300 ${
                        openProgramIndex === i ? "rotate-180" : "rotate-0"
                      }`}
                    />
                  </div>
                </button>

                <div
                  className={`overflow-hidden transition-all duration-500 ${
                    openProgramIndex === i
                      ? "max-h-[640px] opacity-100 mt-6"
                      : "max-h-[86px] opacity-80 mt-4"
                  }`}
                >
                  {openProgramIndex === i ? (
                    <div className="space-y-4">
                      {program.paragraphs.map((paragraph) => (
                        <p
                          key={paragraph}
                          className="font-[Inter] text-[12px] text-t1-text-secondary"
                          style={{ fontWeight: 300, lineHeight: 1.7 }}
                        >
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  ) : (
                    <p
                      className="font-[Inter] text-[12px] text-t1-text-secondary"
                      style={{
                        fontWeight: 300,
                        lineHeight: 1.7,
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                      }}
                    >
                      {program.paragraphs[0]}
                    </p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-14">
            <PhotoCarousel
              title="TENNIS TRAINING GALLERY"
              subtitle="Additional tennis photos across daily sessions, academy culture, and on-court development."
              slides={tennisGalleryPhotos}
              aspectClassName="aspect-[16/10]"
            />
          </div>
        </div>
      </section>

      {/* 2.3 Full-Time Tennis */}
      <section id="fulltime" className="bg-t1-slate py-24 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-[Inter] text-[10px] tracking-[0.5em] uppercase text-t1-green-bright block mb-6"
            style={{ fontWeight: 400 }}
          >
            Full-Time Tennis Academy
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-[Oswald] text-t1-text-primary mb-4"
            style={{
              fontSize: "clamp(2rem, 4vw, 3.8rem)",
              fontWeight: 700,
              lineHeight: 0.95,
            }}
          >
            TIER 1 FULL TIME
            <br />
            ACADEMY
          </motion.h2>

          <motion.h3
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-[Inter] text-[11px] tracking-[0.4em] uppercase text-t1-text-primary mb-8"
            style={{ fontWeight: 500 }}
          >
            INTERNATIONAL COACHES. LOCAL TRAINING
          </motion.h3>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-[Inter] text-[13px] text-t1-text-secondary max-w-4xl"
            style={{ fontWeight: 300, lineHeight: 1.8 }}
          >
            Tier 1 Performance Full-Time Academy is built for athletes pursuing collegiate and professional tennis. We are the only full-time academy in the section with a dedicated academy house where athletes can spend the day, complete homework, lounge, and recover between training blocks.
          </motion.p>

          <div className="mt-12">
            <PhotoCarousel
              title="FULL-TIME ACADEMY GALLERY"
              subtitle="FTA photos covering training blocks, education support, and daily academy life."
              slides={tennisFtaPhotos}
              aspectClassName="aspect-[16/10]"
            />
          </div>

          <div className="mt-16">
            <motion.h3
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="font-[Oswald] text-t1-text-primary mb-8"
              style={{
                fontSize: "clamp(1.8rem, 3vw, 3rem)",
                fontWeight: 700,
                lineHeight: 1,
              }}
            >
              DEDICATED TRAINING & LEARNING
            </motion.h3>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {trainingAndLearningBlocks.map((block, i) => (
                <motion.div
                  key={block.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.06 }}
                  className="bg-t1-charcoal p-8 border border-t1-border"
                >
                  <h4
                    className="font-[Oswald] text-t1-text-primary mb-6"
                    style={{ fontSize: "1.8rem", fontWeight: 700, letterSpacing: "0.08em", lineHeight: 1.1 }}
                  >
                    {block.title}
                  </h4>
                  <ul className="space-y-3">
                    {block.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3">
                        <div className="w-1 h-1 bg-t1-green-bright mt-2 shrink-0" />
                        <span
                          className="font-[Inter] text-[12px] text-t1-text-secondary"
                          style={{ fontWeight: 300, lineHeight: 1.6 }}
                        >
                          {bullet}
                        </span>
                      </li>
                    ))}
                  </ul>
                  {block.nestedBullets.length > 0 && (
                    <ul className="mt-2 pl-7 space-y-2">
                      {block.nestedBullets.map((item) => (
                        <li key={item} className="list-disc marker:text-t1-green-bright">
                          <span
                            className="font-[Inter] text-[12px] text-t1-text-secondary"
                            style={{ fontWeight: 300, lineHeight: 1.6 }}
                          >
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </motion.div>
              ))}
            </div>
          </div>

          <div className="mt-16">
            <motion.h3
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="font-[Oswald] text-t1-text-primary mb-6"
              style={{
                fontSize: "clamp(1.8rem, 3vw, 3rem)",
                fontWeight: 700,
                lineHeight: 1,
              }}
            >
              WHY FTA?
            </motion.h3>
            <div className="space-y-4 max-w-5xl">
              <p
                className="font-[Inter] text-[13px] text-t1-text-secondary"
                style={{ fontWeight: 300, lineHeight: 1.8 }}
              >
                Tier 1 Full-Time Academy is a place were kids who are serious about chasing their professional and division 1 aspirations train. In todays climate if you are not &quot;all in&quot; your are all out.
              </p>
              <p
                className="font-[Inter] text-[13px] text-t1-text-secondary"
                style={{ fontWeight: 300, lineHeight: 1.8 }}
              >
                Our Professional Team of coaches has been professionally recruited from all over the world to not only maintain and carry on the standards and systems of Tier 1, but also to bring their own expertise to the area.
              </p>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-t1-charcoal p-8 border border-t1-border"
            >
              <h4
                className="font-[Oswald] text-t1-text-primary mb-4"
                style={{ fontSize: "1.8rem", fontWeight: 700, letterSpacing: "0.08em", lineHeight: 1.1 }}
              >
                SAMPLE TRAINING DAY
              </h4>
              <p
                className="font-[Inter] text-[12px] text-t1-text-primary mb-3"
                style={{ fontWeight: 600 }}
              >
                Monday-Friday
              </p>
              <ul className="space-y-2">
                {sampleTrainingDay.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <div className="w-1 h-1 bg-t1-green-bright mt-2 shrink-0" />
                    <span
                      className="font-[Inter] text-[12px] text-t1-text-secondary"
                      style={{ fontWeight: 300, lineHeight: 1.6 }}
                    >
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.06 }}
              className="bg-t1-charcoal p-8 border border-t1-border"
            >
              <h4
                className="font-[Oswald] text-t1-text-primary mb-6"
                style={{ fontSize: "1.8rem", fontWeight: 700, letterSpacing: "0.08em", lineHeight: 1.1 }}
              >
                COMPONENTS
              </h4>
              <ul className="space-y-2">
                {fullTimeComponents.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <div className="w-1 h-1 bg-t1-green-bright mt-2 shrink-0" />
                    <span
                      className="font-[Inter] text-[12px] text-t1-text-secondary"
                      style={{ fontWeight: 300, lineHeight: 1.6 }}
                    >
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.12 }}
              className="bg-t1-charcoal p-8 border border-t1-border"
            >
              <h4
                className="font-[Oswald] text-t1-text-primary mb-6"
                style={{ fontSize: "1.8rem", fontWeight: 700, letterSpacing: "0.08em", lineHeight: 1.1 }}
              >
                THE PNW REALITY
              </h4>
              <p
                className="font-[Inter] text-[12px] text-t1-text-secondary"
                style={{ fontWeight: 300, lineHeight: 1.7 }}
              >
                With PNW&apos;s court availability. The Full-Time academy gives you and your child a unique ability to train and follow your kids passion, without comprising schooling and your way of life.
              </p>
            </motion.div>
          </div>

          <div className="mt-16">
            <motion.h3
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="font-[Oswald] text-t1-text-primary mb-6"
              style={{
                fontSize: "clamp(1.8rem, 3vw, 3rem)",
                fontWeight: 700,
                lineHeight: 1,
              }}
            >
              Tier 1 Performance Academy Pricing
            </motion.h3>

            <div
              className="overflow-x-auto border border-t1-border"
              tabIndex={0}
              role="region"
              aria-label="Tier 1 Performance Academy pricing table"
            >
              <table className="w-full min-w-[760px] border-collapse">
                <thead>
                  <tr className="bg-t1-charcoal">
                    {["Tier", "Pricing", "Drop-in", "Includes"].map((header) => (
                      <th
                        key={header}
                        className="text-left p-4 border-b border-r border-t1-border last:border-r-0"
                        scope="col"
                      >
                        <span
                          className="font-[Oswald] text-[13px] tracking-[0.08em] uppercase text-t1-text-primary"
                          style={{ fontWeight: 600 }}
                        >
                          {header}
                        </span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {pricingRows.map((row) => (
                    <tr key={row.tier} className="bg-t1-slate">
                      <td className="p-4 border-b border-r border-t1-border">
                        <span className="font-[Inter] text-[12px] text-t1-text-primary" style={{ fontWeight: 500 }}>
                          {row.tier}
                        </span>
                      </td>
                      <td className="p-4 border-b border-r border-t1-border">
                        <span className="font-[Inter] text-[12px] text-t1-text-secondary" style={{ fontWeight: 300 }}>
                          {row.pricing}
                        </span>
                      </td>
                      <td className="p-4 border-b border-r border-t1-border">
                        <span className="font-[Inter] text-[12px] text-t1-text-secondary" style={{ fontWeight: 300 }}>
                          {row.dropIn}
                        </span>
                      </td>
                      <td className="p-4 border-b border-t1-border">
                        <span className="font-[Inter] text-[12px] text-t1-text-secondary" style={{ fontWeight: 300 }}>
                          {row.includes}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p
              className="mt-4 font-[Inter] text-[11px] text-t1-text-muted"
              style={{ fontWeight: 300, lineHeight: 1.7 }}
            >
              Full-Time Academy tuition is based on semesters. Each semester is 5 months long. *All prices subject to sales tax
            </p>
          </div>
        </div>
      </section>

      {/* 2.5 College Pathway */}
      <section id="college" className="bg-t1-slate py-24 lg:py-32">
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
                College Pathway
              </motion.span>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="font-[Oswald] text-t1-text-primary mb-8"
                style={{
                  fontSize: "clamp(2rem, 3vw, 3rem)",
                  fontWeight: 700,
                  lineHeight: 0.95,
                }}
              >
                FROM ACADEMY
                <br />
                TO <span className="text-t1-green-bright">CAMPUS</span>
              </motion.h2>
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="font-[Inter] text-[12px] text-t1-text-secondary"
                style={{ fontWeight: 300, lineHeight: 1.7 }}
              >
                College tennis recruiting is a process that begins early and requires
                strategic planning. Our coaching staff works directly with High Performance
                and Full-Time athletes to build recruiting profiles, identify target programs,
                and manage the communication timeline with college coaches from D1 through D3.
              </motion.p>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <div className="space-y-0 border-t border-t1-border">
                {[
                  {
                    title: "RECRUITING PROFILE & VIDEO",
                    desc: "Athletes build professional recruiting profiles including match video highlights, UTR and USTA ranking history, academic transcripts, and coach recommendation letters.",
                  },
                  {
                    title: "TARGETED SCHOOL LIST",
                    desc: "Coaches help athletes identify realistic target, reach, and safety programs based on playing level, academic profile, geographic preference, and program culture.",
                  },
                  {
                    title: "COACH COMMUNICATION",
                    desc: "Structured outreach timeline aligned with NCAA recruiting rules. Athletes learn to initiate contact, follow up professionally, and manage dialogue with college coaching staffs.",
                  },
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
                      style={{
                        fontSize: "0.95rem",
                        fontWeight: 600,
                        letterSpacing: "0.08em",
                        lineHeight: 1.2,
                      }}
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
                  to="/recruiting"
                  className="inline-flex items-center gap-3 font-[Inter] text-[10px] tracking-[0.25em] uppercase text-t1-text-secondary hover:text-t1-green-bright transition-colors duration-300 group"
                  style={{ fontWeight: 400 }}
                >
                  Full Recruiting Details
                  <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2.6 Tennis Coaches */}
      <section id="tennis-coaches" className="bg-t1-charcoal py-24 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-[Inter] text-[10px] tracking-[0.5em] uppercase text-t1-green-bright block mb-6"
            style={{ fontWeight: 400 }}
          >
            Tennis Coaches
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-[Oswald] text-t1-text-primary mb-16"
            style={{
              fontSize: "clamp(2rem, 3vw, 3rem)",
              fontWeight: 700,
              lineHeight: 0.95,
            }}
          >
            DIVISION STAFF
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[2px]">
            {tennisCoachHeadshots.map((coach, i) => (
              <motion.div
                key={coach.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className={`relative overflow-hidden group ${coach.bio ? "cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-t1-green-bright/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#10141d]" : ""}`}
                onClick={() => {
                  if (coach.bio) setSelectedCoachId(coach.id);
                }}
                onKeyDown={(event) => {
                  if (!coach.bio) return;
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setSelectedCoachId(coach.id);
                  }
                }}
                role={coach.bio ? "button" : undefined}
                tabIndex={coach.bio ? 0 : undefined}
                aria-label={coach.bio ? `Open biography for ${coach.name}` : undefined}
              >
                <div className="relative aspect-[3/4] overflow-hidden">
                  <ImageWithFallback
                    src={coach.image}
                    alt={coach.name}
                    className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(26,29,33,0.95) 0%, rgba(26,29,33,0.3) 40%, rgba(26,29,33,0.1) 100%)",
                    }}
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
                    <h3
                      className="font-[Oswald] text-t1-text-primary"
                      style={{ fontSize: "1.5rem", fontWeight: 700, lineHeight: 1 }}
                    >
                      {coach.name}
                    </h3>
                    <span
                      className="font-[Inter] text-[10px] tracking-[0.35em] uppercase text-t1-green-bright mt-2 block"
                      style={{ fontWeight: 400 }}
                    >
                      {coach.role}
                    </span>
                  </div>
                  <div className="absolute top-0 left-0 h-[2px] bg-t1-green-bright w-0 group-hover:w-full transition-all duration-700" />
                </div>
              </motion.div>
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
            ref={modalRef}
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
                ref={closeButtonRef}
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

      {/* 2.7 Tennis Locations */}
      <section id="tennis-locations" className="bg-t1-slate py-24 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-[Inter] text-[10px] tracking-[0.5em] uppercase text-t1-green-bright block mb-6"
            style={{ fontWeight: 400 }}
          >
            Tennis Locations
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-[Oswald] text-t1-text-primary mb-16"
            style={{
              fontSize: "clamp(2rem, 3vw, 3rem)",
              fontWeight: 700,
              lineHeight: 0.95,
            }}
          >
            WHERE WE TRAIN
          </motion.h2>

          <div className="grid grid-cols-1 gap-8">
            {[
              {
                name: "WOODINVILLE",
                state: "Washington",
                features: ["8 Indoor Courts and 1 Outdoor Court", "Performance Gym", "Full-Time Academy House"],
                status: "Active",
              },
            ].map((loc, i) => (
              <motion.div
                key={loc.name}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-t1-charcoal p-8 border border-t1-border"
              >
                <span
                  className={`font-[Inter] text-[10px] tracking-[0.3em] uppercase block mb-4 ${
                    loc.status === "Active" ? "text-t1-green-bright" : "text-amber-400"
                  }`}
                  style={{ fontWeight: 400 }}
                >
                  {loc.status}
                </span>
                <h3
                  className="font-[Oswald] text-t1-text-primary mb-1"
                  style={{ fontSize: "1.5rem", fontWeight: 700, lineHeight: 1 }}
                >
                  {loc.name}
                </h3>
                <span
                  className="font-[Inter] text-[11px] text-t1-text-muted block mb-6"
                  style={{ fontWeight: 300 }}
                >
                  {loc.state}
                </span>
                <div className="space-y-2">
                  {loc.features.map((f) => (
                    <div key={f} className="flex items-center gap-3">
                      <div className="w-1 h-1 bg-t1-green-bright shrink-0" />
                      <span
                        className="font-[Inter] text-[12px] text-t1-text-secondary"
                        style={{ fontWeight: 300 }}
                      >
                        {f}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </>
  );
}
