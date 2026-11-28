"use client";

import { useEffect } from "react";

/**
 * Marks the element whose id matches the URL hash with data-highlight="true".
 * Runs on load, after Next.js client-side navigation, and on hash changes.
 * (CSS :target is not reliable here: client-side navigation doesn't update it.)
 */
export function HashHighlight() {
  useEffect(() => {
    function apply() {
      document
        .querySelectorAll("[data-highlight]")
        .forEach((el) => el.removeAttribute("data-highlight"));
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (id) document.getElementById(id)?.setAttribute("data-highlight", "true");
    }
    apply();
    window.addEventListener("hashchange", apply);
    return () => window.removeEventListener("hashchange", apply);
  }, []);

  return null;
}
