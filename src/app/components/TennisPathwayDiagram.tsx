import { memo, useEffect, useMemo, useRef, useState } from "react";

type Track = "highschool" | "junior";
type NodeId =
  | "foundations"
  | "prep"
  | "highschool"
  | "junior"
  | "afterschool"
  | "fulltime";

interface PathwayNode {
  id: NodeId;
  label: string;
  ages: string;
  x: number;
  y: number;
  trackHint?: Track;
  labelOffsetY?: number;
}

interface PathwayConnection {
  id: string;
  path: string;
  tracks: Track[];
}

const nodes: PathwayNode[] = [
  { id: "foundations", label: "Tier 1 Foundations", ages: "Ages 8 & Under", x: 10, y: 50 },
  { id: "prep", label: "Tier 1 Academy Prep", ages: "Ages 10 & Under", x: 30, y: 50 },
  { id: "highschool", label: "Tier 1 High School Training", ages: "Ages 12+", x: 48, y: 28, trackHint: "highschool" },
  { id: "junior", label: "Tier 1 Junior Academy", ages: "Ages 12 & Under", x: 48, y: 72, trackHint: "junior", labelOffsetY: 2 },
  { id: "afterschool", label: "Tier 1 After School Academy", ages: "Ages 12+", x: 68, y: 50 },
  { id: "fulltime", label: "Tier 1 Full-Time Academy", ages: "Ages 11+", x: 86, y: 50 },
];

const connections: PathwayConnection[] = [
  { id: "f-prep", path: "M 10 50 L 30 50", tracks: ["highschool", "junior"] },
  { id: "prep-high", path: "M 30 50 Q 39 50 48 29", tracks: ["highschool"] },
  { id: "prep-junior", path: "M 30 50 Q 39 50 48 71", tracks: ["junior"] },
  { id: "high-after", path: "M 48 29 Q 58 31 68 50", tracks: ["highschool"] },
  { id: "junior-after", path: "M 48 71 Q 58 69 68 50", tracks: ["junior"] },
  { id: "after-full", path: "M 68 50 L 86 50", tracks: ["highschool", "junior"] },
];

const tracks: Record<Track, { label: string; nodes: NodeId[]; steps: string[] }> = {
  highschool: {
    label: "High School Route",
    nodes: ["foundations", "prep", "highschool", "afterschool", "fulltime"],
    steps: [
      "Tier 1 Foundations (Ages 8 & Under)",
      "Tier 1 Academy Prep (Ages 10 & Under)",
      "Tier 1 High School Training (Ages 12+)",
      "Tier 1 After School Academy (Ages 12+)",
      "FULL-TIME ACADEMY (Ages 11+)",
    ],
  },
  junior: {
    label: "Competitive Route",
    nodes: ["foundations", "prep", "junior", "afterschool", "fulltime"],
    steps: [
      "Tier 1 Foundations (Ages 8 & Under)",
      "Tier 1 Academy Prep (Ages 10 & Under)",
      "Tier 1 Junior Academy (Ages 12 & Under)",
      "Tier 1 After School Academy (Ages 12+)",
      "FULL-TIME ACADEMY (Ages 11+)",
    ],
  },
};

function TennisBall({ active, size = 48 }: { active: boolean; size?: number }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={`transition-all duration-300 ${active ? "scale-105 drop-shadow-[0_0_18px_rgba(59,130,246,0.45)]" : "opacity-80"}`}
      style={{ width: `${size}px`, height: `${size}px` }}
      aria-hidden
    >
      <circle cx="50" cy="50" r="45" fill="#f8fafc" />
      <path d="M16 18 C44 27 44 73 16 82" fill="none" stroke="#0f172a" strokeWidth="6" />
      <path d="M84 18 C56 27 56 73 84 82" fill="none" stroke="#0f172a" strokeWidth="6" />
    </svg>
  );
}

export const TennisPathwayDiagram = memo(function TennisPathwayDiagram() {
  const [activeTrack, setActiveTrack] = useState<Track>("highschool");
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(1100);

  const isNodeActive = (nodeId: NodeId) => tracks[activeTrack].nodes.includes(nodeId);
  const isConnectionActive = (connection: PathwayConnection) => connection.tracks.includes(activeTrack);

  useEffect(() => {
    if (!containerRef.current || typeof ResizeObserver === "undefined") return;

    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      setContainerWidth(entry.contentRect.width);
    });

    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  const baseWidth = 1100;
  const baseHeight = 390;
  const scale = useMemo(
    () => Math.max(0.74, Math.min(1, containerWidth / baseWidth)),
    [containerWidth],
  );
  const scaledWidth = baseWidth * scale;
  const scaledHeight = baseHeight * scale;
  const nodeWidth = 168;
  const ballSize = 48;
  const titleSize = 14.5;
  const ageSize = 8.8;
  const titleMinHeight = 44;
  const labelTopPadding = ballSize * 0.78 + 6;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-3">
        {(Object.keys(tracks) as Track[]).map((trackKey) => (
          <button
            key={trackKey}
            type="button"
            onClick={() => setActiveTrack(trackKey)}
            className={`px-4 py-2 border text-[11px] tracking-[0.3em] uppercase transition-colors duration-300 ${
              activeTrack === trackKey
                ? "border-t1-green-bright text-t1-text-primary bg-t1-slate-light/40"
                : "border-t1-border text-t1-text-secondary hover:text-t1-text-primary hover:border-t1-green-bright/60"
            }`}
            style={{ fontWeight: 500 }}
          >
            {tracks[trackKey].label}
          </button>
        ))}
      </div>

      <div
        ref={containerRef}
        className={`hidden lg:block border border-t1-border bg-gradient-to-br from-t1-slate/70 to-t1-charcoal/70 ${containerWidth < 1200 ? "p-5" : "p-8"}`}
      >
        <div className="relative mx-auto" style={{ width: `${scaledWidth}px`, height: `${scaledHeight}px` }}>
          <div
            className="relative"
            style={{
              width: `${baseWidth}px`,
              height: `${baseHeight}px`,
              transform: `scale(${scale})`,
              transformOrigin: "top left",
            }}
          >
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full"
              aria-hidden
            >
              {connections.map((connection) => {
                const activeConnection = isConnectionActive(connection);
                return (
                  <g key={connection.id}>
                    <path
                      d={connection.path}
                      fill="none"
                      stroke="rgba(122,127,136,0.42)"
                      strokeWidth={1.1}
                      strokeDasharray="2.8 2.8"
                      className="transition-all duration-300"
                    />
                    {activeConnection && (
                      <>
                        <path
                          d={connection.path}
                          fill="none"
                          stroke="#3B82F6"
                          strokeWidth={2.2}
                          strokeLinecap="round"
                          className="transition-all duration-300"
                        />
                        <path
                          d={connection.path}
                          fill="none"
                          stroke="rgba(147,197,253,0.95)"
                          strokeWidth={1.15}
                          strokeLinecap="round"
                          strokeDasharray="12 16"
                          className="pathway-flow"
                        />
                      </>
                    )}
                  </g>
                );
              })}
            </svg>

            {nodes.map((node) => {
              const active = isNodeActive(node.id);
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => {
                    if (node.trackHint) setActiveTrack(node.trackHint);
                  }}
                  onMouseEnter={() => {
                    if (node.trackHint) setActiveTrack(node.trackHint);
                  }}
                  className="absolute -translate-x-1/2 text-center"
                  style={{
                    left: `${node.x}%`,
                    top: `${node.y}%`,
                    width: `${nodeWidth}px`,
                    transform: `translateX(-50%) translateY(${node.labelOffsetY ?? 0}px)`,
                  }}
                >
                  <div className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <TennisBall active={active} size={ballSize} />
                  </div>
                  <div style={{ paddingTop: `${labelTopPadding}px` }}>
                    <div
                      className={`rounded-md border backdrop-blur-[2px] ${
                        active
                          ? "bg-t1-charcoal/88 border-t1-green-bright/55"
                          : "bg-t1-charcoal/82 border-t1-border"
                      } px-3 py-2`}
                    >
                      <div
                        className={`font-[Oswald] tracking-[0.01em] ${
                          active ? "text-t1-text-primary" : "text-t1-text-secondary"
                        }`}
                        style={{
                          fontWeight: 600,
                          lineHeight: 1.12,
                          textWrap: "balance",
                          fontSize: `${titleSize}px`,
                          minHeight: `${titleMinHeight}px`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        {node.label}
                      </div>
                      <div
                        className={`font-[Inter] tracking-[0.16em] uppercase mt-1 ${
                          active ? "text-t1-green-bright" : "text-t1-text-muted"
                        }`}
                        style={{ fontWeight: 500, fontSize: `${ageSize}px` }}
                      >
                        {node.ages}
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
        <style>{`
          .pathway-flow {
            animation: pathwayFlow 4.2s linear infinite;
          }
          @keyframes pathwayFlow {
            from {
              stroke-dashoffset: 0;
            }
            to {
              stroke-dashoffset: -56;
            }
          }
        `}</style>
      </div>

      <div className="lg:hidden border border-t1-border bg-t1-slate/80 p-5">
        <div className="space-y-3">
          {tracks[activeTrack].steps.map((step, index) => (
            <div key={step}>
              <div className="flex items-center gap-3">
                <TennisBall active={true} size={28} />
                <span
                  className={`font-[Inter] text-[12px] ${index === tracks[activeTrack].steps.length - 1 ? "text-t1-text-primary" : "text-t1-text-secondary"}`}
                  style={{ fontWeight: index === tracks[activeTrack].steps.length - 1 ? 600 : 300, lineHeight: 1.5 }}
                >
                  {step}
                </span>
              </div>
              {index < tracks[activeTrack].steps.length - 1 && (
                <div className="pl-6 py-1 text-t1-green-bright text-lg leading-none">|</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
});

TennisPathwayDiagram.displayName = "TennisPathwayDiagram";
