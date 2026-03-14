export type IntakeSubmissionKind = "application" | "evaluation";
export type IntakeDivision = "tennis" | "golf" | "";

type IntakeBasePayload = {
  kind: IntakeSubmissionKind;
  sourcePath: string;
  division: IntakeDivision;
  athleteName: string;
  age: string;
  parentName: string;
  email: string;
  phone?: string;
  location: string;
  experience?: string;
  goals?: string;
  submittedAt: string;
};

export type ApplicationIntakePayload = IntakeBasePayload & {
  kind: "application";
  program: string;
  currentLevel?: string;
};

export type EvaluationIntakePayload = IntakeBasePayload & {
  kind: "evaluation";
  pathwayRecommendationPayload?: string;
};

export type IntakeSubmissionPayload = ApplicationIntakePayload | EvaluationIntakePayload;

const APPLICATION_WEBHOOK_URL = import.meta.env.VITE_APPLICATION_WEBHOOK_URL?.trim();
const APPLICATION_WEBHOOK_SECRET = import.meta.env.VITE_APPLICATION_WEBHOOK_SECRET?.trim();
const SUBMIT_TIMEOUT_MS = 15000;

function toErrorMessage(error: unknown): string {
  if (error instanceof Error && error.message) return error.message;
  return "We could not submit right now. Please try again or email Tier1@woodinvillesportsclub.com.";
}

export async function submitIntake(payload: IntakeSubmissionPayload): Promise<void> {
  if (!APPLICATION_WEBHOOK_URL) {
    throw new Error(
      "Application service is not configured. Please set VITE_APPLICATION_WEBHOOK_URL.",
    );
  }

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), SUBMIT_TIMEOUT_MS);

  const requestBody = JSON.stringify({
    ...payload,
    secret: APPLICATION_WEBHOOK_SECRET || undefined,
  });

  try {
    await fetch(APPLICATION_WEBHOOK_URL, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
      body: requestBody,
      signal: controller.signal,
    });
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      throw new Error("Submission timed out. Please try again.");
    }
    throw new Error(toErrorMessage(error));
  } finally {
    window.clearTimeout(timeoutId);
  }
}
