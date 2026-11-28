import type { IconName } from "@/components/ui/Icon";

export type NavLink = { label: string; href: string };

export const mainNav: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Innovation", href: "/innovation" },
  { label: "Projects", href: "/projects" },
  { label: "Academy", href: "/academy" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];

export const partnerCta: NavLink = {
  label: "Partner With Us",
  href: "/contact?type=partner",
};

export const footerCompany: NavLink[] = [
  { label: "About", href: "/about" },
  { label: "Industries", href: "/industries" },
  { label: "Innovation", href: "/innovation" },
  { label: "Projects", href: "/projects" },
  { label: "Academy", href: "/academy" },
  { label: "Insights", href: "/insights" },
];

export const legalLinks: NavLink[] = [
  { label: "Privacy", href: "/privacy" },
  { label: "Accessibility", href: "/accessibility" },
];

/** Unknown facts stay as visible [placeholders] until confirmed. */
export const contactInfo = {
  location: "Monrovia, Liberia",
  email: "[hello@graincoastlabs.com]",
  phone: "[+231 XX XXX XXXX]",
};

export type SocialLink = { name: string; icon: IconName; href: string };

/** TODO: replace "#" with the real profile URLs once the accounts exist. */
export const socialLinks: SocialLink[] = [
  { name: "LinkedIn", icon: "linkedin", href: "#" },
  { name: "X", icon: "x", href: "#" },
  { name: "Facebook", icon: "facebook", href: "#" },
  { name: "GitHub", icon: "github", href: "#" },
  { name: "YouTube", icon: "youtube", href: "#" },
];
