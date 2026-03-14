import { motion } from "motion/react";
import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { PageHero } from "../components/PageHero";
import evaluationHeroImage from "../../assets/tennis/hero-indoor-center.jpg";

const HERO_IMG = evaluationHeroImage;

const divisions = [
  {
    key: "tennis",
    title: "TENNIS",
    description:
      "Pathway placement for Junior, After School, Performance, and Full Time Academy progression.",
    evaluateHref: "/evaluation?sport=tennis",
    applyHref: "/apply?sport=tennis",
  },
  {
    key: "golf",
    title: "GOLF",
    description:
      "Program placement for development, performance, and full-time competitive golf training.",
    evaluateHref: "/evaluation?sport=golf",
    applyHref: "/apply?sport=golf",
  },
] as const;

export function EvaluationStartPage() {
  return (
    <>
      <PageHero
        label="Tier 1 Performance"
        title="CHOOSE YOUR DIVISION"
        subtitle="Start by selecting the sport you are applying for. You can continue to evaluation or go directly to application."
        image={HERO_IMG}
      />

      <section className="bg-t1-charcoal py-24 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="font-[Inter] text-[10px] tracking-[0.5em] uppercase text-t1-green-bright block mb-6"
            style={{ fontWeight: 400 }}
          >
            Step 1
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-[Oswald] text-t1-text-primary mb-14"
            style={{ fontSize: "clamp(2rem, 3.5vw, 3.5rem)", fontWeight: 700, lineHeight: 0.95 }}
          >
            WHAT ARE YOU
            <br />
            APPLYING FOR?
          </motion.h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-[2px]">
            {divisions.map((division, i) => (
              <motion.article
                key={division.key}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="bg-t1-slate border border-t1-border p-8 lg:p-10"
              >
                <h3
                  className="font-[Oswald] text-t1-text-primary mb-3"
                  style={{ fontSize: "clamp(1.8rem, 2.3vw, 2.2rem)", fontWeight: 700, lineHeight: 1 }}
                >
                  {division.title}
                </h3>
                <div className="h-[1px] w-9 bg-t1-green-bright mb-5" />
                <p
                  className="font-[Inter] text-[12px] text-t1-text-secondary mb-8 max-w-[60ch]"
                  style={{ fontWeight: 300, lineHeight: 1.7 }}
                >
                  {division.description}
                </p>

                <div className="flex flex-wrap gap-3">
                  {division.key !== "golf" && (
                    <Link
                      to={division.evaluateHref}
                      className="inline-flex items-center gap-3 font-[Inter] text-[11px] tracking-[0.3em] uppercase text-t1-charcoal bg-t1-text-primary px-7 py-3 hover:bg-t1-green-bright transition-colors duration-300 group"
                      style={{ fontWeight: 500 }}
                    >
                      Continue to Evaluation
                      <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-300" />
                    </Link>
                  )}

                  <Link
                    to={division.applyHref}
                    className="inline-flex items-center gap-3 font-[Inter] text-[10px] tracking-[0.28em] uppercase text-t1-text-secondary border border-t1-border px-6 py-3 hover:border-t1-green-bright hover:text-t1-text-primary transition-colors duration-300"
                    style={{ fontWeight: 500 }}
                  >
                    Apply Now
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
