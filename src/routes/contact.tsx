import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Backdrop, SAND } from "@/components/Sections";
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
    <main className="relative isolate overflow-hidden">
      <Backdrop tone="clay" />
      <div className="relative mx-auto flex min-h-[40rem] max-w-7xl items-center justify-center px-4 py-20 sm:px-6 sm:py-28">
        <div
          className={`${SAND} w-full max-w-3xl rounded-lg border border-neutral-900 px-6 py-10 text-center shadow-lg sm:px-12 sm:py-14`}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#3f6f18]">Contact</p>
          <h1 className="mt-3 text-4xl sm:text-6xl">Get in Touch</h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed">
            For roles, collaborations or questions about my projects, reach me here.
          </p>
          <ul className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            {socialLinks.map(({ href, label, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-neutral-900 px-8 py-4 text-base font-semibold text-white transition hover:bg-neutral-700"
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                  {label}
                  {!href.startsWith("mailto:") && (
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  )}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  );
}
