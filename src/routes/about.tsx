import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { CARD, DarkSection, PageHero, SAND, SectionTab } from "@/components/Sections";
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
      <section aria-labelledby="about-bio" className="grid bg-white md:grid-cols-2">
        <div className="flex items-center px-6 py-16 sm:px-12 sm:py-20 lg:px-16">
          <div className="max-w-xl space-y-6 text-lg leading-relaxed text-pretty text-neutral-800">
            <h2 id="about-bio" className="text-4xl text-neutral-900 sm:text-5xl">
              Hi, I’m Kawelo
            </h2>
            {bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <div className={`${SAND} flex items-center px-6 py-16 sm:px-12 sm:py-20 lg:px-16`}>
          <dl className="w-full max-w-md space-y-8">
            {offline.map((item) => (
              <div key={item.label} className="border-l-2 border-neutral-900 pl-5">
                <dt className="text-xs font-semibold uppercase tracking-[0.15em] text-[#3f6f18]">
                  {item.label}
                </dt>
                <dd className="mt-1 font-display text-2xl font-extrabold leading-tight">
                  {item.text}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Education & skills */}
      <DarkSection labelledBy="about-education" tone="dusk">
        <div className="-ml-4 sm:-ml-6">
          <SectionTab id="about-education">Education</SectionTab>
        </div>
        <ul className="mt-10 space-y-4">
          {education.map((entry) => (
            <li key={entry.school} className={`${CARD} p-6`}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <h3 className="text-xl leading-tight">{entry.school}</h3>
                <p className="text-sm text-neutral-700">
                  {entry.location} · {entry.dates}
                </p>
              </div>
              <p className="mt-1 text-[0.95rem] italic text-neutral-800">{entry.credential}</p>
              <p className="mt-2 text-[0.95rem] text-neutral-800">{entry.note}</p>
            </li>
          ))}
        </ul>

        <div className="-ml-4 mt-16 sm:-ml-6">
          <SectionTab id="about-skills">Toolkit</SectionTab>
        </div>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((s) => (
            <li key={s.group} className={`${CARD} p-6`}>
              <h3 className="text-lg">{s.group}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {s.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full bg-neutral-900 px-3 py-1 text-xs font-semibold text-white"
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
            className="inline-flex items-center gap-2 rounded-full bg-white py-4 pl-8 pr-6 text-base font-semibold text-black shadow-lg transition hover:bg-neutral-200"
          >
            See my projects
            <ChevronRight aria-hidden="true" className="h-5 w-5" />
          </Link>
        </div>
      </DarkSection>
    </main>
  );
}
