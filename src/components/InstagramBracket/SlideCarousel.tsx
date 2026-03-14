import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type TouchEvent,
} from "react";
import type { Slide } from "../../lib/instagramBracketData";
import styles from "../../styles/instagramBracket.module.css";
import { MiniCarousel } from "./MiniCarousel";

type SlideCarouselProps = {
  slides: Slide[];
  sideLabel: string;
};

export function SlideCarousel({ slides, sideLabel }: SlideCarouselProps) {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [activeMediaIndex, setActiveMediaIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    setActiveSlideIndex(0);
    setActiveMediaIndex(0);
  }, [slides]);

  useEffect(() => {
    setActiveMediaIndex(0);
  }, [activeSlideIndex]);

  const activeSlide = slides[activeSlideIndex];

  const activeItem = useMemo(() => {
    return activeSlide?.items[activeMediaIndex] || activeSlide?.items[0] || null;
  }, [activeMediaIndex, activeSlide]);

  if (!activeSlide) {
    return (
      <div className={styles.IGBracket__emptyState}>
        <p>No slides are configured for this account.</p>
      </div>
    );
  }

  const goToPreviousSlide = () => {
    setActiveSlideIndex((current) => (current === 0 ? slides.length - 1 : current - 1));
  };

  const goToNextSlide = () => {
    setActiveSlideIndex((current) => (current === slides.length - 1 ? 0 : current + 1));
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
      goToNextSlide();
    } else {
      goToPreviousSlide();
    }
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goToNextSlide();
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goToPreviousSlide();
    }
  };

  const activeLink = activeItem?.href || (activeItem?.type === "link" ? activeItem.src : undefined);

  return (
    <div className={styles.IGBracket__slideCarousel}>
      <div
        className={styles.IGBracket__slideHeader}
        tabIndex={0}
        onKeyDown={onKeyDown}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        aria-label={`${sideLabel} slide navigation`}
      >
        <p className={styles.IGBracket__slideTitle}>{activeSlide.title || "Recent posts"}</p>
        <p className={styles.IGBracket__slideCounter}>
          {activeSlideIndex + 1} of {slides.length}
        </p>
      </div>

      <MiniCarousel
        key={activeSlide.id}
        slideId={activeSlide.id}
        sideLabel={sideLabel}
        items={activeSlide.items}
        onItemChange={setActiveMediaIndex}
      />

      <div className={styles.IGBracket__caption}>
        <p className={styles.IGBracket__captionText}>{activeItem?.alt || activeSlide.title || "Instagram media"}</p>
        {activeLink ? (
          <a
            href={activeLink}
            target="_blank"
            rel="noreferrer"
            className={styles.IGBracket__captionLink}
            aria-label={`Open ${sideLabel} post in Instagram (opens in new tab)`}
          >
            Open post
          </a>
        ) : null}
      </div>

      <div className={styles.IGBracket__controls}>
        <button
          type="button"
          onClick={goToPreviousSlide}
          className={styles.IGBracket__controlBtn}
          aria-label={`Previous slide on ${sideLabel}`}
        >
          Previous Slide
        </button>
        <button
          type="button"
          onClick={goToNextSlide}
          className={styles.IGBracket__controlBtn}
          aria-label={`Next slide on ${sideLabel}`}
        >
          Next Slide
        </button>
      </div>
    </div>
  );
}
