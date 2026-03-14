import {
  pathwayActionLinks,
  pathwayMessages,
  pathwayNodes,
} from "../data/pathwayEvaluatorData";
import {
  DaysBand,
  GoalBand,
  MatchBand,
  QuizAnswers,
  RallyBand,
  RecommendationOutput,
  SchoolFlexibility,
  TournamentBand,
  UtrBand,
} from "../types/pathwayEvaluator";

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

const rallyPoints: Record<RallyBand, number> = {
  "under-10": 0,
  "10-19": 1,
  "20-29": 2,
  "30-49": 3,
  "50-plus": 4,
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

function is10UnderBand(ageBand: QuizAnswers["ageBand"]) {
  return ageBand === "3-6" || ageBand === "7-8" || ageBand === "9-10";
}

function is3to6Band(ageBand: QuizAnswers["ageBand"]) {
  return ageBand === "3-6";
}

function is7to8Band(ageBand: QuizAnswers["ageBand"]) {
  return ageBand === "7-8";
}

function is9to10Band(ageBand: QuizAnswers["ageBand"]) {
  return ageBand === "9-10";
}

function is11to12Band(ageBand: QuizAnswers["ageBand"]) {
  return ageBand === "11-12";
}

function is12UnderBand(ageBand: QuizAnswers["ageBand"]) {
  return is10UnderBand(ageBand) || is11to12Band(ageBand);
}

function is13PlusBand(ageBand: QuizAnswers["ageBand"]) {
  return ageBand === "13-14" || ageBand === "15-16" || ageBand === "17-18";
}

function is15PlusBand(ageBand: QuizAnswers["ageBand"]) {
  return ageBand === "15-16" || ageBand === "17-18";
}

function getCoreByAge(ageBand: QuizAnswers["ageBand"], rallyScore: number, matchScore: number, commitmentScore: number) {
  if (ageBand === "3-6") return "foundations-route";
  if (ageBand === "7-8") {
    if (rallyScore >= 2 && matchScore >= 2 && commitmentScore >= 2) return "core-green";
    if (matchScore >= 1 || commitmentScore >= 2) return "core-orange";
    return "core-red";
  }
  if (ageBand === "9-10") {
    if (matchScore === 0 && rallyScore === 0 && commitmentScore <= 1) return "core-orange";
    return "core-green";
  }
  return "core-green";
}

function normalizePlacementByAgeAndUtr(
  input: QuizAnswers,
  readiness: {
    R: number;
    M: number;
    C: number;
    nineToTenAcademyPrepCandidate: boolean;
    elevenToTwelveAcademyPrepCandidate: boolean;
    threeToSixCoreRedCandidate: boolean;
  },
): { recommendedNodeId: string; alternateNodeId?: string } {
  const { R, M, C, nineToTenAcademyPrepCandidate, elevenToTwelveAcademyPrepCandidate, threeToSixCoreRedCandidate } =
    readiness;

  if (is3to6Band(input.ageBand)) {
    return threeToSixCoreRedCandidate
      ? { recommendedNodeId: "core-red", alternateNodeId: "foundations-route" }
      : { recommendedNodeId: "foundations-route", alternateNodeId: "core-red" };
  }

  if (is7to8Band(input.ageBand)) {
    const coreRecommendation = getCoreByAge(input.ageBand, R, M, C);
    return {
      recommendedNodeId: coreRecommendation,
      alternateNodeId:
        coreRecommendation === "core-red"
          ? "core-orange"
          : coreRecommendation === "core-orange"
            ? "core-green"
            : "academy-prep",
    };
  }

  if (is9to10Band(input.ageBand)) {
    if (input.utrBand === "unknown" || input.utrBand === "under-1.8") {
      if (nineToTenAcademyPrepCandidate) {
        return { recommendedNodeId: "academy-prep", alternateNodeId: "core-green" };
      }

      const coreRecommendation = getCoreByAge(input.ageBand, R, M, C);
      return {
        recommendedNodeId: coreRecommendation,
        alternateNodeId: coreRecommendation === "core-orange" ? "core-green" : "academy-prep",
      };
    }

    if (input.utrBand === "1.8-4.0") {
      return { recommendedNodeId: "junior-academy", alternateNodeId: "after-school-academy" };
    }

    if (input.utrBand === "4.0-4.5") {
      return { recommendedNodeId: "junior-academy", alternateNodeId: "after-school-academy" };
    }

    return { recommendedNodeId: "after-school-academy", alternateNodeId: "junior-academy" };
  }

  if (is11to12Band(input.ageBand)) {
    if (input.utrBand === "unknown") {
      if (elevenToTwelveAcademyPrepCandidate) {
        return { recommendedNodeId: "academy-prep", alternateNodeId: "junior-academy" };
      }
      return { recommendedNodeId: "core-green", alternateNodeId: "academy-prep" };
    }

    if (input.utrBand === "under-1.8") {
      return { recommendedNodeId: "core-green", alternateNodeId: "academy-prep" };
    }

    if (input.utrBand === "1.8-4.0") {
      return { recommendedNodeId: "junior-academy" };
    }

    if (input.utrBand === "4.0-4.5") {
      return { recommendedNodeId: "junior-academy", alternateNodeId: "after-school-academy" };
    }

    return { recommendedNodeId: "after-school-academy" };
  }

  if (input.ageBand === "13-14") {
    if (input.utrBand === "unknown") {
      return { recommendedNodeId: "performance-academy", alternateNodeId: "junior-academy" };
    }
    if (input.utrBand === "under-1.8" || input.utrBand === "1.8-4.0") {
      return { recommendedNodeId: "performance-academy" };
    }
    if (input.utrBand === "4.0-4.5") {
      return { recommendedNodeId: "after-school-academy", alternateNodeId: "performance-academy" };
    }
    return { recommendedNodeId: "after-school-academy" };
  }

  if (input.utrBand === "unknown") {
    return { recommendedNodeId: "performance-academy", alternateNodeId: "junior-academy" };
  }

  if (input.utrBand === "under-1.8" || input.utrBand === "1.8-4.0" || input.utrBand === "4.0-4.5") {
    return {
      recommendedNodeId: "performance-academy",
      alternateNodeId: input.utrBand === "4.0-4.5" ? "after-school-academy" : undefined,
    };
  }

  return { recommendedNodeId: "after-school-academy" };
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

export function evaluateAthletePathway(input: QuizAnswers): RecommendationOutput {
  const R = rallyPoints[input.rallyBand];
  const M = matchPoints[input.matchBand];
  // Serve question was removed; use match competence as a proxy signal for serve reliability.
  const S = M;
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
  const proGoal = input.goal === "pro";
  const schoolFlexible = input.schoolFlexibility === "yes-flexible" || input.schoolFlexibility === "maybe-open";
  // Age bands are coarse; treat 9-10 and above as the closest available proxy for 10+.
  const tenPlusBand = !is3to6Band(input.ageBand) && !is7to8Band(input.ageBand);
  const forceProFullTime = proGoal && schoolFlexible && tenPlusBand;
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

  addWarning(pathwayMessages.warnings.coachReview);

  if (U === null) {
    addRationale(pathwayMessages.rationale.unknownUtr);
  }

  if (forceProFullTime) {
    recommendedNodeId = "full-time-academy";
    alternateNodeId = "after-school-academy";
    addRationale(pathwayMessages.rationale.d1Necessary);
  } else if (d1OrProGoal && FIS >= 13) {
    recommendedNodeId = "full-time-academy";
    alternateNodeId = "after-school-academy";
    addRationale(pathwayMessages.rationale.d1Necessary);
    addWarning(pathwayMessages.warnings.fullTimeTraditionalSchool);
  } else if (d1OrProGoal && FIS >= 10 && FIS <= 12) {
    recommendedNodeId = input.utrBand === "4.5-7.0" || input.utrBand === "7.0-plus" ? "after-school-academy" : "performance-academy";
    addRationale(pathwayMessages.rationale.d1Bridge);
    addWarning(pathwayMessages.warnings.fullTimeBridge);
  } else {
    if (baseEnvironment === "core") {
      recommendedNodeId = getCoreByAge(input.ageBand, R, M, C);
    } else if (baseEnvironment === "core-green") {
      recommendedNodeId = SS >= 22 ? "junior-academy" : "core-green";
    } else if (baseEnvironment === "junior") {
      recommendedNodeId = SS >= 27 || (C >= 6 && R + S + M >= 8) ? "performance-academy" : "junior-academy";
    } else if (baseEnvironment === "afterschool") {
      recommendedNodeId = SS >= 29 && C >= 6 ? "performance-academy" : "after-school-academy";
    } else if (baseEnvironment === "eval-band") {
      recommendedNodeId = "junior-academy";
      alternateNodeId = "after-school-academy";
      addRationale(pathwayMessages.rationale.borderline);
      addWarning(pathwayMessages.warnings.borderlineBand);
    } else if (baseEnvironment === "performance") {
      recommendedNodeId = "performance-academy";
      addRationale(pathwayMessages.rationale.baseBand);
    } else {
      recommendedNodeId = d1OrProGoal && FIS >= 13 ? "full-time-academy" : "performance-academy";
      addRationale(pathwayMessages.rationale.baseBand);
    }
  }

  const utrUnderFiveApprox =
    input.utrBand === "under-1.8" || input.utrBand === "1.8-4.0" || input.utrBand === "4.0-4.5";
  const openToFullTime = input.schoolFlexibility === "yes-flexible" || input.schoolFlexibility === "maybe-open";
  const higherTrainingVolume = input.daysPerWeek === "3" || input.daysPerWeek === "4" || input.daysPerWeek === "5-plus";
  const higherTournamentVolume =
    input.tournamentFrequency === "one-per-month" ||
    input.tournamentFrequency === "two-per-month" ||
    input.tournamentFrequency === "three-plus-per-month";
  const rallyReady = R >= 2;
  const techniqueReady = M >= 2;
  const commitmentReady = C >= 4;
  const nineToTenAcademyPrepCandidate =
    is9to10Band(input.ageBand) &&
    (input.utrBand === "unknown" || input.utrBand === "under-1.8") &&
    rallyReady &&
    techniqueReady;
  const elevenToTwelveAcademyPrepCandidate =
    is11to12Band(input.ageBand) &&
    input.utrBand === "unknown" &&
    rallyReady &&
    techniqueReady;
  const threeToSixCoreRedCandidate =
    is3to6Band(input.ageBand) && (rallyReady || techniqueReady || commitmentReady);

  if (!forceProFullTime) {
    if (nineToTenAcademyPrepCandidate) {
      recommendedNodeId = "academy-prep";
      alternateNodeId = "core-green";
      addRationale(pathwayMessages.rationale.academyPrepFit);
    } else if (elevenToTwelveAcademyPrepCandidate) {
      recommendedNodeId = "academy-prep";
      alternateNodeId = "junior-academy";
      addRationale(pathwayMessages.rationale.academyPrepFit);
    } else if (is11to12Band(input.ageBand) && (input.utrBand === "1.8-4.0" || input.utrBand === "4.0-4.5")) {
      recommendedNodeId = "junior-academy";
      alternateNodeId = input.utrBand === "4.0-4.5" ? "after-school-academy" : undefined;
      addRationale(pathwayMessages.rationale.ageUtrRule);
    } else if (is15PlusBand(input.ageBand) && input.utrBand === "4.0-4.5") {
      recommendedNodeId = "performance-academy";
      alternateNodeId = "after-school-academy";
      addRationale(pathwayMessages.rationale.ageUtrRule);
    } else if (is13PlusBand(input.ageBand) && input.utrBand === "4.0-4.5") {
      recommendedNodeId = "after-school-academy";
      alternateNodeId = "performance-academy";
      addRationale(pathwayMessages.rationale.ageUtrRule);
    }

    if (is15PlusBand(input.ageBand) && utrUnderFiveApprox) {
      if (openToFullTime && d1OrProGoal && FIS >= 13) {
        recommendedNodeId = "full-time-academy";
        alternateNodeId = "after-school-academy";
        addRationale(pathwayMessages.rationale.d1Necessary);
        addWarning(pathwayMessages.warnings.fullTimeTraditionalSchool);
      } else {
        recommendedNodeId = "performance-academy";
        if (!alternateNodeId) alternateNodeId = "after-school-academy";
        addRationale(pathwayMessages.rationale.ageUtrRule);
      }
    }

    if (!is10UnderBand(input.ageBand) && ["core-red", "core-orange", "core-green"].includes(recommendedNodeId)) {
      if (is11to12Band(input.ageBand)) {
        recommendedNodeId = "core-green";
        alternateNodeId = "academy-prep";
      } else {
        recommendedNodeId = "performance-academy";
        alternateNodeId = "junior-academy";
      }
      addRationale(pathwayMessages.rationale.ageUtrRule);
    }

    if (is3to6Band(input.ageBand)) {
      recommendedNodeId = threeToSixCoreRedCandidate ? "core-red" : "foundations-route";
      alternateNodeId = threeToSixCoreRedCandidate ? "foundations-route" : "core-red";
      addRationale(pathwayMessages.rationale.ageUtrRule);
    }

    if (is7to8Band(input.ageBand)) {
      recommendedNodeId = getCoreByAge(input.ageBand, R, M, C);
      if (recommendedNodeId === "core-red") alternateNodeId = "core-orange";
      if (recommendedNodeId === "core-orange") alternateNodeId = "core-green";
      if (recommendedNodeId === "core-green") alternateNodeId = "academy-prep";
      addRationale(pathwayMessages.rationale.ageUtrRule);
    }

    // Hard guardrail: never recommend Tier 1 High School Training to 12-and-under athletes.
    if (is12UnderBand(input.ageBand) && recommendedNodeId === "performance-academy") {
      if (input.utrBand === "4.5-7.0" || input.utrBand === "7.0-plus") {
        recommendedNodeId = "after-school-academy";
        alternateNodeId = "junior-academy";
      } else if (is11to12Band(input.ageBand)) {
        if (input.utrBand === "unknown") {
          recommendedNodeId = elevenToTwelveAcademyPrepCandidate ? "academy-prep" : "core-green";
          alternateNodeId = "junior-academy";
        } else {
          recommendedNodeId = "junior-academy";
          alternateNodeId = input.utrBand === "4.0-4.5" ? "after-school-academy" : undefined;
        }
      } else {
        if (input.utrBand === "unknown") {
          recommendedNodeId = nineToTenAcademyPrepCandidate ? "academy-prep" : getCoreByAge(input.ageBand, R, M, C);
          alternateNodeId = nineToTenAcademyPrepCandidate ? "core-green" : undefined;
        } else if (input.utrBand === "4.5-7.0" || input.utrBand === "7.0-plus") {
          recommendedNodeId = "after-school-academy";
          alternateNodeId = "junior-academy";
        } else if (input.utrBand === "1.8-4.0" || input.utrBand === "4.0-4.5") {
          recommendedNodeId = "junior-academy";
          alternateNodeId = input.utrBand === "4.0-4.5" ? "after-school-academy" : undefined;
        } else {
          recommendedNodeId = getCoreByAge(input.ageBand, R, M, C);
          alternateNodeId = undefined;
        }
      }

      addRationale(pathwayMessages.rationale.ageUtrRule);
      addWarning(pathwayMessages.warnings.ageGuardrail);
    }
  }

  if (recommendedNodeId !== "full-time-academy") {
    const normalizedPlacement = normalizePlacementByAgeAndUtr(input, {
      R,
      M,
      C,
      nineToTenAcademyPrepCandidate,
      elevenToTwelveAcademyPrepCandidate,
      threeToSixCoreRedCandidate,
    });

    const placementChanged =
      recommendedNodeId !== normalizedPlacement.recommendedNodeId ||
      alternateNodeId !== normalizedPlacement.alternateNodeId;

    if (placementChanged) {
      addRationale(pathwayMessages.rationale.ageUtrRule);
    }

    recommendedNodeId = normalizedPlacement.recommendedNodeId;
    alternateNodeId = normalizedPlacement.alternateNodeId;
  }

  if (C <= 2 && R + S + M >= 9) addRationale(pathwayMessages.rationale.commitmentLow);
  if (C >= 6 && R + S + M <= 3) addRationale(pathwayMessages.rationale.commitmentHigh);
  if (rationale.length === 0) addRationale(pathwayMessages.rationale.baseBand);

  const isJuniorOrAbove = [
    "junior-academy",
    "after-school-academy",
    "performance-academy",
    "full-time-academy",
  ].includes(recommendedNodeId);

  let penalty = 0;
  if (R + S + M >= 9 && C <= 2) penalty += 15;
  if (R + S + M <= 3 && C >= 6) penalty += 15;

  if ((input.ageBand === "3-6" || input.ageBand === "7-8") && isJuniorOrAbove) {
    penalty += 10;
    addWarning(pathwayMessages.warnings.ageGuardrail);
  }

  const confidence = clamp(90 - penalty, 55, 90);

  let primaryAction = pathwayActionLinks.joinTrialWeek;
  let secondaryAction = pathwayActionLinks.bookEvaluation;

  if (recommendedNodeId === "full-time-academy") {
    primaryAction = pathwayActionLinks.applyFullTime;
    secondaryAction = pathwayActionLinks.bookEvaluation;
  } else if (recommendedNodeId === "after-school-academy" || recommendedNodeId === "performance-academy" || borderlineBand) {
    primaryAction = pathwayActionLinks.bookEvaluation;
    secondaryAction = pathwayActionLinks.joinTrialWeek;
  }

  if (borderlineBand) {
    primaryAction = pathwayActionLinks.bookEvaluation;
    addWarning(pathwayMessages.warnings.borderlineBand);
  }

  if (is11to12Band(input.ageBand) && input.utrBand === "unknown") {
    primaryAction = pathwayActionLinks.bookEvaluation;
    addWarning(pathwayMessages.warnings.ageBandUnknownUtr);
  }

  if (confidence < 75) {
    primaryAction = pathwayActionLinks.bookEvaluation;
    addWarning(pathwayMessages.warnings.confidenceGap);
  }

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
      fullTimeCandidate: d1OrProGoal && FIS >= 13,
    },
  };
}
