import Link from "next/link";
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";
import { cn } from "@/lib/cn";
import { Icon, type IconName } from "./Icon";

type Variant = "primary" | "ghost" | "green";
type Size = "md" | "sm";

const base =
  "group inline-flex items-center justify-center gap-3 rounded-control border font-medium text-center transition-colors disabled:cursor-not-allowed disabled:opacity-50";

// Colours use page-relative tokens, so the same button works on light paper
// (black button) and inside .theme-ink bands (light button).
const variants: Record<Variant, string> = {
  primary: "border-heading bg-heading text-night hover:border-accent hover:bg-accent hover:text-accent-ink",
  ghost: "border-heading text-heading hover:bg-heading hover:text-night",
  green: "border-green bg-green text-night hover:bg-heading hover:border-heading",
};

// The small square that holds the arrow, inverted against the button.
const iconBox: Record<Variant, string> = {
  primary: "bg-night text-heading",
  ghost: "bg-heading text-night group-hover:bg-night group-hover:text-heading",
  green: "bg-night text-heading",
};

// Both sizes keep at least a 44px touch target.
const sizes: Record<Size, { plain: string; withIcon: string; box: string; icon: number }> = {
  md: { plain: "min-h-12 px-6 text-base", withIcon: "min-h-12 py-1.5 pr-1.5 pl-5 text-base", box: "size-9", icon: 18 },
  sm: { plain: "min-h-11 px-4 text-sm", withIcon: "min-h-11 py-1.5 pr-1.5 pl-4 text-sm", box: "size-8", icon: 16 },
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  /** Icon shown after the label in a small square box, e.g. "arrow". */
  icon?: IconName;
  className?: string;
  children: ReactNode;
};

type ButtonAsLink = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "children"> & {
    href: string;
  };

type ButtonAsButton = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & {
    href?: undefined;
  };

export type ButtonProps = ButtonAsLink | ButtonAsButton;

export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "md",
    icon,
    className,
    children,
    ...rest
  } = props;

  const s = sizes[size];
  const classes = cn(base, variants[variant], icon ? s.withIcon : s.plain, className);
  const content = (
    <>
      {children}
      {icon ? (
        <span
          aria-hidden="true"
          className={cn(
            "inline-flex shrink-0 items-center justify-center rounded-[1px] transition-colors",
            s.box,
            iconBox[variant],
          )}
        >
          <Icon name={icon} size={s.icon} />
        </span>
      ) : null}
    </>
  );

  if (typeof rest.href === "string") {
    const { href, ...anchorProps } = rest as ButtonAsLink;
    const isInternal = href.startsWith("/") || href.startsWith("#");
    return isInternal ? (
      <Link href={href} className={classes} {...anchorProps}>
        {content}
      </Link>
    ) : (
      <a href={href} className={classes} {...anchorProps}>
        {content}
      </a>
    );
  }

  const { type = "button", ...buttonProps } = rest as ButtonAsButton;
  return (
    <button type={type} className={classes} {...buttonProps}>
      {content}
    </button>
  );
}
