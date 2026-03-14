import { motion } from "motion/react";
import { Link } from "react-router";
import { PageHero } from "../components/PageHero";
import { ArrowRight } from "lucide-react";
import recruitingHeroImage from "../../assets/website-photos/optimized/tennis-action-5.jpg";

const HERO_IMG = recruitingHeroImage;

const tennisTimeline = [
  { phase: "FRESHMAN YEAR", items: ["Build competitive USTA tournament resume", "Create initial college target list", "Understand NCAA eligibility & clearinghouse requirements", "Begin filming match highlights"] },
  { phase: "SOPHOMORE YEAR", items: ["Begin direct outreach to college coaches", "Develop professional recruiting video package", "Compete in showcase & nationally visible events", "Register with NCAA Eligibility Center"] },
  { phase: "JUNIOR YEAR", items: ["Schedule official and unofficial campus visits", "Intensify communication with target programs", "Compete at highest-level national events", "Narrow school list and evaluate offers"] },
  { phase: "SENIOR YEAR", items: ["Finalize commitment decision", "Sign National Letter of Intent", "Complete NCAA eligibility requirements", "Begin college transition preparation"] },
];

const golfTimeline = [
  { phase: "SOPHOMORE YEAR", items: ["Build competitive resume (AJGA, PGA Jr.)", "Initial school research and communication plan", "Understand NCAA eligibility"] },
  { phase: "JUNIOR YEAR", items: ["Targeted outreach to college coaches", "Video and stats package development", "Showcase tournament scheduling"] },
  { phase: "SUMMER BEFORE SENIOR", items: ["Official campus visits", "Coach communication intensification", "Decision shortlist development"] },
  { phase: "SENIOR YEAR", items: ["Commitment and NLI signing", "Final competitive season", "College transition planning"] },
];

export function RecruitingPage() {
  return (
    <>
      <PageHero
        label="Tier 1 Performance"
        title="RECRUITING"
        subtitle="Structured recruiting guidance for Tennis and Golf athletes. Timeline management, showcase strategy, and professional communication — integrated into the development pathway."
        image={HERO_IMG}
      />

      {/* Tennis Recruiting */}
      <section className="bg-t1-slate py-24 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4">
              <motion.span
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="font-[Inter] text-[10px] tracking-[0.5em] uppercase text-t1-green-bright block mb-6"
                style={{ fontWeight: 400 }}
              >
                Tennis Recruiting
              </motion.span>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="font-[Oswald] text-t1-text-primary mb-8"
                style={{ fontSize: "clamp(2rem, 3vw, 3rem)", fontWeight: 700, lineHeight: 0.95 }}
              >
                TENNIS
                <br />
                PATHWAY TO
                <br />
                <span className="text-t1-green-bright">COLLEGE</span>
              </motion.h2>
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="font-[Inter] text-[12px] text-t1-text-secondary mb-8"
                style={{ fontWeight: 300, lineHeight: 1.7 }}
              >
                College tennis recruiting is integrated into the Tier 1 experience
                from the start. High Performance and Full-Time athletes receive
                individualized guidance covering UTR strategy, showcase selection,
                and direct communication with college coaching staffs at every division level.
              </motion.p>
              <div className="space-y-4">
                {[
                  { title: "SHOWCASE MODEL", desc: "Tournament selection aligned with college coach attendance and UTR visibility for maximum recruiting impact." },
                  { title: "COMMUNICATION", desc: "Professional email outreach, match video highlights, UTR/ranking documentation, and ongoing dialogue management." },
                  { title: "CONTACT", desc: "Tier1@woodinvillesportsclub.com" },
                ].map((item, i) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
                  >
                    <h4 className="font-[Oswald] text-[12px] tracking-[0.1em] text-t1-text-primary mb-1" style={{ fontWeight: 600 }}>
                      {item.title}
                    </h4>
                    <p className="font-[Inter] text-[12px] text-t1-text-secondary" style={{ fontWeight: 300, lineHeight: 1.6 }}>
                      {item.desc}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 lg:col-start-6">
              <div className="border-t border-t1-border">
                {tennisTimeline.map((phase, i) => (
                  <motion.div
                    key={phase.phase}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.08 }}
                    className="py-6 border-b border-t1-border"
                  >
                    <span className="font-[Oswald] text-[15px] tracking-[0.08em] text-t1-text-primary block mb-3" style={{ fontWeight: 600 }}>
                      {phase.phase}
                    </span>
                    <div className="space-y-2">
                      {phase.items.map((item, j) => (
                        <div key={j} className="flex items-start gap-3">
                          <div className="w-1 h-1 bg-t1-green-bright mt-2 shrink-0" />
                          <span className="font-[Inter] text-[12px] text-t1-text-secondary" style={{ fontWeight: 300, lineHeight: 1.6 }}>{item}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Golf Recruiting */}
      <section className="bg-t1-charcoal py-24 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4">
              <motion.span
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="font-[Inter] text-[10px] tracking-[0.5em] uppercase text-t1-green-bright block mb-6"
                style={{ fontWeight: 400 }}
              >
                Golf Recruiting
              </motion.span>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="font-[Oswald] text-t1-text-primary mb-8"
                style={{ fontSize: "clamp(2rem, 3vw, 3rem)", fontWeight: 700, lineHeight: 0.95 }}
              >
                GOLF
                <br />
                PATHWAY TO
                <br />
                <span className="text-t1-green-bright">COLLEGE</span>
              </motion.h2>
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="font-[Inter] text-[12px] text-t1-text-secondary mb-8"
                style={{ fontWeight: 300, lineHeight: 1.7 }}
              >
                Golf recruiting follows a strategic approach with emphasis on
                AJGA and PGA Junior Tour performance, combined with proactive
                coach communication and video documentation.
              </motion.p>
              <div className="space-y-4">
                {[
                  { title: "TOURNAMENT STRATEGY", desc: "Events selected for maximum college coach visibility and performance benchmarking." },
                  { title: "COMMUNICATION", desc: "Structured outreach, scoring history documentation, and ongoing program engagement." },
                  { title: "CONTACT", desc: "Tier1@woodinvillesportsclub.com" },
                ].map((item, i) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
                  >
                    <h4 className="font-[Oswald] text-[12px] tracking-[0.1em] text-t1-text-primary mb-1" style={{ fontWeight: 600 }}>
                      {item.title}
                    </h4>
                    <p className="font-[Inter] text-[12px] text-t1-text-secondary" style={{ fontWeight: 300, lineHeight: 1.6 }}>
                      {item.desc}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 lg:col-start-6">
              <div className="border-t border-t1-border">
                {golfTimeline.map((phase, i) => (
                  <motion.div
                    key={phase.phase}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.08 }}
                    className="py-6 border-b border-t1-border"
                  >
                    <span className="font-[Oswald] text-[15px] tracking-[0.08em] text-t1-text-primary block mb-3" style={{ fontWeight: 600 }}>
                      {phase.phase}
                    </span>
                    <div className="space-y-2">
                      {phase.items.map((item, j) => (
                        <div key={j} className="flex items-start gap-3">
                          <div className="w-1 h-1 bg-t1-green-bright mt-2 shrink-0" />
                          <span className="font-[Inter] text-[12px] text-t1-text-secondary" style={{ fontWeight: 300, lineHeight: 1.6 }}>{item}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-t1-slate py-24 lg:py-32">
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
                START YOUR
                <br />
                <span className="text-t1-green-bright">RECRUITING</span> JOURNEY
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
