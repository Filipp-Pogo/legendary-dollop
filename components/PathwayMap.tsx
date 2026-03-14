"use client";

import { PathwayLine, PathwayNode } from "../types/pathway";
import styles from "../styles/pathway.module.css";

interface PathwayMapProps {
  title: string;
  subtitle: string;
  openDetailsPrefix: string;
  nodes: PathwayNode[];
  lines: PathwayLine[];
  selectedNodeId?: string;
  recommendedNodeId?: string;
  onSelectNode: (nodeId: string) => void;
}

function toLines(value: string, maxChars = 18): string[] {
  const words = value.split(" ");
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

export function PathwayMap({
  title,
  subtitle,
  openDetailsPrefix,
  nodes,
  lines,
  selectedNodeId,
  recommendedNodeId,
  onSelectNode,
}: PathwayMapProps) {
  const stations = nodes.filter((node) => node.kind !== "chip");
  const chips = nodes.filter((node) => node.kind === "chip");

  return (
    <section className={styles.mapCard} aria-label={title}>
      <header className={styles.mapHeader}>
        <h2>{title}</h2>
        <p>{subtitle}</p>
      </header>

      <div className={styles.mapFrame}>
        <svg viewBox="0 0 100 100" className={styles.mapSvg} role="img" aria-label={title}>
          {lines.map((line) => (
            <path
              key={line.id}
              d={line.path}
              className={`${styles.mapLine} ${line.tone === "elevated" ? styles.mapLineElevated : ""}`}
            />
          ))}

          {stations.map((station) => {
            const isSelected = selectedNodeId === station.id;
            const isRecommended = recommendedNodeId === station.id;
            return (
              <g
                key={station.id}
                role="button"
                tabIndex={0}
                aria-label={`${openDetailsPrefix} ${station.title}`}
                className={`${styles.stationGroup} ${isSelected ? styles.stationSelected : ""} ${
                  isRecommended ? styles.stationRecommended : ""
                }`}
                onClick={() => onSelectNode(station.id)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    onSelectNode(station.id);
                  }
                }}
              >
                <circle cx={station.x} cy={station.y} r={isRecommended ? 3.1 : 2.5} className={styles.stationCircle} />
                <circle cx={station.x} cy={station.y} r={isSelected ? 1.35 : 1} className={styles.stationCore} />
                {station.badge && (
                  <g transform={`translate(${station.x}, ${station.y - 6.3})`}>
                    <rect x={-8} y={-2} width={16} height={4} rx={2} className={styles.badgeRect} />
                    <text x={0} y={0.7} textAnchor="middle" className={styles.badgeText}>
                      {station.badge}
                    </text>
                  </g>
                )}
                <text x={station.x} y={station.y + 5.8} textAnchor="middle" className={styles.stationLabel}>
                  {toLines(station.title).map((line, lineIndex) => (
                    <tspan key={`${line}-${lineIndex}`} x={station.x} dy={lineIndex === 0 ? 0 : 2.7}>
                      {line}
                    </tspan>
                  ))}
                </text>
              </g>
            );
          })}

          {chips.map((chip) => {
            const isSelected = selectedNodeId === chip.id;
            return (
              <g
                key={chip.id}
                role="button"
                tabIndex={0}
                aria-label={`${openDetailsPrefix} ${chip.title}`}
                className={`${styles.chipGroup} ${isSelected ? styles.chipSelected : ""}`}
                onClick={() => onSelectNode(chip.id)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    onSelectNode(chip.id);
                  }
                }}
              >
                <rect x={chip.x - 8.8} y={chip.y - 2.9} width={17.6} height={5.8} rx={2.9} className={styles.chipRect} />
                <text x={chip.x} y={chip.y + 0.6} textAnchor="middle" className={styles.chipText}>
                  {chip.title}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </section>
  );
}
