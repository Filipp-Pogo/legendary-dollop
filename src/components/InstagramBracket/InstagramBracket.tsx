import { useEffect, useState } from "react";
import {
  getInstagramBracketData,
  instagramBracketConfig,
  type BracketConfigSource,
  type InstagramBracketConfig,
} from "../../lib/instagramBracketData";
import styles from "../../styles/instagramBracket.module.css";
import { BracketSide } from "./BracketSide";

export function InstagramBracket() {
  const [config, setConfig] = useState<InstagramBracketConfig>(instagramBracketConfig);
  const [source, setSource] = useState<BracketConfigSource>("curated");

  useEffect(() => {
    let active = true;

    void getInstagramBracketData().then((result) => {
      if (!active) {
        return;
      }

      setConfig(result.config);
      setSource(result.source);
    });

    return () => {
      active = false;
    };
  }, []);

  return (
    <section className={styles.IGBracket__page}>
      <div className={styles.IGBracket__container}>
        <p className={styles.IGBracket__kicker}>Live On Instagram</p>
        <h1 className={styles.IGBracket__title}>Instagram Bracket</h1>
        <p className={styles.IGBracket__subtitle}>
          Side by side social highlights for Tennis and Golf. Curated by default, with optional live mode when Instagram credentials are available.
        </p>

        <div className={styles.IGBracket__grid}>
          <div className={styles.IGBracket__divider} aria-hidden="true" />
          <span className={styles.IGBracket__vsBadge} aria-hidden="true">
            VS
          </span>

          <BracketSide
            label="Tennis Instagram"
            handle={config.left.handle}
            profileUrl={config.left.profileUrl}
            slides={config.left.slides}
          />

          <BracketSide
            label="Golf Instagram"
            handle={config.right.handle}
            profileUrl={config.right.profileUrl}
            slides={config.right.slides}
          />
        </div>

        <p className={styles.IGBracket__sourceNote}>
          Data source: {source === "live" ? "Live feed" : "Curated fallback"}
        </p>
      </div>
    </section>
  );
}
