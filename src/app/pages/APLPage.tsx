import { motion } from "motion/react";
import { Link } from "react-router";
import { PageHero } from "../components/PageHero";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { ArrowRight } from "lucide-react";
import { OptimizedVideo } from "../components/OptimizedVideo";
import aplVideo from "../../assets/videos/apl.mp4";
import facilityHighlightImage from "../../assets/website-photos/optimized/facility-highlight.jpg";
import facilityTrainingImage from "../../assets/facilities/WSC114.jpg";
import facilitySpeedImage from "../../assets/facilities/WSC117.jpg";
import aplTennisFootworkImage from "../../assets/website-photos/online/apl-tennis-footwork-online.jpg";
import golfShowcaseImage from "../../assets/website-photos/optimized/golf-showcase-2.jpg";

const HERO_IMG = facilityHighlightImage;
const MOVEMENT_IMG = facilityTrainingImage;
const SPEED_IMG = facilitySpeedImage;
const APL_TENNIS_FOOTWORK_IMG = aplTennisFootworkImage;
const APL_GOLF_STRENGTH_IMG = golfShowcaseImage;

const aplDomains = [
  {
    number: "01",
    title: "PERFORMANCE PHILOSOPHY",
    desc: "Every physical development decision is connected to on-court or on-course performance. No wasted movement. No generic programming.",
  },
  {
    number: "02",
    title: "MOVEMENT ASSESSMENT",
    desc: "Comprehensive screening identifies strengths, limitations, and asymmetries. Sport-specific movement patterns assessed at entry and quarterly.",
  },
  {
    number: "03",
    title: "STRENGTH DEVELOPMENT",
    desc: "Progressive resistance training building foundational and sport-specific strength. Age-appropriate loading with long-term development focus.",
  },
  {
    number: "04",
    title: "POWER & SPEED",
    desc: "Explosive training, agility, and first-step quickness specific to court movement and rotational power for golf.",
  },
  {
    number: "05",
    title: "INJURY PREVENTION",
    desc: "Mobility, recovery protocols, and load management. Proactive programming to keep athletes healthy through competitive seasons.",
  },
  {
    number: "06",
    title: "DATA TRACKING",
    desc: "Performance metrics tracked across every training block. Testing protocols measure progress and inform programming adjustments.",
  },
];

export function APLPage() {
  return (
    <>
      <PageHero
        label="Tier 1 Performance"
        title="ATHLETIC PERFORMANCE LAB"
        subtitle="The shared physical development engine powering both Tennis and Golf divisions. Movement, strength, speed, and recovery — all built around the demands of each sport."
        image={HERO_IMG}
      />

      {/* Philosophy */}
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
                Shared Infrastructure
              </motion.span>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="font-[Oswald] text-t1-text-primary mb-8"
                style={{ fontSize: "clamp(2rem, 3.5vw, 3.5rem)", fontWeight: 700, lineHeight: 0.95 }}
              >
                ONE LAB.
                <br />
                TWO <span className="text-t1-green-bright">SPORTS</span>.
              </motion.h2>
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="space-y-4"
              >
                <p className="font-[Inter] text-t1-text-secondary" style={{ fontSize: "13px", fontWeight: 300, lineHeight: 1.8 }}>
                  The Athletic Performance Lab serves every Tier 1 athlete regardless of division. The methodology is consistent — the application is sport-specific. Tennis athletes develop lateral quickness and shoulder stability. Golf athletes build rotational power and hip mobility.
                </p>
                <p className="font-[Inter] text-t1-text-secondary" style={{ fontSize: "13px", fontWeight: 300, lineHeight: 1.8 }}>
                  Led by our Performance Director, the APL integrates seamlessly with coaching staff from both divisions to ensure physical training directly supports technical and competitive development.
                </p>
              </motion.div>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="lg:col-span-6 lg:col-start-7"
            >
              <div className="relative overflow-hidden">
                <OptimizedVideo
                  src={aplVideo}
                  poster={MOVEMENT_IMG}
                  imageAlt="Athletic Performance Lab training"
                  containerClassName="relative"
                  imageClassName="w-full aspect-[4/3] object-cover"
                  videoClassName="absolute inset-0 w-full h-full object-cover"
                  tapToPlayOnMobile
                  tapPrompt="Play training"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-t1-charcoal/40 to-transparent" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Six Domains */}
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
            Performance Domains
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-[Oswald] text-t1-text-primary mb-16"
            style={{ fontSize: "clamp(2rem, 3.5vw, 3.5rem)", fontWeight: 700, lineHeight: 0.95 }}
          >
            SIX DOMAINS OF
            <br />
            <span className="text-t1-green-bright">PERFORMANCE</span>
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0">
            {aplDomains.map((domain, i) => (
              <motion.div
                key={domain.number}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="p-8 border-b border-r border-t1-border [&:nth-child(3n)]:border-r-0 group hover:bg-t1-slate/30 transition-colors duration-300"
              >
                <span className="font-[Oswald] text-t1-text-muted block mb-5" style={{ fontSize: "0.75rem", fontWeight: 400, letterSpacing: "0.3em" }}>
                  {domain.number}
                </span>
                <h3 className="font-[Oswald] text-t1-text-primary mb-3" style={{ fontSize: "1.1rem", fontWeight: 600, letterSpacing: "0.08em", lineHeight: 1.2 }}>
                  {domain.title}
                </h3>
                <div className="h-[1px] w-6 bg-t1-green-bright mb-3 group-hover:w-10 transition-all duration-500" />
                <p className="font-[Inter] text-[12px] text-t1-text-secondary" style={{ fontWeight: 300, lineHeight: 1.7 }}>
                  {domain.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Full-bleed */}
      <section className="relative h-[40vh] lg:h-[50vh] overflow-hidden">
        <ImageWithFallback src={SPEED_IMG} alt="Speed training" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-t1-charcoal/50" />
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-[Oswald] text-t1-text-primary/[0.15] text-center select-none"
            style={{ fontSize: "clamp(4rem, 12vw, 10rem)", fontWeight: 700, letterSpacing: "0.08em" }}
          >
            PERFORM
          </motion.span>
        </div>
      </section>

      {/* APL for Tennis / APL for Golf */}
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
            Sport-Specific Application
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-[Oswald] text-t1-text-primary mb-16"
            style={{ fontSize: "clamp(2rem, 3.5vw, 3.5rem)", fontWeight: 700, lineHeight: 0.95 }}
          >
            SAME FRAMEWORK.
            <br />
            DIFFERENT APPLICATION.
          </motion.h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-[2px]">
            {/* Tennis */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-t1-charcoal p-8 lg:p-12"
            >
              <span className="font-[Oswald] text-[14px] tracking-[0.15em] text-t1-green-bright block mb-6" style={{ fontWeight: 600 }}>
                APL FOR TENNIS
              </span>
              <div className="float-none sm:float-right mb-5 sm:mb-4 mx-auto sm:mx-0 sm:ml-6 w-[140px] sm:w-[170px] lg:w-[190px] aspect-[4/3] overflow-hidden border border-t1-border bg-t1-slate/50">
                <ImageWithFallback
                  src={APL_TENNIS_FOOTWORK_IMG}
                  alt="Tennis footwork training in a gym setting"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="space-y-0">
                {[
                  { title: "Lateral Quickness", desc: "Split-step speed, change of direction, and court coverage." },
                  { title: "Shoulder & Wrist Stability", desc: "Injury prevention for serve and overhead mechanics." },
                  { title: "Core Rotational Power", desc: "Ground-up force generation for groundstrokes." },
                  { title: "Endurance & Recovery", desc: "Match stamina and between-point recovery systems." },
                ].map((item, i) => (
                  <div key={i} className="py-4 border-b border-t1-border last:border-b-0">
                    <h4 className="font-[Oswald] text-[13px] tracking-[0.08em] text-t1-text-primary mb-1" style={{ fontWeight: 600 }}>
                      {item.title}
                    </h4>
                    <p className="font-[Inter] text-[12px] text-t1-text-secondary" style={{ fontWeight: 300, lineHeight: 1.6 }}>
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
              <div className="clear-both" />
            </motion.div>

            {/* Golf */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-t1-charcoal p-8 lg:p-12"
            >
              <span className="font-[Oswald] text-[14px] tracking-[0.15em] text-t1-green-bright block mb-6" style={{ fontWeight: 600 }}>
                APL FOR GOLF
              </span>
              <div className="float-none sm:float-right mb-5 sm:mb-4 mx-auto sm:mx-0 sm:ml-6 w-[140px] sm:w-[170px] lg:w-[190px] aspect-[4/3] overflow-hidden border border-t1-border bg-t1-slate/50">
                <ImageWithFallback
                  src={APL_GOLF_STRENGTH_IMG}
                  alt="Golfer in training action"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="space-y-0">
                {[
                  { title: "Rotational Power", desc: "Hip-to-shoulder separation and ground force production." },
                  { title: "Hip Mobility", desc: "Full range of motion for swing sequencing and consistency." },
                  { title: "Core Stability", desc: "Posture control through swing and walking stamina." },
                  { title: "Grip & Wrist Strength", desc: "Club control and consistency under pressure." },
                ].map((item, i) => (
                  <div key={i} className="py-4 border-b border-t1-border last:border-b-0">
                    <h4 className="font-[Oswald] text-[13px] tracking-[0.08em] text-t1-text-primary mb-1" style={{ fontWeight: 600 }}>
                      {item.title}
                    </h4>
                    <p className="font-[Inter] text-[12px] text-t1-text-secondary" style={{ fontWeight: 300, lineHeight: 1.6 }}>
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
              <div className="clear-both" />
            </motion.div>
          </div>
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
                TRAIN WITH
                <br />
                <span className="text-t1-green-bright">PURPOSE</span>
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
