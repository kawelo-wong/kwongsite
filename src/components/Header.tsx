import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { socialLinks } from "@/lib/social";
import { site } from "@/lib/site";

const navLinks = [
  { to: "/about", label: "About" },
  { to: "/projects", label: "Projects" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Transparent over the scenic hero; solid once the page scrolls.
  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid ? "bg-background/90 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="flex items-center justify-between gap-4 px-4 py-4 sm:grid sm:grid-cols-[1fr_auto_1fr] sm:px-5">
        <Link
          to="/"
          aria-label={`${site.name}, home`}
          className={`script-title justify-self-start whitespace-nowrap text-[1.7rem] leading-none transition-colors sm:text-3xl ${
            solid ? "text-neutral-900 [text-shadow:none]" : "text-white"
          }`}
        >
          {site.name}
        </Link>

        <nav
          className={`hidden items-center gap-0.5 rounded-xl px-1.5 py-1.5 text-[13px] font-medium text-white transition-colors sm:flex ${
            solid ? "bg-black" : "bg-black/25 backdrop-blur-md"
          }`}
        >
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              activeProps={{ className: "bg-white/15" }}
              className="rounded-lg px-3 py-1 transition-colors hover:bg-white/10"
            >
              {link.label}
            </Link>
          ))}
          <span aria-hidden="true" className="mx-1.5 h-4 w-px bg-white/25" />
          {socialLinks.map(({ href, label, Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noreferrer"
              aria-label={label}
              className="rounded-lg p-1.5 text-white/85 transition-colors hover:bg-white/10 hover:text-white"
            >
              <Icon className="h-3.5 w-3.5" />
            </a>
          ))}
        </nav>

        <div className="flex items-center justify-self-end gap-3">
          <Link
            to="/contact"
            className={`rounded-xl px-5 py-2.5 text-[13px] font-semibold shadow-[0_2px_10px_rgb(0_0_0/0.15)] transition-colors ${
              solid
                ? "bg-black text-white hover:bg-neutral-800"
                : "bg-white text-black hover:bg-neutral-100"
            }`}
          >
            Contact
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className={`sm:hidden ${solid ? "text-neutral-900" : "text-white"}`}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="px-4 pb-5 sm:hidden">
          <nav className="flex flex-col gap-1 rounded-xl bg-black p-2 text-sm font-medium text-white">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 hover:bg-white/10"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-1 flex gap-1 border-t border-white/15 px-1 pt-2">
              {socialLinks.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noreferrer"
                  aria-label={label}
                  className="rounded-lg p-2 text-white/85 hover:bg-white/10"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
