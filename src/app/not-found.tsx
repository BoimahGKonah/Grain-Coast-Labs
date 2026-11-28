import type { Metadata } from "next";
import { Button, Container, Eyebrow } from "@/components/ui";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

/** Shown for any URL that doesn't exist (and for notFound() calls). */
export default function NotFound() {
  return (
    <section aria-labelledby="not-found-heading" className="relative isolate overflow-hidden">
      <div
        aria-hidden="true"
        className="bg-hero-glow pointer-events-none absolute -top-1/3 right-[-15%] -z-10 size-[min(900px,120vw)]"
      />
      <Container className="flex flex-col items-start gap-6 py-24 md:py-32">
        <Eyebrow>Error 404</Eyebrow>
        <h1 id="not-found-heading" className="max-w-3xl text-4xl md:text-6xl">
          We couldn&apos;t find that page.
        </h1>
        <p className="max-w-2xl text-lg text-lead">
          The link may be old, or the address may have a typo. Try the homepage,
          or tell us what you were looking for.
        </p>
        <div className="flex flex-wrap gap-4">
          <Button href="/" icon="arrow">
            Go to the homepage
          </Button>
          <Button href="/contact" variant="ghost">
            Contact us
          </Button>
        </div>
      </Container>
    </section>
  );
}
