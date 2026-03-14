import type { Slide } from "../../lib/instagramBracketData";
import styles from "../../styles/instagramBracket.module.css";
import { SlideCarousel } from "./SlideCarousel";

type BracketSideProps = {
  label: string;
  handle: string;
  profileUrl: string;
  slides: Slide[];
};

export function BracketSide({ label, handle, profileUrl, slides }: BracketSideProps) {
  return (
    <article className={styles.IGBracket__side} aria-label={`${label} bracket side`}>
      <div className={styles.IGBracket__sideHeader}>
        <div>
          <p className={styles.IGBracket__panelLabel}>{label}</p>
          <h2 className={styles.IGBracket__handle}>@{handle}</h2>
        </div>

        <a
          href={profileUrl}
          target="_blank"
          rel="noreferrer"
          className={styles.IGBracket__openLink}
          aria-label={`Open @${handle} on Instagram (opens in new tab)`}
        >
          Open in Instagram
        </a>
      </div>

      <SlideCarousel sideLabel={label} slides={slides} />
    </article>
  );
}
