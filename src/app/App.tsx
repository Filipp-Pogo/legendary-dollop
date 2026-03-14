import { useEffect, useState } from "react";
import { RouterProvider } from "react-router";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { MotionConfig } from "motion/react";
import { router } from "./routes";
import { COOKIE_CONSENT_EVENT, getCookieConsentChoice } from "./components/CookieConsentBanner";

export default function App() {
  const [analyticsEnabled, setAnalyticsEnabled] = useState(false);

  useEffect(() => {
    const syncConsent = () => {
      setAnalyticsEnabled(getCookieConsentChoice() === "all");
    };

    syncConsent();
    window.addEventListener(COOKIE_CONSENT_EVENT, syncConsent as EventListener);
    window.addEventListener("storage", syncConsent);

    return () => {
      window.removeEventListener(COOKIE_CONSENT_EVENT, syncConsent as EventListener);
      window.removeEventListener("storage", syncConsent);
    };
  }, []);

  return (
    <>
      <MotionConfig reducedMotion="user">
        <RouterProvider router={router} />
      </MotionConfig>
      {analyticsEnabled ? <SpeedInsights /> : null}
    </>
  );
}
