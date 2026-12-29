// Turns a raw HTML snippet from the CMS (Custom Header Scripts) into real React elements so they
// can be rendered inside <head>. React can't inject an HTML string into <head> directly, so the
// snippet is split into its top-level <script>, <style>, <noscript>, <meta>, <link> and <base> tags.
import { createElement, type ReactNode } from "react";

// Attribute text may itself contain ">" inside quotes, e.g. onload="if(a>b)..."
const ATTRS = `((?:[^>"']|"[^"]*"|'[^']*')*?)`;
// Matches every top-level tag, so a snippet with any number of scripts/tags is handled
const TAG_RE = new RegExp(
  `<!--[\\s\\S]*?-->|<(script|style|noscript)\\b${ATTRS}>([\\s\\S]*?)<\\/\\1\\s*>|<(meta|link|base)\\b${ATTRS}\\/?>`,
  "gi",
);
const ATTR_RE = /([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g;

// HTML attribute names that React expects in camelCase
const PROP_NAMES: Record<string, string> = {
  class: "className",
  charset: "charSet",
  crossorigin: "crossOrigin",
  "http-equiv": "httpEquiv",
  referrerpolicy: "referrerPolicy",
  nomodule: "noModule",
  fetchpriority: "fetchPriority",
  hreflang: "hrefLang",
  imagesrcset: "imageSrcSet",
  imagesizes: "imageSizes",
};
const BOOLEAN_ATTRS = new Set(["async", "defer", "nomodule"]);

function parseAttrs(source: string): Record<string, string | boolean> {
  const props: Record<string, string | boolean> = {};
  for (const [, rawName, dq, sq, bare] of source.matchAll(ATTR_RE)) {
    const name = rawName.toLowerCase();
    // React can't render string event handlers (onload="..."), so skip them
    if (name.startsWith("on")) continue;
    const value = dq ?? sq ?? bare;
    props[PROP_NAMES[name] ?? name] = BOOLEAN_ATTRS.has(name)
      ? true
      : (value ?? "");
  }
  return props;
}

export default function RawHeadTags({
  html,
}: {
  html: string | null | undefined;
}) {
  if (!html) return null;
  const nodes: ReactNode[] = [];
  let i = 0;
  for (const m of html.matchAll(TAG_RE)) {
    const [, pairTag, pairAttrs, body, voidTag, voidAttrs] = m;
    const key = `raw-head-${i++}`;
    if (pairTag) {
      const props = parseAttrs(pairAttrs);
      nodes.push(
        createElement(pairTag.toLowerCase(), {
          ...props,
          key,
          ...(body.trim() ? { dangerouslySetInnerHTML: { __html: body } } : {}),
        }),
      );
    } else if (voidTag) {
      nodes.push(
        createElement(voidTag.toLowerCase(), { ...parseAttrs(voidAttrs), key }),
      );
    }
  }
  return <>{nodes}</>;
}
