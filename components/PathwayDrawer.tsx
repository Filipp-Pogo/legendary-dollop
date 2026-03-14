"use client";

import { PathwayNode } from "../types/pathway";
import styles from "../styles/pathway.module.css";

interface PathwayDrawerProps {
  node: PathwayNode | null;
  isOpen: boolean;
  onClose: () => void;
  labels: {
    closeLabel: string;
    closeAriaLabel: string;
    whoForLabel: string;
    entryLabel: string;
    advanceLabel: string;
    weeklyLabel: string;
  };
}

function NodeDetails({
  node,
  labels,
}: {
  node: PathwayNode;
  labels: PathwayDrawerProps["labels"];
}) {
  return (
    <div className={styles.drawerBody}>
      <p className={styles.drawerLevel}>{node.level}</p>
      <h3 className={styles.drawerTitle}>{node.title}</h3>
      <p className={styles.drawerDescription}>{node.description}</p>

      <div className={styles.drawerSection}>
        <h4>{labels.whoForLabel}</h4>
        <ul>{node.forWho.map((item) => <li key={item}>{item}</li>)}</ul>
      </div>

      <div className={styles.drawerSection}>
        <h4>{labels.entryLabel}</h4>
        <ul>{node.entryStandards.map((item) => <li key={item}>{item}</li>)}</ul>
      </div>

      <div className={styles.drawerSection}>
        <h4>{labels.advanceLabel}</h4>
        <ul>{node.advanceStandards.map((item) => <li key={item}>{item}</li>)}</ul>
      </div>

      <div className={styles.drawerSection}>
        <h4>{labels.weeklyLabel}</h4>
        <ul>{node.weeklyStructure.map((item) => <li key={item}>{item}</li>)}</ul>
      </div>
    </div>
  );
}

export function PathwayDrawer({ node, isOpen, onClose, labels }: PathwayDrawerProps) {
  if (!node) return null;

  return (
    <>
      <aside
        className={`${styles.drawerDesktop} ${isOpen ? styles.drawerDesktopOpen : ""}`}
        aria-live="polite"
      >
        <div className={styles.drawerHeader}>
          <button
            type="button"
            onClick={onClose}
            className={styles.closeButton}
            aria-label={labels.closeAriaLabel}
          >
            {labels.closeLabel}
          </button>
        </div>
        <NodeDetails node={node} labels={labels} />
      </aside>

      <div
        className={`${styles.mobileOverlay} ${isOpen ? styles.mobileOverlayOpen : ""}`}
        onClick={onClose}
        aria-hidden={!isOpen}
      />
      <section
        role="dialog"
        aria-modal="true"
        aria-label={`${node.title} details`}
        className={`${styles.drawerMobile} ${isOpen ? styles.drawerMobileOpen : ""}`}
      >
        <div className={styles.drawerMobileHandle} />
        <div className={styles.drawerHeader}>
          <button
            type="button"
            onClick={onClose}
            className={styles.closeButton}
            aria-label={labels.closeAriaLabel}
          >
            {labels.closeLabel}
          </button>
        </div>
        <NodeDetails node={node} labels={labels} />
      </section>
    </>
  );
}
