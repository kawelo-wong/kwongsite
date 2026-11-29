import type { ReactNode } from "react";

// Building blocks for the alpine, editorial look: scenic backdrops that fade
// into the page, giant ghost-grey section titles and rounded photo-style cards.

/** Soft stone panel used for large feature cards. */
export const SAND = "rounded-2xl bg-[#efece6] text-neutral-900";

/** Frosted card for use on a dark section. */
export const CARD = "rounded-2xl bg-white/85 text-neutral-900 shadow-sm backdrop-blur-sm";

/** Shared content width, matching the narrow editorial column. */
export const CONTAINER = "mx-auto w-full max-w-5xl px-5 sm:px-8";

const PALETTES = {
  dusk: {
    sky: ["#a9c4d6", "#dfe3dc", "#efe6d2"],
    far: "#9fb0b3",
    snow: "#f4f3ef",
    mid: "#86a06f",
    near: "#6a8a4f",
    front: "#557a3d",
  },
  forest: {
    sky: ["#b7cdd2", "#dfe6df", "#ecebdc"],
    far: "#9cb1a7",
    snow: "#f2f4ef",
    mid: "#73945d",
    near: "#56773f",
    front: "#43652f",
  },
  clay: {
    sky: ["#d9b496", "#ecd5bd", "#f4e6d3"],
    far: "#b89c8f",
    snow: "#f7ece2",
    mid: "#9a8a5c",
    near: "#7d7444",
    front: "#626236",
  },
} as const;

export type BackdropTone = keyof typeof PALETTES;

/**
 * Illustrated alpine valley. Decorative only.
 * `fade` blends the bottom into the page; `dim` darkens it for white text.
 */
export function Backdrop({
  tone = "dusk",
  fade = true,
  dim = false,
}: {
  tone?: BackdropTone;
  fade?: boolean;
  dim?: boolean;
}) {
  const p = PALETTES[tone];
  const id = `sky-${tone}`;
  return (
    <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden">
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={p.sky[0]} />
            <stop offset="0.55" stopColor={p.sky[1]} />
            <stop offset="1" stopColor={p.sky[2]} />
          </linearGradient>
        </defs>
        <rect width="1440" height="900" fill={`url(#${id})`} />
        {/* Far peaks */}
        <path
          fill={p.far}
          d="M0 470 L120 360 L210 420 L330 250 L430 380 L520 320 L640 190 L760 340 L850 290 L980 170 L1090 330 L1180 280 L1300 210 L1440 360 L1440 900 L0 900Z"
        />
        {/* Snow caps */}
        <path
          fill={p.snow}
          opacity="0.9"
          d="M330 250 L300 292 L322 284 L340 300 L362 282 L372 292Z M640 190 L602 240 L628 230 L650 250 L672 228 L690 244Z M980 170 L944 220 L968 210 L990 232 L1012 212 L1030 226Z M1300 210 L1270 252 L1292 244 L1310 262 L1330 246 L1342 254Z"
        />
        {/* Rolling meadows */}
        <path
          fill={p.mid}
          d="M0 520 C180 440 340 470 520 430 C720 385 860 470 1060 420 C1230 380 1340 410 1440 395 L1440 900 L0 900Z"
        />
        <path
          fill={p.near}
          d="M0 610 C220 540 420 590 640 545 C860 500 1020 580 1240 530 C1330 510 1390 515 1440 520 L1440 900 L0 900Z"
        />
        <path
          fill={p.front}
          d="M0 720 C260 650 520 700 760 660 C1000 620 1200 690 1440 640 L1440 900 L0 900Z"
        />
        {/* Chalets */}
        <g fill="#f6f1e7" opacity="0.85">
          <path d="M300 585 l16 -12 l16 12 v12 h-32Z" />
          <path d="M352 575 l12 -9 l12 9 v9 h-24Z" />
          <path d="M1010 560 l16 -12 l16 12 v12 h-32Z" />
          <path d="M1110 548 l11 -8 l11 8 v9 h-22Z" />
        </g>
        <g fill="#6b4a32" opacity="0.6">
          <path d="M298 586 l18 -14 l18 14 h-4 l-14 -10 l-14 10Z" />
          <path d="M1008 561 l18 -14 l18 14 h-4 l-14 -10 l-14 10Z" />
        </g>
      </svg>
      {dim && (
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/45 to-black/25" />
      )}
      {fade && (
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-b from-transparent via-background/70 to-background" />
      )}
    </div>
  );
}

/** Giant ghost-grey uppercase section title. */
export function BigHeading({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <h2
      id={id}
      className="font-display text-[clamp(2.75rem,9vw,6rem)] font-black uppercase leading-[0.95] tracking-[-0.03em] text-ghost"
    >
      {children}
    </h2>
  );
}

/** Kept for existing pages: now renders the ghost heading. */
export function SectionTab({ id, children }: { id: string; children: ReactNode }) {
  return <BigHeading id={id}>{children}</BigHeading>;
}

/** Contained section with a giant heading above its content. */
export function DarkSection({
  labelledBy,
  children,
}: {
  labelledBy: string;
  tone?: BackdropTone;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={labelledBy} className={`${CONTAINER} py-16 sm:py-24`}>
      {children}
    </section>
  );
}

/** Full-bleed scenic hero with a script title that fades into the page. */
export function PageHero({
  eyebrow,
  title,
  tone,
  children,
  footer,
}: {
  eyebrow?: string;
  title: string;
  tone?: BackdropTone;
  children?: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden">
      <Backdrop {...(tone ? { tone } : {})} />
      <div
        className={`${CONTAINER} flex min-h-[30rem] flex-col items-center pb-16 pt-32 text-center sm:min-h-[36rem] sm:pt-36`}
      >
        {eyebrow && (
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white [text-shadow:0_1px_8px_rgb(0_0_0/0.25)]">
            {eyebrow}
          </p>
        )}
        <h1 className="script-title mt-2 text-[clamp(3.5rem,11vw,7.5rem)] text-white">{title}</h1>
        <div className="mt-auto pt-16">
          {children && (
            <div className="mx-auto max-w-2xl text-lg leading-relaxed text-pretty text-neutral-800 sm:text-xl">
              {children}
            </div>
          )}
          {footer && <div className="mt-8">{footer}</div>}
        </div>
      </div>
    </section>
  );
}

/** Rounded dark "photo" card with white text laid over a dimmed scene. */
export function SceneCard({
  tone = "dusk",
  className = "",
  children,
}: {
  tone?: BackdropTone | undefined;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`relative isolate overflow-hidden rounded-2xl text-white ${className}`}>
      <Backdrop tone={tone ?? "dusk"} fade={false} dim />
      {children}
    </div>
  );
}
