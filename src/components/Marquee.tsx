import { Fragment } from "react";

type MarqueeProps = {
  items: string[];
};

export function Marquee({ items }: MarqueeProps) {
  const repeated = Array.from({ length: 4 }, () => items).flat();

  return (
    <div className="overflow-hidden border-y-4 border-cd-ink bg-cd-yellow py-3.5">
      <div className="flex w-max animate-marquee gap-0">
        {[0, 1, 2].map((dup) => (
          <div key={dup} className="flex shrink-0 items-center">
            {repeated.map((item, i) => (
              <Fragment key={`${dup}-${i}`}>
                <span className="whitespace-nowrap px-8 font-display text-lg tracking-wide text-cd-ink">
                  {item}
                </span>
                <span className="text-cd-ink/30">●</span>
              </Fragment>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
