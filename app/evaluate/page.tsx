"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { PathwayDrawer } from "../../components/PathwayDrawer";
import { PathwayMap } from "../../components/PathwayMap";
import { PathwayQuiz } from "../../components/PathwayQuiz";
import { RecommendationPanel } from "../../components/RecommendationPanel";
import { evaluateAthlete } from "../../lib/evaluateAthlete";
import {
  pathwayContent,
  pathwayLines,
  pathwayNodes,
  quizQuestions,
  trackProfiles,
  universalConsiderations,
} from "../../lib/pathwayData";
import { QuizAnswers, RecommendationOutput } from "../../types/pathway";
import styles from "../../styles/pathway.module.css";

const nodeById = Object.fromEntries(pathwayNodes.map((node) => [node.id, node]));
const trackById = Object.fromEntries(trackProfiles.map((track) => [track.id, track]));

function buildActionHref(recommendation: RecommendationOutput) {
  const payload = encodeURIComponent(JSON.stringify(recommendation.payload));
  const separator = recommendation.primaryAction.href.includes("?") ? "&" : "?";
  return `${recommendation.primaryAction.href}${separator}recommendation=${payload}`;
}

export default function EvaluatePage() {
  const [selectedNodeId, setSelectedNodeId] = useState<string>("core-green");
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);
  const [recommendation, setRecommendation] = useState<RecommendationOutput | null>(null);
  const resultsRef = useRef<HTMLElement | null>(null);

  const selectedNode = selectedNodeId ? nodeById[selectedNodeId] : null;
  const recommendedNode = recommendation ? nodeById[recommendation.recommendedNodeId] : null;
  const alternateNode = recommendation?.alternateNodeId ? nodeById[recommendation.alternateNodeId] : null;
  const recommendedTrack = recommendation ? trackById[recommendation.trackId] : null;

  const primaryHref = useMemo(
    () => (recommendation ? buildActionHref(recommendation) : "/apply"),
    [recommendation],
  );

  const handleQuizSubmit = (answers: QuizAnswers) => {
    const output = evaluateAthlete(answers);
    setRecommendation(output);
    setSelectedNodeId(output.recommendedNodeId);
    setDrawerOpen(true);

    requestAnimationFrame(() => {
      resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  return (
    <main className={styles.pageRoot}>
      <section className={styles.hero}>
        <div className={styles.container}>
          <p className={styles.kicker}>{pathwayContent.hero.kicker}</p>
          <h1>{pathwayContent.hero.evaluateTitle}</h1>
          <p className={styles.heroSubtitle}>{pathwayContent.hero.evaluateSubtitle}</p>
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
            recommendedNodeId={recommendation?.recommendedNodeId}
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
          <PathwayQuiz
            title={pathwayContent.quiz.title}
            subtitle={pathwayContent.quiz.subtitle}
            submitLabel={pathwayContent.quiz.submitLabel}
            validationMessage={pathwayContent.quiz.validationMessage}
            questions={quizQuestions}
            onSubmit={handleQuizSubmit}
          />
        </div>
      </section>

      <section ref={resultsRef} className={styles.container}>
        <RecommendationPanel
          recommendation={recommendation}
          recommendedNode={recommendedNode}
          alternateNode={alternateNode}
          track={recommendedTrack}
          universalConsiderations={universalConsiderations}
          copy={pathwayContent.results}
        />
      </section>

      {recommendation && (
        <div className={styles.stickyActionWrap}>
          <div className={styles.stickyActionInner}>
            <span>{pathwayContent.results.stickyCtaHint}</span>
            <Link href={primaryHref} className={styles.stickyActionButton}>
              {recommendation.primaryAction.label}
            </Link>
          </div>
        </div>
      )}
    </main>
  );
}
