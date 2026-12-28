import type { CSSProperties } from "react";

// The logos of the companies I worked for, shown before their names, in public/logos/, drawn in the text's color: each file
// is only a mask (its alpha), and the span paints `currentColor` through it. Sizes are in em, so a
// logo follows the text around it; each sits on the baseline at about the height of a capital.

const LOGOS = {
  endless: { src: "/logos/endless.svg", width: 0.8, height: 0.8, drop: 0.06 },
  brio: { src: "/logos/brio.svg", width: 0.92, height: 0.7, drop: 0 },
  menta: { src: "/logos/menta.png", width: 1.05, height: 0.55, drop: 0 },
} as const;

export type Company = keyof typeof LOGOS;

/** A company's logo, before its name. Decorative: the name next to it says the same. */
export function CompanyLogo({ company }: { company: Company }) {
  const logo = LOGOS[company];
  const style: CSSProperties = {
    width: `${logo.width}em`,
    height: `${logo.height}em`,
    verticalAlign: `-${logo.drop}em`,
    maskImage: `url(${logo.src})`,
  };
  return (
    <span
      aria-hidden="true"
      style={style}
      className="me-[0.3em] inline-block bg-current mask-contain mask-center mask-no-repeat print:[print-color-adjust:exact]"
    />
  );
}
