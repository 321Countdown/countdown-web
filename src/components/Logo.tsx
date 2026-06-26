import { memo } from "react";
import { cn } from "@/lib/utils";
import { LOGO_URL } from "@/lib/brand";

type LogoProps = {
  className?: string;
  /** "dark" = ink for light backgrounds, "light" = white for dark backgrounds. */
  tone?: "dark" | "light";
};

function LogoBase({ className, tone = "dark" }: LogoProps) {
  return (
    <span className={cn("inline-flex items-center select-none", className)}>
      <img
        src={LOGO_URL}
        alt="Count Down"
        className={cn(
          "h-12 w-auto object-contain",
          tone === "light" && "brightness-0 invert",
        )}
      />
    </span>
  );
}

export const Logo = memo(LogoBase);
