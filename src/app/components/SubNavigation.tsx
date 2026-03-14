import { useState, useEffect, useRef } from "react";
import { Link } from "react-router";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface SubNavItem {
  label: string;
  id?: string;
  href?: string;
}

interface SubNavigationProps {
  items: SubNavItem[];
  divisionLabel: string;
  divisionColor?: string;
}

export function SubNavigation({
  items,
  divisionLabel,
  divisionColor = "text-t1-green-bright",
}: SubNavigationProps) {
  const [activeId, setActiveId] = useState<string>("");
  const [isSticky, setIsSticky] = useState(false);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const updateScrollControls = () => {
    const scroller = scrollContainerRef.current;
    if (!scroller) return;
    const maxScroll = scroller.scrollWidth - scroller.clientWidth;
    setCanScrollLeft(scroller.scrollLeft > 8);
    setCanScrollRight(maxScroll - scroller.scrollLeft > 8);
  };

  useEffect(() => {
    const handleScroll = () => {
      if (navRef.current) {
        const rect = navRef.current.getBoundingClientRect();
        setIsSticky(rect.top <= 80);
      }

      // Determine active section
      const scrollIds = items.filter((i) => i.id).map((i) => i.id!);
      let found = "";
      for (const id of scrollIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160) {
            found = id;
          }
        }
      }
      setActiveId(found);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [items]);

  useEffect(() => {
    const scroller = scrollContainerRef.current;
    if (!scroller) return;

    updateScrollControls();
    const onScroll = () => updateScrollControls();
    const onResize = () => updateScrollControls();
    scroller.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    return () => {
      scroller.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [items]);

  const handleClick = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 140;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  const handleHorizontalScroll = (direction: "left" | "right") => {
    const scroller = scrollContainerRef.current;
    if (!scroller) return;
    const amount = Math.max(180, Math.round(scroller.clientWidth * 0.6));
    scroller.scrollBy({
      left: direction === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  return (
    <div
      ref={navRef}
      className={`sticky top-20 z-30 border-b border-t1-border transition-all duration-300 ${
        isSticky
          ? "bg-t1-charcoal/95 backdrop-blur-sm"
          : "bg-t1-slate"
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-16">
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Scroll section menu left"
            onClick={() => handleHorizontalScroll("left")}
            disabled={!canScrollLeft}
            className={`lg:hidden inline-flex h-7 w-7 items-center justify-center border border-t1-border transition-colors duration-200 ${
              canScrollLeft
                ? "text-white/80 hover:text-white hover:border-t1-green-bright"
                : "text-white/30 cursor-not-allowed"
            }`}
          >
            <ChevronLeft size={14} />
          </button>

          <div
            className="flex-1 flex items-center gap-2 sm:gap-6 overflow-x-auto scroll-smooth touch-pan-x [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            ref={scrollContainerRef}
          >
            {/* Division label */}
            <span
              className={`font-[Oswald] text-[10px] tracking-[0.16em] uppercase ${divisionColor} shrink-0 py-3.5 hidden lg:block whitespace-nowrap`}
              style={{ fontWeight: 600 }}
            >
              {divisionLabel}
            </span>

            <div className="hidden lg:block w-[1px] h-6 bg-t1-border shrink-0" />

            {/* Nav items */}
            <div className="flex items-center gap-1">
              {items.map((item) =>
                item.href ? (
                  <Link
                    key={item.label}
                    to={item.href}
                    className="shrink-0 whitespace-nowrap px-3 sm:px-4 py-3.5 font-[Inter] text-[9px] sm:text-[10px] tracking-[0.16em] sm:tracking-[0.2em] uppercase text-t1-green-bright hover:bg-t1-green-muted/30 transition-colors duration-300"
                    style={{ fontWeight: 500 }}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <button
                    key={item.label}
                    onClick={() => item.id && handleClick(item.id)}
                    className={`shrink-0 whitespace-nowrap px-3 sm:px-4 py-3.5 font-[Inter] text-[9px] sm:text-[10px] tracking-[0.16em] sm:tracking-[0.2em] uppercase transition-colors duration-300 ${
                      activeId === item.id
                        ? "text-white border-b-2 border-t1-green-bright"
                        : "text-white/70 hover:text-white"
                    }`}
                    style={{ fontWeight: 400 }}
                  >
                    {item.label}
                  </button>
                )
              )}
            </div>
          </div>

          <button
            type="button"
            aria-label="Scroll section menu right"
            onClick={() => handleHorizontalScroll("right")}
            disabled={!canScrollRight}
            className={`lg:hidden inline-flex h-7 w-7 items-center justify-center border border-t1-border transition-colors duration-200 ${
              canScrollRight
                ? "text-white/80 hover:text-white hover:border-t1-green-bright"
                : "text-white/30 cursor-not-allowed"
            }`}
          >
            <ChevronRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
