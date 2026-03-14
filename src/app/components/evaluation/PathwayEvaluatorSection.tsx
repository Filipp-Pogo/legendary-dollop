import { startTransition, useEffect, useMemo, useRef, useState } from "react";
import {
  pathwayEvaluatorContent,
  pathwayLines,
  pathwayNodes,
  quizQuestions,
  trackProfiles,
  universalConsiderations,
} from "../../data/pathwayEvaluatorData";
import { evaluateAthletePathway } from "../../lib/evaluateAthletePathway";
import {
  PathwayNode,
  QuizAnswers,
  QuizFieldId,
  RecommendationOutput,
} from "../../types/pathwayEvaluator";
import styles from "./pathway-evaluator.module.css";

interface PathwayEvaluatorSectionProps {
  onRecommendationPayloadChange?: (payload: string) => void;
}

type AnswerState = Partial<Record<QuizFieldId, string>>;

const nodeById = Object.fromEntries(pathwayNodes.map((node) => [node.id, node]));
const trackById = Object.fromEntries(trackProfiles.map((track) => [track.id, track]));

function splitLabel(label: string, maxChars = 13) {
  const words = label.split(" ");
  const lines: string[] = [];
  let current = "";

  words.forEach((word) => {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length > maxChars && current) {
      lines.push(current);
      current = word;
    } else {
      current = candidate;
    }
  });

  if (current) lines.push(current);
  return lines.slice(0, 3);
}

function smoothJumpToAnchor(href: string) {
  if (!href.startsWith("#")) {
    window.location.href = href;
    return;
  }

  const id = href.slice(1);
  let target: Element | null = id ? document.getElementById(id) : null;

  if (!target) {
    try {
      target = document.querySelector(href);
    } catch {
      target = null;
    }
  }

  if (!target) return;

  target.scrollIntoView({ behavior: "smooth", block: "start" });
  window.history.replaceState(null, "", href);
}

export function PathwayEvaluatorSection({ onRecommendationPayloadChange }: PathwayEvaluatorSectionProps) {
  const [selectedNodeId, setSelectedNodeId] = useState<string>("core-green");
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);
  const [answers, setAnswers] = useState<AnswerState>({});
  const [touched, setTouched] = useState(false);
  const [recommendation, setRecommendation] = useState<RecommendationOutput | null>(null);
  const [hoveredLineId, setHoveredLineId] = useState<string | null>(null);

  const resultsRef = useRef<HTMLElement | null>(null);

  const selectedNode = selectedNodeId ? nodeById[selectedNodeId] : null;
  const recommendedNode = recommendation ? nodeById[recommendation.recommendedNodeId] : null;
  const alternateNode = recommendation?.alternateNodeId ? nodeById[recommendation.alternateNodeId] : null;
  const recommendedTrack = recommendation ? trackById[recommendation.trackId] : null;
  const stationNodes = pathwayNodes.filter((node) => node.kind !== "chip");
  const chipNodes = pathwayNodes.filter((node) => node.kind === "chip");

  const unanswered = useMemo(
    () => quizQuestions.filter((question) => !answers[question.id]).map((question) => question.id),
    [answers],
  );

  const isComplete = unanswered.length === 0;

  useEffect(() => {
    if (!onRecommendationPayloadChange) return;
    if (!recommendation) {
      onRecommendationPayloadChange("");
      return;
    }

    onRecommendationPayloadChange(JSON.stringify(recommendation.payload));
  }, [recommendation, onRecommendationPayloadChange]);

  const onSubmitQuiz = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setTouched(true);

    if (!isComplete) return;

    const result = evaluateAthletePathway(answers as QuizAnswers);
    startTransition(() => {
      setRecommendation(result);
      setSelectedNodeId(result.recommendedNodeId);
      setDrawerOpen(true);
    });

    requestAnimationFrame(() => {
      resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const fullTimeRecommended = recommendation?.recommendedNodeId === "full-time-academy";

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <p className={styles.kicker}>{pathwayEvaluatorContent.header.kicker}</p>
        <h2 className={styles.title}>{pathwayEvaluatorContent.header.title}</h2>
        <p className={styles.subtitle}>{pathwayEvaluatorContent.header.subtitle}</p>

        <div className={styles.layout}>
          <div className={styles.mapArea}>
            <article className={`${styles.panelCard} ${styles.mapCard}`}>
              <h3 className={styles.cardTitle}>{pathwayEvaluatorContent.map.title}</h3>
              <p className={styles.cardSubtitle}>{pathwayEvaluatorContent.map.subtitle}</p>

              <div className={styles.mapWrap}>
                <div className={styles.mapViewport}>
                  <svg
                    viewBox="0 0 100 112"
                    preserveAspectRatio="xMidYMid meet"
                    className={styles.mapSvg}
                    role="img"
                    aria-label={pathwayEvaluatorContent.map.title}
                  >
                  {pathwayLines.map((line) => (
                    <g key={line.id}>
                      <path
                        d={line.path}
                        className={[
                          styles.line,
                          line.tone === "elevated" ? styles.lineElevated : "",
                          hoveredLineId
                            ? hoveredLineId === line.id
                              ? styles.routeLineActive
                              : styles.routeLineMuted
                            : "",
                        ].join(" ")}
                      />
                      <path
                        d={line.path}
                        className={styles.lineHit}
                        onMouseEnter={() => setHoveredLineId(line.id)}
                        onMouseLeave={() => setHoveredLineId((prev) => (prev === line.id ? null : prev))}
                      />
                    </g>
                  ))}

                  {pathwayNodes
                    .filter((node) => node.kind !== "chip")
                    .map((station) => {
                      const isSelected = selectedNodeId === station.id;
                      const isRecommended = recommendation?.recommendedNodeId === station.id;

                      return (
                        <g
                          key={station.id}
                          role="button"
                          tabIndex={0}
                          aria-label={`${pathwayEvaluatorContent.map.openDetailsPrefix} ${station.title}`}
                          className={[
                            styles.station,
                            isSelected ? styles.stationSelected : "",
                            isRecommended ? styles.stationRecommended : "",
                          ].join(" ")}
                          onClick={() => {
                            setSelectedNodeId(station.id);
                            setDrawerOpen(true);
                          }}
                          onKeyDown={(event) => {
                            if (event.key === "Enter" || event.key === " ") {
                              event.preventDefault();
                              setSelectedNodeId(station.id);
                              setDrawerOpen(true);
                            }
                          }}
                        >
                          <circle cx={station.x} cy={station.y} r={isRecommended ? 3.15 : 2.55} className={styles.stationOuter} />
                          <circle cx={station.x} cy={station.y} r={isSelected ? 1.25 : 1} className={styles.stationInner} />

                          {station.badge && (
                            <g transform={`translate(${station.x}, ${station.y - 6.2})`}>
                              <rect x={-8} y={-2} width={16} height={4} rx={2} className={styles.badgeRect} />
                              <text x={0} y={0.72} textAnchor="middle" className={styles.badgeLabel}>
                                {station.badge}
                              </text>
                            </g>
                          )}

                          <text x={station.x} y={station.y + 5.8} textAnchor="middle" className={styles.stationLabel}>
                            {splitLabel(station.title).map((line, index) => (
                              <tspan key={`${line}-${index}`} x={station.x} dy={index === 0 ? 0 : 2.72}>
                                {line}
                              </tspan>
                            ))}
                          </text>
                        </g>
                      );
                    })}

                  {pathwayNodes
                    .filter((node) => node.kind === "chip")
                    .map((chip) => {
                      const isSelected = selectedNodeId === chip.id;
                      const chipWidth = Math.max(
                        17.2,
                        Math.min(34, chip.title.length * 0.78 + 10.2),
                      );

                      return (
                        <g
                          key={chip.id}
                          role="button"
                          tabIndex={0}
                          aria-label={`${pathwayEvaluatorContent.map.openDetailsPrefix} ${chip.title}`}
                          className={`${styles.chip} ${isSelected ? styles.chipActive : ""}`}
                          onClick={() => {
                            setSelectedNodeId(chip.id);
                            setDrawerOpen(true);
                          }}
                          onKeyDown={(event) => {
                            if (event.key === "Enter" || event.key === " ") {
                              event.preventDefault();
                              setSelectedNodeId(chip.id);
                              setDrawerOpen(true);
                            }
                          }}
                        >
                          <rect
                            x={chip.x - chipWidth / 2}
                            y={chip.y - 2.8}
                            width={chipWidth}
                            height={5.6}
                            rx={2.8}
                            className={styles.chipRect}
                          />
                          <text x={chip.x} y={chip.y + 0.6} textAnchor="middle" className={styles.chipLabel}>
                            {chip.title}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>

              <p className={styles.mapHintMobile}>
                Swipe the map or tap a station below to open details.
              </p>

              <div className={styles.mobileStationRail} aria-label="Quick station selection">
                {stationNodes.map((node) => {
                  const isActive = selectedNodeId === node.id;
                  const isRecommended = recommendation?.recommendedNodeId === node.id;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      className={`${styles.mobileStationBtn} ${isActive ? styles.mobileStationBtnActive : ""} ${isRecommended ? styles.mobileStationBtnRecommended : ""}`}
                      onClick={() => {
                        setSelectedNodeId(node.id);
                        setDrawerOpen(true);
                      }}
                    >
                      {node.title}
                    </button>
                  );
                })}
              </div>

              <div className={styles.mobileChipRail} aria-label="Supplemental pathways">
                {chipNodes.map((node) => {
                  const isActive = selectedNodeId === node.id;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      className={`${styles.mobileChipBtn} ${isActive ? styles.mobileChipBtnActive : ""}`}
                      onClick={() => {
                        setSelectedNodeId(node.id);
                        setDrawerOpen(true);
                      }}
                    >
                      {node.title}
                    </button>
                  );
                })}
              </div>
            </article>

            {selectedNode && (
              <>
                <aside className={`${styles.drawerDesktop} ${drawerOpen ? styles.drawerDesktopOpen : ""}`} aria-live="polite">
                  <div className={styles.drawerHead}>
                    <button
                      type="button"
                      className={styles.closeBtn}
                      onClick={() => setDrawerOpen(false)}
                      aria-label={pathwayEvaluatorContent.map.closeAriaLabel}
                    >
                      {pathwayEvaluatorContent.map.closeLabel}
                    </button>
                  </div>

                  <div className={styles.drawerBody}>
                    <p className={styles.drawerLevel}>{selectedNode.level}</p>
                    <h4 className={styles.drawerTitle}>{selectedNode.title}</h4>
                    <p className={styles.drawerText}>{selectedNode.description}</p>

                    <div className={styles.drawerSection}>
                      <h4>{pathwayEvaluatorContent.map.whoForLabel}</h4>
                      <ul>
                        {selectedNode.forWho.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>

                    <div className={styles.drawerSection}>
                      <h4>{pathwayEvaluatorContent.map.entryLabel}</h4>
                      <ul>
                        {selectedNode.entryStandards.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>

                    <div className={styles.drawerSection}>
                      <h4>{pathwayEvaluatorContent.map.advanceLabel}</h4>
                      <ul>
                        {selectedNode.advanceStandards.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>

                    <div className={styles.drawerSection}>
                      <h4>{pathwayEvaluatorContent.map.weeklyLabel}</h4>
                      <ul>
                        {selectedNode.weeklyStructure.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </aside>

                <div
                  className={`${styles.overlay} ${drawerOpen ? styles.overlayOpen : ""}`}
                  onClick={() => setDrawerOpen(false)}
                  aria-hidden={!drawerOpen}
                />

                <section
                  role="dialog"
                  aria-modal="true"
                  aria-label={`${selectedNode.title} details`}
                  className={`${styles.drawerMobile} ${drawerOpen ? styles.drawerMobileOpen : ""}`}
                >
                  <div className={styles.mobileHandle} />
                  <div className={styles.drawerHead}>
                    <button
                      type="button"
                      className={styles.closeBtn}
                      onClick={() => setDrawerOpen(false)}
                      aria-label={pathwayEvaluatorContent.map.closeAriaLabel}
                    >
                      {pathwayEvaluatorContent.map.closeLabel}
                    </button>
                  </div>

                  <div className={styles.drawerBody}>
                    <p className={styles.drawerLevel}>{selectedNode.level}</p>
                    <h4 className={styles.drawerTitle}>{selectedNode.title}</h4>
                    <p className={styles.drawerText}>{selectedNode.description}</p>

                    <div className={styles.drawerSection}>
                      <h4>{pathwayEvaluatorContent.map.whoForLabel}</h4>
                      <ul>
                        {selectedNode.forWho.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>

                    <div className={styles.drawerSection}>
                      <h4>{pathwayEvaluatorContent.map.entryLabel}</h4>
                      <ul>
                        {selectedNode.entryStandards.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>

                    <div className={styles.drawerSection}>
                      <h4>{pathwayEvaluatorContent.map.advanceLabel}</h4>
                      <ul>
                        {selectedNode.advanceStandards.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>

                    <div className={styles.drawerSection}>
                      <h4>{pathwayEvaluatorContent.map.weeklyLabel}</h4>
                      <ul>
                        {selectedNode.weeklyStructure.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </section>
              </>
            )}
          </div>

          <aside className={`${styles.panelCard} ${styles.quizCard}`}>
            <h3 className={styles.cardTitle}>{pathwayEvaluatorContent.quiz.title}</h3>
            <p className={styles.cardSubtitle}>{pathwayEvaluatorContent.quiz.subtitle}</p>

            <form className={styles.quizForm} onSubmit={onSubmitQuiz}>
              {quizQuestions.map((question, idx) => (
                <fieldset
                  key={question.id}
                  className={`${styles.question} ${touched && unanswered.includes(question.id) ? styles.questionMissing : ""}`}
                >
                  <legend className={styles.questionLegend}>
                    <span className={styles.questionNumber}>{idx + 1}</span>
                    <span>{question.label}</span>
                  </legend>

                  <div className={styles.choiceGrid}>
                    {question.options.map((option) => {
                      const isActive = answers[question.id] === option.value;

                      return (
                        <button
                          key={option.value}
                          type="button"
                          className={`${styles.choice} ${isActive ? styles.choiceActive : ""}`}
                          aria-pressed={isActive}
                          onClick={() => {
                            startTransition(() => {
                              setAnswers((prev) => ({ ...prev, [question.id]: option.value }));
                            });
                          }}
                        >
                          {option.label}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
              ))}

              <div className={styles.quizActions}>
                <button
                  type="submit"
                  className={styles.submitBtn}
                  disabled={!isComplete}
                  aria-label={pathwayEvaluatorContent.quiz.submitLabel}
                >
                  {pathwayEvaluatorContent.quiz.submitLabel}
                </button>

                {!isComplete && touched && (
                  <p className={styles.validation}>{pathwayEvaluatorContent.quiz.validationMessage}</p>
                )}
              </div>
            </form>
          </aside>
        </div>

        <section ref={resultsRef} className={`${styles.panelCard} ${styles.resultsCard}`} aria-live="polite">
          <h3 className={styles.cardTitle}>{pathwayEvaluatorContent.results.title}</h3>

          {!recommendation || !recommendedTrack || !recommendedNode ? (
            <p className={styles.cardSubtitle}>{pathwayEvaluatorContent.results.noResult}</p>
          ) : (
            <>
              <div className={styles.summaryGrid}>
                <article className={styles.summaryItem}>
                  <p className={styles.label}>{pathwayEvaluatorContent.results.environmentLabel}</p>
                  <p className={styles.value}>{recommendation.recommendedEnvironment}</p>
                </article>

                <article className={styles.summaryItem}>
                  <p className={styles.label}>{pathwayEvaluatorContent.results.trackLabel}</p>
                  <p className={styles.value}>{recommendedTrack.title}</p>
                </article>

                <article className={styles.summaryItem}>
                  <p className={styles.label}>{pathwayEvaluatorContent.results.confidenceLabel}</p>
                  <p className={styles.value}>{recommendation.confidence}%</p>
                </article>
              </div>

              <div className={styles.block}>
                <p className={styles.label}>{pathwayEvaluatorContent.results.weeklyPlanLabel}</p>
                <ul className={styles.list}>
                  <li>
                    {pathwayEvaluatorContent.results.weeklyStatTotalLabel}: {recommendedTrack.weeklyHours.total}
                  </li>
                  <li>
                    {pathwayEvaluatorContent.results.weeklyStatOnCourtLabel}: {recommendedTrack.weeklyHours.onCourt}
                  </li>
                  <li>
                    {pathwayEvaluatorContent.results.weeklyStatFitnessLabel}: {recommendedTrack.weeklyHours.fitness}
                  </li>
                  <li>
                    {pathwayEvaluatorContent.results.weeklyStatMentalLabel}: {recommendedTrack.weeklyHours.mental}
                  </li>
                </ul>
              </div>

              <div className={styles.block}>
                <p className={styles.label}>{pathwayEvaluatorContent.results.tournamentGuidanceLabel}</p>
                <p className={styles.value}>{recommendedTrack.tournaments.frequency}</p>
              </div>

              <div className={styles.block}>
                <p className={styles.label}>{pathwayEvaluatorContent.results.utrMilestonesLabel}</p>
                <div className={styles.tableWrap}>
                  <table className={styles.table}>
                    <thead>
                      <tr>
                        <th>{pathwayEvaluatorContent.results.tableAgeLabel}</th>
                        <th>{pathwayEvaluatorContent.results.tableMaleLabel}</th>
                        <th>{pathwayEvaluatorContent.results.tableFemaleLabel}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recommendedTrack.utrTargets.map((row) => (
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
                <div className={styles.block}>
                  <div className={styles.optionsGrid}>
                    <article className={styles.optionCard}>
                      <p className={styles.optionTitle}>{pathwayEvaluatorContent.results.fullTimePrimaryLabel}</p>
                      <h4 className={styles.optionHeading}>{recommendedNode.title}</h4>
                      <p className={styles.optionText}>{recommendedNode.description}</p>
                    </article>

                    <article className={styles.optionCard}>
                      <p className={styles.optionTitle}>{pathwayEvaluatorContent.results.fullTimeAltLabel}</p>
                      <h4 className={styles.optionHeading}>{alternateNode.title}</h4>
                      <p className={styles.optionText}>{alternateNode.description}</p>
                    </article>
                  </div>

                  <p className={styles.warning}>{pathwayEvaluatorContent.results.fullTimeParagraph}</p>
                </div>
              )}

              {recommendation.payload.borderlineBand && (
                <p className={styles.warning}>{pathwayEvaluatorContent.results.borderlineMessage}</p>
              )}

              {recommendation.payload.computedScores.FIS >= 10 &&
                recommendation.payload.computedScores.FIS <= 12 &&
                (recommendation.payload.inputs.goal === "division-1" || recommendation.payload.inputs.goal === "pro") && (
                  <p className={styles.warning}>{pathwayEvaluatorContent.results.fullTimeBridgeMessage}</p>
                )}

              <div className={styles.columns}>
                <div>
                  <p className={styles.label}>{pathwayEvaluatorContent.results.rationaleLabel}</p>
                  <ul className={styles.list}>
                    {recommendation.rationale.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className={styles.label}>{pathwayEvaluatorContent.results.warningsLabel}</p>
                  <ul className={styles.list}>
                    {recommendation.warnings.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className={styles.block}>
                <p className={styles.label}>{pathwayEvaluatorContent.results.universalConsiderationsLabel}</p>
                <ul className={styles.list}>
                  {universalConsiderations.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              {recommendation.secondaryAction && (
                <a
                  className={styles.secondaryAction}
                  href={recommendation.secondaryAction.href}
                  onClick={(event) => {
                    event.preventDefault();
                    smoothJumpToAnchor(recommendation.secondaryAction.href);
                  }}
                >
                  {recommendation.secondaryAction.label}
                </a>
              )}
            </>
          )}
        </section>
      </div>

      {recommendation && (
        <div className={styles.stickyWrap}>
          <div className={styles.stickyInner}>
            <p className={styles.stickyLabel}>{pathwayEvaluatorContent.results.stickyCtaHint}</p>
            <a
              className={styles.stickyBtn}
              href={recommendation.primaryAction.href}
              onClick={(event) => {
                event.preventDefault();
                smoothJumpToAnchor(recommendation.primaryAction.href);
              }}
            >
              {recommendation.primaryAction.label}
            </a>
          </div>
        </div>
      )}
    </section>
  );
}
