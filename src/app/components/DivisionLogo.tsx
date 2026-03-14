import tennisLogo from "../../assets/logos/tennis-logo.png";
import golfLogo from "../../assets/logos/golf-logo.png";
import { ImageWithFallback } from "./figma/ImageWithFallback";

type Division = "tennis" | "golf";

interface DivisionLogoProps {
  division: Division;
  className?: string;
  imageClassName?: string;
}

const logoByDivision = {
  tennis: tennisLogo,
  golf: golfLogo,
} as const;

const altByDivision = {
  tennis: "Tier 1 Tennis logo",
  golf: "Tier 1 Golf logo",
} as const;

export function DivisionLogo({
  division,
  className = "",
  imageClassName = "",
}: DivisionLogoProps) {
  return (
    <div className={`inline-flex items-center justify-center ${className}`}>
      <ImageWithFallback
        src={logoByDivision[division]}
        alt={altByDivision[division]}
        className={`h-7 w-auto object-contain brightness-0 invert opacity-90 ${imageClassName}`}
        width={320}
        height={76}
        loading="eager"
        fetchPriority="high"
      />
    </div>
  );
}
