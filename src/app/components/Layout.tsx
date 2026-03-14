import { Outlet, useLocation } from "react-router";
import { useEffect } from "react";
import { Navigation } from "./Navigation";
import { FooterSection } from "./FooterSection";
import { CookieConsentBanner } from "./CookieConsentBanner";
import { applySeoMeta } from "../seo";

export function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    applySeoMeta(pathname);
  }, [pathname]);

  return (
    <div className="min-h-screen bg-t1-charcoal text-t1-text-primary overflow-x-hidden">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <header>
        <Navigation />
      </header>
      <main id="main-content" tabIndex={-1}>
        <Outlet />
      </main>
      <FooterSection />
      <CookieConsentBanner />
    </div>
  );
}
