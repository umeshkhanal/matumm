import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatDate } from '../../utils/format';
import Reveal from '../common/Reveal';
import PostCover from './PostCover';

export default function PostCard({ post, delay = 0 }) {
  return (
    <Reveal delay={delay} as="article" className="card card-hover group flex h-full flex-col overflow-hidden">
      <Link to={`/insights/${post.slug}`} className="block aspect-[16/9] overflow-hidden bg-navy-800" tabIndex={-1} aria-hidden="true">
        {post.cover_image ? (
          <img src={post.cover_image} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
        ) : (
          <PostCover post={post} className="transition duration-500 group-hover:scale-[1.03]" />
        )}
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-2 text-xs font-medium text-ink-muted">
          {post.category && <span className="rounded-full bg-brand-50 px-2.5 py-1 text-brand-700">{post.category.name}</span>}
          <time dateTime={post.published_at}>{formatDate(post.published_at)}</time>
        </div>
        <h3 className="mt-3 text-lg font-bold leading-snug">
          <Link to={`/insights/${post.slug}`} className="hover:text-brand-700">{post.title}</Link>
        </h3>
        {post.excerpt && <p className="mt-2 line-clamp-3 text-[15px] leading-relaxed text-ink-muted">{post.excerpt}</p>}
        <Link to={`/insights/${post.slug}`} className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-brand-600">
          Read article <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </Reveal>
  );
}
