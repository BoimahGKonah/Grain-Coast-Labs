import Image, { type ImageProps } from "next/image";
import { cn } from "@/lib/cn";

type Aspect = "aspect-[4/3]" | "aspect-video" | "aspect-square" | "aspect-[3/4]";

type ResponsiveImageProps = Omit<ImageProps, "alt" | "fill" | "width" | "height" | "sizes"> & {
  /**
   * Required. Describe what the photo shows and why it matters, e.g.
   * "Students at a coding workshop in Monrovia". Use "" only for purely
   * decorative images, and say so with `decorative`.
   */
  alt: string;
  /** Set true (with alt="") for decorative images screen readers should skip. */
  decorative?: boolean;
  /** Fixed aspect ratio, so the page never jumps while the image loads. */
  aspect?: Aspect;
  /**
   * How wide the image is shown, for picking the right file size.
   * Default suits a half-width image on desktop, full width on phones.
   */
  sizes?: string;
  /** Rounded corners and border like the photo placeholders. */
  framed?: boolean;
  /** Which part of the photo stays visible when it is cropped to the frame. */
  focus?: "center" | "top";
  className?: string;
};

/**
 * Real-photo replacement for PhotoPlaceholder. Wraps next/image, which
 * resizes the photo, serves AVIF/WebP (see next.config.ts) and lazy-loads it
 * unless `priority` is set (use priority only for an image at the top of
 * the page).
 *
 * Usage:
 *   import photo from "@/assets/photos/workshop.jpg";
 *   <ResponsiveImage src={photo} alt="Students at a coding workshop in Monrovia" />
 */
export function ResponsiveImage({
  alt,
  decorative = false,
  aspect = "aspect-[4/3]",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  framed = true,
  focus = "center",
  className,
  ...imageProps
}: ResponsiveImageProps) {
  if (!decorative && alt.trim() === "") {
    throw new Error(
      "ResponsiveImage: alt text is required. Describe the photo, or pass decorative with alt=\"\".",
    );
  }

  return (
    <div
      className={cn(
        "relative w-full overflow-hidden",
        aspect,
        framed && "rounded-card border border-line bg-surface-2",
        className,
      )}
    >
      <Image
        {...imageProps}
        alt={decorative ? "" : alt}
        fill
        sizes={sizes}
        className={cn("object-cover", focus === "top" ? "object-top" : "object-center")}
      />
    </div>
  );
}
