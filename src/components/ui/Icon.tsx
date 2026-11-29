import type { ReactNode, SVGProps } from "react";

export const iconNames = [
  "chip",
  "code",
  "cloud",
  "bars",
  "flask",
  "cap",
  "arrow",
  "check",
  "signal",
  "phone",
  "access",
  "language",
  "menu",
  "close",
  "linkedin",
  "x",
  "facebook",
  "github",
  "youtube",
  "whatsapp",
] as const;

export type IconName = (typeof iconNames)[number];

/** 24px grid, stroke-only shapes. Stroke width is set on the <svg>. */
const shapes: Record<IconName, ReactNode> = {
  chip: (
    <>
      <rect x="6" y="6" width="12" height="12" rx="2" />
      <rect x="9.5" y="9.5" width="5" height="5" rx="0.5" />
      <path d="M9 2.5V6M15 2.5V6M9 18v3.5M15 18v3.5M2.5 9H6M2.5 15H6M18 9h3.5M18 15h3.5" />
    </>
  ),
  code: <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />,
  cloud: (
    <path d="M7 19h10.5a4.5 4.5 0 0 0 .5-8.97A6.5 6.5 0 0 0 5.5 10.5 4.25 4.25 0 0 0 7 19z" />
  ),
  bars: <path d="M3 20h18M6.5 20v-7M12 20V6M17.5 20v-10" />,
  flask: (
    <path d="M9 3h6M10 3v6l-5.5 9.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3M7.2 15h9.6" />
  ),
  cap: (
    <path d="M2 9l10-5 10 5-10 5-10-5zM6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5M22 9v6" />
  ),
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  signal: (
    <>
      <circle cx="12" cy="12" r="1.5" />
      <path d="M8.5 8.5a5 5 0 0 0 0 7M15.5 8.5a5 5 0 0 1 0 7M5.6 5.6a9 9 0 0 0 0 12.8M18.4 5.6a9 9 0 0 1 0 12.8" />
    </>
  ),
  phone: (
    <>
      <rect x="7" y="2.5" width="10" height="19" rx="2.2" />
      <path d="M11 18.5h2" />
    </>
  ),
  access: (
    <>
      <circle cx="12" cy="4.5" r="1.5" />
      <path d="M5 8.5l7 1.5 7-1.5M12 10v4.5M9 21l3-6.5 3 6.5" />
    </>
  ),
  language: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.5 3.8 5.5 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3z" />
    </>
  ),
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  linkedin: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M8 10.5v6M8 7.5v.01M12 16.5v-6M12 13.5c0-1.7 1.2-3 2.75-3S17 11.5 17 13.2v3.3" />
    </>
  ),
  x: <path d="M4 4h4.5L20 20h-4.5L4 4zM20 4l-6.6 7.1M4 20l6.6-7.1" />,
  facebook: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M15.5 8H14a1.8 1.8 0 0 0-1.8 1.8V21M9.5 13h5.5" />
    </>
  ),
  github: (
    <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
  ),
  whatsapp: (
    <>
      <path d="M3.5 20.5l1.3-4.3A8.5 8.5 0 1 1 7.8 19.3L3.5 20.5z" />
      <path d="M9.2 8.2c.3-.4.8-.4 1 0l.8 1.6c.2.3.1.7-.2.9l-.5.4c.6 1.3 1.6 2.3 2.9 2.9l.4-.5c.2-.3.6-.4.9-.2l1.6.8c.4.2.4.7 0 1l-.6.6c-.6.6-1.5.7-2.3.4-2.2-.9-3.9-2.6-4.8-4.8-.3-.8-.2-1.7.4-2.3l.4-.8z" />
    </>
  ),
  youtube: (
    <>
      <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
      <path d="M10 9.5v5l4.5-2.5L10 9.5z" />
    </>
  ),
};

type IconProps = Omit<SVGProps<SVGSVGElement>, "name" | "children"> & {
  name: IconName;
  /** Rendered size in px (default 24). */
  size?: number;
  /** Give a title only when the icon carries meaning on its own. */
  title?: string;
};

export function Icon({ name, size = 24, title, ...rest }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      focusable="false"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      {...rest}
    >
      {title ? <title>{title}</title> : null}
      {shapes[name]}
    </svg>
  );
}
