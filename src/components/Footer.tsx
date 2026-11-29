import { Link } from "@tanstack/react-router";
import { socialLinks } from "@/lib/social";
import { projects, site } from "@/lib/site";

const columns = [
  {
    title: "Site",
    links: [
      { to: "/", label: "Home" },
      { to: "/about", label: "About" },
      { to: "/projects", label: "Projects" },
      { to: "/contact", label: "Contact" },
    ],
  },
] as const;

export function Footer() {
  const external = projects.filter((p) => p.href);

  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto grid max-w-5xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="script-title text-4xl text-neutral-900 [text-shadow:none]">{site.name}</p>
          <p className="mt-3 max-w-xs text-sm text-neutral-500">{site.tagline}</p>
          <ul className="mt-5 flex items-center gap-2 text-neutral-500">
            {socialLinks.map(({ href, label, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  target={href.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#efece6] transition-colors hover:bg-black hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              </li>
            ))}
          </ul>
        </div>
        {columns.map((col) => (
          <div key={col.title}>
            <p className="text-xs font-semibold uppercase tracking-widest text-neutral-400">
              {col.title}
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              {col.links.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-neutral-700 hover:text-black">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-neutral-400">Apps</p>
          <ul className="mt-4 space-y-2 text-sm">
            {external.map((p) => (
              <li key={p.slug}>
                <a
                  href={p.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-neutral-700 hover:text-black"
                >
                  {p.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-border px-5 py-6 text-xs text-neutral-500 sm:px-8">
        <div className="mx-auto max-w-5xl">
          <p>
            &copy; {new Date().getFullYear()} {site.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
