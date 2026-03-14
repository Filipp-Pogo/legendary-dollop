import { useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useSearchParams } from "react-router";
import { PageHero } from "../components/PageHero";
import { Check, ArrowRight, ArrowLeft } from "lucide-react";
import joinTodayHeroImage from "../../assets/facilities/WSC114.jpg";
import { submitIntake } from "../lib/submitIntake";

const HERO_IMG = joinTodayHeroImage;

type Division = "" | "tennis" | "golf";

export function JoinTodayPage() {
  const [searchParams] = useSearchParams();
  const sportParam = searchParams.get("sport");
  const initialDivision: Division = sportParam === "tennis" || sportParam === "golf" ? sportParam : "";

  const [division, setDivision] = useState<Division>(initialDivision);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<"athleteName" | "age" | "program" | "location" | "parentName" | "email", string>>
  >({});
  const errorSummaryRef = useRef<HTMLDivElement | null>(null);
  const [form, setForm] = useState({
    athleteName: "",
    age: "",
    parentName: "",
    email: "",
    phone: "",
    location: "",
    currentLevel: "",
    program: "",
    experience: "",
    goals: "",
  });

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
    if (!form.program) errors.program = "Program interest is required.";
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
    if (!division) return;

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
        kind: "application",
        sourcePath: window.location.pathname,
        division,
        athleteName: form.athleteName,
        age: form.age,
        parentName: form.parentName,
        email: form.email,
        phone: form.phone,
        location: form.location,
        experience: form.experience,
        goals: form.goals,
        program: form.program,
        currentLevel: form.currentLevel,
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

  const tennisPrograms = ["Foundations", "After-School Academy", "Elite Academy", "Full-Time Tennis"];
  const golfPrograms = ["Foundation", "Development", "Competition", "Elite", "Full-Time Golf"];

  return (
    <>
      <PageHero
        label="Tier 1 Performance"
        title="JOIN TODAY"
        subtitle="Select your division and complete the application. Our team will review your submission and guide you through the next steps."
        image={HERO_IMG}
      />

      {/* Step 1: Choose Division */}
      {!division && (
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
              className="font-[Oswald] text-t1-text-primary mb-16"
              style={{ fontSize: "clamp(2rem, 3.5vw, 3.5rem)", fontWeight: 700, lineHeight: 0.95 }}
            >
              CHOOSE YOUR
              <br />
              <span className="text-t1-green-bright">DIVISION</span>
            </motion.h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-[2px] max-w-4xl">
              {[
                { key: "tennis" as Division, label: "TENNIS", desc: "Foundations, After-School Academy, Elite Academy, and Full-Time Tennis programs." },
                { key: "golf" as Division, label: "GOLF", desc: "Junior Development, Competition, Elite, and Full-Time Golf (Founding Class — September 2026)." },
              ].map((d, i) => (
                <motion.button
                  key={d.key}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  onClick={() => {
                    setSubmitError("");
                    setDivision(d.key);
                  }}
                  className="bg-t1-slate p-8 lg:p-12 text-left group hover:bg-t1-slate-light transition-colors duration-300 border border-transparent hover:border-t1-green-bright/30"
                >
                  <h3
                    className="font-[Oswald] text-t1-text-primary mb-3 group-hover:text-t1-green-bright transition-colors duration-300"
                    style={{ fontSize: "clamp(1.5rem, 2.5vw, 2rem)", fontWeight: 700, lineHeight: 1 }}
                  >
                    {d.label}
                  </h3>
                  <div className="h-[1px] w-8 bg-t1-green-bright mb-4 group-hover:w-14 transition-all duration-500" />
                  <p className="font-[Inter] text-[12px] text-t1-text-secondary mb-6" style={{ fontWeight: 300, lineHeight: 1.7 }}>
                    {d.desc}
                  </p>
                  <span className="inline-flex items-center gap-2 font-[Inter] text-[10px] tracking-[0.25em] uppercase text-t1-text-muted group-hover:text-t1-green-bright transition-colors duration-300" style={{ fontWeight: 400 }}>
                    Select <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform duration-300" />
                  </span>
                </motion.button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Step 2: Division-specific form */}
      <AnimatePresence mode="wait">
        {division && !submitted && (
          <motion.section
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-t1-charcoal py-24 lg:py-32"
          >
            <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16">
              {/* Back button */}
              <button
                onClick={() => {
                  setSubmitError("");
                  setDivision("");
                }}
                className="inline-flex items-center gap-2 font-[Inter] text-[10px] tracking-[0.25em] uppercase text-t1-text-muted hover:text-t1-text-primary transition-colors duration-300 mb-8"
                style={{ fontWeight: 400 }}
              >
                <ArrowLeft size={12} /> Back to Division Selection
              </button>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
                <div className="lg:col-span-4">
                  <span className="font-[Inter] text-[10px] tracking-[0.5em] uppercase text-t1-green-bright block mb-6" style={{ fontWeight: 400 }}>
                    {division === "tennis" ? "Tennis" : "Golf"} Application
                  </span>
                  <h2 className="font-[Oswald] text-t1-text-primary mb-8" style={{ fontSize: "clamp(2rem, 3vw, 3rem)", fontWeight: 700, lineHeight: 0.95 }}>
                    COMPLETE YOUR
                    <br />
                    APPLICATION
                  </h2>
                  <p className="font-[Inter] text-[12px] text-t1-text-secondary mb-8" style={{ fontWeight: 300, lineHeight: 1.7 }}>
                    {division === "tennis"
                      ? "Apply for Tennis programs including Foundations, After-School Academy, Elite Academy, and Full-Time Tennis."
                      : "Apply for Golf programs including Junior Development tracks and the Full-Time Golf Founding Class (launching September 2026)."}
                  </p>
                </div>

                <div className="lg:col-span-7 lg:col-start-6">
                  <form onSubmit={handleSubmit} noValidate className="space-y-0">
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
                                  href={`#apply-${field}`}
                                  className="font-[Inter] text-[12px] text-[#ffd1d1] underline underline-offset-2"
                                  onClick={(event) => {
                                    event.preventDefault();
                                    const target = document.getElementById(`apply-${field}`);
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
                        <label htmlFor="apply-athleteName" className="font-[Inter] text-[9px] tracking-[0.3em] uppercase text-t1-text-muted block mb-2" style={{ fontWeight: 400 }}>Athlete Name *</label>
                        <input id="apply-athleteName" autoComplete="section-athlete name" type="text" name="athleteName" value={form.athleteName} onChange={handleChange} required aria-invalid={Boolean(fieldErrors.athleteName)} aria-describedby={fieldErrors.athleteName ? "apply-athleteName-error" : undefined} className="w-full bg-transparent border-none outline-none font-[Inter] text-[14px] text-t1-text-primary placeholder:text-t1-text-muted/50" style={{ fontWeight: 300 }} placeholder="Full name" />
                        {fieldErrors.athleteName ? <p id="apply-athleteName-error" className="mt-2 font-[Inter] text-[11px] text-[#ff9d9d]" style={{ fontWeight: 400 }}>{fieldErrors.athleteName}</p> : null}
                      </div>
                      <div className="p-5 border border-t1-border border-l-0 max-md:border-l max-md:border-t-0">
                        <label htmlFor="apply-age" className="font-[Inter] text-[9px] tracking-[0.3em] uppercase text-t1-text-muted block mb-2" style={{ fontWeight: 400 }}>Age *</label>
                        <input id="apply-age" min={1} inputMode="numeric" type="number" name="age" value={form.age} onChange={handleChange} required aria-invalid={Boolean(fieldErrors.age)} aria-describedby={fieldErrors.age ? "apply-age-error" : undefined} className="w-full bg-transparent border-none outline-none font-[Inter] text-[14px] text-t1-text-primary placeholder:text-t1-text-muted/50" style={{ fontWeight: 300 }} placeholder="Athlete age" />
                        {fieldErrors.age ? <p id="apply-age-error" className="mt-2 font-[Inter] text-[11px] text-[#ff9d9d]" style={{ fontWeight: 400 }}>{fieldErrors.age}</p> : null}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                      <div className="p-5 border border-t1-border border-t-0">
                        <label htmlFor="apply-program" className="font-[Inter] text-[9px] tracking-[0.3em] uppercase text-t1-text-muted block mb-2" style={{ fontWeight: 400 }}>Program Interest *</label>
                        <select id="apply-program" name="program" value={form.program} onChange={handleChange} required aria-invalid={Boolean(fieldErrors.program)} aria-describedby={fieldErrors.program ? "apply-program-error" : undefined} className="w-full bg-transparent border-none outline-none font-[Inter] text-[14px] text-t1-text-primary appearance-none cursor-pointer" style={{ fontWeight: 300 }}>
                          <option value="" className="bg-t1-charcoal">Select program</option>
                          {(division === "tennis" ? tennisPrograms : golfPrograms).map((p) => (
                            <option key={p} value={p.toLowerCase()} className="bg-t1-charcoal">{p}</option>
                          ))}
                        </select>
                        {fieldErrors.program ? <p id="apply-program-error" className="mt-2 font-[Inter] text-[11px] text-[#ff9d9d]" style={{ fontWeight: 400 }}>{fieldErrors.program}</p> : null}
                      </div>
                      <div className="p-5 border border-t1-border border-t-0 border-l-0 max-md:border-l">
                        <label htmlFor="apply-location" className="font-[Inter] text-[9px] tracking-[0.3em] uppercase text-t1-text-muted block mb-2" style={{ fontWeight: 400 }}>Location *</label>
                          <select id="apply-location" name="location" value={form.location} onChange={handleChange} required aria-invalid={Boolean(fieldErrors.location)} aria-describedby={fieldErrors.location ? "apply-location-error" : undefined} className="w-full bg-transparent border-none outline-none font-[Inter] text-[14px] text-t1-text-primary appearance-none cursor-pointer" style={{ fontWeight: 300 }}>
                            <option value="" className="bg-t1-charcoal">Select location</option>
                            <option value="woodinville" className="bg-t1-charcoal">Woodinville, WA</option>
                        </select>
                        {fieldErrors.location ? <p id="apply-location-error" className="mt-2 font-[Inter] text-[11px] text-[#ff9d9d]" style={{ fontWeight: 400 }}>{fieldErrors.location}</p> : null}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                      <div className="p-5 border border-t1-border border-t-0">
                        <label htmlFor="apply-parentName" className="font-[Inter] text-[9px] tracking-[0.3em] uppercase text-t1-text-muted block mb-2" style={{ fontWeight: 400 }}>Parent / Guardian Name *</label>
                        <input id="apply-parentName" autoComplete="section-parent name" type="text" name="parentName" value={form.parentName} onChange={handleChange} required aria-invalid={Boolean(fieldErrors.parentName)} aria-describedby={fieldErrors.parentName ? "apply-parentName-error" : undefined} className="w-full bg-transparent border-none outline-none font-[Inter] text-[14px] text-t1-text-primary placeholder:text-t1-text-muted/50" style={{ fontWeight: 300 }} placeholder="Full name" />
                        {fieldErrors.parentName ? <p id="apply-parentName-error" className="mt-2 font-[Inter] text-[11px] text-[#ff9d9d]" style={{ fontWeight: 400 }}>{fieldErrors.parentName}</p> : null}
                      </div>
                      <div className="p-5 border border-t1-border border-t-0 border-l-0 max-md:border-l">
                        <label htmlFor="apply-email" className="font-[Inter] text-[9px] tracking-[0.3em] uppercase text-t1-text-muted block mb-2" style={{ fontWeight: 400 }}>Email *</label>
                        <input id="apply-email" autoComplete="email" type="email" name="email" value={form.email} onChange={handleChange} required aria-invalid={Boolean(fieldErrors.email)} aria-describedby={fieldErrors.email ? "apply-email-error" : undefined} className="w-full bg-transparent border-none outline-none font-[Inter] text-[14px] text-t1-text-primary placeholder:text-t1-text-muted/50" style={{ fontWeight: 300 }} placeholder="email@example.com" />
                        {fieldErrors.email ? <p id="apply-email-error" className="mt-2 font-[Inter] text-[11px] text-[#ff9d9d]" style={{ fontWeight: 400 }}>{fieldErrors.email}</p> : null}
                      </div>
                    </div>

                    <div className="p-5 border border-t1-border border-t-0">
                      <label htmlFor="apply-phone" className="font-[Inter] text-[9px] tracking-[0.3em] uppercase text-t1-text-muted block mb-2" style={{ fontWeight: 400 }}>Phone</label>
                      <input id="apply-phone" autoComplete="tel" type="tel" name="phone" value={form.phone} onChange={handleChange} className="w-full bg-transparent border-none outline-none font-[Inter] text-[14px] text-t1-text-primary placeholder:text-t1-text-muted/50" style={{ fontWeight: 300 }} placeholder="(000) 000-0000" />
                    </div>

                    <div className="p-5 border border-t1-border border-t-0">
                      <label htmlFor="apply-experience" className="font-[Inter] text-[9px] tracking-[0.3em] uppercase text-t1-text-muted block mb-2" style={{ fontWeight: 400 }}>
                        {division === "tennis" ? "Tennis Experience" : "Golf Experience"}
                      </label>
                      <textarea id="apply-experience" name="experience" value={form.experience} onChange={handleChange} rows={3} className="w-full bg-transparent border-none outline-none font-[Inter] text-[14px] text-t1-text-primary placeholder:text-t1-text-muted/50 resize-none" style={{ fontWeight: 300, lineHeight: 1.6 }} placeholder={division === "tennis" ? "Current level, tournament history, rankings, UTR..." : "Current handicap, tournament history, coaching background..."} />
                    </div>

                    <div className="p-5 border border-t1-border border-t-0">
                      <label htmlFor="apply-goals" className="font-[Inter] text-[9px] tracking-[0.3em] uppercase text-t1-text-muted block mb-2" style={{ fontWeight: 400 }}>Training Goals</label>
                      <textarea id="apply-goals" name="goals" value={form.goals} onChange={handleChange} rows={3} className="w-full bg-transparent border-none outline-none font-[Inter] text-[14px] text-t1-text-primary placeholder:text-t1-text-muted/50 resize-none" style={{ fontWeight: 300, lineHeight: 1.6 }} placeholder="What are the athlete's short and long-term goals?" />
                    </div>

                    <div className="pt-8">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        aria-busy={isSubmitting}
                        className="inline-flex items-center gap-3 font-[Inter] text-[11px] tracking-[0.3em] uppercase text-t1-charcoal bg-t1-text-primary px-10 py-4 hover:bg-t1-green-bright transition-colors duration-300 group disabled:opacity-70 disabled:cursor-not-allowed"
                        style={{ fontWeight: 500 }}
                      >
                        {isSubmitting ? "Submitting..." : "Submit Application"}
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
                  </form>
                </div>
              </div>
            </div>
          </motion.section>
        )}

        {submitted && (
          <motion.section
            key="success"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="bg-t1-charcoal py-24 lg:py-32"
          >
            <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 flex justify-center">
              <div className="bg-t1-green-muted/30 border border-t1-green-bright/20 p-12 flex flex-col items-center text-center max-w-xl">
                <div className="w-14 h-14 border-2 border-t1-green-bright flex items-center justify-center mb-6">
                  <Check size={24} className="text-t1-green-bright" />
                </div>
                <h3 className="font-[Oswald] text-t1-text-primary mb-3" style={{ fontSize: "1.8rem", fontWeight: 700, lineHeight: 1 }}>
                  APPLICATION RECEIVED
                </h3>
                <p className="font-[Inter] text-[13px] text-t1-text-secondary max-w-md" style={{ fontWeight: 300, lineHeight: 1.7 }}>
                  Thank you for applying to {division === "tennis" ? "Tennis" : "Golf"} at Tier 1 Performance. Our team will review your application and contact you within 48 hours.
                </p>
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}
