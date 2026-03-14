import { PageHero } from "../components/PageHero";
import policyHeroImage from "../../assets/tennis/hero-indoor-center.jpg";

const academyPolicySessions = [
  {
    year: "2025",
    session: "Fall 1",
    weeks: "5",
    startDate: "2-Sep",
    endDate: "5-Oct",
    billingDate: "18-Aug",
  },
  {
    year: "2025",
    session: "Fall 2",
    weeks: "5",
    startDate: "6-Oct",
    endDate: "9-Nov",
    billingDate: "15-Sep",
  },
  {
    year: "2025",
    session: "Fall 3",
    weeks: "6",
    startDate: "10-Nov",
    endDate: "21-Dec",
    billingDate: "20-Oct",
  },
  {
    year: "2025",
    session: "Winter break camps",
    weeks: "-",
    startDate: "22-Dec",
    endDate: "4-Jan",
    billingDate: "N/A",
  },
  {
    year: "2026",
    session: "Winter 1",
    weeks: "5",
    startDate: "5-Jan",
    endDate: "8-Feb",
    billingDate: "15-Dec",
  },
  {
    year: "2026",
    session: "Winter 2",
    weeks: "5",
    startDate: "9-Feb",
    endDate: "15-Mar",
    billingDate: "19-Jan",
  },
  {
    year: "2026",
    session: "Winter 3",
    weeks: "5",
    startDate: "16-Mar",
    endDate: "19-Apr",
    billingDate: "23-Feb",
  },
  {
    year: "2026",
    session: "Spring 1",
    weeks: "5",
    startDate: "20-Apr",
    endDate: "24-May",
    billingDate: "30-Mar",
  },
  {
    year: "2026",
    session: "Spring 2",
    weeks: "4",
    startDate: "25-May",
    endDate: "21-Jun",
    billingDate: "4-May",
  },
];

export function AcademyPolicyPage() {
  return (
    <>
      <PageHero
        label="Academy Policy"
        title="TIER 1 ACADEMY AUTO-ENROLLMENT POLICY"
        subtitle="Full commitment, billing, opt-out, and session calendar terms for Tier 1 Tennis Academy families."
        image={policyHeroImage}
      />

      <section className="bg-t1-charcoal py-24 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7 space-y-10">
              <div>
                <h2
                  className="font-[Oswald] text-[16px] tracking-[0.08em] uppercase text-t1-text-primary mb-4"
                  style={{ fontWeight: 500 }}
                >
                  Terms of Auto-Enrollment
                </h2>
                <ul className="space-y-2">
                  <li
                    className="font-[Inter] text-[12px] sm:text-[13px] text-t1-text-muted"
                    style={{ fontWeight: 300, lineHeight: 1.7 }}
                  >
                    Annual commitment from September 2, 2025 to June 21, 2026.
                  </li>
                  <li
                    className="font-[Inter] text-[12px] sm:text-[13px] text-t1-text-muted"
                    style={{ fontWeight: 300, lineHeight: 1.7 }}
                  >
                    After-School Academy: 3 days per week.
                  </li>
                  <li
                    className="font-[Inter] text-[12px] sm:text-[13px] text-t1-text-muted"
                    style={{ fontWeight: 300, lineHeight: 1.7 }}
                  >
                    Junior Academy: 2 days per week.
                  </li>
                  <li
                    className="font-[Inter] text-[12px] sm:text-[13px] text-t1-text-muted"
                    style={{ fontWeight: 300, lineHeight: 1.7 }}
                  >
                    Junior Academy Prep, Foundations, and High School Training:
                    2 days per week.
                  </li>
                  <li
                    className="font-[Inter] text-[12px] sm:text-[13px] text-t1-text-muted"
                    style={{ fontWeight: 300, lineHeight: 1.7 }}
                  >
                    Policy covers Fall 1 through Spring 2, excluding Winter break
                    camps (Dec. 22 to Jan. 4).
                  </li>
                </ul>
              </div>

              <div>
                <h2
                  className="font-[Oswald] text-[16px] tracking-[0.08em] uppercase text-t1-text-primary mb-4"
                  style={{ fontWeight: 500 }}
                >
                  Billing & Opt-Out
                </h2>
                <ul className="space-y-2">
                  <li
                    className="font-[Inter] text-[12px] sm:text-[13px] text-t1-text-muted"
                    style={{ fontWeight: 300, lineHeight: 1.7 }}
                  >
                    First billing date: August 18 (two weeks before session to
                    ease overlap with summer training payments).
                  </li>
                  <li
                    className="font-[Inter] text-[12px] sm:text-[13px] text-t1-text-muted"
                    style={{ fontWeight: 300, lineHeight: 1.7 }}
                  >
                    Ongoing billing: 3 weeks before the start of each session.
                  </li>
                  <li
                    className="font-[Inter] text-[12px] sm:text-[13px] text-t1-text-muted"
                    style={{ fontWeight: 300, lineHeight: 1.7 }}
                  >
                    To opt out of future auto-enrollment, notify in writing at
                    least 4 weeks prior to the next session start:
                  </li>
                  <li>
                    <a
                      href="mailto:Tier1@woodinvillesportsclub.com"
                      className="font-[Inter] text-[12px] sm:text-[13px] text-t1-green-bright hover:text-t1-text-primary transition-colors duration-300"
                      style={{ fontWeight: 400 }}
                    >
                      Tier1@woodinvillesportsclub.com
                    </a>
                  </li>
                  <li
                    className="font-[Inter] text-[12px] sm:text-[13px] text-t1-text-muted"
                    style={{ fontWeight: 300, lineHeight: 1.7 }}
                  >
                    Re-entry requires a new application and is subject to
                    waitlist availability.
                  </li>
                </ul>
              </div>

              <div>
                <h2
                  className="font-[Oswald] text-[16px] tracking-[0.08em] uppercase text-t1-text-primary mb-4"
                  style={{ fontWeight: 500 }}
                >
                  Additional Terms
                </h2>
                <ul className="space-y-2">
                  <li
                    className="font-[Inter] text-[12px] sm:text-[13px] text-t1-text-muted"
                    style={{ fontWeight: 300, lineHeight: 1.7 }}
                  >
                    No refunds or makeups for missed classes due to illness,
                    travel, or other personal reasons.
                  </li>
                  <li
                    className="font-[Inter] text-[12px] sm:text-[13px] text-t1-text-muted"
                    style={{ fontWeight: 300, lineHeight: 1.7 }}
                  >
                    Credits are issued only for missed classes due to tournament
                    participation. Special circumstances are reviewed case by
                    case.
                  </li>
                  <li
                    className="font-[Inter] text-[12px] sm:text-[13px] text-t1-text-muted"
                    style={{ fontWeight: 300, lineHeight: 1.7 }}
                  >
                    To take private lessons with Tier 1 coaches, athletes must be
                    enrolled in Tier 1 group classes.
                  </li>
                  <li
                    className="font-[Inter] text-[12px] sm:text-[13px] text-t1-text-muted"
                    style={{ fontWeight: 300, lineHeight: 1.7 }}
                  >
                    After submitting the application form, the team reviews the
                    schedule request and confirms by email.
                  </li>
                  <li
                    className="font-[Inter] text-[12px] sm:text-[13px] text-t1-text-muted"
                    style={{ fontWeight: 300, lineHeight: 1.7 }}
                  >
                    Program offerings, pricing, and schedules may be adjusted
                    with advance notice.
                  </li>
                </ul>
              </div>
            </div>

            <div className="lg:col-span-5">
              <h2
                className="font-[Oswald] text-[16px] tracking-[0.08em] uppercase text-t1-text-primary mb-4"
                style={{ fontWeight: 500 }}
              >
                Session Calendar
              </h2>
              <div
                className="border border-t1-border overflow-x-auto"
                tabIndex={0}
                role="region"
                aria-label="Session calendar table"
              >
                <table className="w-full min-w-[520px]">
                  <thead>
                    <tr className="border-b border-t1-border">
                      {["Year", "Session", "Weeks", "Start", "End", "Billing"].map(
                        (label) => (
                          <th
                            key={label}
                            className="px-3 py-3 text-left font-[Oswald] text-[10px] tracking-[0.18em] uppercase text-t1-text-secondary"
                            style={{ fontWeight: 500 }}
                            scope="col"
                          >
                            {label}
                          </th>
                        ),
                      )}
                    </tr>
                  </thead>
                  <tbody>
                    {academyPolicySessions.map((session) => (
                      <tr
                        key={`${session.year}-${session.session}`}
                        className="border-b border-t1-border last:border-b-0"
                      >
                        <td
                          className="px-3 py-2 font-[Inter] text-[12px] text-t1-text-muted"
                          style={{ fontWeight: 300 }}
                        >
                          {session.year}
                        </td>
                        <td
                          className="px-3 py-2 font-[Inter] text-[12px] text-t1-text-primary"
                          style={{ fontWeight: 400 }}
                        >
                          {session.session}
                        </td>
                        <td
                          className="px-3 py-2 font-[Inter] text-[12px] text-t1-text-muted"
                          style={{ fontWeight: 300 }}
                        >
                          {session.weeks}
                        </td>
                        <td
                          className="px-3 py-2 font-[Inter] text-[12px] text-t1-text-muted"
                          style={{ fontWeight: 300 }}
                        >
                          {session.startDate}
                        </td>
                        <td
                          className="px-3 py-2 font-[Inter] text-[12px] text-t1-text-muted"
                          style={{ fontWeight: 300 }}
                        >
                          {session.endDate}
                        </td>
                        <td
                          className="px-3 py-2 font-[Inter] text-[12px] text-t1-text-muted"
                          style={{ fontWeight: 300 }}
                        >
                          {session.billingDate}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <a
                href="https://www.woodinvillesportsclub.com/tier1-auto-enroll-policy"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View source academy policy (opens in new tab)"
                className="inline-block mt-4 font-[Inter] text-[11px] tracking-[0.2em] uppercase text-t1-green-bright hover:text-t1-text-primary transition-colors duration-300"
                style={{ fontWeight: 400 }}
              >
                View Source Policy
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
