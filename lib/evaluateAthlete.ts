import { actionLinks, pathwayNodes, recommendationMessages } from "./pathwayData";
import {
  DaysBand,
  GoalBand,
  MatchBand,
  QuizAnswers,
  RecommendationOutput,
  RallyBand,
  SchoolFlexibility,
  ServeBand,
  TournamentBand,
  UtrBand,
} from "../types/pathway";

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

const rallyPoints: Record<RallyBand, number> = {
  "under-10": 0,
  "10-19": 1,
  "20-29": 2,
  "30-49": 3,
  "50-plus": 4,
};

const servePoints: Record<ServeBand, number> = {
  "not-reliable": 0,
  "1-3": 1,
  "4-6": 2,
  "7-8": 3,
  "9-plus": 4,
};

const matchPoints: Record<MatchBand, number> = {
  "not-playing-points": 0,
  "keep-score-struggle": 1,
  "basic-patterns": 2,
  "independent-competitor": 3,
  "tactical-adjuster": 4,
};

const daysPoints: Record<DaysBand, number> = {
  "1": 0,
  "2": 1,
  "3": 2,
  "4": 3,
  "5-plus": 4,
};

const tournamentPoints: Record<TournamentBand, number> = {
  none: 0,
  "every-2-3-months": 1,
  "one-per-month": 2,
  "two-per-month": 3,
  "three-plus-per-month": 4,
};

const utrScoreMap: Record<UtrBand, number | null> = {
  unknown: null,
  "under-1.8": 1,
  "1.8-4.0": 3,
  "4.0-4.5": 4,
  "4.5-7.0": 6,
  "7.0-plus": 9,
};

const goalPoints: Record<GoalBand, number> = {
  "division-1": 6,
  pro: 6,
  "division-2-3": 3,
  "high-school": 1,
  unsure: 2,
};

const flexibilityPoints: Record<SchoolFlexibility, number> = {
  "yes-flexible": 4,
  "maybe-open": 2,
  "no-traditional": 0,
};

const goalTrackMap: Partial<Record<GoalBand, string>> = {
  "high-school": "track-high-school",
  "division-2-3": "track-d2-d3",
  "division-1": "track-d1-pro",
  pro: "track-d1-pro",
};

const nodeById = Object.fromEntries(pathwayNodes.map((node) => [node.id, node]));

function getCoreByAge(ageBand: QuizAnswers["ageBand"]) {
  if (ageBand === "5-8") return "core-red";
  if (ageBand === "9-10") return "core-orange";
  return "core-green";
}

function inferTrack(goal: GoalBand, ats: number): string {
  if (goalTrackMap[goal]) return goalTrackMap[goal] as string;
  if (ats <= 10) return "track-high-school";
  if (ats <= 15) return "track-d2-d3";
  return "track-d1-pro";
}

type BaseEnvironment =
  | "core"
  | "core-green"
  | "junior"
  | "afterschool"
  | "eval-band"
  | "performance"
  | "fulltime-candidate";

function determineBaseEnvironment(input: QuizAnswers, ss: number): BaseEnvironment {
  switch (input.utrBand) {
    case "under-1.8":
      return "core-green";
    case "1.8-4.0":
      return "junior";
    case "4.0-4.5":
      return "eval-band";
    case "4.5-7.0":
    case "7.0-plus":
      return "afterschool";
    case "unknown":
    default:
      if (ss <= 13) return "core";
      if (ss <= 19) return "core-green";
      if (ss <= 24) return "junior";
      if (ss <= 28) return "performance";
      return "fulltime-candidate";
  }
}

function environmentLabel(nodeId: string) {
  return nodeById[nodeId]?.title ?? "Evaluation Required";
}

export function evaluateAthlete(input: QuizAnswers): RecommendationOutput {
  const R = rallyPoints[input.rallyBand];
  const S = servePoints[input.serveBand];
  const M = matchPoints[input.matchBand];
  const D = daysPoints[input.daysPerWeek];
  const T = tournamentPoints[input.tournamentFrequency];
  const C = D + T;
  const TRS = 2 * R + 2 * S + 2 * M + C;

  const U = utrScoreMap[input.utrBand];
  const SS = U === null ? TRS : 0.5 * TRS + 2 * U;

  const G = goalPoints[input.goal];
  const F = flexibilityPoints[input.schoolFlexibility];

  const dayCapacity = input.daysPerWeek === "5-plus" ? 4 : input.daysPerWeek === "4" ? 3 : input.daysPerWeek === "3" ? 2 : 0;
  const tournamentCapacity = input.tournamentFrequency === "two-per-month" || input.tournamentFrequency === "three-plus-per-month"
    ? 2
    : input.tournamentFrequency === "one-per-month"
      ? 1
      : 0;
  const P = dayCapacity + tournamentCapacity;

  const K = U === null ? Math.round((R + S + M) / 2) : Math.round(U / 2);
  const FIS = G + F + P + K;
  const ATS = R + S + M + C;

  const baseEnvironment = determineBaseEnvironment(input, SS);
  const trackId = inferTrack(input.goal, ATS);
  const d1OrProGoal = input.goal === "division-1" || input.goal === "pro";
  const borderlineBand = input.utrBand === "4.0-4.5";

  let recommendedNodeId = "core-green";
  let alternateNodeId: string | undefined;
  const rationale: string[] = [];
  const warnings: string[] = [];

  const addRationale = (message: string) => {
    if (!rationale.includes(message)) rationale.push(message);
  };
  const addWarning = (message: string) => {
    if (!warnings.includes(message)) warnings.push(message);
  };

  if (U === null) {
    addRationale(recommendationMessages.rationale.unknownUtr);
  }

  if (d1OrProGoal && FIS >= 13) {
    recommendedNodeId = "full-time-academy";
    alternateNodeId = "after-school-academy";
    addRationale(recommendationMessages.rationale.d1Necessary);
    addWarning(recommendationMessages.warnings.fullTimeTraditionalSchool);
  } else if (d1OrProGoal && FIS >= 10 && FIS <= 12) {
    recommendedNodeId =
      input.utrBand === "4.5-7.0" || input.utrBand === "7.0-plus"
        ? "after-school-academy"
        : "performance-academy";
    addRationale(recommendationMessages.rationale.d1Bridge);
    addWarning(recommendationMessages.warnings.fullTimeBridge);
  } else {
    if (baseEnvironment === "core") {
      recommendedNodeId = getCoreByAge(input.ageBand);
    } else if (baseEnvironment === "core-green") {
      recommendedNodeId = SS >= 22 ? "junior-academy" : "core-green";
    } else if (baseEnvironment === "junior") {
      recommendedNodeId = SS >= 27 || (C >= 6 && R + S + M >= 8) ? "performance-academy" : "junior-academy";
    } else if (baseEnvironment === "afterschool") {
      recommendedNodeId = SS >= 29 && C >= 6 ? "performance-academy" : "after-school-academy";
    } else if (baseEnvironment === "eval-band") {
      recommendedNodeId = "junior-academy";
      alternateNodeId = "after-school-academy";
      addRationale(recommendationMessages.rationale.borderline);
      addWarning(recommendationMessages.warnings.borderlineBand);
    } else if (baseEnvironment === "performance") {
      recommendedNodeId = "performance-academy";
      addRationale(recommendationMessages.rationale.baseBand);
    } else {
      recommendedNodeId = d1OrProGoal && FIS >= 13 ? "full-time-academy" : "performance-academy";
      if (!d1OrProGoal) addRationale(recommendationMessages.rationale.baseBand);
    }
  }

  if (C <= 2 && R + S + M >= 9) addRationale(recommendationMessages.rationale.commitmentLow);
  if (C >= 6 && R + S + M <= 3) addRationale(recommendationMessages.rationale.commitmentHigh);
  if (rationale.length === 0) addRationale(recommendationMessages.rationale.baseBand);

  const isJuniorOrAbove = ["junior-academy", "after-school-academy", "performance-academy", "full-time-academy"].includes(
    recommendedNodeId,
  );
  let penalty = 0;
  if (R + S + M >= 9 && C <= 2) penalty += 15;
  if (R + S + M <= 3 && C >= 6) penalty += 15;
  if (input.ageBand === "5-8" && isJuniorOrAbove) {
    penalty += 10;
    addWarning(recommendationMessages.warnings.ageGuardrail);
  }
  const confidence = clamp(90 - penalty, 55, 90);

  let primaryAction = actionLinks.joinTrialWeek;
  let secondaryAction = actionLinks.bookEvaluation;

  if (recommendedNodeId === "full-time-academy") {
    primaryAction = actionLinks.applyFullTime;
    secondaryAction = actionLinks.bookEvaluation;
  } else if (
    recommendedNodeId === "after-school-academy" ||
    recommendedNodeId === "performance-academy" ||
    borderlineBand
  ) {
    primaryAction = actionLinks.bookEvaluation;
    secondaryAction = actionLinks.joinTrialWeek;
  }

  if (borderlineBand) {
    primaryAction = actionLinks.bookEvaluation;
    addWarning(recommendationMessages.warnings.borderlineBand);
  }

  if (confidence < 75) {
    primaryAction = actionLinks.bookEvaluation;
    addWarning(recommendationMessages.warnings.confidenceGap);
  }

  const fullTimeCandidate = d1OrProGoal && FIS >= 13;

  return {
    recommendedNodeId,
    recommendedEnvironment: environmentLabel(recommendedNodeId),
    alternateNodeId,
    trackId,
    confidence,
    primaryAction,
    secondaryAction,
    rationale,
    warnings,
    payload: {
      inputs: input,
      computedScores: {
        R,
        S,
        M,
        D,
        T,
        C,
        TRS,
        U,
        SS,
        G,
        F,
        P,
        K,
        FIS,
        ATS,
      },
      baseEnvironment,
      borderlineBand,
      fullTimeCandidate,
    },
  };
}
