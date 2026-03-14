"use client";

import { FormEvent, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { PathwayDrawer } from "../../components/PathwayDrawer";
import { PathwayMap } from "../../components/PathwayMap";
import { RecommendationPanel } from "../../components/RecommendationPanel";
import { evaluateAthlete } from "../../lib/evaluateAthlete";
import {
  pathwayContent,
  pathwayLines,
  pathwayNodes,
  trackProfiles,
  universalConsiderations,
} from "../../lib/pathwayData";
import { QuizAnswers } from "../../types/pathway";
import styles from "../../styles/pathway.module.css";

const nodeById = Object.fromEntries(pathwayNodes.map((node) => [node.id, node]));
const trackById = Object.fromEntries(trackProfiles.map((track) => [track.id, track]));

function parseRecommendationPayload(raw: string | null) {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as { inputs: QuizAnswers };
    if (!parsed?.inputs) return null;
    return parsed;
  } catch {
    try {
      const parsed = JSON.parse(decodeURIComponent(raw)) as { inputs: QuizAnswers };
      if (!parsed?.inputs) return null;
      return parsed;
    } catch {
      return null;
    }
  }
}

export default function ApplyPage() {
  const params = useSearchParams();
  const payloadParam = params.get("recommendation");
  const parsedPayload = useMemo(() => parseRecommendationPayload(payloadParam), [payloadParam]);
  const recommendation = useMemo(
    () => (parsedPayload?.inputs ? evaluateAthlete(parsedPayload.inputs) : null),
    [parsedPayload],
  );

  const [selectedNodeId, setSelectedNodeId] = useState(recommendation?.recommendedNodeId ?? "core-green");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [formState, setFormState] = useState({
    parentName: "",
    email: "",
    phone: "",
    athleteName: "",
    notes: "",
  });
  const [success, setSuccess] = useState(false);

  const selectedNode = nodeById[selectedNodeId];
  const recommendedNode = recommendation ? nodeById[recommendation.recommendedNodeId] : null;
  const alternateNode = recommendation?.alternateNodeId ? nodeById[recommendation.alternateNodeId] : null;
  const track = recommendation ? trackById[recommendation.trackId] : null;
  const hiddenPayload = recommendation ? JSON.stringify(recommendation.payload) : "";

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    console.log("Apply form submission", {
      ...formState,
      recommendationPayload: recommendation?.payload ?? null,
    });
    setSuccess(true);
  };

  if (!recommendation) {
    return (
      <main className={styles.pageRoot}>
        <section className={styles.hero}>
          <div className={styles.container}>
            <p className={styles.kicker}>{pathwayContent.hero.kicker}</p>
            <h1>{pathwayContent.hero.applyTitle}</h1>
            <p className={styles.heroSubtitle}>{pathwayContent.apply.missingRecommendation}</p>
            <Link className={styles.secondaryLink} href="/evaluate">
              {pathwayContent.apply.backToEvaluateLabel}
            </Link>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className={styles.pageRoot}>
      <section className={styles.hero}>
        <div className={styles.container}>
          <p className={styles.kicker}>{pathwayContent.hero.kicker}</p>
          <h1>{pathwayContent.hero.applyTitle}</h1>
          <p className={styles.heroSubtitle}>{pathwayContent.hero.applySubtitle}</p>
        </div>
      </section>

      <section className={styles.mainGrid}>
        <div className={styles.mapColumn}>
          <PathwayMap
            title={pathwayContent.map.title}
            subtitle={pathwayContent.map.subtitle}
            openDetailsPrefix={pathwayContent.map.openDetailsPrefix}
            nodes={pathwayNodes}
            lines={pathwayLines}
            selectedNodeId={selectedNodeId}
            recommendedNodeId={recommendation.recommendedNodeId}
            onSelectNode={(nodeId) => {
              setSelectedNodeId(nodeId);
              setDrawerOpen(true);
            }}
          />
          <PathwayDrawer
            node={selectedNode}
            isOpen={drawerOpen}
            onClose={() => setDrawerOpen(false)}
            labels={{
              closeLabel: pathwayContent.map.closeLabel,
              closeAriaLabel: pathwayContent.map.closeAriaLabel,
              whoForLabel: pathwayContent.map.whoForLabel,
              entryLabel: pathwayContent.map.entryLabel,
              advanceLabel: pathwayContent.map.advanceLabel,
              weeklyLabel: pathwayContent.map.weeklyLabel,
            }}
          />
        </div>

        <div className={styles.quizColumn}>
          <section className={styles.quizCard}>
            <header className={styles.quizHeader}>
              <h2>{pathwayContent.apply.formTitle}</h2>
            </header>

            {success ? (
              <div className={styles.applySuccess}>
                <h3>{pathwayContent.apply.successTitle}</h3>
                <p>{pathwayContent.apply.successMessage}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className={styles.applyForm}>
                <label>
                  <span>{pathwayContent.apply.fields.parentName}</span>
                  <input
                    required
                    value={formState.parentName}
                    onChange={(event) => setFormState((s) => ({ ...s, parentName: event.target.value }))}
                  />
                </label>

                <label>
                  <span>{pathwayContent.apply.fields.email}</span>
                  <input
                    type="email"
                    required
                    value={formState.email}
                    onChange={(event) => setFormState((s) => ({ ...s, email: event.target.value }))}
                  />
                </label>

                <label>
                  <span>{pathwayContent.apply.fields.phone}</span>
                  <input
                    value={formState.phone}
                    onChange={(event) => setFormState((s) => ({ ...s, phone: event.target.value }))}
                  />
                </label>

                <label>
                  <span>{pathwayContent.apply.fields.athleteName}</span>
                  <input
                    required
                    value={formState.athleteName}
                    onChange={(event) => setFormState((s) => ({ ...s, athleteName: event.target.value }))}
                  />
                </label>

                <label>
                  <span>{pathwayContent.apply.fields.notes}</span>
                  <textarea
                    rows={4}
                    value={formState.notes}
                    onChange={(event) => setFormState((s) => ({ ...s, notes: event.target.value }))}
                  />
                </label>

                <input type="hidden" name="recommendationPayload" value={hiddenPayload} />

                <button type="submit" className={styles.primaryButton}>
                  {pathwayContent.apply.submitLabel}
                </button>

                <div className={styles.payloadPreview}>
                  <h4>{pathwayContent.apply.payloadLabel}</h4>
                  <pre>{hiddenPayload}</pre>
                </div>
              </form>
            )}
          </section>
        </div>
      </section>

      <section className={styles.container}>
        <RecommendationPanel
          recommendation={recommendation}
          recommendedNode={recommendedNode}
          alternateNode={alternateNode}
          track={track}
          universalConsiderations={universalConsiderations}
          copy={pathwayContent.results}
        />
      </section>
    </main>
  );
}
