import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { Link } from "react-router";
import { ArrowRight, CalendarDays, ExternalLink, Mail } from "lucide-react";
import { TennisPathwayDiagram } from "../components/TennisPathwayDiagram";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import summerHeroPhotoOne from "../../assets/website-photos/optimized/tennis-action-2.jpg";
import summerHeroPhotoTwo from "../../assets/website-photos/optimized/tennis-action-1.jpg";
import summerHeroPhotoThree from "../../assets/website-photos/optimized/tennis-gallery-6.jpg";
import summerCorePhoto from "../../assets/website-photos/optimized/tennis-action-3.jpg";

const COURT_RESERVE_URL = "https://app.courtreserve.com/Online/Account/LogIn/6689";
const TIER1_EMAIL = "Tier1@woodinvillesportsclub.com";
const INFO_EMAIL = "Tier1@woodinvillesportsclub.com";
const SUMMER_SEASON = "June 29 - August 30";

type ProgramCard = {
  title: string;
  age: string;
  description: string;
  colorClass: string;
  ballColors: BallTone[];
};

type TimelineEvent = {
  time: string;
  activity: string;
  period: "AM" | "PM";
};

type ScheduleCard = {
  title: string;
  subtitle: string;
  note?: string;
  events: TimelineEvent[];
  footer?: string;
};

type RegistrationOption = {
  classType: "Tier 1 Academy Pathway" | "Tier 1 Core";
  className: string;
  dayOptions: string[];
};

type BallTone = "red" | "orange" | "green" | "yellow" | "white";

const currentFamilyNotes = [
  "Registration is by week (not by session).",
  "Manual registration is required through Court Reserve.",
  "Daily drop-ins are available starting 4 weeks before specific camp dates.",
  "Academy Groups (A and B) include on-court training and conditioning.",
  "No afternoon matchplay on Fridays for Group A/B.",
  "Schedule is subject to change based on court availability.",
  "Week 9 (August 25-29) schedule is TBC.",
  "Location will be officially announced closer to summer.",
];

const academyPathwayCards: ProgramCard[] = [
  {
    title: "Foundations",
    age: "Ages 8 & Under",
    description:
      "For intermediate players ages 8 and under, combining Red and Orange ball training to build a strong technical and tactical base.",
    colorClass: "bg-zinc-700",
    ballColors: ["red", "orange"],
  },
  {
    title: "Junior Academy Prep",
    age: "Ages 10 & Under",
    description:
      "For players ages 10 and under transitioning from Orange to Green ball who are committed to building the skills needed for high-level competition.",
    colorClass: "bg-zinc-300 text-zinc-900",
    ballColors: ["orange", "green"],
  },
  {
    title: "Junior Academy",
    age: "Ages 11+",
    description:
      "Elite-level program for advanced players targeting sectional, national, or collegiate competition with precision, tactical versatility, and resilience.",
    colorClass: "bg-zinc-200 text-zinc-900",
    ballColors: ["yellow"],
  },
  {
    title: "After School Academy",
    age: "Ages 11+",
    description:
      "An elite-level training environment focused on high performance development, tactical execution, and matchplay preparation.",
    colorClass: "bg-sky-700 text-white",
    ballColors: ["yellow"],
  },
  {
    title: "Full-Time Academy",
    age: "Ages 11+",
    description:
      "Comprehensive full-time development integrating on-court training, athletic conditioning, match play, and mental performance coaching.",
    colorClass: "bg-sky-200 text-zinc-900",
    ballColors: ["white"],
  },
];

const coreCards: ProgramCard[] = [
  {
    title: "Core JumpStart",
    age: "Ages 3-5",
    description:
      "Core JumpStart is a fun and engaging class for our youngest players (ages 3-5) to learn the basics of the sport.",
    colorClass: "bg-zinc-700",
  },
  {
    title: "Core Red Ball",
    age: "Ages 5-8",
    description:
      "The next step in our Core journey, catering to young tennis enthusiasts aged 5-8 years old.",
    colorClass: "bg-zinc-300 text-zinc-900",
  },
  {
    title: "Core Orange Ball",
    age: "Ages 9-10",
    description:
      "Core Orange Ball is designed for kids aged 9-10 years old who are ready to advance their tennis skills.",
    colorClass: "bg-zinc-200 text-zinc-900",
  },
  {
    title: "Core Green Ball",
    age: "Ages 10-12",
    description:
      "Core Green Ball is tailored for kids aged 10-12 years old seeking to elevate their game.",
    colorClass: "bg-sky-700 text-white",
  },
  {
    title: "Core Yellow Ball",
    age: "Ages 12+",
    description:
      "Core Yellow Ball is designed for kids aged 12 and older looking to excel in tennis.",
    colorClass: "bg-sky-200 text-zinc-900",
  },
];

const academySchedules: ScheduleCard[] = [
  {
    title: "1/2-Day Foundations, Jr. Academy Prep, HS + P.M. Golf or Adventure",
    subtitle: "Half-Day + P.M. Bundle",
    events: [
      { time: "9-10am", activity: "Athletic Development", period: "AM" },
      { time: "10am-12pm", activity: "Tennis", period: "AM" },
      { time: "12-1pm", activity: "Lunch", period: "PM" },
      { time: "1-4pm", activity: "Golf or Adventure Club", period: "PM" },
      { time: "4pm", activity: "Training Ends", period: "PM" },
    ],
  },
  {
    title: "Junior Academy UTR 1.5-3.5",
    subtitle: "Full-Day",
    note: "Academy schedule may adjust closer to summer.",
    events: [
      { time: "8-10am", activity: "Tennis", period: "AM" },
      { time: "10-11am", activity: "Athletic Development", period: "AM" },
      { time: "11am-12pm", activity: "Lunch", period: "PM" },
      { time: "12-2pm", activity: "Matchplay", period: "PM" },
      { time: "2-3pm", activity: "Athletic Development", period: "PM" },
      { time: "3pm", activity: "Training Ends", period: "PM" },
    ],
  },
  {
    title: "Academy Group A UTR 7+",
    subtitle: "Full-Day",
    note: "Academy schedule may adjust closer to summer.",
    events: [
      { time: "8-10am", activity: "Tennis", period: "AM" },
      { time: "10-10:30am", activity: "Athletic Development", period: "AM" },
      { time: "10:30am-12pm", activity: "Lunch", period: "PM" },
      { time: "12-2pm", activity: "Matchplay", period: "PM" },
      { time: "2pm", activity: "Training Ends", period: "PM" },
    ],
  },
  {
    title: "Academy Group B UTR 3.5-7",
    subtitle: "Full-Day",
    note: "Academy schedule may adjust closer to summer.",
    events: [
      { time: "9:30-10am", activity: "Athletic Development", period: "AM" },
      { time: "10am-12pm", activity: "Tennis", period: "AM" },
      { time: "12-12:30pm", activity: "Lunch", period: "PM" },
      { time: "12:30-2pm", activity: "Matchplay", period: "PM" },
      { time: "2pm", activity: "Training Ends", period: "PM" },
    ],
  },
];

const coreSchedules: ScheduleCard[] = [
  {
    title: "A.M. Half-Day Core (JumpStart, Red, 1/2-Day Yellow) + P.M. Bundle",
    subtitle: "Core Schedule",
    events: [
      { time: "9-10am", activity: "Athletic Development", period: "AM" },
      { time: "10am-12pm", activity: "Tennis", period: "AM" },
      { time: "12-1pm", activity: "Lunch", period: "PM" },
      { time: "1-4pm", activity: "Golf or Adventure Club", period: "PM" },
      { time: "4pm", activity: "Training Ends", period: "PM" },
    ],
    footer: "Full or 1/2 Day Yellow is available.",
  },
  {
    title: "Core Yellow (Full Day)",
    subtitle: "Core Schedule",
    events: [
      { time: "9-10am", activity: "Athletic Development", period: "AM" },
      { time: "10am-12pm", activity: "Tennis", period: "AM" },
      { time: "12-1pm", activity: "Lunch", period: "PM" },
      { time: "1-2pm", activity: "Athletic Development", period: "PM" },
      { time: "2-4pm", activity: "Tennis", period: "PM" },
      { time: "4pm", activity: "Training Ends", period: "PM" },
    ],
  },
];

const registrationOptions: RegistrationOption[] = [
  { classType: "Tier 1 Academy Pathway", className: "Foundations", dayOptions: ["Half Day", "Full Day"] },
  { classType: "Tier 1 Academy Pathway", className: "Junior Academy Prep", dayOptions: ["Half Day", "Full Day"] },
  { classType: "Tier 1 Academy Pathway", className: "High School Training", dayOptions: ["Half Day", "Full Day"] },
  { classType: "Tier 1 Academy Pathway", className: "Junior Academy", dayOptions: ["Full Day"] },
  { classType: "Tier 1 Academy Pathway", className: "Academy", dayOptions: ["Full Day"] },
  { classType: "Tier 1 Core", className: "JumpStart", dayOptions: ["Half Day"] },
  { classType: "Tier 1 Core", className: "Red Ball", dayOptions: ["Half Day"] },
  { classType: "Tier 1 Core", className: "Orange Ball", dayOptions: ["Half Day"] },
  { classType: "Tier 1 Core", className: "Green Ball", dayOptions: ["Half Day"] },
  { classType: "Tier 1 Core", className: "Yellow Ball", dayOptions: ["Half Day", "Full Day"] },
];

const pathwayBallLegend: Array<{ label: string; tones: BallTone[] }> = [
  { label: "Foundations", tones: ["red", "orange"] },
  { label: "Academy Prep", tones: ["orange", "green"] },
  { label: "Junior Academy", tones: ["yellow"] },
  { label: "After School", tones: ["yellow"] },
  { label: "Full-Time", tones: ["white"] },
];

const ballToneStyles: Record<BallTone, { fill: string; stroke: string }> = {
  red: { fill: "#ef4444", stroke: "#7f1d1d" },
  orange: { fill: "#f97316", stroke: "#7c2d12" },
  green: { fill: "#84cc16", stroke: "#365314" },
  yellow: { fill: "#fde047", stroke: "#713f12" },
  white: { fill: "#f8fafc", stroke: "#334155" },
};

function TennisBallIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <circle cx="50" cy="50" r="45" fill="#d9f99d" />
      <path d="M16 20 C44 30 44 70 16 80" fill="none" stroke="#14532d" strokeWidth="6" />
      <path d="M84 20 C56 30 56 70 84 80" fill="none" stroke="#14532d" strokeWidth="6" />
    </svg>
  );
}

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

function ProgramBallLegend({ className = "" }: { className?: string }) {
  return (
    <div className={className}>
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-3">
        {pathwayBallLegend.map((item) => (
          <div key={item.label} className="border border-t1-border bg-t1-slate-light/50 p-3">
            <div className="flex items-center gap-2">
              {item.tones.map((tone, idx) => (
                <ProgramBall key={`${item.label}-${tone}-${idx}`} tone={tone} />
              ))}
            </div>
            <p
              className="font-[Inter] text-t1-text-primary mt-2"
              style={{ fontSize: "12px", fontWeight: 500, lineHeight: 1.35 }}
            >
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function ScheduleTimelineCard({ schedule }: { schedule: ScheduleCard }) {
  const amEvents = schedule.events.filter((event) => event.period === "AM");
  const pmEvents = schedule.events.filter((event) => event.period === "PM");

  const renderPeriod = (periodLabel: "A.M." | "P.M.", events: TimelineEvent[]) => (
    <div>
      <div className="grid grid-cols-[48px_1fr] sm:grid-cols-[56px_1fr] items-center gap-2 sm:gap-3">
        <span
          className="font-[Inter] text-[10px] tracking-[0.3em] sm:tracking-[0.35em] uppercase text-sky-400"
          style={{ fontWeight: 600 }}
        >
          {periodLabel}
        </span>
        <div className="h-px bg-sky-400/35" />
      </div>

      <div className="mt-3 space-y-2">
        {events.map((event) => (
          <div
            key={`${periodLabel}-${event.time}-${event.activity}`}
            className="grid grid-cols-[18px_minmax(86px,112px)_minmax(0,1fr)] sm:grid-cols-[22px_minmax(98px,126px)_minmax(0,1fr)] items-start gap-x-2 sm:gap-x-3"
          >
            <span className="mt-[0.38rem] h-3.5 w-3.5 sm:h-4 sm:w-4 rounded-full border-2 border-sky-400 bg-t1-charcoal" />
            <span
              className="font-[Inter] text-[11px] sm:text-[12px] leading-5 text-t1-text-primary whitespace-nowrap"
              style={{ fontWeight: 500 }}
            >
              {event.time}
            </span>
            <span
              className="font-[Inter] text-[11px] sm:text-[12px] leading-5 text-t1-text-secondary min-w-0 break-words"
              style={{ fontWeight: 300 }}
            >
              {event.activity}
            </span>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <article className="border border-t1-border bg-t1-slate p-5 sm:p-6 lg:p-7 h-full">
      <div>
        <h3
          className="font-[Oswald] text-t1-text-primary"
          style={{ fontSize: "clamp(1.45rem, 2.1vw, 1.7rem)", fontWeight: 700, lineHeight: 1.05 }}
        >
          {schedule.title}
        </h3>
        <p
          className="font-[Inter] text-[12px] tracking-[0.25em] uppercase text-t1-green-bright mt-3"
          style={{ fontWeight: 500 }}
        >
          {schedule.subtitle}
        </p>
      </div>
      <div className="mt-4">
        {schedule.note && (
          <p
            className="font-[Inter] text-[12px] text-t1-text-secondary"
            style={{ fontWeight: 300, lineHeight: 1.6 }}
          >
            {schedule.note}
          </p>
        )}
      </div>

      <div className="mt-7">
        <div className="space-y-5">
          {renderPeriod("A.M.", amEvents)}
          {pmEvents.length > 0 && renderPeriod("P.M.", pmEvents)}
        </div>
      </div>

      {schedule.footer && (
        <p
          className="font-[Inter] text-[12px] text-t1-text-muted mt-6"
          style={{ fontWeight: 300 }}
        >
          {schedule.footer}
        </p>
      )}
    </article>
  );
}

export function SummerPage() {
  const [classType, setClassType] = useState<RegistrationOption["classType"] | "">("");
  const [className, setClassName] = useState("");
  const [dayType, setDayType] = useState("");

  const classTypeOptions = useMemo(
    () => [...new Set(registrationOptions.map((item) => item.classType))],
    [],
  );

  const classOptions = useMemo(
    () =>
      registrationOptions
        .filter((item) => !classType || item.classType === classType)
        .map((item) => item.className),
    [classType],
  );

  const dayOptions = useMemo(() => {
    if (!className) return [];
    return (
      registrationOptions.find(
        (option) =>
          option.classType === classType && option.className === className,
      )?.dayOptions ?? []
    );
  }, [className, classType]);

  const registrationUrl = useMemo(() => {
    if (!classType || !className || !dayType) return "";
    const params = new URLSearchParams({
      program: "Summer Training",
      classType,
      className,
      day: dayType,
    });
    return `${COURT_RESERVE_URL}/?${params.toString()}`;
  }, [className, classType, dayType]);

  return (
    <div>
      <section
        id="summer-training"
        className="relative overflow-hidden border-b border-t1-border bg-t1-charcoal pt-24 lg:pt-28"
      >
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.12) 1px, transparent 1px)",
            backgroundSize: "100px 100px",
          }}
        />
        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-16 pb-16 lg:pb-20 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-4 border border-t1-border bg-zinc-800/80 p-8"
            >
              <span
                className="font-[Inter] text-[10px] tracking-[0.35em] uppercase text-sky-400"
                style={{ fontWeight: 500 }}
              >
                Tier 1 Performance
              </span>
              <h1
                className="font-[Oswald] text-lime-300 mt-5"
                style={{
                  fontSize: "clamp(2.4rem, 8vw, 5.6rem)",
                  fontWeight: 700,
                  lineHeight: 0.9,
                  letterSpacing: "-0.01em",
                }}
              >
                TRAIN
                <br />
                WHILE
                <br />
                THEY
                <br />
                REST
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.08 }}
              className="lg:col-span-8 grid grid-cols-3 gap-3"
            >
              <div className="relative overflow-hidden border border-slate-500/50 bg-gradient-to-br from-slate-700 to-slate-900 min-h-[320px] lg:min-h-[520px]">
                <ImageWithFallback
                  src={summerHeroPhotoOne}
                  alt="Summer training athlete in motion"
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/20 to-black/10" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_40%_30%,rgba(125,211,252,0.32),transparent_56%)]" />
              </div>
              <div className="relative overflow-hidden border border-slate-500/50 bg-gradient-to-br from-blue-900 to-slate-800 min-h-[320px] lg:min-h-[520px]">
                <ImageWithFallback
                  src={summerHeroPhotoTwo}
                  alt="Summer tennis player hitting on indoor court"
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/20 to-black/10" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_55%_40%,rgba(56,189,248,0.28),transparent_50%)]" />
              </div>
              <div className="relative overflow-hidden border border-slate-500/50 bg-gradient-to-br from-slate-700 to-blue-950 min-h-[320px] lg:min-h-[520px]">
                <ImageWithFallback
                  src={summerHeroPhotoThree}
                  alt="Tier 1 coach and athlete during summer session"
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/20 to-black/10" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_35%_45%,rgba(163,230,53,0.28),transparent_58%)]" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="bg-zinc-700 py-16 lg:py-20">
        <div className="max-w-[1100px] mx-auto px-6 sm:px-8">
          <h2
            className="font-[Oswald] text-white"
            style={{ fontSize: "clamp(2rem, 5vw, 3.7rem)", fontWeight: 700 }}
          >
            Summer Training
          </h2>
          <p
            className="font-[Inter] text-zinc-100 mt-6"
            style={{ fontSize: "clamp(0.92rem, 1.6vw, 1rem)", fontWeight: 400, lineHeight: 1.5 }}
          >
            Current Tier 1 Core and Academy Families
          </p>

          <div className="mt-8 space-y-5">
            <p
              className="font-[Inter] text-zinc-100 max-w-4xl"
              style={{ fontSize: "clamp(1rem, 1.9vw, 1.08rem)", fontWeight: 300, lineHeight: 1.6 }}
            >
              You already know what makes it special. Summer session is a continuation of the first-rate coaching you get all year, with the same coaches you already know and love.
            </p>
            <p
              className="font-[Inter] text-zinc-100"
              style={{ fontSize: "clamp(0.98rem, 1.8vw, 1.06rem)", fontWeight: 400, lineHeight: 1.55 }}
            >
              {"-> "}
              Head directly to{" "}
              <a
                href={COURT_RESERVE_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="Court Reserve (opens in new tab)"
                className="underline decoration-sky-400 underline-offset-4 hover:text-sky-300 transition-colors"
              >
                Court Reserve
              </a>{" "}
              to secure your spot for summer ({SUMMER_SEASON}).
            </p>
          </div>

          <div className="mt-9 border border-zinc-400/35 bg-zinc-800/55 p-7">
            <h3
              className="font-[Oswald] text-white"
              style={{ fontSize: "1.7rem", fontWeight: 600 }}
            >
              Some things to note
            </h3>
            <ul className="mt-5 space-y-3">
              {currentFamilyNotes.map((note) => (
                <li key={note} className="flex items-start gap-3">
                  <span className="mt-[0.45rem] h-2 w-2 rounded-full bg-sky-400 shrink-0" />
                  <span
                    className="font-[Inter] text-zinc-100"
                    style={{ fontSize: "clamp(0.9rem, 1.42vw, 0.97rem)", fontWeight: 300, lineHeight: 1.55 }}
                  >
                    {note}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-zinc-700 py-16 lg:py-20 border-t border-zinc-600">
        <div className="max-w-[1100px] mx-auto px-6 sm:px-8">
          <h2
            className="font-[Oswald] text-white"
            style={{ fontSize: "clamp(1.8rem, 4vw, 3.2rem)", fontWeight: 700 }}
          >
            Families New to Tier 1 Academy
          </h2>

          <div className="mt-6 space-y-5">
            <p
              className="font-[Inter] text-zinc-100"
              style={{ fontSize: "clamp(0.95rem, 1.7vw, 1.03rem)", fontWeight: 300, lineHeight: 1.6 }}
            >
              Tier 1 tennis offers a complete developmental pathway for players of all abilities, ages 3-18, from your child's first time on the court to elite academy training for tournament competitors. Summer session runs {SUMMER_SEASON}.
            </p>
            <p
              className="font-[Inter] text-zinc-100"
              style={{ fontSize: "clamp(0.95rem, 1.7vw, 1.03rem)", fontWeight: 300, lineHeight: 1.6 }}
            >
              Learn from coaches who have competed at the highest levels: former world-ranked players, Division 1 standouts, and touring professionals. Every program integrates daily Athletic Performance Lab (APL) training with Director of Performance Coach Dom, building the strength, speed, and agility that separate good players from great ones.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="border border-zinc-400/35 bg-zinc-800/55 p-7">
              <h3
                className="font-[Oswald] text-white"
                style={{ fontSize: "1.6rem", fontWeight: 600 }}
              >
                Programs
              </h3>
              <div className="mt-4 space-y-5">
                <div>
                  <p
                    className="font-[Inter] text-sky-300 underline underline-offset-4"
                    style={{ fontSize: "1.02rem", fontWeight: 500 }}
                  >
                    TIER 1 ACADEMY PATHWAY
                  </p>
                  <p
                    className="font-[Inter] text-zinc-200 mt-1"
                    style={{ fontSize: "1rem", fontWeight: 300 }}
                  >
                    (Application/coach approval required)
                  </p>
                  <p
                    className="font-[Inter] text-zinc-100 mt-2"
                    style={{ fontSize: "1.02rem", fontWeight: 300, lineHeight: 1.5 }}
                  >
                    Foundations | Junior Academy Prep | High School | Junior Academy | Academy
                  </p>
                </div>
                <div>
                  <p
                    className="font-[Inter] text-sky-300 underline underline-offset-4"
                    style={{ fontSize: "1.02rem", fontWeight: 500 }}
                  >
                    TIER 1 CORE
                  </p>
                  <p
                    className="font-[Inter] text-zinc-200 mt-1"
                    style={{ fontSize: "1rem", fontWeight: 300 }}
                  >
                    (No prior approval required)
                  </p>
                  <p
                    className="font-[Inter] text-zinc-100 mt-2"
                    style={{ fontSize: "1.02rem", fontWeight: 300, lineHeight: 1.5 }}
                  >
                    JumpStart | Red Ball | Orange Ball | Green Ball | Yellow Ball
                  </p>
                </div>
              </div>
              <ProgramBallLegend className="mt-6" />
            </div>

            <div className="border border-zinc-400/35 bg-zinc-800/55 p-7">
              <h3
                className="font-[Oswald] text-white"
                style={{ fontSize: "1.6rem", fontWeight: 600 }}
              >
                Flexible Scheduling
              </h3>
              <ul className="mt-5 space-y-3">
                <li className="flex gap-3">
                  <span className="mt-[0.45rem] h-2 w-2 rounded-full bg-sky-400 shrink-0" />
                  <span
                    className="font-[Inter] text-zinc-100"
                    style={{ fontSize: "clamp(0.9rem, 1.42vw, 0.97rem)", fontWeight: 300, lineHeight: 1.55 }}
                  >
                    Half-day (9am-12pm or 1pm-4pm) or full-day sessions.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-[0.45rem] h-2 w-2 rounded-full bg-sky-400 shrink-0" />
                  <span
                    className="font-[Inter] text-zinc-100"
                    style={{ fontSize: "clamp(0.9rem, 1.42vw, 0.97rem)", fontWeight: 300, lineHeight: 1.55 }}
                  >
                    Single-day drop-ins available (registration opens 4 weeks prior to camp date).
                  </span>
                </li>
              </ul>

              <div className="mt-8 border-t border-zinc-500 pt-6">
                <h4
                  className="font-[Oswald] text-white"
                  style={{ fontSize: "1.3rem", fontWeight: 600 }}
                >
                  Questions about Placement?
                </h4>
                <a
                  href={`mailto:${TIER1_EMAIL}`}
                  className="inline-flex items-center gap-2 text-sky-300 hover:text-sky-200 mt-3 transition-colors"
                >
                  <Mail size={15} />
                  <span
                    className="font-[Inter] underline underline-offset-4"
                    style={{ fontSize: "1rem", fontWeight: 400 }}
                  >
                    {TIER1_EMAIL}
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-zinc-100 text-[#13285f] border-y border-zinc-300">
        <div className="max-w-[1240px] mx-auto px-6 sm:px-8 py-10 lg:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            <div className="lg:col-span-2">
              <p
                className="font-[Oswald]"
                style={{ fontSize: "clamp(2rem, 5vw, 4.2rem)", fontWeight: 700, lineHeight: 0.95 }}
              >
                EARLY BIRD SPECIAL
              </p>
              <p
                className="font-[Inter] mt-4"
                style={{ fontSize: "clamp(0.98rem, 1.8vw, 1.06rem)", fontWeight: 400, lineHeight: 1.5 }}
              >
                Register by February 28, 2026 and get 10%* off Full-Week Registration Plus, a Free T-shirt.
              </p>
              <p
                className="font-[Inter] mt-4"
                style={{ fontSize: "12px", fontWeight: 400, lineHeight: 1.5 }}
              >
                *10% discount does not apply to Academy Junior Academy, A/B and FTA levels.
              </p>
            </div>
            <div className="lg:justify-self-end">
              <a
                href={COURT_RESERVE_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="Register in Court Reserve (opens in new tab)"
                className="inline-flex w-full sm:w-auto items-center justify-center px-8 sm:px-10 py-4 bg-black text-white hover:bg-zinc-800 transition-colors font-[Inter] tracking-[0.2em] uppercase text-[11px]"
                style={{ fontWeight: 500 }}
              >
                Register
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#102169] py-10 border-b border-t1-border">
        <div className="max-w-[1240px] mx-auto px-6 sm:px-8">
          <h2
            className="font-[Oswald] text-center text-white"
            style={{ fontSize: "clamp(1.7rem, 3.8vw, 3rem)", fontWeight: 700 }}
          >
            Prior Coach Approval is Required for Tier 1 Academy Pathway
          </h2>
          <p
            className="font-[Inter] text-center text-zinc-100 mt-2"
            style={{ fontSize: "clamp(0.9rem, 1.55vw, 0.98rem)", fontWeight: 400 }}
          >
            Current Tier 1 Families - Register Using the Links Below
          </p>
        </div>
      </section>

      <section className="bg-t1-charcoal py-16 lg:py-20 border-b border-t1-border">
        <div className="max-w-[1240px] mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
            <article className="lg:col-span-4 bg-sky-700 text-white p-8">
              <p
                className="font-[Inter] text-[10px] tracking-[0.32em] uppercase"
                style={{ fontWeight: 500 }}
              >
                Tier 1 Performance
              </p>
              <h3
                className="font-[Oswald] mt-4"
                style={{ fontSize: "clamp(2.1rem, 6vw, 4rem)", fontWeight: 700, lineHeight: 0.92 }}
              >
                Academy
                <br />
                Pathway
              </h3>
              <p
                className="font-[Inter] mt-4"
                style={{ fontSize: "clamp(0.9rem, 1.55vw, 0.98rem)", fontWeight: 500, lineHeight: 1.5 }}
              >
                (Coach Approval Required)
              </p>
              <p
                className="font-[Inter] mt-6"
                style={{ fontSize: "clamp(0.92rem, 1.58vw, 1rem)", fontWeight: 300, lineHeight: 1.55 }}
              >
                The Tier 1 Academy Pathway is an elite tennis development program for serious players.
              </p>
              <p
                className="font-[Inter] mt-6"
                style={{ fontSize: "clamp(0.9rem, 1.45vw, 0.98rem)", fontWeight: 300, lineHeight: 1.55 }}
              >
                Learn more about Tier 1 Tennis Academy. Think you are a fit? Apply and a Tier 1 coach will reach out with next steps.
              </p>
              <Link
                to="/evaluation?sport=tennis"
                className="inline-flex items-center gap-2 mt-6 bg-black text-white px-6 py-3 hover:bg-zinc-900 transition-colors font-[Inter] text-[11px] tracking-[0.2em] uppercase"
                style={{ fontWeight: 500 }}
              >
                Apply
                <ArrowRight size={14} />
              </Link>
            </article>

            <article className="lg:col-span-8 border border-t1-border bg-gradient-to-br from-t1-slate to-t1-charcoal p-6">
              <p
                className="font-[Inter] text-[10px] tracking-[0.32em] uppercase text-sky-300 mb-4"
                style={{ fontWeight: 500 }}
              >
                WSC Membership is required to book classes and programs
              </p>
              <TennisPathwayDiagram />
              <ProgramBallLegend className="mt-5" />
            </article>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-[2px]">
            {academyPathwayCards.map((program) => (
              <article key={program.title} className={`${program.colorClass} p-6 flex flex-col`}>
                <div className="flex items-center gap-2">
                  {program.ballColors.map((tone, idx) => (
                    <ProgramBall key={`${program.title}-${tone}-${idx}`} tone={tone} />
                  ))}
                </div>
                <h4
                  className="font-[Oswald] mt-3"
                  style={{ fontSize: "2rem", fontWeight: 700, lineHeight: 0.95 }}
                >
                  {program.title}
                </h4>
                <p
                  className="font-[Inter] mt-2"
                  style={{ fontSize: "1.02rem", fontWeight: 500 }}
                >
                  {program.age}
                </p>
                <p
                  className="font-[Inter] mt-5 flex-1"
                  style={{ fontSize: "1rem", fontWeight: 300, lineHeight: 1.55 }}
                >
                  {program.description}
                </p>
                <a
                  href={COURT_RESERVE_URL}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Register ${program.title} in Court Reserve (opens in new tab)`}
                  className="inline-flex items-center justify-center mt-6 px-5 py-3 bg-black text-white hover:bg-zinc-900 transition-colors font-[Inter] tracking-[0.2em] uppercase text-[10px]"
                  style={{ fontWeight: 500 }}
                >
                  Register
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#102169] py-14 border-b border-t1-border">
        <div className="max-w-[1100px] mx-auto px-6 sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-5">
            <h2
              className="font-[Oswald] text-white"
              style={{ fontSize: "clamp(1.8rem, 4vw, 3.2rem)", fontWeight: 700 }}
            >
              Learn More About Tier 1 and Apply
            </h2>
            <Link
              to="/evaluation?sport=tennis"
              className="inline-flex items-center justify-center px-9 py-3 bg-zinc-200 text-zinc-900 hover:bg-white transition-colors font-[Inter] tracking-[0.2em] uppercase text-[11px]"
              style={{ fontWeight: 500 }}
            >
              Apply
            </Link>
          </div>
          <p
            className="font-[Inter] text-zinc-100 mt-6"
            style={{ fontSize: "clamp(0.92rem, 1.6vw, 1rem)", fontWeight: 300, lineHeight: 1.6 }}
          >
            Tier 1 Tennis Academy is an admissions-based academy (Tier 1 Core training does not require prior coach approval). Players apply and schedule an evaluation with a coach in order to get placed in the proper training environment for their skill level. Email{" "}
            <a
              href={`mailto:${TIER1_EMAIL}`}
              className="underline underline-offset-4 hover:text-sky-300 transition-colors"
            >
              {TIER1_EMAIL}
            </a>{" "}
            with any questions. Players already enrolled in Tier 1 Academy can register directly on{" "}
            <a
              href={COURT_RESERVE_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="Court Reserve (opens in new tab)"
              className="underline underline-offset-4 hover:text-sky-300 transition-colors"
            >
              Court Reserve
            </a>
            .
          </p>
        </div>
      </section>

      <section className="bg-zinc-200 py-16 lg:py-20 border-b border-zinc-300">
        <div className="max-w-[1240px] mx-auto px-6 sm:px-8">
          <h2
            className="font-[Oswald] text-sky-700"
            style={{ fontSize: "clamp(2rem, 5vw, 4rem)", fontWeight: 700 }}
          >
            Sample Daily Schedules
          </h2>
          <p
            className="font-[Oswald] text-sky-700 mt-3"
            style={{ fontSize: "clamp(1.6rem, 3.8vw, 3.2rem)", fontWeight: 600 }}
          >
            Academy Prep, Jr. Academy, Academy
          </p>

          <div className="mt-10 grid grid-cols-1 xl:grid-cols-2 gap-6">
            {academySchedules.map((schedule) => (
              <ScheduleTimelineCard key={schedule.title} schedule={schedule} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-black py-16 lg:py-20 border-b border-zinc-800">
        <div className="max-w-[1240px] mx-auto px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <article className="lg:col-span-4 bg-black border border-zinc-800 p-8">
            <p
              className="font-[Inter] text-[10px] tracking-[0.35em] uppercase text-zinc-300"
              style={{ fontWeight: 500 }}
            >
              Tier 1 Performance
            </p>
            <h2
              className="font-[Oswald] text-white mt-4"
              style={{ fontSize: "clamp(3rem, 8vw, 6rem)", fontWeight: 700, lineHeight: 0.9 }}
            >
              Core
            </h2>
            <p
              className="font-[Oswald] text-zinc-300"
              style={{ fontSize: "2rem", fontWeight: 500, lineHeight: 1 }}
            >
              (Formerly RPM)
            </p>
            <p
              className="font-[Inter] text-zinc-100 mt-7"
              style={{ fontSize: "1.22rem", fontWeight: 300, lineHeight: 1.62 }}
            >
              Tier 1 Core Tennis is a program for players ages 3 and up who want to develop their skills in a fun environment. Whether your child is learning the basics or aiming for the top ranks, Core provides an excellent foundation. Full or half-day options.
            </p>
            <p className="mt-7">
              <a
                href={COURT_RESERVE_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="Learn more about our Tier 1 Core program in Court Reserve (opens in new tab)"
                className="font-[Inter] text-zinc-100 underline underline-offset-4 hover:text-sky-300 transition-colors"
                style={{ fontSize: "clamp(0.9rem, 1.42vw, 0.97rem)", fontWeight: 400 }}
              >
                Learn more about our Tier 1 Core program.
              </a>
            </p>
          </article>

          <article className="lg:col-span-8 border border-zinc-700 bg-gradient-to-br from-slate-800 to-blue-950 min-h-[280px] lg:min-h-[520px] relative overflow-hidden">
            <ImageWithFallback
              src={summerCorePhoto}
              alt="Summer core training session"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/28 to-black/10" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_55%,rgba(56,189,248,0.28),transparent_48%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_32%_42%,rgba(134,239,172,0.25),transparent_46%)]" />
          </article>
        </div>
      </section>

      <section className="bg-t1-charcoal py-16 lg:py-20 border-b border-t1-border">
        <div className="max-w-[1240px] mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-[2px]">
            {coreCards.map((program) => (
              <article key={program.title} className={`${program.colorClass} p-6 flex flex-col`}>
                <h4
                  className="font-[Oswald]"
                  style={{ fontSize: "2rem", fontWeight: 700, lineHeight: 0.95 }}
                >
                  {program.title}
                </h4>
                <p
                  className="font-[Inter] mt-2"
                  style={{ fontSize: "1.02rem", fontWeight: 500 }}
                >
                  {program.age}
                </p>
                <p
                  className="font-[Inter] mt-5 flex-1"
                  style={{ fontSize: "1rem", fontWeight: 300, lineHeight: 1.55 }}
                >
                  {program.description}
                </p>
                <a
                  href={COURT_RESERVE_URL}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Register ${program.title} in Court Reserve (opens in new tab)`}
                  className="inline-flex items-center justify-center mt-6 px-5 py-3 bg-black text-white hover:bg-zinc-900 transition-colors font-[Inter] tracking-[0.2em] uppercase text-[10px]"
                  style={{ fontWeight: 500 }}
                >
                  Register
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-zinc-200 py-16 lg:py-20 border-b border-zinc-300">
        <div className="max-w-[1240px] mx-auto px-6 sm:px-8">
          <h2
            className="font-[Oswald] text-sky-700"
            style={{ fontSize: "clamp(2rem, 5vw, 4rem)", fontWeight: 700 }}
          >
            Sample Daily Schedules
          </h2>
          <p
            className="font-[Oswald] text-sky-700 mt-3"
            style={{ fontSize: "clamp(1.6rem, 3.8vw, 3.2rem)", fontWeight: 600 }}
          >
            Core
          </p>

          <div className="mt-10 grid grid-cols-1 xl:grid-cols-2 gap-6">
            {coreSchedules.map((schedule) => (
              <ScheduleTimelineCard key={schedule.title} schedule={schedule} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#102169] py-16 lg:py-20 border-b border-t1-border overflow-hidden">
        <div className="max-w-[1240px] mx-auto px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <h2
              className="font-[Oswald] text-white"
              style={{ fontSize: "clamp(2rem, 5vw, 4.2rem)", fontWeight: 700, lineHeight: 0.95 }}
            >
              Bundle for a Multi-Sport Experience
            </h2>
            <p
              className="font-[Inter] text-zinc-100 mt-5"
              style={{ fontSize: "clamp(0.95rem, 1.7vw, 1.03rem)", fontWeight: 300, lineHeight: 1.6 }}
            >
              Pair a half-day of tennis with Golf or Adventure Club for a full-day of training and fun. We offer pricing discounts on the published prices for half-day sessions when you bundle them together. See FAQs for more info and bundle pricing.
            </p>
            <p
              className="font-[Inter] text-zinc-100 mt-5"
              style={{ fontSize: "clamp(0.95rem, 1.7vw, 1.03rem)", fontWeight: 300, lineHeight: 1.6 }}
            >
              For bundles, email{" "}
              <a
                href={`mailto:${INFO_EMAIL}`}
                className="underline underline-offset-4 hover:text-sky-300 transition-colors"
              >
                {INFO_EMAIL}
              </a>{" "}
              and we can help get you registered.
            </p>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[440px] h-[220px] sm:h-[260px]">
              <motion.div
                initial={{ x: 0, y: 0 }}
                animate={{ x: [0, 22, 0], y: [0, -4, 0] }}
                transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute left-3 top-9"
              >
                <TennisBallIcon className="h-12 w-12 sm:h-16 sm:w-16 drop-shadow-[0_0_10px_rgba(190,242,100,0.5)]" />
              </motion.div>
              <div className="absolute left-[4.8rem] sm:left-[5.8rem] top-[3.2rem] sm:top-[3.6rem] text-white font-[Oswald]" style={{ fontSize: "clamp(1.8rem, 5vw, 2.4rem)", fontWeight: 700 }}>
                A.M.
              </div>

              <svg
                viewBox="0 0 360 180"
                className="absolute left-[3.5rem] sm:left-[4.6rem] top-[0.2rem] w-[200px] sm:w-[240px] h-[130px] sm:h-[150px]"
                aria-hidden
              >
                <path
                  d="M 12 120 C 80 20, 180 20, 245 86"
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="8"
                  strokeLinecap="round"
                />
                <polygon points="236,74 264,90 230,102" fill="#38bdf8" />
              </svg>

              <div className="absolute right-2 sm:right-6 top-8 rounded-full border-2 border-zinc-200 px-5 sm:px-7 py-5 sm:py-6 text-center">
                <span className="font-[Oswald] text-lime-300" style={{ fontSize: "clamp(1.5rem, 4.8vw, 2.1rem)", fontWeight: 600, lineHeight: 1 }}>
                  Adventure
                </span>
                <br />
                <span className="font-[Oswald] text-lime-300" style={{ fontSize: "clamp(1.5rem, 4.8vw, 2.1rem)", fontWeight: 600, lineHeight: 1 }}>
                  Club
                </span>
              </div>

              <div className="absolute right-16 sm:right-20 bottom-7 h-12 w-12 sm:h-16 sm:w-16 rounded-full bg-gradient-to-br from-zinc-200 to-zinc-400 shadow-[0_0_15px_rgba(255,255,255,0.35)]" />
              <div className="absolute right-3 sm:right-4 bottom-8 text-white font-[Oswald]" style={{ fontSize: "clamp(1.8rem, 5.2vw, 2.6rem)", fontWeight: 700 }}>
                P.M.
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-zinc-300 py-16 lg:py-20">
        <div className="max-w-[1000px] mx-auto px-6 sm:px-8">
          <h2
            className="font-[Oswald] text-center text-zinc-900"
            style={{ fontSize: "clamp(2rem, 5vw, 4.7rem)", fontWeight: 700, lineHeight: 0.95 }}
          >
            2026 Summer Class-Finder
          </h2>
          <p
            className="font-[Inter] text-center text-zinc-900 max-w-4xl mx-auto mt-6"
            style={{ fontSize: "clamp(0.98rem, 1.8vw, 1.06rem)", fontWeight: 400, lineHeight: 1.55 }}
          >
            Select your class type, class, and half or full-day to continue to registration in CourtReserve. You will get a filtered list of classes that match your criteria. Select your desired week(s) and follow the instructions to register.
          </p>
          <p
            className="font-[Inter] text-center text-zinc-900 max-w-4xl mx-auto mt-6"
            style={{ fontSize: "clamp(0.93rem, 1.65vw, 1.01rem)", fontWeight: 400, lineHeight: 1.6 }}
          >
            <strong>BUNDLING:</strong> Want to bundle two half-day sessions together for a full-day multi-sport experience? Email{" "}
            <a href={`mailto:${INFO_EMAIL}`} className="underline underline-offset-4">
              {INFO_EMAIL}
            </a>{" "}
            and we can get you registered. See FAQ for more info and discounted bundle pricing.
          </p>
          <p
            className="font-[Inter] text-center text-zinc-900 max-w-4xl mx-auto mt-6"
            style={{ fontSize: "clamp(0.93rem, 1.65vw, 1.01rem)", fontWeight: 400, lineHeight: 1.6 }}
          >
            <strong>TIER 1 TENNIS ACADEMY:</strong> Tier 1 Tennis Academy is an admissions-based academy. Apply and schedule an evaluation with a coach. (Tier 1 Core training does not require an application.)
          </p>

          <div className="mt-10 border border-zinc-400 bg-zinc-100 p-6 lg:p-8">
            <div className="flex items-center gap-3 justify-center mb-7">
              <CalendarDays size={18} className="text-[#2d6fd2]" />
              <h3
                className="font-[Oswald] text-zinc-900"
                style={{ fontSize: "2rem", fontWeight: 700 }}
              >
                One-Week Class Selector
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-5 max-w-[640px] mx-auto">
              <label className="block">
                <span
                  className="font-[Inter] text-zinc-900 block mb-2"
                  style={{ fontSize: "1rem", fontWeight: 500 }}
                >
                  Class Type
                </span>
                <select
                  value={classType}
                  onChange={(event) => {
                    setClassType(event.target.value as RegistrationOption["classType"] | "");
                    setClassName("");
                    setDayType("");
                  }}
                  className="w-full border border-zinc-400 bg-white px-4 py-3 font-[Inter] text-[1rem] text-zinc-900"
                >
                  <option value="">Select a class type</option>
                  {classTypeOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span
                  className="font-[Inter] text-zinc-900 block mb-2"
                  style={{ fontSize: "1rem", fontWeight: 500 }}
                >
                  Class
                </span>
                <select
                  value={className}
                  onChange={(event) => {
                    setClassName(event.target.value);
                    setDayType("");
                  }}
                  disabled={!classType}
                  className="w-full border border-zinc-400 bg-white disabled:bg-zinc-100 px-4 py-3 font-[Inter] text-[1rem] text-zinc-900"
                >
                  <option value="">Select a class</option>
                  {classOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span
                  className="font-[Inter] text-zinc-900 block mb-2"
                  style={{ fontSize: "1rem", fontWeight: 500 }}
                >
                  Half / Full Day
                </span>
                <select
                  value={dayType}
                  onChange={(event) => setDayType(event.target.value)}
                  disabled={!className}
                  className="w-full border border-zinc-400 bg-white disabled:bg-zinc-100 px-4 py-3 font-[Inter] text-[1rem] text-zinc-900"
                >
                  <option value="">Select half or full day</option>
                  {dayOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="max-w-[640px] mx-auto mt-6">
              <button
                type="button"
                disabled={!registrationUrl}
                onClick={() => {
                  if (!registrationUrl) return;
                  window.open(registrationUrl, "_blank", "noopener,noreferrer");
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 bg-[#2d6fd2] text-white hover:bg-[#245db0] disabled:bg-zinc-400 disabled:cursor-not-allowed transition-colors font-[Inter] tracking-[0.02em]"
                style={{ fontSize: "1rem", fontWeight: 600 }}
              >
                Go to Registration
                <ExternalLink size={18} />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
