import type { ComponentType, SVGProps } from "react";
import { Instagram, Linkedin, Mail, Youtube } from "lucide-react";
import { GitHubIcon } from "@/components/BrandIcons";
import { site } from "@/lib/site";

type SocialLink = { href: string; label: string; Icon: ComponentType<SVGProps<SVGSVGElement>> };

const candidates: Array<{ href: string | undefined; label: string; Icon: SocialLink["Icon"] }> = [
  { href: site.github, label: "GitHub", Icon: GitHubIcon },
  { href: site.linkedin, label: "LinkedIn", Icon: Linkedin },
  { href: site.youtube, label: "YouTube", Icon: Youtube },
  { href: site.instagram, label: "Instagram", Icon: Instagram },
  { href: site.email ? `mailto:${site.email}` : undefined, label: "Email", Icon: Mail },
];

// Only links that have been filled in on `site` are shown.
export const socialLinks: SocialLink[] = candidates.filter(
  (link): link is SocialLink => typeof link.href === "string",
);
