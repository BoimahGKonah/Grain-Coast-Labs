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

/** Contact details, shown in the footer, on /contact and to Ask Grain. */
export const contactInfo = {
  location: "Monrovia, Liberia",
  email: "graincoastlabs@gmail.com",
  /** Shown to people. */
  phone: "+90 533 875 11 86",
  /** Opens a WhatsApp chat with a ready-typed greeting. */
  whatsapp: `https://wa.me/905338751186?text=${encodeURIComponent("Hello Grain Coast Labs, ")}`,
};

export type SocialLink = {
  name: string;
  icon: IconName;
  href: string;
  /** Screen-reader label for the icon link. */
  label: string;
};

/**
 * Footer social links. When the Facebook page exists, add:
 *   { name: "Facebook", icon: "facebook", href: "https://www.facebook.com/<page>", label: "Grain Coast Labs on Facebook" }
 * Add LinkedIn, YouTube, X or GitHub back here when those accounts exist
 * (their icons are still in src/components/ui/Icon.tsx).
 */
export const socialLinks: SocialLink[] = [
  { name: "WhatsApp", icon: "whatsapp", href: "https://wa.me/905338751186", label: "Chat with Grain Coast Labs on WhatsApp" },
];
