"use client";

import Link from "next/link";
import { PathwayNode, RecommendationOutput, TrackProfile } from "../types/pathway";
import styles from "../styles/pathway.module.css";

interface RecommendationPanelProps {
  recommendation: RecommendationOutput | null;
  recommendedNode: PathwayNode | null;
  alternateNode: PathwayNode | null;
  track: TrackProfile | null;
  universalConsiderations: string[];
  copy: {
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
}

export function RecommendationPanel({
  recommendation,
  recommendedNode,
  alternateNode,
  track,
  universalConsiderations,
  copy,
}: RecommendationPanelProps) {
  if (!recommendation || !recommendedNode || !track) {
    return (
      <section className={styles.resultsCard} aria-live="polite">
        <h2>{copy.title}</h2>
        <p>{copy.noResult}</p>
      </section>
    );
  }

  const fullTimeRecommended = recommendation.recommendedNodeId === "full-time-academy";

  return (
    <section className={styles.resultsCard} aria-live="polite">
      <h2>{copy.title}</h2>

      <div className={styles.resultsSummaryGrid}>
        <article>
          <h3>{copy.environmentLabel}</h3>
          <p>{recommendation.recommendedEnvironment}</p>
        </article>
        <article>
          <h3>{copy.trackLabel}</h3>
          <p>{track.title}</p>
        </article>
        <article>
          <h3>{copy.confidenceLabel}</h3>
          <p>{recommendation.confidence}%</p>
        </article>
      </div>

      <div className={styles.resultsBlock}>
        <h3>{copy.weeklyPlanLabel}</h3>
        <ul className={styles.inlineStats}>
          <li>
            {copy.weeklyStatTotalLabel}: {track.weeklyHours.total}
          </li>
          <li>
            {copy.weeklyStatOnCourtLabel}: {track.weeklyHours.onCourt}
          </li>
          <li>
            {copy.weeklyStatFitnessLabel}: {track.weeklyHours.fitness}
          </li>
          <li>
            {copy.weeklyStatMentalLabel}: {track.weeklyHours.mental}
          </li>
        </ul>
      </div>

      <div className={styles.resultsBlock}>
        <h3>{copy.tournamentGuidanceLabel}</h3>
        <p>{track.tournaments.frequency}</p>
      </div>

      <div className={styles.resultsBlock}>
        <h3>{copy.utrMilestonesLabel}</h3>
        <div className={styles.tableWrap}>
          <table className={styles.resultsTable}>
            <thead>
              <tr>
                <th>{copy.tableAgeLabel}</th>
                <th>{copy.tableMaleLabel}</th>
                <th>{copy.tableFemaleLabel}</th>
              </tr>
            </thead>
            <tbody>
              {track.utrTargets.map((row) => (
                <tr key={row.age}>
                  <td>{row.age}</td>
                  <td>{row.male}</td>
                  <td>{row.female}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {fullTimeRecommended && alternateNode && (
        <div className={styles.resultsBlock}>
          <div className={styles.dualOptions}>
            <article className={styles.optionCard}>
              <p className={styles.optionBadge}>{copy.fullTimePrimaryLabel}</p>
              <h4>{recommendedNode.title}</h4>
              <p>{recommendedNode.description}</p>
            </article>
            <article className={styles.optionCard}>
              <p className={styles.optionBadge}>{copy.fullTimeAltLabel}</p>
              <h4>{alternateNode.title}</h4>
              <p>{alternateNode.description}</p>
            </article>
          </div>
          <p className={styles.resultsNote}>{copy.fullTimeParagraph}</p>
        </div>
      )}

      {recommendation.payload.borderlineBand && (
        <p className={styles.resultsWarning}>{copy.borderlineMessage}</p>
      )}

      {recommendation.payload.computedScores.FIS >= 10 &&
        recommendation.payload.computedScores.FIS <= 12 &&
        (recommendation.payload.inputs.goal === "division-1" || recommendation.payload.inputs.goal === "pro") && (
          <p className={styles.resultsWarning}>{copy.fullTimeBridgeMessage}</p>
        )}

      <div className={styles.resultsColumns}>
        <div>
          <h3>{copy.rationaleLabel}</h3>
          <ul>{recommendation.rationale.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
        <div>
          <h3>{copy.warningsLabel}</h3>
          <ul>{recommendation.warnings.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
      </div>

      <div className={styles.resultsBlock}>
        <h3>{copy.universalConsiderationsLabel}</h3>
        <ul>{universalConsiderations.map((item) => <li key={item}>{item}</li>)}</ul>
      </div>

      {recommendation.secondaryAction && (
        <div className={styles.secondaryActionRow}>
          <Link href={recommendation.secondaryAction.href} className={styles.secondaryLink}>
            {recommendation.secondaryAction.label}
          </Link>
        </div>
      )}
    </section>
  );
}
