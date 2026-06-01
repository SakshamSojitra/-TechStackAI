import { useMemo } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';
import { FiCopy } from 'react-icons/fi';

export default function MarkdownMessage({ content, onCopy }) {
  const components = useMemo(
    () => ({
      code({ inline, className, children, ...props }) {
        if (inline) {
          return (
            <code className="rounded bg-black/30 px-1.5 py-0.5 font-mono text-[0.92em] text-accent" {...props}>
              {children}
            </code>
          );
        }

        return (
          <code className={className} {...props}>
            {children}
          </code>
        );
      },
    }),
    []
  );

  return (
    <div className="group relative rounded-3xl border border-white/10 bg-white/5 p-4">
      <button
        type="button"
        onClick={() => onCopy?.(content)}
        className="absolute right-4 top-4 rounded-full border border-white/10 bg-bg/80 p-2 text-slate-400 opacity-0 transition group-hover:opacity-100 hover:text-white"
      >
        <FiCopy />
      </button>
      <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeHighlight]} components={components}>
        {content}
      </ReactMarkdown>
    </div>
  );
}
