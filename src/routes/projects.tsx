import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { BigHeading, CONTAINER, PageHero, SceneCard } from "@/components/Sections";
import { projects, site } from "@/lib/site";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: `Projects — ${site.name}` },
      {
        name: "description",
        content: "Bloomer, Noodle, A World Ahead and other things Kawelo Wong has built.",
      },
      { property: "og:title", content: `Projects — ${site.name}` },
    ],
  }),
  component: Projects,
});

const tones = ["dusk", "forest", "clay"] as const;

function Projects() {
  return (
    <main>
      <PageHero eyebrow="Projects" title="Things I’ve Built" tone="clay">
        Apps I design and ship on my own, and the technology behind work I do with others.
      </PageHero>

      <section className={`${CONTAINER} pb-24 pt-8 sm:pb-32`}>
        <BigHeading>Projects</BigHeading>
        <div className="mt-4 flex flex-col gap-6">
          {projects.map((p, i) => (
            <article
              key={p.slug}
              id={p.slug}
              aria-labelledby={`${p.slug}-title`}
              className="grid scroll-mt-24 gap-4 lg:grid-cols-[1fr_19rem]"
            >
              <SceneCard
                tone={tones[i % tones.length]}
                className="flex min-h-[22rem] flex-col justify-end p-6 sm:p-10"
              >
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/75">
                    {String(i + 1).padStart(2, "0")} · {p.kind}
                  </p>
                  <h2 id={`${p.slug}-title`} className="script-title mt-1 text-5xl sm:text-6xl">
                    {p.name}
                  </h2>
                  <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
                    {p.summary}
                  </p>
                  {p.href && (
                    <a
                      href={p.href}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-6 inline-flex w-fit items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-black transition-colors hover:bg-neutral-100"
                    >
                      {p.linkLabel ?? "Visit"}
                      <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  )}
                </div>
              </SceneCard>
              <div className="rounded-2xl bg-[#efece6] p-6 text-neutral-900">
                <p className="text-xs font-semibold uppercase tracking-widest text-neutral-500">
                  Highlights
                </p>
                <ol className="mt-4">
                  {p.details.map((d, index) => {
                    const isLast = index === p.details.length - 1;
                    return (
                      <li key={d} className="flex gap-4">
                        <div className="flex flex-col items-center">
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-neutral-900 text-[0.7rem] font-semibold">
                            {index + 1}
                          </span>
                          {!isLast && (
                            <span
                              aria-hidden="true"
                              className="my-1.5 w-px flex-1 bg-neutral-400"
                            />
                          )}
                        </div>
                        <p className={`text-sm font-semibold leading-snug ${isLast ? "" : "pb-5"}`}>
                          {d}
                        </p>
                      </li>
                    );
                  })}
                </ol>
                {p.stack.length > 0 && (
                  <>
                    <p className="mt-6 text-xs font-semibold uppercase tracking-widest text-neutral-500">
                      Stack
                    </p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {p.stack.map((s) => (
                        <li
                          key={s}
                          className="rounded-lg bg-black px-2.5 py-1 text-xs font-semibold text-white"
                        >
                          {s}
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
