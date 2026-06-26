import { memo } from "react";
import { cn } from "@/lib/utils";
import { COUNTY_IMAGE } from "@/lib/brand";

type MascotProps = {
  className?: string;
  animated?: boolean;
};

function MascotBase({ className, animated = false }: MascotProps) {
  return (
    <img
      src={COUNTY_IMAGE}
      alt="County the Count Down mascot"
      className={cn(
        "drop-shadow-xl object-contain",
        animated && "animate-float",
        className,
      )}
    />
  );
}

export const Mascot = memo(MascotBase);
