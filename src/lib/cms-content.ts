import sanitizeHtml from "sanitize-html";
import { isPinterestPinPage } from "@/lib/cms-image";

const allowedTags = [
  "p", "br", "h1", "h2", "h3", "strong", "b", "em", "i", "u", "span",
  "ul", "ol", "li", "blockquote", "table", "thead", "tbody", "tr",
  "th", "td", "a", "img", "figure", "figcaption", "hr",
];

/** Keep CMS markup safe and preserve a single page-level H1 for the article title. */
export function sanitizeCmsContent(value: unknown) {
  const safe = sanitizeHtml(String(value ?? "").slice(0, 500_000), {
    allowedTags,
    allowedAttributes: {
      a: ["href", "title", "rel"],
      img: ["src", "alt", "title", "width", "height"],
      "*": ["colspan", "rowspan", "style"],
    },
    allowedStyles: {
      "*": {
        "font-size": [/^(?:\d+(?:\.\d+)?(?:px|pt|em|rem|%)|xx-small|x-small|small|medium|large|x-large|xx-large|smaller|larger)$/i],
        "font-weight": [/^(?:normal|bold|bolder|lighter|[1-9]00)$/i],
        "font-style": [/^(?:normal|italic|oblique)$/i],
        "font-family": [/^[\w ,"'-]{1,100}$/],
        "text-decoration": [/^(?:none|underline|line-through|overline)(?:\s+(?:underline|line-through|overline))*$/i],
        "text-align": [/^(?:left|right|center|justify|start|end)$/i],
        "text-indent": [/^-?(?:0|\d+(?:\.\d+)?(?:px|pt|em|rem|%))$/i],
        "letter-spacing": [/^-?(?:normal|0|\d+(?:\.\d+)?(?:px|pt|em|rem))$/i],
        "word-spacing": [/^-?(?:normal|0|\d+(?:\.\d+)?(?:px|pt|em|rem))$/i],
        "white-space": [/^(?:normal|nowrap|pre|pre-wrap|pre-line|break-spaces)$/i],
        "vertical-align": [/^(?:baseline|sub|super|top|middle|bottom|text-top|text-bottom)$/i],
        "line-height": [/^(?:normal|\d+(?:\.\d+)?(?:px|pt|em|rem|%)?)$/i],
        "color": [/^(?:#[\da-f]{3,8}|(?:rgb|rgba|hsl|hsla)\([\d.% ,/]+\)|[a-z]{3,20})$/i],
        "background-color": [/^(?:#[\da-f]{3,8}|(?:rgb|rgba|hsl|hsla)\([\d.% ,/]+\)|[a-z]{3,20})$/i],
        "margin-top": [/^(?:0|\d+(?:\.\d+)?(?:px|pt|em|rem|%))$/i],
        "margin-right": [/^(?:0|\d+(?:\.\d+)?(?:px|pt|em|rem|%))$/i],
        "margin-bottom": [/^(?:0|\d+(?:\.\d+)?(?:px|pt|em|rem|%))$/i],
        "margin-left": [/^(?:0|\d+(?:\.\d+)?(?:px|pt|em|rem|%))$/i],
        "padding-top": [/^(?:0|\d+(?:\.\d+)?(?:px|pt|em|rem|%))$/i],
        "padding-right": [/^(?:0|\d+(?:\.\d+)?(?:px|pt|em|rem|%))$/i],
        "padding-bottom": [/^(?:0|\d+(?:\.\d+)?(?:px|pt|em|rem|%))$/i],
        "padding-left": [/^(?:0|\d+(?:\.\d+)?(?:px|pt|em|rem|%))$/i],
      },
    },
    allowedSchemes: ["http", "https", "mailto"],
    transformTags: {
      h1: sanitizeHtml.simpleTransform("h2", {}, true),
      a: sanitizeHtml.simpleTransform("a", { rel: "noopener noreferrer" }, true),
    },
    exclusiveFilter: (frame) => frame.tag === "img" && isPinterestPinPage(frame.attribs.src ?? ""),
  });

  let normalized = safe
    .replace(/<figure>\s*(?:<figcaption>\s*<\/figcaption>)?\s*<\/figure>/gi, "")
    .replace(/<h([23])>\s*(<figure\b[\s\S]*?<\/figure>)\s*([\s\S]*?)\s*<\/h\1>/gi, (_match, level: string, figure: string, text: string) => `${figure}${text.trim() ? `<h${level}>${text}</h${level}>` : ""}`)
    .replace(/<h([23])>([\s\S]*?)<\/h\1>/gi, (_match, level: string, inner: string) => {
      const block = /<(?:p|table|ul|ol|figure|blockquote|hr)\b/i.exec(inner);
      if (!block || block.index === undefined) return `<h${level}>${inner}</h${level}>`;
      const heading = inner.slice(0, block.index).trim();
      const body = inner.slice(block.index).trim();
      return heading.replace(/<[^>]*>/g, "").trim()
        ? `<h${level}>${heading}</h${level}>${body}`
        : body;
    })
    .replace(/<h([23])>([\s\S]*?)<\/h\1>/gi, (_match, level: string, text: string) => `<h${level}>${text.replace(/(?:<br\s*\/?\s*>)+/gi, " ").trim()}</h${level}>`);

  const firstH2 = normalized.search(/<h2\b/i);
  const firstH3 = normalized.search(/<h3\b/i);
  if (firstH3 >= 0 && (firstH2 < 0 || firstH3 < firstH2)) {
    normalized = normalized.replace(/<h3\b([^>]*)>([\s\S]*?)<\/h3>/i, "<h2$1>$2</h2>");
  }
  return normalized;
}


/** Refresh only the known legacy roadmap passages; preserve historical source years. */
export function reviseAgenticRoadmap(html: string) {
  const refreshed = html
    .replace(/<h2>How to Become an Agentic AI Engineer in India in 2026: Skills, Roadmap, Projects (?:&amp;|&) Salary<\/h2>/i, "")
    .replace("opportunities in India in 2026.", "opportunities in India in 2027.")
    .replace("2. Why Is Agentic AI Becoming Important in 2026?", "2. Why Learn Agentic AI in 2027?")
    .replace("7. Agentic AI Engineer Salary in India in 2026", "7. Researching Agentic AI Engineer Salaries in India")
    .replace("<h3>RAG allows an AI application to retrieve relevant information from external documents or databases before generating an answer.</h3>", "<h3>4.3 Retrieval-Augmented Generation (RAG)</h3><p>RAG allows an AI application to retrieve relevant information from external documents or databases before generating an answer.</p>")
    .replace("These figures are for GenAI Developers, not a dedicated Agentic AI Engineer salary survey.", "These are historical 2026 figures for GenAI Developers, not a dedicated 2027 Agentic AI Engineer salary survey. Check current local job descriptions and dated salary sources before using them.");
  return /<h3\b[^>]*>\s*Project 3:/i.test(refreshed) ? refreshed : refreshed.replace(
    "<p><strong>Problem:</strong> Researching a technical topic manually takes time.</p>",
    "<h3>Project 3: AI Research Assistant</h3><p><strong>Problem:</strong> Researching a technical topic manually takes time.</p>",
  );
}
