import { cjkFriendly } from "@mdit/plugin-cjk-friendly";
import { katex } from "@mdit/plugin-katex";
import { ParseError } from "katex";
import MarkdownIt from "markdown-it";
import { h } from "./dom";

export const PDF_LINK =
  /^zotero:\/\/open-pdf\/(?:library|groups\/\d+)\/items\/[a-z0-9]+(?:\?page=[1-9]\d*)?$/i;
export const PDF_PAGE_LINK = /^#page=([1-9]\d*)$/;
export const WEB_LINK = /^https?:\/\/[^\s/]+/i;
const markdown = new MarkdownIt({ html: false, breaks: true })
  .disable("image")
  .use(cjkFriendly)
  .use(katex, { delimiters: "all", trust: false, throwOnError: true });
for (const rule of ["math_inline", "math_block"] as const) {
  const render = markdown.renderer.rules[rule]!;
  markdown.renderer.rules[rule] = (...args) => {
    try {
      return render(...args);
    } catch (error) {
      if (!(error instanceof ParseError)) throw error;
      const [tokens, index] = args;
      const { content, markup } = tokens[index];
      const close =
        markup === "\\(" ? "\\)" : markup === "\\[" ? "\\]" : markup;
      const raw = markdown.utils.escapeHtml(
        `${markup}${content.trimEnd()}${close}`,
      );
      return rule === "math_block" ? `<pre>${raw}</pre>\n` : raw;
    }
  };
}
markdown.validateLink = (url) =>
  WEB_LINK.test(url) || PDF_LINK.test(url) || PDF_PAGE_LINK.test(url);
markdown.renderer.rules.link_open = (
  tokens,
  index,
  options,
  _env,
  renderer,
) => {
  const token = tokens[index];
  const href = token.attrGet("href");
  if (href) {
    token.attrs = token.attrs?.filter(([name]) => name !== "href") ?? null;
    token.attrSet("data-sap-href", href);
  }
  return renderer.renderToken(tokens, index, options);
};

export function markdownFragment(
  doc: Document,
  text: string,
): DocumentFragment {
  const template = h(doc, "template");
  template.innerHTML = markdown.render(text);
  return template.content;
}
