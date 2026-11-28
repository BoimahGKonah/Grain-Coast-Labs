import { cn } from "@/lib/cn";
import { Icon, type IconName } from "./Icon";

type IconTileProps = {
  name: IconName;
  tone?: "accent" | "green" | "blue";
  className?: string;
};

const tones = {
  accent: "text-accent",
  green: "text-green",
  blue: "text-blue",
};

/** Decorative icon in a rounded tile, used at the top of cards. */
export function IconTile({ name, tone = "accent", className }: IconTileProps) {
  return (
    <span
      className={cn(
        "inline-flex size-12 shrink-0 items-center justify-center rounded-tile bg-surface-2",
        tones[tone],
        className,
      )}
    >
      <Icon name={name} />
    </span>
  );
}
