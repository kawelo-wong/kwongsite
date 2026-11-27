import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { socialLinks } from "@/lib/social";
import { site } from "@/lib/site";

const navLinks = [
  { to: "/about", label: "About" },
  { to: "/projects", label: "Projects" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 sm:px-6 lg:max-w-none lg:px-10">
        <div className="flex min-w-0 items-center gap-3">
          <Link
            to="/"
            aria-label={`${site.name}, home`}
            className="flex min-w-0 shrink-0 items-center gap-2 font-display text-base font-black tracking-tight sm:text-lg"
          >
            <span
              aria-hidden="true"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-black text-xs font-black text-white"
            >
              {site.shortName}
            </span>
            <span className="truncate">{site.name}</span>
          </Link>
          <span className="hidden text-border lg:inline">|</span>
          <div className="hidden shrink-0 items-center gap-2 text-muted-foreground lg:flex">
            {socialLinks.map(({ href, label, Icon }) => (
              <a key={label} href={href} aria-label={label} className="hover:text-foreground">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="ml-auto flex shrink-0 flex-nowrap items-center gap-4">
          <nav className="hidden items-center gap-5 whitespace-nowrap text-xs font-bold sm:flex">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                activeProps={{ className: "text-foreground" }}
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <span className="hidden text-border sm:inline">|</span>
          <Link
            to="/contact"
            className="whitespace-nowrap rounded-full bg-black px-3 py-1 text-xs font-semibold text-white transition-opacity hover:opacity-90 sm:px-4 sm:py-1.5 sm:text-sm"
          >
            Get in touch
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="sm:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-border px-4 py-4 sm:hidden">
          <nav className="flex flex-col gap-3 text-sm">
            {navLinks.map((link) => (
              <Link key={link.to} to={link.to} onClick={() => setOpen(false)}>
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="mt-4 flex gap-3 text-muted-foreground">
            {socialLinks.map(({ href, label, Icon }) => (
              <a key={label} href={href} aria-label={label}>
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
