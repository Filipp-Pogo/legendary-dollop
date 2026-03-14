import {
  PathwayContent,
  PathwayLine,
  PathwayNode,
  QuizQuestion,
  TrackProfile,
} from "../types/pathway";

export const pathwayContent: PathwayContent = {
  hero: {
    kicker: "Tier 1 Performance",
    evaluateTitle: "Find Your Path",
    evaluateSubtitle:
      "Answer a fast placement quiz, explore the pathway map, and get a recommendation aligned to your goals.",
    applyTitle: "Apply with Your Recommendation",
    applySubtitle:
      "Use your recommendation to start the application process with the right environment and track context.",
  },
  map: {
    title: "Tier 1 Pathway Map",
    subtitle:
      "Click any station to view standards, progression details, and weekly structure.",
    closeLabel: "Close",
    whoForLabel: "Who it is for",
    entryLabel: "Entry standards",
    advanceLabel: "Advance standards",
    weeklyLabel: "Typical weekly structure",
    openDetailsPrefix: "Open details for",
    closeAriaLabel: "Close station details",
  },
  quiz: {
    title: "Quick Placement Quiz",
    subtitle: "10 questions. Multiple choice only. Designed for fast and practical placement guidance.",
    submitLabel: "Get Recommendation",
    validationMessage: "Please answer all questions.",
  },
  results: {
    title: "Recommendation",
    noResult: "Complete the quiz to see your recommendation.",
    environmentLabel: "Recommended Program Environment",
    trackLabel: "Recommended Aspirational Track",
    confidenceLabel: "Confidence",
    weeklyPlanLabel: "Weekly Plan Hours",
    tournamentGuidanceLabel: "Tournament Guidance Frequency",
    utrMilestonesLabel: "UTR Milestones by Age",
    rationaleLabel: "Why this recommendation",
    warningsLabel: "Important considerations",
    fullTimePrimaryLabel: "Necessary for Division 1 development",
    fullTimeAltLabel: "Best fit if you choose traditional school",
    fullTimeParagraph:
      "Traditional school makes the needed volume difficult. If Division 1 is the goal, daytime flexibility is usually required.",
    borderlineMessage:
      "Borderline band. We will confirm placement with an on court evaluation.",
    fullTimeBridgeMessage:
      "What it takes for Full Time Academy: increase weekly load, maintain consistent tournament rhythm, and raise competitive reliability.",
    stickyCtaHint: "Recommended next step",
    universalConsiderationsLabel: "Universal considerations",
    tableAgeLabel: "Age",
    tableMaleLabel: "Male",
    tableFemaleLabel: "Female",
    weeklyStatTotalLabel: "Total",
    weeklyStatOnCourtLabel: "On court",
    weeklyStatFitnessLabel: "Fitness",
    weeklyStatMentalLabel: "Mental",
  },
  apply: {
    formTitle: "Application",
    fields: {
      parentName: "Parent or Guardian Name",
      email: "Email",
      phone: "Phone",
      athleteName: "Athlete Name",
      notes: "Notes",
    },
    submitLabel: "Submit Application",
    successTitle: "Application received",
    successMessage:
      "Your submission was captured locally and includes your recommendation payload. A backend endpoint can be wired in next.",
    payloadLabel: "Recommendation Payload",
    missingRecommendation:
      "No recommendation payload found. Start in Evaluate to generate a pathway recommendation first.",
    backToEvaluateLabel: "Go to Evaluate",
  },
};

export const universalConsiderations: string[] = [
  "Recovery is mandatory: rest days, sleep, and nutrition.",
  "One coaching path: avoid many private coaches.",
  "Avoid skipping warm up and cool down.",
  "Avoid overtraining.",
  "Do not neglect fitness.",
  "Choose tournaments that match current UTR.",
  "Set goals and review them.",
];

export const pathwayNodes: PathwayNode[] = [
  {
    id: "core-red",
    title: "Tier 1 Core Red",
    level: "Foundation",
    description: "Entry foundation focused on basic rally patterns, movement, and confidence.",
    forWho: ["Ages 5 to 8", "Players building reliable fundamentals"],
    entryStandards: ["New to structured competition", "Can sustain short cooperative exchanges"],
    advanceStandards: ["Consistent movement patterns", "Rally tolerance and serve reliability improve"],
    weeklyStructure: ["On-court fundamentals", "Movement and coordination", "Intro point play"],
    nextNodeIds: ["core-orange"],
    x: 12,
    y: 72,
  },
  {
    id: "core-orange",
    title: "Tier 1 Core Orange",
    level: "Foundation",
    description: "Builds directional control, point starts, and match habits in a controlled format.",
    forWho: ["Ages 9 to 10", "Players progressing from red-stage consistency"],
    entryStandards: ["Improving rally tolerance", "Basic serve initiation"],
    advanceStandards: ["Reliable crosscourt patterns", "Scoring fluency in supervised matches"],
    weeklyStructure: ["Pattern drilling", "Serve and return reps", "Guided matchplay"],
    nextNodeIds: ["core-green"],
    x: 30,
    y: 72,
  },
  {
    id: "core-green",
    title: "Tier 1 Core Green",
    level: "Foundation",
    description: "Final Core foundation stage before academy decision points.",
    forWho: ["Ages 11 to 12", "Players preparing for academy training"],
    entryStandards: ["Can keep score", "Can play structured points"],
    advanceStandards: ["Stable rally tolerance under pressure", "Reliable first-serve patterns"],
    weeklyStructure: ["Technical consolidation", "Athletic development", "Competitive sets"],
    nextNodeIds: ["junior-academy", "after-school-academy"],
    x: 48,
    y: 72,
  },
  {
    id: "junior-academy",
    title: "Junior Academy",
    level: "UTR 1.8 to 4.0",
    description: "Developmental academy environment focused on technical depth and match competence.",
    forWho: ["UTR 1.8 to 4.0", "Athletes transitioning from foundation to performance structure"],
    entryStandards: ["Compete in matches with basic patterns", "Consistent training 3+ days weekly"],
    advanceStandards: ["Independent point construction", "Improved tactical adjustments"],
    weeklyStructure: ["On-court technical blocks", "Matchplay", "Fitness and mental habits"],
    nextNodeIds: ["performance-academy", "after-school-academy"],
    badge: "Transfer Station",
    x: 48,
    y: 50,
  },
  {
    id: "performance-academy",
    title: "Performance Academy",
    level: "High Commitment",
    description: "High-accountability environment with elevated load and tactical development.",
    forWho: ["Athletes pursuing stronger tournament outcomes", "High consistency in training habits"],
    entryStandards: ["Demonstrated competitive resilience", "4+ training days and regular events"],
    advanceStandards: ["High tactical execution", "Readiness for full-time volume"],
    weeklyStructure: ["High-volume on-court blocks", "Dedicated fitness", "Structured tournament review"],
    nextNodeIds: ["full-time-academy", "after-school-academy"],
    x: 48,
    y: 28,
  },
  {
    id: "full-time-academy",
    title: "Full Time Academy",
    level: "Selection",
    description: "Highest commitment pathway for elite progression and Division 1 or Pro targets.",
    forWho: ["Division 1 or Pro aspirants", "Athletes with school flexibility and high training load"],
    entryStandards: ["Selection review", "Sustained high-intent tournament profile"],
    advanceStandards: ["National-level match readiness", "Consistent high-performance behavior"],
    weeklyStructure: ["Daytime volume", "Integrated fitness and mental work", "Frequent tournament rhythm"],
    nextNodeIds: [],
    badge: "Selection Gate",
    x: 48,
    y: 11,
  },
  {
    id: "after-school-academy",
    title: "After School Academy",
    level: "UTR 4.5 plus",
    description: "High-performance training for athletes in traditional school schedules.",
    forWho: ["UTR 4.5 plus", "Athletes pursuing strong competitive results with school constraints"],
    entryStandards: ["Independent match competence", "Reliable tactical execution"],
    advanceStandards: ["Stronger event outcomes", "Option to pursue full-time structure if needed"],
    weeklyStructure: ["After-school sessions", "Matchplay focus", "Supplemental fitness"],
    nextNodeIds: ["full-time-academy"],
    x: 74,
    y: 28,
  },
  {
    id: "athletic-performance-lab",
    title: "Athletic Performance Lab",
    level: "Side Track",
    description: "Speed, strength, mobility, and durability support across all stations.",
    forWho: ["All pathway athletes"],
    entryStandards: ["Program assignment by coach"],
    advanceStandards: ["Improved athletic KPIs"],
    weeklyStructure: ["Movement prep", "Strength and power", "Recovery work"],
    nextNodeIds: [],
    x: 20,
    y: 16,
    kind: "chip",
  },
  {
    id: "tournament-pathway",
    title: "Tournament Pathway",
    level: "Side Track",
    description: "Event selection and scheduling based on readiness and current UTR.",
    forWho: ["Athletes pursuing verified competitive progression"],
    entryStandards: ["Coach planning check"],
    advanceStandards: ["Outcome and process reviews"],
    weeklyStructure: ["Event planning", "Pre-match prep", "Post-event analysis"],
    nextNodeIds: [],
    x: 74,
    y: 60,
    kind: "chip",
  },
  {
    id: "private-training",
    title: "Private Training",
    level: "Side Track",
    description: "Targeted one-on-one development aligned to one coaching path.",
    forWho: ["Athletes with specific technical priorities"],
    entryStandards: ["Coach recommendation"],
    advanceStandards: ["Specific skill objective progression"],
    weeklyStructure: ["Focused technical work", "Video and pattern review", "Integration to squad plans"],
    nextNodeIds: [],
    x: 80,
    y: 14,
    kind: "chip",
  },
];

export const pathwayLines: PathwayLine[] = [
  { id: "foundation-1", path: "M 12 72 L 30 72", tone: "base" },
  { id: "foundation-2", path: "M 30 72 L 48 72", tone: "base" },
  { id: "rise-1", path: "M 48 72 L 48 50", tone: "elevated" },
  { id: "rise-2", path: "M 48 50 L 48 28", tone: "elevated" },
  { id: "rise-3", path: "M 48 28 L 48 11", tone: "elevated" },
  { id: "branch-after-school", path: "M 48 28 C 58 28, 64 28, 74 28", tone: "elevated" },
  { id: "branch-junior-after-school", path: "M 48 50 C 60 48, 66 40, 74 28", tone: "base" },
];

export const trackProfiles: TrackProfile[] = [
  {
    id: "track-d1-pro",
    title: "Track 1 Division 1 or Pro aspirant",
    objective: "Build a game and body that can match physical adult competition.",
    weeklyHours: {
      total: "15 to 25 weekly",
      onCourt: "12 to 20 weekly",
      fitness: "5 to 7 weekly",
      mental: "1 to 2 weekly",
    },
    tournaments: {
      types: ["Sectional", "National", "Level-appropriate progression events"],
      frequency: "1 to 2 per month",
    },
    utrTargets: [
      { age: "Age 14", male: "8 plus", female: "6.5 plus" },
      { age: "Age 16", male: "10 plus", female: "8 plus" },
      { age: "Age 18", male: "11.5 plus", female: "9 plus" },
    ],
    notes: ["Building a game to match physical adults"],
  },
  {
    id: "track-d2-d3",
    title: "Track 2 Division 2 or 3 aspirant",
    objective: "Develop strong collegiate readiness with balanced volume and sustainability.",
    weeklyHours: {
      total: "8 to 12 weekly",
      onCourt: "8 to 10 weekly",
      fitness: "1 to 2 weekly",
      mental: "1 to 2 weekly",
    },
    tournaments: {
      types: ["Sectional and regional events", "School-season compatible competition"],
      frequency: "1 to 2 per month",
    },
    utrTargets: [
      { age: "Age 14", male: "7 plus", female: "5 plus" },
      { age: "Age 16", male: "9 plus", female: "7 plus" },
      { age: "Age 18", male: "10 to 11", female: "8 to 9" },
    ],
    notes: ["Prioritize consistent match volume and tactical maturity."],
  },
  {
    id: "track-high-school",
    title: "Track 3 High school aspirant",
    objective: "Build team-impact performance with structured progression and healthy load.",
    weeklyHours: {
      total: "12 to 15 weekly",
      onCourt: "8 to 10 weekly",
      fitness: "2 to 3 weekly",
      mental: "1 to 2 weekly",
    },
    tournaments: {
      types: ["Local and age-appropriate events"],
      frequency: "1 tournament every 1 to 2 months",
    },
    utrTargets: [
      { age: "Age 14", male: "4 plus", female: "4 plus" },
      { age: "Age 16", male: "6 plus", female: "5 plus" },
      { age: "Age 18", male: "6 plus", female: "5 plus" },
    ],
    notes: ["Emphasize confidence, reliability, and team match performance."],
  },
];

export const quizQuestions: QuizQuestion[] = [
  {
    id: "ageBand",
    label: "Age band",
    options: [
      { value: "5-8", label: "5 to 8" },
      { value: "9-10", label: "9 to 10" },
      { value: "11-12", label: "11 to 12" },
      { value: "13-14", label: "13 to 14" },
      { value: "15-16", label: "15 to 16" },
      { value: "17-18", label: "17 to 18" },
    ],
  },
  {
    id: "gender",
    label: "Gender",
    options: [
      { value: "male", label: "Male" },
      { value: "female", label: "Female" },
    ],
  },
  {
    id: "utrBand",
    label: "Current UTR",
    options: [
      { value: "unknown", label: "Unknown" },
      { value: "under-1.8", label: "Under 1.8" },
      { value: "1.8-4.0", label: "1.8 to 4.0" },
      { value: "4.0-4.5", label: "4.0 to 4.5" },
      { value: "4.5-7.0", label: "4.5 to 7.0" },
      { value: "7.0-plus", label: "7.0 plus" },
    ],
  },
  {
    id: "rallyBand",
    label: "Rally tolerance crosscourt",
    options: [
      { value: "under-10", label: "Under 10" },
      { value: "10-19", label: "10 to 19" },
      { value: "20-29", label: "20 to 29" },
      { value: "30-49", label: "30 to 49" },
      { value: "50-plus", label: "50 plus" },
    ],
  },
  {
    id: "serveBand",
    label: "Serve consistency out of 10",
    options: [
      { value: "not-reliable", label: "Not reliable" },
      { value: "1-3", label: "1 to 3" },
      { value: "4-6", label: "4 to 6" },
      { value: "7-8", label: "7 to 8" },
      { value: "9-plus", label: "9 plus" },
    ],
  },
  {
    id: "matchBand",
    label: "Match competence",
    options: [
      { value: "not-playing-points", label: "Not playing points" },
      { value: "keep-score-struggle", label: "Keep score but struggle" },
      { value: "basic-patterns", label: "Play matches, basic patterns" },
      { value: "independent-competitor", label: "Compete independently and manage emotions" },
      { value: "tactical-adjuster", label: "Tactical and can adjust" },
    ],
  },
  {
    id: "daysPerWeek",
    label: "Days per week available for tennis",
    options: [
      { value: "1", label: "1" },
      { value: "2", label: "2" },
      { value: "3", label: "3" },
      { value: "4", label: "4" },
      { value: "5-plus", label: "5 plus" },
    ],
  },
  {
    id: "tournamentFrequency",
    label: "Tournament frequency",
    options: [
      { value: "none", label: "None" },
      { value: "every-2-3-months", label: "Every 2 to 3 months" },
      { value: "one-per-month", label: "1 per month" },
      { value: "two-per-month", label: "2 per month" },
      { value: "three-plus-per-month", label: "3 plus per month" },
    ],
  },
  {
    id: "schoolFlexibility",
    label: "School flexibility",
    options: [
      { value: "yes-flexible", label: "Yes flexible school possible" },
      { value: "maybe-open", label: "Maybe open to it" },
      { value: "no-traditional", label: "No traditional school only" },
    ],
  },
  {
    id: "goal",
    label: "Goal",
    options: [
      { value: "high-school", label: "High school tennis" },
      { value: "division-2-3", label: "Division 2 or 3" },
      { value: "division-1", label: "Division 1" },
      { value: "pro", label: "Pro" },
      { value: "unsure", label: "Unsure" },
    ],
  },
];

export const actionLinks = {
  bookEvaluation: { label: "Book evaluation", href: "/apply?action=book-evaluation" },
  applyFullTime: { label: "Apply to Full Time Academy", href: "/apply?action=apply-full-time" },
  joinTrialWeek: { label: "Join trial week", href: "/apply?action=join-trial-week" },
};

export const recommendationMessages = {
  rationale: {
    baseBand: "Program environment follows your current competitive band and readiness profile.",
    d1Necessary: "Division 1 or Pro goal plus readiness signals indicate Full Time Academy is the primary path.",
    d1Bridge: "Your current profile supports a high-performance route with targeted steps toward Full Time Academy.",
    unknownUtr: "UTR is unknown, so recommendation relies on technical and commitment signals from the quiz.",
    commitmentLow: "Commitment profile is currently the limiting factor versus skill indicators.",
    commitmentHigh: "Commitment profile supports accelerated progression if training quality stays consistent.",
    borderline: "UTR 4.0 to 4.5 is a borderline transition zone between Junior and After School environments.",
  },
  warnings: {
    borderlineBand:
      "Borderline band. We will confirm placement with an on court evaluation.",
    confidenceGap:
      "Current indicators are mixed. An in-person evaluation is strongly recommended before final placement.",
    ageGuardrail:
      "Age guardrail triggered: progression pace should be validated in person before moving above foundation.",
    fullTimeTraditionalSchool:
      "Traditional school makes the needed volume difficult. If Division 1 is the goal, daytime flexibility is usually required.",
    fullTimeBridge:
      "What it takes for Full Time Academy: increase weekly load, maintain consistent tournament rhythm, and raise competitive reliability.",
  },
};
