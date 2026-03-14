import { useEffect, useMemo, useState } from "react";

const CONSENT_STORAGE_KEY = "tier1_cookie_consent";
export const COOKIE_CONSENT_EVENT = "tier1-cookie-consent-changed";

export type CookieConsentChoice = "all" | "necessary";

type CookieConsentRecord = {
  choice: CookieConsentChoice;
  updatedAt: string;
};

function parseConsent(value: string | null): CookieConsentRecord | null {
  if (!value) return null;
  try {
    const parsed = JSON.parse(value) as Partial<CookieConsentRecord>;
    if ((parsed.choice === "all" || parsed.choice === "necessary") && typeof parsed.updatedAt === "string") {
      return { choice: parsed.choice, updatedAt: parsed.updatedAt };
    }
  } catch {
    return null;
  }
  return null;
}

export function getCookieConsentChoice(): CookieConsentChoice | null {
  if (typeof window === "undefined") return null;
  return parseConsent(window.localStorage.getItem(CONSENT_STORAGE_KEY))?.choice ?? null;
}

function persistConsent(choice: CookieConsentChoice) {
  if (typeof window === "undefined") return;
  const payload: CookieConsentRecord = {
    choice,
    updatedAt: new Date().toISOString(),
  };
  window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(payload));
  window.dispatchEvent(new CustomEvent(COOKIE_CONSENT_EVENT));
}

export function CookieConsentBanner() {
  const [hasChoice, setHasChoice] = useState<boolean>(true);

  useEffect(() => {
    setHasChoice(getCookieConsentChoice() !== null);
  }, []);

  const shouldShow = useMemo(() => !hasChoice, [hasChoice]);

  const onChoose = (choice: CookieConsentChoice) => {
    persistConsent(choice);
    setHasChoice(true);
  };

  if (!shouldShow) return null;

  return (
    <div className="fixed inset-x-3 bottom-3 z-[110] sm:inset-x-6 sm:bottom-6">
      <section
        role="dialog"
        aria-label="Cookie consent"
        className="mx-auto w-full max-w-4xl border border-t1-border bg-t1-slate/95 backdrop-blur-md"
      >
        <div className="px-4 py-4 sm:px-6 sm:py-5">
          <p className="font-[Oswald] text-[16px] tracking-[0.08em] uppercase text-t1-text-primary">
            Cookie Preferences
          </p>
          <p className="mt-2 font-[Inter] text-[12px] leading-relaxed text-t1-text-secondary">
            We use essential cookies to keep this website functional. With your permission, we also use analytics cookies
            to improve performance.{" "}
            <a
              href="/academy-policy"
              className="text-t1-green-bright hover:text-t1-text-primary transition-colors duration-300"
            >
              Learn more
            </a>
            .
          </p>
          <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={() => onChoose("all")}
              className="inline-flex items-center justify-center px-6 py-3 font-[Inter] text-[10px] tracking-[0.24em] uppercase text-t1-charcoal bg-t1-text-primary hover:bg-t1-green-bright transition-colors duration-300"
              aria-label="Accept all cookies"
            >
              Accept All
            </button>
            <button
              type="button"
              onClick={() => onChoose("necessary")}
              className="inline-flex items-center justify-center px-6 py-3 font-[Inter] text-[10px] tracking-[0.24em] uppercase text-t1-text-primary border border-t1-border hover:border-t1-green-bright hover:text-t1-green-bright transition-colors duration-300"
              aria-label="Use necessary cookies only"
            >
              Necessary Only
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
