import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { Link, Navigate, useSearchParams } from "react-router";
import { PageHero } from "../components/PageHero";
import { Check, ArrowRight } from "lucide-react";
import evaluationHeroImage from "../../assets/tennis/hero-indoor-center.jpg";
import { submitIntake } from "../lib/submitIntake";

const HERO_IMG = evaluationHeroImage;
const PathwayEvaluatorSection = lazy(() =>
  import("../components/evaluation/PathwayEvaluatorSection").then((module) => ({
    default: module.PathwayEvaluatorSection,
  })),
);

const processSteps = [
  { num: "01", title: "SUBMIT REQUEST", desc: "Complete the evaluation form with athlete background and goals." },
  { num: "02", title: "EVALUATION SESSION", desc: "60-minute on-court or on-course evaluation with our coaching staff." },
  { num: "03", title: "ASSESSMENT REPORT", desc: "Receive a detailed assessment with pathway placement recommendation." },
];

export function EvaluationPage() {
  const [searchParams] = useSearchParams();
  const sportParam = searchParams.get("sport");
  const preselectedSport = sportParam === "tennis" || sportParam === "golf" ? sportParam : "";

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<"athleteName" | "age" | "sport" | "location" | "parentName" | "email", string>>
  >({});
  const [pathwayPayload, setPathwayPayload] = useState("");
  const errorSummaryRef = useRef<HTMLDivElement | null>(null);
  const [form, setForm] = useState({
    athleteName: "",
    age: "",
    sport: preselectedSport,
    parentName: "",
    email: "",
    phone: "",
    location: "",
    experience: "",
    goals: "",
  });

  useEffect(() => {
    if (!preselectedSport) return;
    setForm((prev) => (prev.sport === preselectedSport ? prev : { ...prev, sport: preselectedSport }));
  }, [preselectedSport]);

  if (!preselectedSport) {
    return <Navigate to="/evaluation/start" replace />;
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const fieldName = e.target.name as keyof typeof form;
    setForm({ ...form, [fieldName]: e.target.value });

    if (fieldName in fieldErrors) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[fieldName as keyof typeof fieldErrors];
        return next;
      });
    }
  };

  const validateForm = () => {
    const errors: typeof fieldErrors = {};

    if (!form.athleteName.trim()) errors.athleteName = "Athlete name is required.";
    if (!form.age.trim()) errors.age = "Age is required.";
    if (!form.sport) errors.sport = "Division is required.";
    if (!form.location) errors.location = "Location is required.";
    if (!form.parentName.trim()) errors.parentName = "Parent/guardian name is required.";
    if (!form.email.trim()) {
      errors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      errors.email = "Enter a valid email address.";
    }

    return errors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError("");
    const errors = validateForm();
    setFieldErrors(errors);

    if (Object.keys(errors).length > 0) {
      requestAnimationFrame(() => errorSummaryRef.current?.focus());
      return;
    }

    setIsSubmitting(true);

    try {
      await submitIntake({
        kind: "evaluation",
        sourcePath: window.location.pathname,
        division: form.sport as "tennis" | "golf" | "",
        athleteName: form.athleteName,
        age: form.age,
        parentName: form.parentName,
        email: form.email,
        phone: form.phone,
        location: form.location,
        experience: form.experience,
        goals: form.goals,
        pathwayRecommendationPayload: pathwayPayload,
        submittedAt: new Date().toISOString(),
      });
      setSubmitted(true);
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : "We could not submit right now. Please try again or email Tier1@woodinvillesportsclub.com.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <PageHero
        label="Tier 1 Performance"
        title="SCHEDULE EVALUATION"
        subtitle="Entry to Tier 1 Performance begins with an evaluation. We assess every athlete individually to determine the right pathway placement."
        image={HERO_IMG}
      />

      <section className="bg-t1-slate border-b border-t1-border">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 py-4 flex flex-wrap items-center gap-3">
          <span
            className="font-[Inter] text-[10px] tracking-[0.28em] uppercase text-t1-text-muted"
            style={{ fontWeight: 500 }}
          >
            Applying for {preselectedSport}
          </span>
          <Link
            to="/evaluation/start"
            className="font-[Inter] text-[10px] tracking-[0.24em] uppercase text-t1-green-bright hover:text-t1-text-primary transition-colors duration-300"
            style={{ fontWeight: 500 }}
          >
            Change Division
          </Link>
        </div>
      </section>

      {/* Process Steps */}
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
            Evaluation Process
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-[Oswald] text-t1-text-primary mb-16"
            style={{ fontSize: "clamp(2rem, 3vw, 3rem)", fontWeight: 700, lineHeight: 0.95 }}
          >
            HOW IT WORKS
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0">
            {processSteps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="p-6 lg:p-8 border-b lg:border-b-0 lg:border-r border-t1-border last:border-r-0 last:border-b-0"
              >
                <span className="font-[Oswald] text-t1-green-bright block mb-5" style={{ fontSize: "2.5rem", fontWeight: 700, lineHeight: 1 }}>
                  {step.num}
                </span>
                <h3 className="font-[Oswald] text-t1-text-primary mb-3" style={{ fontSize: "1rem", fontWeight: 600, letterSpacing: "0.08em", lineHeight: 1.2 }}>
                  {step.title}
                </h3>
                <p className="font-[Inter] text-[12px] text-t1-text-secondary" style={{ fontWeight: 300, lineHeight: 1.7 }}>
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Suspense
        fallback={
          <section className="bg-t1-charcoal py-24 lg:py-32 border-y border-t1-border">
            <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16">
              <div className="border border-t1-border bg-t1-slate/50 p-8 lg:p-10">
                <div className="h-6 w-48 bg-t1-slate-light/70 animate-pulse mb-5" />
                <div className="h-4 w-full max-w-xl bg-t1-slate-light/60 animate-pulse mb-3" />
                <div className="h-4 w-full max-w-2xl bg-t1-slate-light/50 animate-pulse" />
              </div>
            </div>
          </section>
        }
      >
        <PathwayEvaluatorSection onRecommendationPayloadChange={setPathwayPayload} />
      </Suspense>

      {/* Evaluation Form */}
      <section id="evaluation-form" className="bg-t1-charcoal py-24 lg:py-32" style={{ scrollMarginTop: "120px" }}>
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-4">
              <motion.span
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="font-[Inter] text-[10px] tracking-[0.5em] uppercase text-t1-green-bright block mb-6"
                style={{ fontWeight: 400 }}
              >
                Evaluation Request
              </motion.span>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="font-[Oswald] text-t1-text-primary mb-8"
                style={{ fontSize: "clamp(2rem, 3vw, 3rem)", fontWeight: 700, lineHeight: 0.95 }}
              >
                SCHEDULE YOUR
                <br />
                ASSESSMENT
              </motion.h2>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="space-y-4 mb-12"
              >
                <p className="font-[Inter] text-[12px] text-t1-text-secondary" style={{ fontWeight: 300, lineHeight: 1.7 }}>
                  Complete the form to schedule an athlete evaluation. Our team
                  will review your submission and reach out within 48 hours.
                </p>
              </motion.div>

            </div>

            <div className="lg:col-span-7 lg:col-start-6">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="bg-t1-green-muted/30 border border-t1-green-bright/20 p-12 flex flex-col items-center text-center"
                >
                  <div className="w-14 h-14 border-2 border-t1-green-bright flex items-center justify-center mb-6">
                    <Check size={24} className="text-t1-green-bright" />
                  </div>
                  <h3 className="font-[Oswald] text-t1-text-primary mb-3" style={{ fontSize: "1.8rem", fontWeight: 700, lineHeight: 1 }}>
                    REQUEST RECEIVED
                  </h3>
                  <p className="font-[Inter] text-[13px] text-t1-text-secondary max-w-md" style={{ fontWeight: 300, lineHeight: 1.7 }}>
                    Thank you for your interest in Tier 1 Performance. Our team will review your request and contact you within 48 hours to schedule your evaluation.
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.1 }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-0"
                >
                  {Object.keys(fieldErrors).length > 0 ? (
                    <div
                      ref={errorSummaryRef}
                      tabIndex={-1}
                      role="alert"
                      aria-live="assertive"
                      className="mb-5 border border-[#ff9d9d]/40 bg-[#2b1f24] p-4"
                    >
                      <p
                        className="font-[Inter] text-[12px] text-[#ffd1d1] mb-2"
                        style={{ fontWeight: 500 }}
                      >
                        Please correct the following:
                      </p>
                      <ul className="space-y-1">
                        {Object.entries(fieldErrors).map(([field, message]) =>
                          message ? (
                            <li key={field}>
                              <a
                                href={`#evaluation-${field}`}
                                className="font-[Inter] text-[12px] text-[#ffd1d1] underline underline-offset-2"
                                onClick={(event) => {
                                  event.preventDefault();
                                  const target = document.getElementById(`evaluation-${field}`);
                                  target?.focus();
                                }}
                              >
                                {message}
                              </a>
                            </li>
                          ) : null,
                        )}
                      </ul>
                    </div>
                  ) : null}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                    <div className="p-5 border border-t1-border">
                      <label htmlFor="evaluation-athleteName" className="font-[Inter] text-[9px] tracking-[0.3em] uppercase text-t1-text-muted block mb-2" style={{ fontWeight: 400 }}>Athlete Name *</label>
                      <input id="evaluation-athleteName" autoComplete="section-athlete name" type="text" name="athleteName" value={form.athleteName} onChange={handleChange} required aria-invalid={Boolean(fieldErrors.athleteName)} aria-describedby={fieldErrors.athleteName ? "evaluation-athleteName-error" : undefined} className="w-full bg-transparent border-none outline-none font-[Inter] text-[14px] text-t1-text-primary placeholder:text-t1-text-muted/50" style={{ fontWeight: 300 }} placeholder="Full name" />
                      {fieldErrors.athleteName ? <p id="evaluation-athleteName-error" className="mt-2 font-[Inter] text-[11px] text-[#ff9d9d]" style={{ fontWeight: 400 }}>{fieldErrors.athleteName}</p> : null}
                    </div>
                    <div className="p-5 border border-t1-border border-l-0 max-md:border-l max-md:border-t-0">
                      <label htmlFor="evaluation-age" className="font-[Inter] text-[9px] tracking-[0.3em] uppercase text-t1-text-muted block mb-2" style={{ fontWeight: 400 }}>Age *</label>
                      <input id="evaluation-age" inputMode="numeric" min={1} type="number" name="age" value={form.age} onChange={handleChange} required aria-invalid={Boolean(fieldErrors.age)} aria-describedby={fieldErrors.age ? "evaluation-age-error" : undefined} className="w-full bg-transparent border-none outline-none font-[Inter] text-[14px] text-t1-text-primary placeholder:text-t1-text-muted/50" style={{ fontWeight: 300 }} placeholder="Athlete age" />
                      {fieldErrors.age ? <p id="evaluation-age-error" className="mt-2 font-[Inter] text-[11px] text-[#ff9d9d]" style={{ fontWeight: 400 }}>{fieldErrors.age}</p> : null}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                    <div className="p-5 border border-t1-border border-t-0">
                      <label htmlFor="evaluation-sport" className="font-[Inter] text-[9px] tracking-[0.3em] uppercase text-t1-text-muted block mb-2" style={{ fontWeight: 400 }}>Division *</label>
                      <select id="evaluation-sport" name="sport" value={form.sport} onChange={handleChange} required aria-invalid={Boolean(fieldErrors.sport)} aria-describedby={fieldErrors.sport ? "evaluation-sport-error" : undefined} className="w-full bg-transparent border-none outline-none font-[Inter] text-[14px] text-t1-text-primary appearance-none cursor-pointer" style={{ fontWeight: 300 }}>
                        <option value="" className="bg-t1-charcoal">Select division</option>
                        <option value="tennis" className="bg-t1-charcoal">Tennis</option>
                        <option value="golf" className="bg-t1-charcoal">Golf</option>
                      </select>
                      {fieldErrors.sport ? <p id="evaluation-sport-error" className="mt-2 font-[Inter] text-[11px] text-[#ff9d9d]" style={{ fontWeight: 400 }}>{fieldErrors.sport}</p> : null}
                    </div>
                    <div className="p-5 border border-t1-border border-t-0 border-l-0 max-md:border-l">
                      <label htmlFor="evaluation-location" className="font-[Inter] text-[9px] tracking-[0.3em] uppercase text-t1-text-muted block mb-2" style={{ fontWeight: 400 }}>Location *</label>
                      <select id="evaluation-location" name="location" value={form.location} onChange={handleChange} required aria-invalid={Boolean(fieldErrors.location)} aria-describedby={fieldErrors.location ? "evaluation-location-error" : undefined} className="w-full bg-transparent border-none outline-none font-[Inter] text-[14px] text-t1-text-primary appearance-none cursor-pointer" style={{ fontWeight: 300 }}>
                        <option value="" className="bg-t1-charcoal">Select location</option>
                        <option value="woodinville" className="bg-t1-charcoal">Woodinville, WA</option>
                      </select>
                      {fieldErrors.location ? <p id="evaluation-location-error" className="mt-2 font-[Inter] text-[11px] text-[#ff9d9d]" style={{ fontWeight: 400 }}>{fieldErrors.location}</p> : null}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                    <div className="p-5 border border-t1-border border-t-0">
                      <label htmlFor="evaluation-parentName" className="font-[Inter] text-[9px] tracking-[0.3em] uppercase text-t1-text-muted block mb-2" style={{ fontWeight: 400 }}>Parent / Guardian Name *</label>
                      <input id="evaluation-parentName" autoComplete="section-parent name" type="text" name="parentName" value={form.parentName} onChange={handleChange} required aria-invalid={Boolean(fieldErrors.parentName)} aria-describedby={fieldErrors.parentName ? "evaluation-parentName-error" : undefined} className="w-full bg-transparent border-none outline-none font-[Inter] text-[14px] text-t1-text-primary placeholder:text-t1-text-muted/50" style={{ fontWeight: 300 }} placeholder="Full name" />
                      {fieldErrors.parentName ? <p id="evaluation-parentName-error" className="mt-2 font-[Inter] text-[11px] text-[#ff9d9d]" style={{ fontWeight: 400 }}>{fieldErrors.parentName}</p> : null}
                    </div>
                    <div className="p-5 border border-t1-border border-t-0 border-l-0 max-md:border-l">
                      <label htmlFor="evaluation-email" className="font-[Inter] text-[9px] tracking-[0.3em] uppercase text-t1-text-muted block mb-2" style={{ fontWeight: 400 }}>Email *</label>
                      <input id="evaluation-email" autoComplete="email" type="email" name="email" value={form.email} onChange={handleChange} required aria-invalid={Boolean(fieldErrors.email)} aria-describedby={fieldErrors.email ? "evaluation-email-error" : undefined} className="w-full bg-transparent border-none outline-none font-[Inter] text-[14px] text-t1-text-primary placeholder:text-t1-text-muted/50" style={{ fontWeight: 300 }} placeholder="email@example.com" />
                      {fieldErrors.email ? <p id="evaluation-email-error" className="mt-2 font-[Inter] text-[11px] text-[#ff9d9d]" style={{ fontWeight: 400 }}>{fieldErrors.email}</p> : null}
                    </div>
                  </div>

                  <div className="p-5 border border-t1-border border-t-0">
                    <label htmlFor="evaluation-phone" className="font-[Inter] text-[9px] tracking-[0.3em] uppercase text-t1-text-muted block mb-2" style={{ fontWeight: 400 }}>Phone</label>
                    <input id="evaluation-phone" autoComplete="tel" type="tel" name="phone" value={form.phone} onChange={handleChange} className="w-full bg-transparent border-none outline-none font-[Inter] text-[14px] text-t1-text-primary placeholder:text-t1-text-muted/50" style={{ fontWeight: 300 }} placeholder="(000) 000-0000" />
                  </div>

                  <div className="p-5 border border-t1-border border-t-0">
                    <label htmlFor="evaluation-experience" className="font-[Inter] text-[9px] tracking-[0.3em] uppercase text-t1-text-muted block mb-2" style={{ fontWeight: 400 }}>Competitive Experience</label>
                    <textarea id="evaluation-experience" name="experience" value={form.experience} onChange={handleChange} rows={3} className="w-full bg-transparent border-none outline-none font-[Inter] text-[14px] text-t1-text-primary placeholder:text-t1-text-muted/50 resize-none" style={{ fontWeight: 300, lineHeight: 1.6 }} placeholder="Current level, tournament history, rankings..." />
                  </div>

                  <div className="p-5 border border-t1-border border-t-0">
                    <label htmlFor="evaluation-goals" className="font-[Inter] text-[9px] tracking-[0.3em] uppercase text-t1-text-muted block mb-2" style={{ fontWeight: 400 }}>Training Goals</label>
                    <textarea id="evaluation-goals" name="goals" value={form.goals} onChange={handleChange} rows={3} className="w-full bg-transparent border-none outline-none font-[Inter] text-[14px] text-t1-text-primary placeholder:text-t1-text-muted/50 resize-none" style={{ fontWeight: 300, lineHeight: 1.6 }} placeholder="What are the athlete's short and long-term goals?" />
                  </div>

                  <input type="hidden" name="pathwayRecommendationPayload" value={pathwayPayload} />

                  <div className="pt-8">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      aria-busy={isSubmitting}
                      className="inline-flex items-center gap-3 font-[Inter] text-[11px] tracking-[0.3em] uppercase text-t1-charcoal bg-t1-text-primary px-10 py-4 hover:bg-t1-green-bright transition-colors duration-300 group disabled:opacity-70 disabled:cursor-not-allowed"
                      style={{ fontWeight: 500 }}
                    >
                      {isSubmitting ? "Submitting..." : "Submit Request"}
                      <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-300" />
                    </button>
                    {submitError ? (
                      <p
                        role="alert"
                        className="mt-4 font-[Inter] text-[12px] text-[#ff9d9d]"
                        style={{ fontWeight: 400, lineHeight: 1.6 }}
                      >
                        {submitError}
                      </p>
                    ) : null}
                  </div>
                </motion.form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
