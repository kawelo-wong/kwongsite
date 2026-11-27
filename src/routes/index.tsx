import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, ChevronRight, Code2, Landmark, Scale } from "lucide-react";
import { Backdrop, SAND } from "@/components/Sections";
import { projects, site } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: site.name },
      { name: "description", content: site.intro },
      { property: "og:title", content: site.name },
      { property: "og:description", content: site.intro },
    ],
  }),
  component: Index,
});

const pillars = [
  {
    Icon: Landmark,
    title: "Economics",
    copy: "Markets, macro policy and the economics of cities: from equity research to NYC choropleth maps in R.",
  },
  {
    Icon: Scale,
    title: "Philosophy",
    copy: "Decision theory and rational choice, including research on costly information acquisition and dynamic inconsistency.",
  },
  {
    Icon: Code2,
    title: "Software",
    copy: "Local-first apps, sync engines and full-stack web, shipped end to end as sole developer and designer.",
  },
];

function Index() {
  const featured = projects.slice(0, 3);

  return (
    <main>
      {/* Hero */}
      <section className="relative isolate flex min-h-[36rem] items-center overflow-hidden md:min-h-[44rem]">
        <Backdrop tone="dusk" />
        <div className="relative mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 sm:py-28">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
            Columbia ’26 · Economics–Philosophy
          </p>
          <h1 className="mt-4 text-5xl text-white sm:text-7xl">{site.name}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-white/90 sm:text-xl">
            {site.intro}
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              to="/projects"
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-neutral-200"
            >
              See my work
            </Link>
            <Link
              to="/about"
              className="rounded-full border border-white/70 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              About me
            </Link>
          </div>
        </div>
      </section>

      {/* Statement */}
      <section className="border-y border-border bg-secondary/50">
        <div className="mx-auto max-w-7xl px-4 py-14 text-center sm:px-6 sm:py-16">
          <p className="text-lg italic leading-snug text-balance text-foreground lg:text-2xl">
            “{site.tagline}”
          </p>
        </div>
      </section>

      {/* Selected work */}
      <section className="mx-auto max-w-7xl px-4 pb-20 pt-14 sm:px-6 sm:pb-28 sm:pt-16">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-3xl sm:text-4xl">Selected Work</h2>
          <Link
            to="/projects"
            className="inline-flex rounded-full bg-black px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            All projects
          </Link>
        </div>
        <div className="mt-10 flex flex-col gap-8 sm:gap-12">
          {featured.map((p) => (
            <article key={p.slug} className={`${SAND} px-6 py-10 sm:px-14 sm:py-14`}>
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#3f6f18]">
                {p.kind}
              </p>
              <h3 className="mt-2 text-3xl sm:text-5xl">{p.name}</h3>
              <p className="mt-5 max-w-4xl text-xl leading-snug sm:text-2xl">{p.summary}</p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                {p.href ? (
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-neutral-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-neutral-700"
                  >
                    {p.linkLabel ?? "Visit"}
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : null}
                <Link
                  to="/projects"
                  hash={p.slug}
                  className="inline-flex items-center gap-1 rounded-full border border-neutral-900 px-6 py-3 text-sm font-semibold"
                >
                  Details
                  <ChevronRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Big statement */}
      <section className="relative isolate flex min-h-[28rem] items-center overflow-hidden sm:min-h-[34rem]">
        <Backdrop tone="forest" />
        <div className="relative mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 sm:py-28">
          <h2 className="font-display text-4xl leading-[1.05] text-white/90 sm:text-6xl lg:text-7xl">
            Thinking in models,
            <br />
            <span className="text-3xl text-white/55 sm:text-5xl lg:text-6xl">
              building in code,
            </span>
            <br />
            <span className="uppercase">shipping the work.</span>
          </h2>
        </div>
      </section>

      {/* Three areas */}
      <section className="border-t border-border bg-secondary/50">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28">
          <h2 className="text-3xl sm:text-4xl">What I Work On</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {pillars.map((p) => (
              <div key={p.title} className="rounded-xl border border-border bg-card p-6">
                <p.Icon className="h-7 w-7 text-accent" aria-hidden="true" />
                <h3 className="mt-4 text-lg">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="relative isolate overflow-hidden">
        <Backdrop tone="clay" />
        <div className="relative mx-auto flex min-h-[28rem] max-w-7xl items-center justify-center px-4 py-20 sm:px-6 sm:py-28">
          <div
            className={`${SAND} w-full max-w-3xl rounded-lg border border-neutral-900 px-6 py-10 text-center shadow-lg sm:px-12 sm:py-12`}
          >
            <h2 className="text-3xl sm:text-5xl">Let’s Talk</h2>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed sm:text-base">
              Open to roles and collaborations across economics, policy and software.
            </p>
            <Link
              to="/contact"
              className="mt-10 inline-flex rounded-full bg-neutral-900 px-14 py-4 text-lg text-white transition hover:bg-neutral-700 sm:text-xl"
            >
              Get in touch
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
