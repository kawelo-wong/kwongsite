import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/Sections";
import { socialLinks } from "@/lib/social";
import { site } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: `Contact — ${site.name}` },
      { name: "description", content: `Get in touch with ${site.name}.` },
      { property: "og:title", content: `Contact — ${site.name}` },
    ],
  }),
  component: Contact,
});

function Contact() {
  return (
    <main className="pb-24 sm:pb-32">
      <PageHero eyebrow="Contact" title="Get in Touch" tone="clay">
        For roles, collaborations or questions about my projects, reach me here.
      </PageHero>
      <ul className="-mt-4 flex flex-wrap justify-center gap-3 px-5">
        {socialLinks.map(({ href, label, Icon }) => (
          <li key={label}>
            <a
              href={href}
              target={href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noreferrer"
              className="inline-flex items-center gap-3 rounded-xl bg-white py-3 pl-5 pr-4 text-[15px] font-semibold text-black shadow-[0_2px_12px_rgb(0_0_0/0.12)] transition-transform hover:-translate-y-0.5"
            >
              {label}
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-black text-white">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              {!href.startsWith("mailto:") && (
                <ArrowUpRight aria-hidden="true" className="h-4 w-4 text-neutral-400" />
              )}
            </a>
          </li>
        ))}
      </ul>
    </main>
  );
}
