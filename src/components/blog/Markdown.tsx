import { Fragment, type ReactNode } from 'react';
import Link from 'next/link';
import { plain, slugify } from '@/lib/blog';

// A small Markdown renderer for blog posts, enough for long-form writing
// without an MDX toolchain: ## / ### headings (with anchors), paragraphs,
// - and 1. lists, > quotes and ``` code, plus **bold**, *italic*, `code`,
// [links](/path) and [NEED: ...] notes, which stand out so a draft's gaps
// can't be missed.

type Block =
  | { type: 'h2' | 'h3' | 'p' | 'quote'; text: string }
  | { type: 'ul' | 'ol'; items: string[] }
  | { type: 'code'; text: string; lang: string };

function parse(md: string): Block[] {
  const lines = md.replace(/\r/g, '').split('\n');
  const blocks: Block[] = [];
  let para: string[] = [];
  const flush = () => {
    if (para.length) blocks.push({ type: 'p', text: para.join(' ') });
    para = [];
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const t = line.trim();

    if (t.startsWith('```')) {
      flush();
      const lang = t.slice(3).trim();
      const code: string[] = [];
      while (++i < lines.length && !lines[i].trim().startsWith('```')) code.push(lines[i]);
      blocks.push({ type: 'code', text: code.join('\n'), lang });
    } else if (!t) {
      flush();
    } else if (t.startsWith('### ')) {
      flush();
      blocks.push({ type: 'h3', text: t.slice(4) });
    } else if (t.startsWith('## ')) {
      flush();
      blocks.push({ type: 'h2', text: t.slice(3) });
    } else if (t.startsWith('> ')) {
      flush();
      const quote = [t.slice(2)];
      while (lines[i + 1]?.trim().startsWith('> ')) quote.push(lines[++i].trim().slice(2));
      blocks.push({ type: 'quote', text: quote.join(' ') });
    } else if (/^(-|\d+\.)\s/.test(t)) {
      flush();
      const ordered = /^\d+\./.test(t);
      const marker = ordered ? /^\d+\.\s+/ : /^-\s+/;
      const items = [t.replace(marker, '')];
      while (lines[i + 1] && marker.test(lines[i + 1].trim())) items.push(lines[++i].trim().replace(marker, ''));
      blocks.push({ type: ordered ? 'ol' : 'ul', items });
    } else {
      para.push(t);
    }
  }
  flush();
  return blocks;
}

const LINK = 'text-white underline decoration-signal decoration-2 underline-offset-4 transition-[text-decoration-color] duration-300 hover:decoration-white';
const INLINE = /(\[NEED:[^\]]*\]|\*\*[^*]+\*\*|\*[^*\s][^*]*\*|`[^`]+`|\[[^\]]+\]\([^)\s]+\))/g;

function inline(text: string): ReactNode {
  return text.split(INLINE).map((part, i) => {
    if (part.startsWith('[NEED:')) {
      return (
        <mark key={i} className="bg-signal/15 px-1 text-signal">
          {part}
        </mark>
      );
    }
    if (part.startsWith('**')) return <strong key={i} className="font-medium text-white">{part.slice(2, -2)}</strong>;
    if (part.startsWith('`')) return <code key={i} className="bg-white/[0.07] px-1.5 py-0.5 font-mono text-[0.85em] text-white">{part.slice(1, -1)}</code>;
    if (/^\*[^*]/.test(part) && part.endsWith('*')) return <em key={i}>{part.slice(1, -1)}</em>;
    const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    if (link) {
      const [, label, href] = link;
      return /^(\/|#)/.test(href) ? (
        <Link key={i} href={href} className={LINK}>
          {label}
        </Link>
      ) : (
        <a key={i} href={href} target="_blank" rel="noopener noreferrer" className={LINK}>
          {label}
        </a>
      );
    }
    return <Fragment key={i}>{part}</Fragment>;
  });
}

export default function Markdown({ source }: { source: string }) {
  return (
    <div className="text-[1.0625rem] leading-[1.75] text-[#b9bcc1] sm:text-[1.125rem]">
      {parse(source).map((block, i) => {
        switch (block.type) {
          case 'h2':
            return (
              <h2 key={i} id={slugify(plain(block.text))} className="mt-20 scroll-mt-28 text-balance text-[clamp(1.75rem,2.6vw,2.5rem)] font-normal leading-[1.1] tracking-[-0.02em] text-white first:mt-0">
                {inline(block.text)}
              </h2>
            );
          case 'h3':
            return (
              <h3 key={i} className="mt-12 text-xl font-medium leading-snug text-white">
                {inline(block.text)}
              </h3>
            );
          case 'quote':
            return (
              <blockquote key={i} className="mt-10 border-l-2 border-signal pl-6 text-[1.375rem] font-light leading-snug text-white">
                {inline(block.text)}
              </blockquote>
            );
          case 'ul':
          case 'ol': {
            const Tag = block.type;
            return (
              <Tag key={i} className={`mt-6 space-y-3 pl-6 marker:text-signal ${Tag === 'ol' ? 'list-decimal' : 'list-disc'}`}>
                {block.items.map((item, j) => (
                  <li key={j} className="pl-2">
                    {inline(item)}
                  </li>
                ))}
              </Tag>
            );
          }
          case 'code':
            return (
              <pre key={i} className="mt-8 overflow-x-auto border border-white/10 bg-white/[0.03] p-5 font-mono text-sm leading-relaxed text-white/90">
                <code data-lang={block.lang || undefined}>{block.text}</code>
              </pre>
            );
          default:
            return (
              <p key={i} className="mt-6 first:mt-0">
                {inline(block.text)}
              </p>
            );
        }
      })}
    </div>
  );
}
