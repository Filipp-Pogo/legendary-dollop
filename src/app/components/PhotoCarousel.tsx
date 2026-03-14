import { memo } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "./ui/carousel";
import { cn } from "./ui/utils";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export interface PhotoSlide {
  src: string;
  alt: string;
  caption?: string;
}

interface PhotoCarouselProps {
  title?: string;
  subtitle?: string;
  slides: PhotoSlide[];
  className?: string;
  aspectClassName?: string;
  itemClassName?: string;
  prioritizeFirstSlide?: boolean;
}

export const PhotoCarousel = memo(function PhotoCarousel({
  title,
  subtitle,
  slides,
  className,
  aspectClassName = "aspect-[16/10]",
  itemClassName = "basis-[88%] sm:basis-1/2 xl:basis-1/3",
  prioritizeFirstSlide = false,
}: PhotoCarouselProps) {
  return (
    <div className={cn("space-y-6", className)}>
      {(title || subtitle) && (
        <div>
          {title && (
            <h3
              className="font-[Oswald] text-t1-text-primary"
              style={{
                fontSize: "clamp(1.6rem, 2.8vw, 2.5rem)",
                fontWeight: 700,
                lineHeight: 1,
                letterSpacing: "0.06em",
              }}
            >
              {title}
            </h3>
          )}
          {subtitle && (
            <p
              className="font-[Inter] text-[12px] text-t1-text-secondary mt-3 max-w-3xl"
              style={{ fontWeight: 300, lineHeight: 1.7 }}
            >
              {subtitle}
            </p>
          )}
        </div>
      )}

      <Carousel
        opts={{ align: "start", loop: true }}
        className="w-full"
        aria-label={title ?? "Photo carousel"}
      >
        <CarouselContent>
          {slides.map((slide, i) => (
            <CarouselItem key={`${slide.alt}-${i}`} className={itemClassName}>
              <figure className="relative overflow-hidden border border-t1-border bg-[#111418]">
                <ImageWithFallback
                  src={slide.src}
                  alt={slide.alt}
                  className={cn("w-full object-cover", aspectClassName)}
                  loading={prioritizeFirstSlide && i === 0 ? "eager" : "lazy"}
                  fetchPriority={
                    prioritizeFirstSlide && i === 0 ? "high" : "auto"
                  }
                />
                {slide.caption && (
                  <figcaption
                    className="absolute inset-x-0 bottom-0 p-4"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(17,20,24,0.9), rgba(17,20,24,0.2), transparent)",
                    }}
                  >
                    <span
                      className="font-[Inter] text-[10px] tracking-[0.25em] uppercase text-t1-text-primary"
                      style={{ fontWeight: 500 }}
                    >
                      {slide.caption}
                    </span>
                  </figcaption>
                )}
              </figure>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="left-3 top-4 h-8 w-8 translate-y-0 rounded-none border-t1-border bg-[#111418]/85 text-t1-text-primary hover:bg-[#1c2128]" />
        <CarouselNext className="right-3 top-4 h-8 w-8 translate-y-0 rounded-none border-t1-border bg-[#111418]/85 text-t1-text-primary hover:bg-[#1c2128]" />
      </Carousel>
    </div>
  );
});

PhotoCarousel.displayName = "PhotoCarousel";
