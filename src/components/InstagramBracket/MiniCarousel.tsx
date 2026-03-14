import { useEffect, useRef, useState, type KeyboardEvent, type TouchEvent } from "react";
import type { MediaItem } from "../../lib/instagramBracketData";
import styles from "../../styles/instagramBracket.module.css";
import { ImageWithFallback } from "../../app/components/figma/ImageWithFallback";

type MiniCarouselProps = {
  items: MediaItem[];
  sideLabel: string;
  slideId: string;
  onItemChange?: (index: number) => void;
};

export function MiniCarousel({ items, sideLabel, slideId, onItemChange }: MiniCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    setActiveIndex(0);
  }, [slideId]);

  useEffect(() => {
    onItemChange?.(activeIndex);
  }, [activeIndex, onItemChange]);

  const goToPrevious = () => {
    setActiveIndex((current) => (current === 0 ? items.length - 1 : current - 1));
  };

  const goToNext = () => {
    setActiveIndex((current) => (current === items.length - 1 ? 0 : current + 1));
  };

  const onTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const onTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) {
      return;
    }

    const touchEndX = event.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = touchStartX.current - touchEndX;
    touchStartX.current = null;

    if (Math.abs(delta) < 40) {
      return;
    }

    if (delta > 0) {
      goToNext();
    } else {
      goToPrevious();
    }
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goToNext();
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goToPrevious();
    }
  };

  return (
    <div className={styles.IGBracket__miniShell}>
      <div
        className={styles.IGBracket__mediaViewport}
        tabIndex={0}
        onKeyDown={onKeyDown}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        aria-label={`${sideLabel} media carousel`}
      >
        <div
          className={styles.IGBracket__mediaTrack}
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {items.map((item, index) => {
            const key = `${slideId}-${index}`;

            if (item.type === "link") {
              return (
                <div key={key} className={styles.IGBracket__mediaFrame}>
                  <div className={styles.IGBracket__mediaFallback}>
                    <span className={styles.IGBracket__mediaFallbackTitle}>Instagram Link</span>
                    <a
                      href={item.href || item.src}
                      target="_blank"
                      rel="noreferrer"
                      className={styles.IGBracket__mediaFallbackLink}
                      aria-label={`Open Instagram post for ${sideLabel} (opens in new tab)`}
                    >
                      Open Post
                    </a>
                  </div>
                </div>
              );
            }

            const image = (
              <ImageWithFallback
                src={item.src}
                alt={item.alt || `${sideLabel} media ${index + 1}`}
                loading="lazy"
                className={styles.IGBracket__mediaImage}
              />
            );

            return (
              <div key={key} className={styles.IGBracket__mediaFrame}>
                {item.href ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className={styles.IGBracket__mediaAnchor}
                    aria-label={`Open ${sideLabel} post ${index + 1} in Instagram (opens in new tab)`}
                  >
                    {image}
                  </a>
                ) : (
                  image
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className={styles.IGBracket__miniControls}>
        <button
          type="button"
          onClick={goToPrevious}
          className={styles.IGBracket__miniControlBtn}
          aria-label={`Previous media on ${sideLabel}`}
        >
          Prev
        </button>

        <div className={styles.IGBracket__miniDots} aria-hidden="true">
          {items.map((_, index) => (
            <span
              key={`${slideId}-dot-${index}`}
              className={`${styles.IGBracket__miniDot} ${
                index === activeIndex ? styles.IGBracket__miniDotActive : ""
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={goToNext}
          className={styles.IGBracket__miniControlBtn}
          aria-label={`Next media on ${sideLabel}`}
        >
          Next
        </button>
      </div>
    </div>
  );
}
