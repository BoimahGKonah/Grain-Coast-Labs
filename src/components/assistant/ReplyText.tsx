import Link from "next/link";
import type { ReactNode } from "react";

/**
 * Renders an assistant reply safely, without HTML: paragraphs, "- " bullet
 * lists, **bold**, and [text](/path) links. Only site paths (starting with
 * "/"), https:// URLs and mailto: email links become links; anything else
 * stays plain text.
 */

const INLINE = /\[([^\]]+)\]\(((?:\/|https:\/\/|mailto:)[^\s)]*)\)|\*\*([^*]+)\*\*/g;

function inline(text: string, onNavigate?: () => void): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(INLINE)) {
    const index = match.index ?? 0;
    if (index > last) out.push(text.slice(last, index));
    const [, label, href, bold] = match;
    if (bold) {
      out.push(<strong key={index} className="font-semibold text-heading">{bold}</strong>);
    } else if (href.startsWith("/")) {
      out.push(
        <Link key={index} href={href} onClick={onNavigate} className="font-medium text-accent underline underline-offset-2">
          {label}
        </Link>,
      );
    } else if (href.startsWith("mailto:")) {
      out.push(
        <a key={index} href={href} className="font-medium text-accent underline underline-offset-2">
          {label}
        </a>,
      );
    } else {
      out.push(
        <a key={index} href={href} target="_blank" rel="noopener noreferrer" className="font-medium text-accent underline underline-offset-2">
          {label}
        </a>,
      );
    }
    last = index + match[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export function ReplyText({ text, onNavigate }: { text: string; onNavigate?: () => void }) {
  const blocks: ReactNode[] = [];
  let list: string[] = [];
  let para: string[] = [];

  const flushPara = () => {
    if (para.length) {
      blocks.push(<p key={`p${blocks.length}`}>{inline(para.join(" "), onNavigate)}</p>);
      para = [];
    }
  };
  const flushList = () => {
    if (list.length) {
      blocks.push(
        <ul key={`u${blocks.length}`} className="flex list-disc flex-col gap-1 pl-5">
          {list.map((item, i) => (
            <li key={i}>{inline(item, onNavigate)}</li>
          ))}
        </ul>,
      );
      list = [];
    }
  };

  for (const raw of text.split("\n")) {
    const line = raw.trim();
    if (/^[-*•]\s+/.test(line)) {
      flushPara();
      list.push(line.replace(/^[-*•]\s+/, ""));
    } else if (line === "") {
      flushPara();
      flushList();
    } else {
      flushList();
      para.push(line.replace(/^#+\s*/, ""));
    }
  }
  flushPara();
  flushList();

  return <div className="flex flex-col gap-3">{blocks}</div>;
}
