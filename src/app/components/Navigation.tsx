import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Link, useLocation } from "react-router";
import { Menu, X } from "lucide-react";
import { DivisionLogo } from "./DivisionLogo";

const CALIBER_PROGRAM_URL = "https://www.woodinvillesportsclub.com";
const COURT_RESERVE_URL = "https://app.courtreserve.com/Online/Account/LogIn/6689";

const navLinks = [
  { label: "Tennis", href: "/tennis" },
  { label: "Golf", href: "/golf" },
  { label: "Summer", href: "/summer" },
  { label: "APL", href: "/apl" },
  { label: "Locations", href: "/locations" },
  { label: "Recruiting", href: "/recruiting" },
  { label: "Evaluation", href: "/evaluation" },
];

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const mobileMenuId = "mobile-navigation-menu";
  const menuToggleRef = useRef<HTMLButtonElement | null>(null);
  const mobileMenuRef = useRef<HTMLDivElement | null>(null);
  const wasMenuOpenRef = useRef(false);
  const location = useLocation();
  const sportParam = new URLSearchParams(location.search).get("sport");
  const activeDivision =
    location.pathname.startsWith("/golf") || sportParam === "golf"
      ? "golf"
      : "tennis";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  useEffect(() => {
    if (mobileOpen) {
      const firstFocusable = mobileMenuRef.current?.querySelector<HTMLElement>(
        "a[href], button:not([disabled]), [tabindex]:not([tabindex='-1'])",
      );
      firstFocusable?.focus();
    } else if (wasMenuOpenRef.current) {
      menuToggleRef.current?.focus();
    }

    wasMenuOpenRef.current = mobileOpen;
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setMobileOpen(false);
        return;
      }

      if (event.key !== "Tab" || !mobileMenuRef.current) return;

      const focusableElements = Array.from(
        mobileMenuRef.current.querySelectorAll<HTMLElement>(
          "a[href], button:not([disabled]), [tabindex]:not([tabindex='-1'])",
        ),
      ).filter((element) => !element.hasAttribute("disabled"));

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

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <motion.nav
        aria-label="Primary navigation"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled || mobileOpen
            ? "bg-t1-charcoal/95 backdrop-blur-sm border-b border-t1-border"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="relative z-50">
              <DivisionLogo
                division={activeDivision}
                imageClassName="h-6 lg:h-7"
              />
            </Link>

            {/* Desktop Nav Links */}
            <div className="hidden xl:flex items-center gap-4 2xl:gap-7">
              {navLinks.map((item) => (
                <Link
                  key={item.label}
                  to={item.href}
                  className={`font-[Inter] text-[9px] 2xl:text-[10px] tracking-[0.15em] 2xl:tracking-[0.2em] uppercase transition-colors duration-300 ${
                    location.pathname === item.href || location.pathname.startsWith(item.href + "/")
                      ? "text-t1-green-bright"
                      : "text-white hover:text-t1-green-bright"
                  }`}
                  style={{ fontWeight: 400 }}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            {/* Desktop utility links + CTA */}
            <div className="hidden xl:flex items-center gap-5">
              <div className="flex flex-col items-end leading-tight">
                <a
                  href={CALIBER_PROGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="A Caliber Sports Program (opens in new tab)"
                  className="font-[Inter] text-[9px] tracking-[0.2em] uppercase text-t1-text-muted hover:text-t1-text-primary transition-colors duration-300"
                  style={{ fontWeight: 300 }}
                >
                  A Caliber Sports Program
                </a>
                <a
                  href={COURT_RESERVE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Already a member? Court Reserve (opens in new tab)"
                  className="font-[Inter] text-[9px] tracking-[0.2em] uppercase text-t1-text-muted hover:text-t1-text-primary transition-colors duration-300 mt-1"
                  style={{ fontWeight: 300 }}
                >
                  Already a member? Court Reserve
                </a>
              </div>
              <Link
                to="/jointoday"
                className="font-[Inter] text-[10px] tracking-[0.24em] uppercase text-t1-charcoal bg-t1-text-primary px-6 py-2.5 hover:bg-t1-green-bright transition-colors duration-300"
                style={{ fontWeight: 500 }}
              >
                Join Today
              </Link>
            </div>

            {/* Mobile menu button */}
            <button
              ref={menuToggleRef}
              onClick={() => setMobileOpen(!mobileOpen)}
              className="xl:hidden relative z-50 w-10 h-10 flex items-center justify-center text-t1-text-primary"
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
              aria-controls={mobileMenuId}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id={mobileMenuId}
            ref={mobileMenuRef}
            aria-label="Mobile navigation menu"
            aria-modal="true"
            role="dialog"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed left-0 right-0 bottom-0 top-20 z-40 bg-t1-charcoal/98 backdrop-blur-md overflow-y-auto px-6 sm:px-8 pt-6 pb-8"
          >
            <nav aria-label="Mobile primary navigation" className="space-y-1">
              {navLinks.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                >
                  <Link
                    to={item.href}
                    className="block py-3 border-b border-t1-border"
                  >
                    <span
                      className={`font-[Oswald] tracking-[0.08em] ${
                        location.pathname === item.href
                          ? "text-t1-green-bright"
                          : "text-t1-text-primary"
                      }`}
                      style={{ fontSize: "1.8rem", fontWeight: 600 }}
                    >
                      {item.label.toUpperCase()}
                    </span>
                  </Link>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.4, delay: navLinks.length * 0.06 }}
                className="pt-8"
              >
                <Link
                  to="/jointoday"
                  className="inline-block font-[Inter] text-[11px] tracking-[0.3em] uppercase text-t1-charcoal bg-t1-text-primary px-8 py-4 hover:bg-t1-green-bright transition-colors duration-300"
                  style={{ fontWeight: 500 }}
                >
                  Join Today
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, delay: 0.5 }}
                className="pt-12"
              >
                <a
                  href={CALIBER_PROGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="A Caliber Sports Program (opens in new tab)"
                  className="font-[Inter] text-[10px] tracking-[0.3em] uppercase text-t1-text-muted hover:text-t1-text-primary transition-colors duration-300 block"
                  style={{ fontWeight: 300 }}
                >
                  A Caliber Sports Program
                </a>
                <a
                  href={COURT_RESERVE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Already a member? Court Reserve (opens in new tab)"
                  className="font-[Inter] text-[10px] tracking-[0.3em] uppercase text-t1-text-muted hover:text-t1-text-primary transition-colors duration-300 block mt-2"
                  style={{ fontWeight: 300 }}
                >
                  Already a member? Court Reserve
                </a>
                <span
                  className="font-[Inter] text-[10px] tracking-[0.4em] uppercase text-t1-text-muted block mt-4"
                  style={{ fontWeight: 300 }}
                >
                  Woodinville
                </span>
                <span
                  className="font-[Inter] text-[10px] tracking-[0.4em] uppercase text-t1-text-muted block mt-1"
                  style={{ fontWeight: 300 }}
                >
                  Tier1@woodinvillesportsclub.com
                </span>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
