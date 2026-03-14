import tennisGalleryOne from "../assets/website-photos/optimized/tennis-gallery-1.jpg";
import tennisGalleryTwo from "../assets/website-photos/optimized/tennis-gallery-2.jpg";
import tennisGalleryThree from "../assets/website-photos/optimized/tennis-gallery-3.jpg";
import tennisGalleryFour from "../assets/website-photos/optimized/tennis-gallery-4.jpg";
import tennisActionOne from "../assets/website-photos/optimized/tennis-action-1.jpg";
import tennisActionTwo from "../assets/website-photos/optimized/tennis-action-2.jpg";
import golfShowcaseOne from "../assets/website-photos/optimized/golf-showcase-1.jpg";
import golfShowcaseTwo from "../assets/website-photos/optimized/golf-showcase-2.jpg";
import golfShowcaseThree from "../assets/website-photos/optimized/golf-showcase-3.jpg";
import golfTrainingOne from "../assets/website-photos/optimized/golf-training-1.jpg";
import golfTrainingTwo from "../assets/website-photos/optimized/golf-training-2.jpg";
import golfShortGame from "../assets/website-photos/optimized/golf-short-game.jpg";

export type MediaItem = {
  type: "image" | "link";
  src: string;
  alt?: string;
  href?: string;
};

export type Slide = {
  id: string;
  title?: string;
  items: MediaItem[];
};

type BracketSide = {
  handle: string;
  profileUrl: string;
  slides: Slide[];
};

export type InstagramBracketConfig = {
  left: BracketSide;
  right: BracketSide;
};

export type BracketConfigSource = "curated" | "live";

const DARK_PLACEHOLDER = (label: string) => {
  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="900" viewBox="0 0 1200 900">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#171d26"/>
      <stop offset="100%" stop-color="#242b35"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="900" fill="url(#bg)"/>
  <circle cx="150" cy="130" r="180" fill="#3d4a5f" opacity="0.16"/>
  <circle cx="1080" cy="770" r="220" fill="#4a5e7a" opacity="0.12"/>
  <text x="50%" y="48%" dominant-baseline="middle" text-anchor="middle" fill="#d7dde8" font-size="54" font-family="Inter, Arial, sans-serif" letter-spacing="8">INSTAGRAM</text>
  <text x="50%" y="56%" dominant-baseline="middle" text-anchor="middle" fill="#7f8ba1" font-size="24" font-family="Inter, Arial, sans-serif" letter-spacing="3">${label}</text>
</svg>`;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
};

export const instagramBracketConfig: InstagramBracketConfig = {
  left: {
    handle: "tier1_performance_pnw",
    profileUrl: "https://www.instagram.com/tier1_performance_pnw/",
    slides: [
      {
        id: "left-slide-1",
        title: "Training Environment",
        items: [
          {
            type: "image",
            src: tennisGalleryOne,
            alt: "Tier 1 tennis training session",
            href: "https://www.instagram.com/tier1_performance_pnw/",
          },
          {
            type: "image",
            src: tennisGalleryTwo,
            alt: "Tier 1 players developing match rhythm",
            href: "https://www.instagram.com/tier1_performance_pnw/",
          },
          {
            type: "image",
            src: tennisActionOne,
            alt: "Competitive tennis action at Tier 1",
            href: "https://www.instagram.com/tier1_performance_pnw/",
          },
        ],
      },
      {
        id: "left-slide-2",
        title: "Academy Session Highlights",
        items: [
          {
            type: "image",
            src: tennisGalleryThree,
            alt: "Academy athlete in structured drill work",
            href: "https://www.instagram.com/tier1_performance_pnw/",
          },
          {
            type: "image",
            src: tennisGalleryFour,
            alt: "Tier 1 performance training on indoor courts",
            href: "https://www.instagram.com/tier1_performance_pnw/",
          },
          {
            type: "image",
            src: tennisActionTwo,
            alt: "Athlete in tennis performance movement",
            href: "https://www.instagram.com/tier1_performance_pnw/",
          },
        ],
      },
      {
        id: "left-slide-3",
        title: "More On Instagram",
        items: [
          {
            type: "image",
            src: DARK_PLACEHOLDER("tier1_performance_pnw"),
            alt: "Open Tier 1 Performance PNW on Instagram",
            href: "https://www.instagram.com/tier1_performance_pnw/",
          },
          {
            type: "link",
            src: "https://www.instagram.com/tier1_performance_pnw/",
            alt: "View all tennis posts on Instagram",
            href: "https://www.instagram.com/tier1_performance_pnw/",
          },
        ],
      },
    ],
  },
  right: {
    handle: "Tier_1_golf",
    profileUrl: "https://www.instagram.com/tier_1_golf/",
    slides: [
      {
        id: "right-slide-1",
        title: "Practice And Performance",
        items: [
          {
            type: "image",
            src: golfShowcaseOne,
            alt: "Tier 1 golfers practicing at sunrise",
            href: "https://www.instagram.com/tier_1_golf/",
          },
          {
            type: "image",
            src: golfShowcaseTwo,
            alt: "Golf training progression at Tier 1",
            href: "https://www.instagram.com/tier_1_golf/",
          },
          {
            type: "image",
            src: golfTrainingOne,
            alt: "Tier 1 golf instruction and technical work",
            href: "https://www.instagram.com/tier_1_golf/",
          },
        ],
      },
      {
        id: "right-slide-2",
        title: "Short Game And Mechanics",
        items: [
          {
            type: "image",
            src: golfShortGame,
            alt: "Short game coaching moments at Tier 1",
            href: "https://www.instagram.com/tier_1_golf/",
          },
          {
            type: "image",
            src: golfTrainingTwo,
            alt: "Golf athlete in focused session",
            href: "https://www.instagram.com/tier_1_golf/",
          },
          {
            type: "image",
            src: golfShowcaseThree,
            alt: "Tier 1 golf competitive training setup",
            href: "https://www.instagram.com/tier_1_golf/",
          },
        ],
      },
      {
        id: "right-slide-3",
        title: "More On Instagram",
        items: [
          {
            type: "image",
            src: DARK_PLACEHOLDER("Tier_1_golf"),
            alt: "Open Tier 1 Golf on Instagram",
            href: "https://www.instagram.com/tier_1_golf/",
          },
          {
            type: "link",
            src: "https://www.instagram.com/tier_1_golf/",
            alt: "View all golf posts on Instagram",
            href: "https://www.instagram.com/tier_1_golf/",
          },
        ],
      },
    ],
  },
};

type InstagramGraphMedia = {
  id: string;
  media_type?: string;
  media_url?: string;
  thumbnail_url?: string;
  caption?: string;
  permalink?: string;
};

const getEnvValue = (key: string): string | undefined => {
  const env = (import.meta as ImportMeta & { env?: Record<string, string | undefined> }).env ?? {};
  return env[key] || env[`VITE_${key}`];
};

const toSlideChunks = (items: MediaItem[]): Slide[] => {
  const chunks: Slide[] = [];

  for (let i = 0; i < items.length; i += 3) {
    const group = items.slice(i, i + 3);
    if (group.length >= 2) {
      chunks.push({
        id: `live-slide-${chunks.length + 1}`,
        title: `Recent posts ${chunks.length + 1}`,
        items: group,
      });
    }
  }

  if (!chunks.length && items.length >= 2) {
    chunks.push({
      id: "live-slide-1",
      title: "Recent posts",
      items: items.slice(0, 2),
    });
  }

  return chunks;
};

const fetchLiveSlides = async (userId: string, profileUrl: string, accessToken: string) => {
  const endpoint = new URL(`https://graph.facebook.com/v19.0/${userId}/media`);
  endpoint.searchParams.set(
    "fields",
    "id,caption,media_type,media_url,thumbnail_url,permalink",
  );
  endpoint.searchParams.set("limit", "12");
  endpoint.searchParams.set("access_token", accessToken);

  const response = await fetch(endpoint.toString());
  if (!response.ok) {
    throw new Error(`Instagram media request failed: ${response.status}`);
  }

  const payload = (await response.json()) as { data?: InstagramGraphMedia[] };
  const records = payload.data ?? [];
  if (!records.length) {
    return null;
  }

  const normalized: MediaItem[] = records
    .map((entry) => {
      const mediaSrc = entry.media_url || entry.thumbnail_url;
      if (!mediaSrc) {
        return null;
      }

      return {
        type: "image" as const,
        src: mediaSrc,
        alt: entry.caption || "Instagram media",
        href: entry.permalink || profileUrl,
      };
    })
    .filter((value): value is MediaItem => value !== null);

  if (normalized.length < 2) {
    return null;
  }

  return toSlideChunks(normalized);
};

export const getInstagramBracketData = async (): Promise<{
  config: InstagramBracketConfig;
  source: BracketConfigSource;
}> => {
  const accessToken = getEnvValue("INSTAGRAM_ACCESS_TOKEN");
  const leftUserId = getEnvValue("INSTAGRAM_USER_ID_LEFT");
  const rightUserId = getEnvValue("INSTAGRAM_USER_ID_RIGHT");

  if (!accessToken || !leftUserId || !rightUserId) {
    return { config: instagramBracketConfig, source: "curated" };
  }

  try {
    const [leftSlides, rightSlides] = await Promise.all([
      fetchLiveSlides(leftUserId, instagramBracketConfig.left.profileUrl, accessToken),
      fetchLiveSlides(rightUserId, instagramBracketConfig.right.profileUrl, accessToken),
    ]);

    if (!leftSlides || !rightSlides) {
      return { config: instagramBracketConfig, source: "curated" };
    }

    return {
      source: "live",
      config: {
        left: {
          ...instagramBracketConfig.left,
          slides: leftSlides,
        },
        right: {
          ...instagramBracketConfig.right,
          slides: rightSlides,
        },
      },
    };
  } catch {
    return { config: instagramBracketConfig, source: "curated" };
  }
};
