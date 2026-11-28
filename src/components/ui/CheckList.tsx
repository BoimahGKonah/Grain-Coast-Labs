import { cn } from "@/lib/cn";
import { Icon } from "./Icon";

type CheckListProps = {
  items: readonly string[];
  /** "lg" for larger body text (e.g. commitments). */
  size?: "md" | "lg";
  className?: string;
};

/** A list with green check marks. */
export function CheckList({ items, size = "md", className }: CheckListProps) {
  return (
    <ul className={cn("flex flex-col", size === "lg" ? "gap-4" : "gap-3", className)}>
      {items.map((item) => (
        <li
          key={item}
          className={cn("flex gap-3 text-body", size === "lg" && "text-lg")}
        >
          <Icon
            name="check"
            size={size === "lg" ? 22 : 20}
            className={cn("shrink-0 text-green", size === "lg" ? "mt-1" : "mt-0.5")}
          />
          {item}
        </li>
      ))}
    </ul>
  );
}
