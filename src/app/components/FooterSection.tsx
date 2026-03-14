import { motion } from "motion/react";
import { Link, useLocation } from "react-router";
import { DivisionLogo } from "./DivisionLogo";

const CALIBER_PROGRAM_URL = "https://www.woodinvillesportsclub.com";
const COURT_RESERVE_URL = "https://app.courtreserve.com/Online/Account/LogIn/6689";

export function FooterSection() {
  const location = useLocation();
  const sportParam = new URLSearchParams(location.search).get("sport");
  const activeDivision =
    location.pathname.startsWith("/golf") || sportParam === "golf"
      ? "golf"
      : "tennis";

  return (
    <footer id="contact" className="bg-t1-charcoal border-t border-t1-border">
      {/* CTA Band */}
      <div className="bg-t1-green-muted">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="font-[Oswald] text-t1-text-primary"
                style={{
                  fontSize: "clamp(2rem, 3.5vw, 3.5rem)",
                  fontWeight: 700,
                  lineHeight: 0.95,
                }}
              >
                READY TO
                <br />
                COMMIT?
              </motion.h2>
            </div>
            <div className="lg:col-span-4 flex w-full lg:w-auto lg:justify-end">
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <Link
                  to="/evaluation"
                  className="inline-flex w-full sm:w-auto justify-center font-[Inter] text-[10px] sm:text-[11px] tracking-[0.22em] sm:tracking-[0.3em] uppercase text-t1-charcoal bg-t1-text-primary px-8 sm:px-10 py-4 hover:bg-t1-green-bright transition-colors duration-300"
                  style={{ fontWeight: 500 }}
                >
                  Schedule Evaluation
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer content */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 py-14 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-3">
            <Link to="/" className="inline-flex mb-6">
              <DivisionLogo
                division={activeDivision}
                imageClassName="h-7"
              />
            </Link>
            <p
              className="font-[Inter] text-[12px] text-t1-text-muted max-w-xs"
              style={{ fontWeight: 300, lineHeight: 1.7 }}
            >
              Elite high-performance tennis and golf academy. Structured athlete
              development for competitive success.
            </p>
            <a
              href={CALIBER_PROGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="A Caliber Sports Program (opens in new tab)"
              className="inline-block mt-4 font-[Inter] text-[10px] tracking-[0.2em] uppercase text-t1-text-muted hover:text-t1-text-primary transition-colors duration-300"
              style={{ fontWeight: 300 }}
            >
              A Caliber Sports Program
            </a>
            <a
              href={COURT_RESERVE_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Already a member? Court Reserve (opens in new tab)"
              className="inline-block mt-2 font-[Inter] text-[10px] tracking-[0.2em] uppercase text-t1-text-muted hover:text-t1-text-primary transition-colors duration-300"
              style={{ fontWeight: 300 }}
            >
              Already a member? Court Reserve
            </a>
          </div>

          {/* Divisions */}
          <div className="lg:col-span-2 lg:col-start-5">
            <span
              className="font-[Oswald] text-[11px] tracking-[0.3em] uppercase text-t1-text-secondary block mb-5"
              style={{ fontWeight: 500 }}
            >
              Divisions
            </span>
            <div className="space-y-3">
              {[
                { label: "Tennis", to: "/tennis" },
                { label: "Golf", to: "/golf" },
                { label: "Performance Lab", to: "/apl" },
                { label: "Recruiting", to: "/recruiting" },
              ].map((link) => (
                <Link
                  key={link.label}
                  to={link.to}
                  className="block font-[Inter] text-[12px] text-t1-text-muted hover:text-t1-text-primary transition-colors duration-300"
                  style={{ fontWeight: 300 }}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Academy */}
          <div className="lg:col-span-2">
            <span
              className="font-[Oswald] text-[11px] tracking-[0.3em] uppercase text-t1-text-secondary block mb-5"
              style={{ fontWeight: 500 }}
            >
              Academy
            </span>
            <div className="space-y-3">
              {[
                { label: "Locations", to: "/locations" },
                { label: "Schedule Evaluation", to: "/evaluation" },
                { label: "Academy Policy", to: "/academy-policy" },
                { label: "Accessibility", to: "/accessibility" },
                { label: "Join Today", to: "/jointoday" },
              ].map((link) => (
                <Link
                  key={link.label}
                  to={link.to}
                  className="block font-[Inter] text-[12px] text-t1-text-muted hover:text-t1-text-primary transition-colors duration-300"
                  style={{ fontWeight: 300 }}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="lg:col-span-2">
            <span
              className="font-[Oswald] text-[11px] tracking-[0.3em] uppercase text-t1-text-secondary block mb-5"
              style={{ fontWeight: 500 }}
            >
              Locations
            </span>
            <div className="space-y-3">
              <span
                className="block font-[Inter] text-[12px] text-t1-text-muted"
                style={{ fontWeight: 300, lineHeight: 1.6 }}
              >
                Woodinville, WA
              </span>
              <a
                href="mailto:Tier1@woodinvillesportsclub.com"
                className="block font-[Inter] text-[12px] text-t1-green-bright hover:text-t1-text-primary transition-colors duration-300"
                style={{ fontWeight: 400 }}
              >
                Tier1@woodinvillesportsclub.com
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 sm:mt-16 pt-6 border-t border-t1-border flex flex-col md:flex-row justify-between items-center gap-4">
          <span
            className="font-[Inter] text-[10px] tracking-[0.14em] sm:tracking-[0.2em] text-t1-text-muted text-center md:text-left"
            style={{ fontWeight: 300 }}
          >
            &copy; 2026 TIER 1 PERFORMANCE. ALL RIGHTS RESERVED.
          </span>
          <div className="flex gap-6 sm:gap-8 justify-center w-full md:w-auto">
            {["Privacy", "Terms"].map((item) => (
              <a
                key={item}
                href={`mailto:Tier1@woodinvillesportsclub.com?subject=${encodeURIComponent(`${item} Request`)}`}
                className="font-[Inter] text-[10px] tracking-[0.14em] sm:tracking-[0.2em] text-t1-text-muted hover:text-t1-text-primary transition-colors duration-300"
                style={{ fontWeight: 300 }}
              >
                {item.toUpperCase()}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
