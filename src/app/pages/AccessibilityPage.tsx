import { PageHero } from "../components/PageHero";
import heroImage from "../../assets/facilities/WSC114.jpg";

const LAST_UPDATED = "March 4, 2026";

export function AccessibilityPage() {
  return (
    <>
      <PageHero
        label="Tier 1 Performance"
        title="ACCESSIBILITY"
        subtitle="Tier 1 Performance is committed to digital accessibility for athletes, families, and visitors."
        image={heroImage}
      />

      <section className="bg-t1-charcoal py-20 lg:py-24 border-b border-t1-border">
        <div className="max-w-[980px] mx-auto px-5 sm:px-8 lg:px-12">
          <h2
            className="font-[Oswald] text-t1-text-primary"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, lineHeight: 1 }}
          >
            Accessibility
          </h2>

          <div className="mt-8 space-y-8">
            <section>
              <h2
                className="font-[Oswald] text-t1-text-primary mb-3"
                style={{ fontSize: "1.25rem", fontWeight: 600, lineHeight: 1.1 }}
              >
                Commitment
              </h2>
              <p
                className="font-[Inter] text-[14px] text-t1-text-secondary"
                style={{ fontWeight: 300, lineHeight: 1.8 }}
              >
                Tier 1 Performance aims to conform to WCAG 2.1 Level AA and improve accessibility continuously as the website evolves.
              </p>
            </section>

            <section>
              <h2
                className="font-[Oswald] text-t1-text-primary mb-3"
                style={{ fontSize: "1.25rem", fontWeight: 600, lineHeight: 1.1 }}
              >
                Report a Barrier
              </h2>
              <p
                className="font-[Inter] text-[14px] text-t1-text-secondary"
                style={{ fontWeight: 300, lineHeight: 1.8 }}
              >
                If you encounter an accessibility barrier, please email{" "}
                <a
                  href="mailto:Tier1@woodinvillesportsclub.com"
                  className="text-t1-green-bright hover:text-t1-text-primary underline underline-offset-4"
                >
                  Tier1@woodinvillesportsclub.com
                </a>{" "}
                or use the{" "}
                <a
                  href="/evaluation"
                  className="text-t1-green-bright hover:text-t1-text-primary underline underline-offset-4"
                >
                  contact and evaluation form
                </a>
                .
              </p>
            </section>

            <section>
              <h2
                className="font-[Oswald] text-t1-text-primary mb-3"
                style={{ fontSize: "1.25rem", fontWeight: 600, lineHeight: 1.1 }}
              >
                Known Limitations
              </h2>
              <p
                className="font-[Inter] text-[14px] text-t1-text-secondary"
                style={{ fontWeight: 300, lineHeight: 1.8 }}
              >
                Some third-party systems, including external registration and booking platforms, are outside direct Tier 1 code control. We review reported issues and provide alternative support when needed.
              </p>
            </section>

            <p
              className="font-[Inter] text-[12px] text-t1-text-muted"
              style={{ fontWeight: 300, lineHeight: 1.6 }}
            >
              Last updated: {LAST_UPDATED}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
