import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { PageHero, SAND } from "@/components/Sections";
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

function Projects() {
  return (
    <main>
      <PageHero eyebrow="Projects" title="Things I’ve Built" tone="clay">
        Apps I design and ship on my own, and the technology behind work I do with others.
      </PageHero>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="flex flex-col gap-8 sm:gap-12">
          {projects.map((p, i) => (
            <article
              key={p.slug}
              id={p.slug}
              aria-labelledby={`${p.slug}-title`}
              className={`${SAND} grid scroll-mt-24 gap-8 px-6 py-10 sm:px-14 sm:py-14 lg:grid-cols-[1fr_20rem]`}
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#3f6f18]">
                  {String(i + 1).padStart(2, "0")} · {p.kind}
                </p>
                <h2 id={`${p.slug}-title`} className="mt-2 text-3xl sm:text-5xl">
                  {p.name}
                </h2>
                <p className="mt-5 text-xl leading-snug sm:text-2xl">{p.summary}</p>
                {p.href && (
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-8 inline-flex items-center gap-2 rounded-full bg-neutral-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-neutral-700"
                  >
                    {p.linkLabel ?? "Visit"}
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                )}
              </div>
              <div className="rounded-xl bg-neutral-900 p-6 text-white">
                <p className="text-xs font-semibold uppercase tracking-widest text-white/60">
                  Highlights
                </p>
                <ol className="mt-4">
                  {p.details.map((d, index) => {
                    const isLast = index === p.details.length - 1;
                    return (
                      <li key={d} className="flex gap-4">
                        <div className="flex flex-col items-center">
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-white/70 text-[0.7rem] font-semibold">
                            {index + 1}
                          </span>
                          {!isLast && (
                            <span aria-hidden="true" className="my-1.5 w-px flex-1 bg-white/50" />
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
                    <p className="mt-6 text-xs font-semibold uppercase tracking-widest text-white/60">
                      Stack
                    </p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {p.stack.map((s) => (
                        <li key={s} className="rounded-full bg-white/15 px-3 py-1 text-xs">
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
