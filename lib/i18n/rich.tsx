import { Fragment, type ReactNode } from "react";

/**
 * Text with links or styling inside a sentence, so each language can put them
 * where its grammar needs them:
 *   rich("See our <a>Privacy Policy</a>.", { a: (c) => <Link href="…">{c}</Link> })
 */
export function rich(
  text: string,
  tags: Record<string, (children: string) => ReactNode>,
): ReactNode {
  return text.split(/(<(\w+)>.*?<\/\2>)/g).map((part, i, parts) => {
    // split() also returns the captured tag name after each match: skip it
    if (i % 3 === 2) return null;
    if (i % 3 === 0) return part;
    const name = parts[i + 1];
    const inner = part.slice(name.length + 2, -(name.length + 3));
    return <Fragment key={i}>{tags[name]?.(inner) ?? inner}</Fragment>;
  });
}

/** Fills {placeholders}: fill("Yr {n}", { n: 5 }) → "Yr 5" */
export function fill(text: string, values: Record<string, string | number>) {
  return text.replace(/\{(\w+)\}/g, (m, k) => String(values[k] ?? m));
}
