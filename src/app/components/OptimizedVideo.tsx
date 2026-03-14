import { useEffect, useMemo, useRef, useState } from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { subscribeMediaQuery } from "../lib/mediaQuery";

interface ConnectionLike {
  saveData?: boolean;
  effectiveType?: string;
  addEventListener?: (type: "change", listener: () => void) => void;
  removeEventListener?: (type: "change", listener: () => void) => void;
}

interface OptimizedVideoProps {
  src: string;
  poster?: string;
  imageAlt?: string;
  containerClassName?: string;
  imageClassName?: string;
  videoClassName?: string;
  autoPlay?: boolean;
  loop?: boolean;
  muted?: boolean;
  playsInline?: boolean;
  eagerLoad?: boolean;
  tapToPlayOnMobile?: boolean;
  playOnlyWhenInView?: boolean;
  tapPrompt?: string;
  showPosterFallback?: boolean;
  deferSourceMs?: number;
  revealVideoDelayMs?: number;
}

export function OptimizedVideo({
  src,
  poster,
  imageAlt = "",
  containerClassName,
  imageClassName,
  videoClassName,
  autoPlay = true,
  loop = true,
  muted = true,
  playsInline = true,
  eagerLoad = false,
  tapToPlayOnMobile = false,
  playOnlyWhenInView = true,
  tapPrompt = "Play motion",
  showPosterFallback = true,
  deferSourceMs = 0,
  revealVideoDelayMs = 0,
}: OptimizedVideoProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const deferTimerRef = useRef<number | null>(null);
  const revealTimerRef = useRef<number | null>(null);

  const [inView, setInView] = useState(eagerLoad || !playOnlyWhenInView);
  const [sourceAttached, setSourceAttached] = useState(
    eagerLoad && deferSourceMs === 0,
  );
  const [isMobile, setIsMobile] = useState(false);
  const [viewportReady, setViewportReady] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [saveData, setSaveData] = useState(false);
  const [mobilePlaybackEnabled, setMobilePlaybackEnabled] = useState(!tapToPlayOnMobile);
  const [videoReady, setVideoReady] = useState(false);
  const [videoVisible, setVideoVisible] = useState(false);

  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 767px)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & { connection?: ConnectionLike }).connection;

    const updateFlags = () => {
      setIsMobile(mobileQuery.matches);
      setReduceMotion(motionQuery.matches);

      const lowNetwork =
        connection?.effectiveType === "slow-2g" ||
        connection?.effectiveType === "2g";
      setSaveData(Boolean(connection?.saveData || lowNetwork));
    };

    updateFlags();
    setViewportReady(true);

    const unsubscribeMobile = subscribeMediaQuery(mobileQuery, updateFlags);
    const unsubscribeMotion = subscribeMediaQuery(motionQuery, updateFlags);
    connection?.addEventListener?.("change", updateFlags);

    return () => {
      unsubscribeMobile();
      unsubscribeMotion();
      connection?.removeEventListener?.("change", updateFlags);
    };
  }, []);

  useEffect(() => {
    if (!tapToPlayOnMobile) {
      setMobilePlaybackEnabled(true);
      return;
    }

    if (!isMobile) {
      setMobilePlaybackEnabled(true);
    }
  }, [tapToPlayOnMobile, isMobile]);

  const shouldUseStaticPoster = useMemo(
    () => reduceMotion || saveData,
    [reduceMotion, saveData],
  );

  const requiresTap = tapToPlayOnMobile && (isMobile || !viewportReady);
  const canLoadVideo = !shouldUseStaticPoster && (!requiresTap || mobilePlaybackEnabled);
  const shouldRenderPosterFallback =
    showPosterFallback && (!canLoadVideo || !sourceAttached || !videoReady || !videoVisible);

  const attachSource = () => {
    if (sourceAttached) return;

    if (deferSourceMs > 0) {
      if (deferTimerRef.current !== null) {
        window.clearTimeout(deferTimerRef.current);
      }
      deferTimerRef.current = window.setTimeout(() => {
        setSourceAttached(true);
      }, deferSourceMs);
      return;
    }

    setSourceAttached(true);
  };

  useEffect(() => {
    return () => {
      if (deferTimerRef.current !== null) {
        window.clearTimeout(deferTimerRef.current);
      }
      if (revealTimerRef.current !== null) {
        window.clearTimeout(revealTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!canLoadVideo || !containerRef.current) {
      setInView(false);
      return;
    }

    if (!playOnlyWhenInView || eagerLoad) {
      setInView(true);
      attachSource();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;

        const visible = entry.isIntersecting;
        setInView(visible);

        if (visible) {
          attachSource();
        }
      },
      {
        rootMargin: "240px 0px",
        threshold: 0.08,
      },
    );

    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [canLoadVideo, eagerLoad, playOnlyWhenInView, sourceAttached, deferSourceMs]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !canLoadVideo || !sourceAttached) {
      return;
    }

    setVideoReady(false);
    setVideoVisible(false);

    if (autoPlay && inView) {
      const playAttempt = video.play();
      playAttempt?.catch(() => {
        // Ignore autoplay interruptions; user can still start video manually.
      });
      return;
    }

    if (playOnlyWhenInView && !inView) {
      video.pause();
    }
  }, [autoPlay, canLoadVideo, inView, playOnlyWhenInView, sourceAttached]);

  return (
    <div ref={containerRef} className={containerClassName}>
      {shouldRenderPosterFallback && poster && (
        <ImageWithFallback
          src={poster}
          alt={imageAlt}
          className={imageClassName}
          loading={eagerLoad ? "eager" : "lazy"}
          fetchPriority={eagerLoad ? "high" : "auto"}
        />
      )}

      {canLoadVideo && sourceAttached && (
        <video
          ref={videoRef}
          autoPlay={autoPlay}
          muted={muted}
          loop={loop}
          playsInline={playsInline}
          preload={inView ? "metadata" : "none"}
          poster={poster || undefined}
          aria-hidden={imageAlt === ""}
          onLoadedData={() => {
            setVideoReady(true);
            if (revealTimerRef.current !== null) {
              window.clearTimeout(revealTimerRef.current);
            }
            if (revealVideoDelayMs > 0) {
              revealTimerRef.current = window.setTimeout(() => {
                setVideoVisible(true);
              }, revealVideoDelayMs);
            } else {
              setVideoVisible(true);
            }
          }}
          className={`${videoClassName ?? ""} ${videoVisible ? "" : "opacity-0"}`}
        >
          <source src={src} type="video/mp4" />
        </video>
      )}

      {isMobile && requiresTap && !mobilePlaybackEnabled && !shouldUseStaticPoster && (
        <button
          type="button"
          onClick={() => {
            setMobilePlaybackEnabled(true);
            setSourceAttached(true);
            setInView(true);
          }}
          className="absolute right-3 bottom-3 z-10 border border-t1-border bg-t1-charcoal/80 px-3 py-2 font-[Inter] text-[10px] tracking-[0.22em] uppercase text-t1-text-primary backdrop-blur-sm"
          aria-label="Enable hero motion video"
        >
          {tapPrompt}
        </button>
      )}
    </div>
  );
}
