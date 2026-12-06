import { profile } from "../settings";
import { template } from "../settings";
import katex from "katex";

export function highlightAuthor(authors: string): string {
  const author = authors.split(", ");
  if (author.includes(profile.author_name)) {
    return authors.replace(
      profile.author_name,
      `<span class='font-medium underline'>${profile.author_name}</span>`,
    );
  }
  return authors;
}

export function trimExcerpt(excerpt: string): string {
  const excerptLength = template.excerptLength;
  return excerpt.length > excerptLength
    ? `${excerpt.substring(0, excerptLength)}...`
    : excerpt;
}

export function renderLatex(text: string): string {
  if (!text) return text;

  // Display math: $$...$$ (non-greedy)
  let result = text.replace(/\$\$([\s\S]*?)\$\$/g, (match, math) => {
    try {
      return katex.renderToString(math.trim(), {
        throwOnError: false,
        displayMode: true,
      });
    } catch {
      return match;
    }
  });

  // Inline math: $...$ (non-greedy)
  result = result.replace(/\$([^\$]+)\$/g, (match, math) => {
    try {
      return katex.renderToString(math, {
        throwOnError: false,
        displayMode: false,
      });
    } catch {
      return match;
    }
  });

  return result;
}
