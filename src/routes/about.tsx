import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { BigHeading, CONTAINER, PageHero, SAND, SceneCard } from "@/components/Sections";
import { education, site, skills } from "@/lib/site";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: `About — ${site.name}` },
      {
        name: "description",
        content: `${site.name}: Economics–Philosophy at Columbia, software builder, and CTO of a children's and environmental nonprofit.`,
      },
      { property: "og:title", content: `About — ${site.name}` },
    ],
  }),
  component: About,
});

const bio = [
  "I graduated from Columbia University in May 2026 with a B.A. in Economics–Philosophy and a minor in Computer Science. At Columbia I wrote a research proposal on costly information acquisition and dynamic inconsistency, advised by Prof. Mark R. Dean.",
  "Before Columbia, I earned an A.S. in Natural Science and an A.A. in Liberal Arts at Orange Coast College while working in veterinary care in Laguna Beach and Newport Beach. I also helped design and program a high-altitude payload for the NASA Colorado Space Grant Consortium.",
  "Today I build and ship two apps solo, Bloomer and Noodle, and serve as Chief of Staff, CTO and Secretary of A World Ahead, a children's and environmental nonprofit, where I built the website and co-authored the 2030 Strategic Plan.",
];

const offline = [
  { label: "Aviation", text: "Training for a private pilot license." },
  { label: "Diving", text: "PADI Divemaster." },
  { label: "Markets", text: "Equities, options and macro policy." },
];

function About() {
  return (
    <main>
      <PageHero eyebrow="About" title={site.name} tone="forest">
        {site.tagline}
      </PageHero>

      {/* Bio */}
      <section aria-labelledby="about-bio" className={`${CONTAINER} pt-8`}>
        <BigHeading id="about-bio">Hi, I’m Kawelo</BigHeading>
        <div className="mt-8 grid gap-10 md:grid-cols-[1fr_18rem]">
          <div className="space-y-5 text-[17px] leading-relaxed text-pretty text-neutral-800">
            {bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <dl className={`${SAND} h-fit space-y-6 p-6`}>
            {offline.map((item) => (
              <div key={item.label}>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-500">
                  {item.label}
                </dt>
                <dd className="mt-1 text-lg font-bold leading-snug">{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Education */}
      <section aria-labelledby="about-education" className={`${CONTAINER} pt-20 sm:pt-28`}>
        <BigHeading id="about-education">Education</BigHeading>
        <ul className="mt-4 grid gap-4 md:grid-cols-2">
          {education.map((entry, i) => (
            <li key={entry.school}>
              <SceneCard
                tone={i === 0 ? "dusk" : "clay"}
                className="flex h-full min-h-[18rem] flex-col justify-end p-6 sm:p-8"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/70">
                  {entry.location} · {entry.dates}
                </p>
                <h3 className="mt-2 text-2xl leading-tight">{entry.school}</h3>
                <p className="mt-2 text-[0.95rem] italic text-white/90">{entry.credential}</p>
                <p className="mt-2 text-sm text-white/75">{entry.note}</p>
              </SceneCard>
            </li>
          ))}
        </ul>
      </section>

      {/* Toolkit */}
      <section
        aria-labelledby="about-skills"
        className={`${CONTAINER} pb-24 pt-20 sm:pb-32 sm:pt-28`}
      >
        <BigHeading id="about-skills">Toolkit</BigHeading>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((s) => (
            <li key={s.group} className={`${SAND} p-6`}>
              <h3 className="text-lg">{s.group}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {s.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-lg bg-black px-2.5 py-1 text-xs font-semibold text-white"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>

        <div className="mt-12 flex justify-center">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 rounded-xl bg-black py-3 pl-6 pr-4 text-sm font-semibold text-white shadow-[0_2px_10px_rgb(0_0_0/0.15)] transition-colors hover:bg-neutral-800"
          >
            See my projects
            <ChevronRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
