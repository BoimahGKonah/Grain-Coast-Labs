# Photos

Put real photos here (JPG or PNG, at least 1600px wide), then use them with
`ResponsiveImage` in place of a `PhotoPlaceholder`:

```tsx
import workshop from "@/assets/photos/workshop.jpg";
import { ResponsiveImage } from "@/components/ui";

<ResponsiveImage src={workshop} alt="Students at a coding workshop in Monrovia" />
```

Rules for this site:
- Real Liberian people, photographed with their consent. No stock photos of
  public figures.
- Always write alt text that says what the photo shows.
- Next.js resizes each photo and serves AVIF or WebP automatically, so you
  can add the original file; there is no need to compress it first.

## Founder photo (About page)

Save the portrait as `public/images/founder.jpg` (or `.png` / `.webp`). The
About page shows it automatically in place of the placeholder; no code change
needed. Use a portrait (taller than wide, about 3:4), at least 900px wide.
The founder's name and role are set in `src/content/about.ts`.
