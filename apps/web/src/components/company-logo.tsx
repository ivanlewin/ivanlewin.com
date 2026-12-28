import type { ReactNode } from "react";

// The logos of the companies I worked for, shown before their names, drawn in the text's color.
// Sizes are in em, so a logo follows the text around it; each sits on the baseline at about the
// height of a capital. The vector logos are inline SVG: a CSS mask of an SVG file is blurry and cut
// on iOS Safari. Menta has only a bitmap (public/logos/menta.png), so its alpha is a mask that the
// span paints `currentColor` through.

type Logo = { width: number; height: number; drop: number } & (
  | { viewBox: string; shape: ReactNode }
  | { mask: string }
);

const LOGOS = {
  endless: {
    width: 0.8,
    height: 0.8,
    drop: 0.06,
    viewBox: "18.1 16.9 289.19 290.21",
    // One path: the outline, then the two faces (holes), then the dot on the top face.
    shape: (
      <path
        fillRule="evenodd"
        d="M155.443 18.7007C173.691 23.8821 264.479 54.0696 265.605 54.9708C275.292 57.8994 284.754 67.8117 287.457 78.8504L306.606 171.441C307.958 177.748 307.282 183.606 304.804 190.589C303.903 193.067 302.326 195.771 300.749 198.024L234.291 289.262C225.055 301.652 210.637 307.735 194.191 307.059C189.235 307.059 184.729 305.707 179.323 303.905L40.5502 257.497C32.8907 255.019 26.8082 250.289 22.7531 243.981C18.6981 238.123 17.1211 229.563 18.6981 221.678L33.7918 132.918C35.3688 123.906 38.748 116.247 44.38 108.813L103.854 34.4703C107.233 29.9647 110.838 27.7119 114.217 25.2338C122.327 19.8271 132.239 16.8984 143.954 16.8984C148.459 16.8984 151.839 17.5743 155.443 18.7007ZM291.06 172.108L281.598 120.745C281.148 117.591 278.67 117.14 276.867 119.618L226.855 187.653C221.223 195.087 217.619 199.818 218.069 207.477L223.927 270.105C224.603 273.259 227.306 273.935 228.883 271.232L231.811 266.951L288.357 189.68C291.511 185.175 292.862 179.317 291.06 172.108ZM143.952 30.8578C135.842 31.0831 123.902 32.8853 114.891 42.7976L59.4723 111.508C54.9667 116.915 53.1645 122.772 53.3898 128.404C53.615 138.542 59.0218 146.426 69.8352 150.031L163.326 182.922C169.409 185.4 173.464 186.076 180.222 186.076C191.937 186.076 204.102 180.669 211.536 173.911C215.141 170.531 239.696 137.19 262.675 107.904L267.406 101.37C270.334 97.3154 271.911 93.0351 271.911 87.8536C271.911 79.293 266.73 73.4357 260.647 68.9301C256.592 66.452 250.96 64.8751 250.284 64.4245L157.469 33.3359C151.837 31.3084 148.458 30.6325 143.952 30.8578ZM162.428 64.6562C189.461 64.6562 211.313 82.4534 211.313 103.179C211.313 124.355 190.588 145.306 160.4 145.532C133.141 145.532 112.641 129.312 111.965 105.882C111.965 81.7775 137.196 65.1068 162.428 64.6562Z"
      />
    ),
  },
  brio: {
    width: 0.92,
    height: 0.7,
    drop: 0,
    viewBox: "0 0 1263.08 961.17",
    shape: (
      <>
        <rect
          x="1575.18"
          y="428.79"
          width="110.29"
          height="213.87"
          transform="translate(284.37 1685.46) rotate(-90)"
        />
        <path
          d="M1137.66,974.91V821.84Q1137.66,656,985.4,656l-175.18-.39v773.74H978.8q4.65-.39,6.6-.39,152.27,0,152.26-165.47V1187q-2.33-78.45-55.54-106Q1135.32,1053.38,1137.66,974.91Zm-109.92,288.56q0,57.49-53.61,57.49h-54V1129.5h40.4q24.08,0,33.79,3.89,33.41,13.21,33.41,53.6Zm0-288.56q0,40.41-33.8,54-9.32,3.49-33.4,3.5h-40.4V764h54q53.61,0,53.61,57.88Z"
          transform="translate(-810.22 -480.59)"
        />
        <path
          d="M1420.28,1110.86q85.07-31.47,85.06-135.95V821.84q0-165.86-152.26-165.86l-165.86-.39v773.74H1308.8V1133.78l3.88-.39,99,295.94h132.84Zm-24.86-135.95q0,23.52-11.45,38a52,52,0,0,1-22.34,16c-5,1.95-10.08,3-33.41,3.5-7.82.15-18.42.23-31.07,0V764h44.67q53.6,0,53.6,57.88Z"
          transform="translate(-810.22 -480.59)"
        />
        <rect x="758.67" y="175" width="121.58" height="773.74" />
        <path
          d="M1909.38,643.55q-163.53,0-163.52,165.86v466.1q0,166.26,163.52,166.25,163.92-.39,163.92-166.25V809.41Q2073.3,643.56,1909.38,643.55Zm54,632q0,57.49-54,57.49-53.6,0-53.6-57.49V809.41q0-57.48,53.21-57.49h.78q53.61.39,53.6,57.49Z"
          transform="translate(-810.22 -480.59)"
        />
      </>
    ),
  },
  menta: { width: 1.05, height: 0.55, drop: 0, mask: "/logos/menta.png" },
} satisfies Record<string, Logo>;

export type Company = keyof typeof LOGOS;

const CLASS = "me-[0.3em] inline-block";

/** A company's logo, before its name. Decorative: the name next to it says the same. */
export function CompanyLogo({ company }: { company: Company }) {
  const logo: Logo = LOGOS[company];
  const size = {
    width: `${logo.width}em`,
    height: `${logo.height}em`,
    verticalAlign: `-${logo.drop}em`,
  };
  if ("mask" in logo) {
    return (
      <span
        aria-hidden="true"
        style={{ ...size, maskImage: `url(${logo.mask})` }}
        className={`${CLASS} bg-current mask-contain mask-center mask-no-repeat print:[print-color-adjust:exact]`}
      />
    );
  }
  return (
    <svg
      aria-hidden="true"
      viewBox={logo.viewBox}
      fill="currentColor"
      style={size}
      className={CLASS}
    >
      {logo.shape}
    </svg>
  );
}
