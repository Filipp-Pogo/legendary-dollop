import { createBrowserRouter, redirect } from "react-router";
import { Layout } from "./components/Layout";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    HydrateFallback: () => null,
    children: [
      {
        index: true,
        lazy: async () => ({ Component: (await import("./pages/HomePage")).HomePage }),
      },
      {
        path: "tennis",
        lazy: async () => ({ Component: (await import("./pages/TennisPage")).TennisPage }),
      },
      {
        path: "golf",
        lazy: async () => ({ Component: (await import("./pages/GolfPage")).GolfPage }),
      },
      {
        path: "apl",
        lazy: async () => ({ Component: (await import("./pages/APLPage")).APLPage }),
      },
      {
        path: "locations",
        lazy: async () => ({ Component: (await import("./pages/LocationsPage")).LocationsPage }),
      },
      {
        path: "coaches",
        loader: () => redirect("/tennis#tennis-coaches"),
      },
      {
        path: "recruiting",
        lazy: async () => ({ Component: (await import("./pages/RecruitingPage")).RecruitingPage }),
      },
      {
        path: "evaluation",
        lazy: async () => ({ Component: (await import("./pages/EvaluationPage")).EvaluationPage }),
      },
      {
        path: "evaluation/start",
        lazy: async () => ({ Component: (await import("./pages/EvaluationStartPage")).EvaluationStartPage }),
      },
      {
        path: "summer",
        lazy: async () => ({ Component: (await import("./pages/SummerPage")).SummerPage }),
      },
      {
        path: "academy-policy",
        lazy: async () => ({
          Component: (await import("./pages/AcademyPolicyPage")).AcademyPolicyPage,
        }),
      },
      {
        path: "accessibility",
        lazy: async () => ({
          Component: (await import("./pages/AccessibilityPage")).AccessibilityPage,
        }),
      },
      {
        path: "apply",
        lazy: async () => ({ Component: (await import("./pages/JoinTodayPage")).JoinTodayPage }),
      },
      {
        path: "instagram-bracket",
        lazy: async () => ({
          Component: (await import("./instagram-bracket/page")).InstagramBracketPage,
        }),
      },
      {
        path: "jointoday",
        lazy: async () => ({ Component: (await import("./pages/JoinTodayPage")).JoinTodayPage }),
      },
      {
        path: "*",
        lazy: async () => ({ Component: (await import("./pages/NotFound")).NotFound }),
      },
    ],
  },
]);
