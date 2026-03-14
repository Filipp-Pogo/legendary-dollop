import { motion } from "motion/react";
import { GraduationCap, School, Cog, Trophy } from "lucide-react";
import pennLogo from "../../assets/college-logos/penn.png";
import harvardLogo from "../../assets/college-logos/harvard.png";
import bostonCollegeLogo from "../../assets/college-logos/boston_college.png";
import auburnLogo from "../../assets/college-logos/auburn.png";
import stanfordLogo from "../../assets/college-logos/stanford.png";
import uscLogo from "../../assets/college-logos/usc.png";
import princetonLogo from "../../assets/college-logos/princeton.png";
import miamiLogo from "../../assets/college-logos/miami.png";
import uclaLogo from "../../assets/college-logos/ucla.png";
import yaleLogo from "../../assets/college-logos/yale.png";
import floridaLogo from "../../assets/college-logos/florida.png";
import arizonaLogo from "../../assets/college-logos/arizona.png";
import notreDameLogo from "../../assets/college-logos/notre_dame.png";
import coloradoLogo from "../../assets/college-logos/colorado.png";
import californiaLogo from "../../assets/college-logos/california.png";
import washingtonLogo from "../../assets/college-logos/washington.png";
import lsuLogo from "../../assets/college-logos/lsu.png";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const pillars = [
  {
    icon: School,
    title: "Elite College Placement",
    body: "Tier 1 athletes advance into NCAA Division I, II, and III pathways with clear recruiting direction.",
  },
  {
    icon: Cog,
    title: "Comprehensive Development",
    body: "Technical, tactical, physical, and mental development are trained together inside one system.",
  },
  {
    icon: Trophy,
    title: "Championship Culture",
    body: "Daily standards mirror high-level competition so athletes are prepared to perform under pressure.",
  },
  {
    icon: GraduationCap,
    title: "Academic Excellence",
    body: "Academic consistency stays part of the plan so players are ready for both campus and competition.",
  },
];

interface CollegeLogo {
  name: string;
  src: string;
}

const collegeTennisLinks: Record<string, string> = {
  Penn: "https://pennathletics.com/sports/mens-tennis",
  Harvard: "https://gocrimson.com/sports/mens-tennis",
  "Boston College": "https://bceagles.com/sports/womens-tennis",
  Auburn: "https://auburntigers.com/sports/mens-tennis",
  Stanford: "https://gostanford.com/sports/mens-tennis",
  USC: "https://usctrojans.com/sports/mens-tennis",
  Princeton: "https://goprincetontigers.com/sports/mens-tennis",
  Miami: "https://miamihurricanes.com/sports/mens-tennis",
  UCLA: "https://uclabruins.com/sports/mens-tennis",
  Yale: "https://yalebulldogs.com/sports/mens-tennis",
  Florida: "https://floridagators.com/sports/mens-tennis",
  Arizona: "https://arizonawildcats.com/sports/mens-tennis",
  "Notre Dame": "https://fightingirish.com/teams/mens-tennis/",
  Colorado: "https://cubuffs.com/sports/womens-tennis",
  California: "https://calbears.com/sports/mens-tennis",
  Washington: "https://gohuskies.com/sports/womens-tennis",
  LSU: "https://lsusports.net/sports/womens-tennis",
};

const collegesRows: CollegeLogo[][] = [
  [
    { name: "Penn", src: pennLogo },
    { name: "Harvard", src: harvardLogo },
    { name: "Boston College", src: bostonCollegeLogo },
    { name: "Auburn", src: auburnLogo },
    { name: "Stanford", src: stanfordLogo },
    { name: "USC", src: uscLogo },
    { name: "Princeton", src: princetonLogo },
    { name: "Miami", src: miamiLogo },
  ],
  [
    { name: "UCLA", src: uclaLogo },
    { name: "Yale", src: yaleLogo },
    { name: "Florida", src: floridaLogo },
    { name: "Arizona", src: arizonaLogo },
    { name: "Notre Dame", src: notreDameLogo },
    { name: "Colorado", src: coloradoLogo },
    { name: "California", src: californiaLogo },
    { name: "Washington", src: washingtonLogo },
  ],
  [
    { name: "LSU", src: lsuLogo },
    { name: "Penn", src: pennLogo },
    { name: "Harvard", src: harvardLogo },
    { name: "USC", src: uscLogo },
    { name: "Auburn", src: auburnLogo },
    { name: "UCLA", src: uclaLogo },
    { name: "Yale", src: yaleLogo },
    { name: "Miami", src: miamiLogo },
  ],
];

function CollegeTrack({
  items,
  reverse = false,
  duration = 28,
  paused = false,
}: {
  items: CollegeLogo[];
  reverse?: boolean;
  duration?: number;
  paused?: boolean;
}) {
  const repeated = [...items, ...items];

  return (
    <div className="group overflow-hidden">
      <div
        className={`college-track flex w-max items-center gap-4 py-2 ${reverse ? "college-track-reverse" : ""} ${paused ? "college-track-paused" : ""}`}
        style={{ animationDuration: `${duration}s` }}
      >
        {repeated.map((college, index) => (
          <a
            key={`${college.name}-${index}`}
            href={collegeTennisLinks[college.name]}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={`${college.name} tennis program (opens in new tab)`}
            className="shrink-0 border border-t1-border bg-t1-slate/70 px-5 py-3 transition-colors duration-300 group-hover:border-t1-green-bright/60"
          >
            <div className="h-14 w-28 flex items-center justify-center">
              <ImageWithFallback
                src={college.src}
                alt={`${college.name} logo`}
                className="max-h-14 w-auto max-w-[112px] object-contain"
                loading="lazy"
                width={112}
                height={56}
              />
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}

export function AlumniSuccessSection() {
  return (
    <section className="bg-t1-charcoal py-16 lg:py-20 border-y border-t1-border">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16">
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-[Inter] text-[10px] tracking-[0.5em] uppercase text-t1-green-bright block mb-6"
          style={{ fontWeight: 400 }}
        >
          Alumni & Success
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-[Oswald] text-t1-text-primary mb-6"
          style={{
            fontSize: "clamp(1.7rem, 2.6vw, 2.8rem)",
            fontWeight: 700,
            lineHeight: 0.95,
          }}
        >
          COLLEGE PATHWAYS & ALUMNI OUTCOMES
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-[Inter] text-[12px] text-t1-text-secondary max-w-3xl mb-8"
          style={{ fontWeight: 300, lineHeight: 1.8 }}
        >
          Structured development for long-term competitive and academic outcomes.
        </motion.p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[2px]">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <motion.article
                key={pillar.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                className="bg-t1-slate p-6 lg:p-7 border border-t1-border/80 hover:border-t1-green-bright/50 hover:bg-t1-slate-light/80 transition-colors duration-300"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="border border-t1-green-bright/40 p-2.5 shrink-0">
                    <Icon size={22} className="text-t1-green-bright" />
                  </div>
                  <h3
                    className="font-[Oswald] text-t1-text-primary"
                    style={{
                      fontSize: "clamp(1.35rem, 2vw, 1.85rem)",
                      fontWeight: 600,
                      lineHeight: 1,
                    }}
                  >
                    {pillar.title}
                  </h3>
                </div>
                <p
                  className="font-[Inter] text-[12px] text-t1-text-secondary max-w-xl"
                  style={{ fontWeight: 300, lineHeight: 1.65 }}
                >
                  {pillar.body}
                </p>
              </motion.article>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-8 border border-t1-border bg-t1-slate/30 p-4 lg:p-5"
        >
          <div className="mb-4">
            <span
              className="font-[Inter] text-[10px] tracking-[0.45em] uppercase text-t1-text-muted"
              style={{ fontWeight: 400 }}
            >
              Alumni Destinations
            </span>
          </div>
          <CollegeTrack items={collegesRows[0]} duration={34} />
          <p
            className="font-[Inter] text-[11px] text-t1-text-muted mt-4"
            style={{ fontWeight: 300 }}
          >
            Hover to pause and review destinations.
          </p>
        </motion.div>
      </div>

      <style>{`
        @keyframes college-track {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .college-track {
          animation-name: college-track;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }
        .college-track-reverse {
          animation-direction: reverse;
        }
        .college-track-paused {
          animation-play-state: paused;
        }
        .group:hover .college-track {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .college-track {
            animation-duration: 80s !important;
          }
        }
      `}</style>
    </section>
  );
}
