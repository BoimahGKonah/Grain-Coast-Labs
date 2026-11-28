import "server-only";
import fs from "node:fs";
import path from "node:path";

/**
 * The founder's photo, if one has been added to public/images/ as
 * founder.jpg, founder.jpeg, founder.png or founder.webp. Returns its public
 * path (e.g. "/images/founder.jpg"), or null to keep the photo placeholder.
 * Synchronous file checks are fine here: they run once when the page is built.
 */
export function founderPhotoPath(): string | null {
  for (const ext of ["jpg", "jpeg", "png", "webp"]) {
    const file = `founder.${ext}`;
    const full = path.join(process.cwd(), "public", "images", file);
    // Skip empty files (e.g. a failed copy), which can't be shown.
    if (fs.existsSync(full) && fs.statSync(full).size > 0) {
      return `/images/${file}`;
    }
  }
  return null;
}
