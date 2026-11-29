import { cx } from '../../utils/format';

const ACCENTS = ['#3B82F6', '#22D3EE', '#8B5CF6', '#10B981', '#F59E0B', '#F43F5E'];

function accentFor(key = '') {
  let h = 0;
  for (let i = 0; i < key.length; i += 1) h = (h * 31 + key.charCodeAt(i)) >>> 0;
  return ACCENTS[h % ACCENTS.length];
}

/** Branded cover generated from the post's category and title, used when no image was uploaded. */
export default function PostCover({ post, className }) {
  const accent = accentFor(post.category?.slug || post.slug);
  return (
    <div className={cx('relative h-full w-full overflow-hidden bg-navy-900', className)} aria-hidden="true">
      <div className="absolute inset-0 grid-bg" />
      <div className="absolute -right-12 -top-16 h-48 w-48 rounded-full opacity-50 blur-3xl" style={{ background: accent }} />
      <svg className="absolute -bottom-6 -right-6 h-40 w-40 opacity-30" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="44" fill="none" stroke={accent} strokeWidth="1" strokeDasharray="2 4" />
        <circle cx="50" cy="50" r="28" fill="none" stroke={accent} strokeWidth="1" />
        <circle cx="50" cy="50" r="5" fill={accent} />
      </svg>
      <div className="relative flex h-full flex-col justify-between p-5">
        <span className="self-start rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider" style={{ color: accent, background: `${accent}1f` }}>
          {post.category?.name || 'Insights'}
        </span>
        <p className="line-clamp-3 max-w-[85%] font-display text-lg font-bold leading-snug text-white">{post.title}</p>
      </div>
    </div>
  );
}
