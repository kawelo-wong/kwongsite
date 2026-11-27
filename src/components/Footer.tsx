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
    <footer className="border-t border-white/10 bg-black">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-display text-lg font-semibold text-white">{site.name}</p>
          <p className="mt-3 max-w-xs text-sm text-white/60">{site.tagline}</p>
          <ul className="mt-5 flex items-center gap-4 text-white/60">
            {socialLinks.map(({ href, label, Icon }) => (
              <li key={label}>
                <a href={href} aria-label={label} className="block hover:text-white">
                  <Icon className="h-5 w-5" />
                </a>
              </li>
            ))}
          </ul>
        </div>
        {columns.map((col) => (
          <div key={col.title}>
            <p className="text-xs font-semibold uppercase tracking-widest text-white/60">
              {col.title}
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              {col.links.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-white/80 hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-white/60">Apps</p>
          <ul className="mt-4 space-y-2 text-sm">
            {external.map((p) => (
              <li key={p.slug}>
                <a
                  href={p.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-white/80 hover:text-white"
                >
                  {p.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-6 text-xs text-white/60 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <p>
            &copy; {new Date().getFullYear()} {site.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
