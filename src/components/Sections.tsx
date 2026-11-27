import type { ReactNode } from "react";

// Building blocks in the community-catalyst style, with layered color fields
// standing in for the photo backgrounds.

/** Warm stone panel used for large feature cards. */
export const SAND = "bg-[#dedbd5] text-neutral-900";

/** Frosted card for use on a dark Backdrop section. */
export const CARD = "rounded-xl bg-white/80 text-neutral-900 shadow-sm backdrop-blur-sm";

const BACKDROPS = {
  dusk: "bg-[radial-gradient(ellipse_at_20%_10%,oklch(0.42_0.11_145/0.55),transparent_55%),radial-gradient(ellipse_at_85%_90%,oklch(0.63_0.15_45/0.45),transparent_55%)]",
  forest:
    "bg-[radial-gradient(ellipse_at_80%_0%,oklch(0.42_0.11_145/0.6),transparent_60%),radial-gradient(ellipse_at_0%_100%,oklch(0.3_0.06_148/0.9),transparent_60%)]",
  clay: "bg-[radial-gradient(ellipse_at_10%_20%,oklch(0.63_0.15_45/0.55),transparent_55%),radial-gradient(ellipse_at_90%_80%,oklch(0.3_0.06_148/0.8),transparent_60%)]",
} as const;

export type BackdropTone = keyof typeof BACKDROPS;

/** Black base with soft color fields and a faint grid. Decorative only. */
export function Backdrop({ tone = "dusk" }: { tone?: BackdropTone }) {
  return (
    <div aria-hidden="true" className="absolute inset-0 -z-10 bg-black">
      <div className={`absolute inset-0 ${BACKDROPS[tone]}`} />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgb(255_255_255/0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.04)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
    </div>
  );
}

/** Dark tab label used for section titles. */
export function SectionTab({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2
      id={id}
      className="inline-block rounded-r-xl bg-neutral-900 py-3 pl-4 pr-16 text-2xl text-white ring-1 ring-white/10 sm:pl-6 sm:text-3xl"
    >
      {children}
    </h2>
  );
}

/** Full-width dark section with a color-field backdrop. */
export function DarkSection({
  labelledBy,
  tone,
  children,
}: {
  labelledBy: string;
  tone?: BackdropTone;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={labelledBy} className="relative isolate overflow-hidden">
      <Backdrop {...(tone ? { tone } : {})} />
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">{children}</div>
    </section>
  );
}

/** Full-bleed hero with a large title, sitting on a Backdrop. */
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
    <section className="relative isolate flex min-h-[28rem] items-end overflow-hidden sm:min-h-[34rem]">
      <Backdrop {...(tone ? { tone } : {})} />
      <div className="relative mx-auto w-full max-w-7xl px-4 pb-16 pt-32 sm:px-6 sm:pb-24">
        {eyebrow && (
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
            {eyebrow}
          </p>
        )}
        <h1 className="text-5xl text-white sm:text-7xl">{title}</h1>
        {children && (
          <div className="mt-6 max-w-3xl text-xl leading-relaxed text-pretty text-white/85 sm:text-2xl">
            {children}
          </div>
        )}
        {footer && <div className="mt-8">{footer}</div>}
      </div>
    </section>
  );
}
