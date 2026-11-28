import { cacheLife } from "next/cache";

/**
 * The current year, rendered on the server. Cache Components needs time
 * reads inside a cache scope; cacheLife("days") refreshes it at least daily,
 * so the footer flips to the new year within a day of January 1.
 */
export async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}
