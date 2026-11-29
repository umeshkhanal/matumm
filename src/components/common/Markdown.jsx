import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

const safeUrl = (url) => (/^(https?:|mailto:|\/|#)/i.test(url || '') ? url : '');

/** Renders article Markdown. Raw HTML is not rendered, and unsafe URLs are dropped. */
export default function Markdown({ children }) {
  return (
    <div className="prose prose-slate max-w-none prose-headings:font-display prose-headings:tracking-tight prose-a:text-brand-600 prose-img:rounded-xl prose-pre:rounded-xl prose-pre:bg-navy-900">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        urlTransform={safeUrl}
        components={{
          a: ({ href, children: c }) => {
            const external = /^https?:/i.test(href || '');
            return (
              <a href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                {c}
              </a>
            );
          },
          img: ({ src, alt }) => <img src={src} alt={alt || ''} loading="lazy" decoding="async" />,
        }}
      >
        {children || ''}
      </ReactMarkdown>
    </div>
  );
}
