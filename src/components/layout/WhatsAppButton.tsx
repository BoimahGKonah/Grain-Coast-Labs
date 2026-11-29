import { contactInfo } from "@/data/navigation";

/**
 * Floating WhatsApp icon (no box), above the Ask Grain button. A plain link
 * (no JavaScript) that opens a WhatsApp chat with a ready-typed greeting.
 * "Chat on WhatsApp" appears beside it on hover and keyboard focus.
 *
 * The icon is a filled green bubble with a dark phone so it stays visible on
 * both light paper and the near-black bands it floats over. theme-ink
 * supplies the bright green and the dark ink used inside it.
 */
export function WhatsAppButton() {
  return (
    <a
      href={contactInfo.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="group theme-ink fixed right-4 bottom-[4.5rem] z-[55] inline-flex size-12 items-center justify-center rounded-full drop-shadow-md transition-transform hover:scale-105"
    >
      <svg viewBox="0 0 24 24" width="44" height="44" aria-hidden="true" focusable="false">
        {/* Speech bubble */}
        <path
          d="M3 21l1.4-4.6A9.2 9.2 0 1 1 7.6 19.7L3 21z"
          className="fill-green stroke-none"
        />
        {/* Phone handset */}
        <path
          d="M9.2 7.7c.3-.4.8-.4 1 0l.9 1.7c.2.3.1.7-.2.9l-.5.4c.6 1.3 1.6 2.3 2.9 2.9l.4-.5c.2-.3.6-.4.9-.2l1.7.9c.4.2.4.7 0 1l-.6.6c-.6.6-1.5.7-2.3.4-2.2-.9-3.9-2.6-4.8-4.8-.3-.8-.2-1.7.4-2.3l.2-1z"
          className="fill-night stroke-none"
        />
      </svg>
      {/* Hover/focus label; the aria-label above is what screen readers use. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-full mr-2 rounded-control border border-line-strong bg-night px-3 py-2 text-sm font-medium whitespace-nowrap text-heading opacity-0 shadow-lg transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
      >
        Chat on WhatsApp
      </span>
    </a>
  );
}
