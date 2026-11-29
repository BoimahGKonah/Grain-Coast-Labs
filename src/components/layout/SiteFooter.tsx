import Link from "next/link";
import { Logo } from "@/components/Logo";
import { Container, Icon } from "@/components/ui";
import {
  contactInfo,
  footerCompany,
  legalLinks,
  socialLinks,
  type NavLink,
} from "@/data/navigation";
import { divisions } from "@/data/divisions";
import { CurrentYear } from "./CurrentYear";
import { LiteModeToggle } from "./LiteModeToggle";
import { StripeMark } from "./StripeMark";

/** Footer links to the six divisions (anchors on /services). */
const footerServices: NavLink[] = divisions.map((d) => ({
  label: d.name,
  href: `/services#${d.id}`,
}));

const linkClass =
  "inline-flex min-h-11 items-center text-sm text-lead transition-colors hover:text-accent";

function LinkColumn({ title, links }: { title: string; links: NavLink[] }) {
  const id = `footer-${title.toLowerCase()}`;
  return (
    <nav aria-labelledby={id} className="flex flex-col gap-3">
      <h2 id={id} className="text-sm font-semibold uppercase tracking-[0.14em] text-heading">
        {title}
      </h2>
      <ul className="flex flex-col">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className={linkClass}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function SiteFooter() {
  return (
    <footer className="theme-ink bg-night">
      <Container className="flex flex-col gap-12 py-12 md:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.3fr_1.4fr_1fr_1fr] lg:gap-12">
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex min-h-11 items-center self-start rounded-control">
              <Logo />
            </Link>
            <p className="max-w-sm text-sm text-lead">
              A Liberian-born technology and innovation company building
              intelligent solutions for Africa and the world.
            </p>
          </div>

          <LinkColumn title="Services" links={footerServices} />
          <LinkColumn title="Company" links={footerCompany} />

          <div className="flex flex-col gap-3">
            <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-heading">
              Contact
            </h2>
            <address className="flex flex-col gap-2 text-sm not-italic text-lead">
              <span>{contactInfo.location}</span>
              <a href={`mailto:${contactInfo.email}`} className="inline-flex min-h-11 items-center hover:text-accent">
                {contactInfo.email}
              </a>
              <a
                href={contactInfo.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center hover:text-accent"
              >
                {contactInfo.phone}
                <span className="sr-only"> (WhatsApp)</span>
              </a>
            </address>
            <ul className="flex flex-wrap gap-2 pt-2">
              {socialLinks.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.href}
                    aria-label={social.label}
                    className="inline-flex size-11 items-center justify-center rounded-control border border-line text-lead transition-colors hover:border-accent hover:text-accent"
                  >
                    <Icon name={social.icon} size={20} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-line pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <StripeMark />
            <p>
              © <CurrentYear /> Grain Coast Labs. Built in Liberia.
            </p>
          </div>
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <li>
              <LiteModeToggle />
            </li>
            {legalLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
