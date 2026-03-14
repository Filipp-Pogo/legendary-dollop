export type RouteMeta = {
  title: string;
  description: string;
};

const DEFAULT_META: RouteMeta = {
  title: "Tier 1 Performance | Elite Tennis and Golf Development",
  description:
    "Tier 1 Performance delivers elite tennis and golf athlete development through structured pathways, world-class coaching, and performance training.",
};

const ROUTE_META: Array<{ match: (pathname: string) => boolean; meta: RouteMeta }> = [
  {
    match: (pathname) => pathname === "/",
    meta: {
      title: "Tier 1 Performance | Elite Tennis and Golf Development",
      description:
        "Tier 1 Performance offers high-performance tennis and golf development pathways, expert coaching, and long-term athlete growth.",
    },
  },
  {
    match: (pathname) => pathname.startsWith("/tennis"),
    meta: {
      title: "Tennis | Tier 1 Performance",
      description:
        "Explore Tier 1 Tennis programs, full-time academy training, college pathway development, and elite tennis coaching.",
    },
  },
  {
    match: (pathname) => pathname.startsWith("/golf"),
    meta: {
      title: "Golf | Tier 1 Performance",
      description:
        "Discover Tier 1 Golf development, coaching systems, and competitive pathways built for long-term athlete success.",
    },
  },
  {
    match: (pathname) => pathname.startsWith("/summer"),
    meta: {
      title: "Summer Training | Tier 1 Performance",
      description:
        "View Tier 1 Summer Training programs, schedules, pathway options, and registration details for Academy and Core athletes.",
    },
  },
  {
    match: (pathname) => pathname.startsWith("/apl"),
    meta: {
      title: "Athletic Performance Lab | Tier 1 Performance",
      description:
        "Tier 1 Athletic Performance Lab provides strength, speed, mobility, and recovery programming tailored for competitive athletes.",
    },
  },
  {
    match: (pathname) => pathname.startsWith("/locations"),
    meta: {
      title: "Locations | Tier 1 Performance",
      description:
        "See Tier 1 Performance locations and facilities in the Pacific Northwest, including indoor courts and training environments.",
    },
  },
  {
    match: (pathname) => pathname.startsWith("/recruiting"),
    meta: {
      title: "Recruiting | Tier 1 Performance",
      description:
        "Tier 1 Recruiting supports athletes pursuing collegiate opportunities through proven development and competitive preparation.",
    },
  },
  {
    match: (pathname) => pathname.startsWith("/evaluation"),
    meta: {
      title: "Schedule Evaluation | Tier 1 Performance",
      description:
        "Schedule an evaluation with Tier 1 Performance to determine the right tennis or golf pathway for your athlete.",
    },
  },
  {
    match: (pathname) => pathname.startsWith("/jointoday"),
    meta: {
      title: "Join Today | Tier 1 Performance",
      description:
        "Start your Tier 1 journey. Explore programs and submit your interest to join our tennis or golf development system.",
    },
  },
  {
    match: (pathname) => pathname.startsWith("/academy-policy"),
    meta: {
      title: "Academy Policy | Tier 1 Performance",
      description:
        "Review the Tier 1 Academy auto-enrollment policy, billing terms, session calendar, and enrollment requirements.",
    },
  },
  {
    match: (pathname) => pathname.startsWith("/accessibility"),
    meta: {
      title: "Accessibility | Tier 1 Performance",
      description:
        "Read Tier 1 Performance's accessibility commitment, known limitations, and how to report website accessibility barriers.",
    },
  },
];

function ensureMetaTag(name: string, attribute: "name" | "property") {
  const selector = `meta[${attribute}="${name}"]`;
  let tag = document.head.querySelector<HTMLMetaElement>(selector);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attribute, name);
    document.head.appendChild(tag);
  }
  return tag;
}

export function getRouteMeta(pathname: string): RouteMeta {
  return ROUTE_META.find((route) => route.match(pathname))?.meta ?? DEFAULT_META;
}

export function applySeoMeta(pathname: string) {
  const meta = getRouteMeta(pathname);
  const title = meta.title;
  const description = meta.description;

  document.title = title;
  ensureMetaTag("description", "name").setAttribute("content", description);
  ensureMetaTag("og:title", "property").setAttribute("content", title);
  ensureMetaTag("og:description", "property").setAttribute("content", description);
  ensureMetaTag("og:type", "property").setAttribute("content", "website");

  const canonicalHref = `${window.location.origin}${pathname}`;
  let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement("link");
    canonical.setAttribute("rel", "canonical");
    document.head.appendChild(canonical);
  }
  canonical.setAttribute("href", canonicalHref);
}
