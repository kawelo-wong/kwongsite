import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, ChevronRight, Code2, Landmark, Scale } from "lucide-react";
import { Backdrop, BigHeading, CONTAINER, SAND, SceneCard } from "@/components/Sections";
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

const cardTones = ["dusk", "forest", "clay"] as const;

function Index() {
  const featured = projects.slice(0, 3);

  return (
    <main>
      {/* Hero */}
      <section className="relative isolate overflow-hidden">
        <Backdrop tone="dusk" />
        <div
          className={`${CONTAINER} flex min-h-[34rem] flex-col items-center pb-10 pt-28 text-center sm:min-h-[42rem] sm:pt-32`}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white [text-shadow:0_1px_8px_rgb(0_0_0/0.25)]">
            Columbia ’26 · Economics–Philosophy
          </p>
          <h1 className="script-title mt-1 text-[clamp(4rem,13vw,9rem)] text-white">{site.name}</h1>
          <div className="mt-auto flex flex-wrap justify-center gap-3 pt-16">
            <Link
              to="/projects"
              className="rounded-xl bg-black px-6 py-3 text-sm font-semibold text-white shadow-[0_2px_10px_rgb(0_0_0/0.15)] transition-colors hover:bg-neutral-800"
            >
              See my work
            </Link>
            <Link
              to="/about"
              className="rounded-xl bg-white px-6 py-3 text-sm font-semibold text-black shadow-[0_2px_10px_rgb(0_0_0/0.15)] transition-colors hover:bg-neutral-100"
            >
              About me
            </Link>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className={`${CONTAINER} pb-6 pt-4`}>
        <p className="text-[17px] leading-relaxed text-neutral-900">{site.intro}</p>
        <p className="mt-4 text-[17px] leading-relaxed text-neutral-900">{site.tagline}</p>
      </section>

      {/* Projects */}
      <section aria-labelledby="home-projects" className={`${CONTAINER} pt-20 sm:pt-28`}>
        <BigHeading id="home-projects">Projects</BigHeading>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {featured.map((p, i) => (
            <Link key={p.slug} to="/projects" hash={p.slug} className="group block">
              <SceneCard
                tone={cardTones[i % cardTones.length]}
                className="flex aspect-[3/4] flex-col items-center justify-center p-6 text-center transition-transform duration-300 group-hover:-translate-y-1"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/75">
                  {p.kind}
                </p>
                <h3 className="script-title mt-2 text-5xl text-white">{p.name}</h3>
                <span className="mt-6 inline-flex items-center gap-1 rounded-lg bg-white/15 px-3 py-1.5 text-xs font-semibold backdrop-blur-sm transition-colors group-hover:bg-white group-hover:text-black">
                  Details
                  <ChevronRight aria-hidden="true" className="h-3.5 w-3.5" />
                </span>
              </SceneCard>
            </Link>
          ))}
        </div>
        <div className="mt-6 flex justify-end">
          <Link
            to="/projects"
            className="inline-flex items-center gap-1 rounded-xl bg-black px-5 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-neutral-800"
          >
            All projects
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Focus */}
      <section aria-labelledby="home-focus" className={`${CONTAINER} pt-20 sm:pt-28`}>
        <BigHeading id="home-focus">Focus</BigHeading>
        <SceneCard
          tone="forest"
          className="mt-4 flex min-h-[26rem] items-end p-6 sm:min-h-[30rem] sm:p-10"
        >
          <div>
            <p className="font-display text-3xl font-extrabold uppercase leading-[1.05] tracking-tight sm:text-4xl">
              Thinking in models,
              <br />
              building in code
            </p>
            <p className="mt-1 flex items-baseline gap-2 text-lg font-medium italic">
              and{" "}
              <span className="script-title text-4xl not-italic sm:text-5xl">
                shipping the work.
              </span>
            </p>
          </div>
        </SceneCard>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {pillars.map((p) => (
            <div key={p.title} className={`${SAND} p-6`}>
              <p.Icon className="h-6 w-6 text-neutral-900" aria-hidden="true" />
              <h3 className="mt-4 text-lg">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">{p.copy}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact CTA */}
      <section
        aria-labelledby="home-contact"
        className={`${CONTAINER} pb-24 pt-20 sm:pb-32 sm:pt-28`}
      >
        <BigHeading id="home-contact">Contact</BigHeading>
        <SceneCard tone="clay" className="mt-4 flex min-h-[22rem] flex-col justify-end p-6 sm:p-10">
          <p className="font-display text-3xl font-extrabold uppercase leading-[1.05] tracking-tight sm:text-4xl">
            Let’s talk
          </p>
          <p className="mt-1 flex items-baseline gap-2 text-lg font-medium italic">
            with <span className="script-title text-4xl not-italic sm:text-5xl">{site.name}</span>
          </p>
          <p className="mt-4 max-w-md text-sm text-white/85">
            Open to roles and collaborations across economics, policy and software.
          </p>
          <div>
            <Link
              to="/contact"
              className="mt-6 inline-flex rounded-xl bg-white px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-neutral-100"
            >
              Get in touch
            </Link>
          </div>
        </SceneCard>
      </section>
    </main>
  );
}
