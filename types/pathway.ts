export type AgeBand = "5-8" | "9-10" | "11-12" | "13-14" | "15-16" | "17-18";
export type Gender = "male" | "female";
export type UtrBand = "unknown" | "under-1.8" | "1.8-4.0" | "4.0-4.5" | "4.5-7.0" | "7.0-plus";
export type RallyBand = "under-10" | "10-19" | "20-29" | "30-49" | "50-plus";
export type ServeBand = "not-reliable" | "1-3" | "4-6" | "7-8" | "9-plus";
export type MatchBand =
  | "not-playing-points"
  | "keep-score-struggle"
  | "basic-patterns"
  | "independent-competitor"
  | "tactical-adjuster";
export type DaysBand = "1" | "2" | "3" | "4" | "5-plus";
export type TournamentBand = "none" | "every-2-3-months" | "one-per-month" | "two-per-month" | "three-plus-per-month";
export type SchoolFlexibility = "yes-flexible" | "maybe-open" | "no-traditional";
export type GoalBand = "high-school" | "division-2-3" | "division-1" | "pro" | "unsure";

export type QuizFieldId =
  | "ageBand"
  | "gender"
  | "utrBand"
  | "rallyBand"
  | "serveBand"
  | "matchBand"
  | "daysPerWeek"
  | "tournamentFrequency"
  | "schoolFlexibility"
  | "goal";

export interface QuizAnswers {
  ageBand: AgeBand;
  gender: Gender;
  utrBand: UtrBand;
  rallyBand: RallyBand;
  serveBand: ServeBand;
  matchBand: MatchBand;
  daysPerWeek: DaysBand;
  tournamentFrequency: TournamentBand;
  schoolFlexibility: SchoolFlexibility;
  goal: GoalBand;
}

export interface PathwayNode {
  id: string;
  title: string;
  level: string;
  description: string;
  forWho: string[];
  entryStandards: string[];
  advanceStandards: string[];
  weeklyStructure: string[];
  nextNodeIds: string[];
  badge?: string;
  x: number;
  y: number;
  kind?: "station" | "chip";
}

export interface PathwayLine {
  id: string;
  path: string;
  tone?: "base" | "elevated";
}

export interface TrackProfile {
  id: string;
  title: string;
  objective: string;
  weeklyHours: {
    total: string;
    onCourt: string;
    fitness: string;
    mental: string;
  };
  tournaments: {
    types: string[];
    frequency: string;
  };
  utrTargets: Array<{
    age: string;
    male: string;
    female: string;
  }>;
  notes: string[];
}

export interface QuizOption {
  value: string;
  label: string;
}

export interface QuizQuestion {
  id: QuizFieldId;
  label: string;
  options: QuizOption[];
}

export interface PrimaryAction {
  label: string;
  href: string;
}

export interface RecommendationOutput {
  recommendedNodeId: string;
  recommendedEnvironment: string;
  alternateNodeId?: string;
  trackId: string;
  confidence: number;
  primaryAction: PrimaryAction;
  secondaryAction?: PrimaryAction;
  rationale: string[];
  warnings: string[];
  payload: {
    inputs: QuizAnswers;
    computedScores: {
      R: number;
      S: number;
      M: number;
      D: number;
      T: number;
      C: number;
      TRS: number;
      U: number | null;
      SS: number;
      G: number;
      F: number;
      P: number;
      K: number;
      FIS: number;
      ATS: number;
    };
    baseEnvironment: string;
    borderlineBand: boolean;
    fullTimeCandidate: boolean;
  };
}

export interface PathwayContent {
  hero: {
    kicker: string;
    evaluateTitle: string;
    evaluateSubtitle: string;
    applyTitle: string;
    applySubtitle: string;
  };
  map: {
    title: string;
    subtitle: string;
    closeLabel: string;
    whoForLabel: string;
    entryLabel: string;
    advanceLabel: string;
    weeklyLabel: string;
    openDetailsPrefix: string;
    closeAriaLabel: string;
  };
  quiz: {
    title: string;
    subtitle: string;
    submitLabel: string;
    validationMessage: string;
  };
  results: {
    title: string;
    noResult: string;
    environmentLabel: string;
    trackLabel: string;
    confidenceLabel: string;
    weeklyPlanLabel: string;
    tournamentGuidanceLabel: string;
    utrMilestonesLabel: string;
    rationaleLabel: string;
    warningsLabel: string;
    fullTimePrimaryLabel: string;
    fullTimeAltLabel: string;
    fullTimeParagraph: string;
    borderlineMessage: string;
    fullTimeBridgeMessage: string;
    stickyCtaHint: string;
    universalConsiderationsLabel: string;
    tableAgeLabel: string;
    tableMaleLabel: string;
    tableFemaleLabel: string;
    weeklyStatTotalLabel: string;
    weeklyStatOnCourtLabel: string;
    weeklyStatFitnessLabel: string;
    weeklyStatMentalLabel: string;
  };
  apply: {
    formTitle: string;
    fields: {
      parentName: string;
      email: string;
      phone: string;
      athleteName: string;
      notes: string;
    };
    submitLabel: string;
    successTitle: string;
    successMessage: string;
    payloadLabel: string;
    missingRecommendation: string;
    backToEvaluateLabel: string;
  };
}
