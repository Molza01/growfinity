import type { ReactNode } from 'react';

/** Renders **bold** inline. Everything else is plain text (no raw HTML, so content cannot inject markup). */
function inline(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith('**') && part.endsWith('**') ? <strong key={i}>{part.slice(2, -2)}</strong> : part,
  );
}

/**
 * Renders the blog's light markdown: "## Heading", "### Subheading", "- list items",
 * and paragraphs separated by blank lines.
 */
export function ArticleBody({ content }: { content: string }) {
  const blocks = content.replace(/\r\n/g, '\n').trim().split(/\n{2,}/);
  return (
    <div className="space-y-6 text-[1.08rem] leading-[1.8] text-ink/90">
      {blocks.map((block, i) => {
        const lines = block.split('\n');
        if (block.startsWith('## ')) return <h2 key={i} className="!mt-12 text-3xl font-bold text-ink">{block.slice(3)}</h2>;
        if (block.startsWith('### ')) return <h3 key={i} className="!mt-10 text-2xl font-bold text-ink">{block.slice(4)}</h3>;
        if (lines.every((l) => l.startsWith('- ')))
          return (
            <ul key={i} className="list-disc space-y-2 pl-6 marker:text-brand">
              {lines.map((l, j) => (
                <li key={j}>{inline(l.slice(2))}</li>
              ))}
            </ul>
          );
        return <p key={i}>{inline(lines.join(' '))}</p>;
      })}
    </div>
  );
}
