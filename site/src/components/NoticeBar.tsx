import { ArrowRight } from 'lucide-react'
import {
  blogIndexHref,
  blogPosts,
  featuredPost,
  formatDate,
  latestPostsExcluding,
  postHref,
} from '@/data/blog'

/**
 * Site-wide announcement strip pinned under the header.
 *
 * Wide screens show two lines: the featured note, then the three newest notes
 * that are not the featured one. Below 900px it collapses to the minimal
 * single-line bar with just the featured note. Rendered on the server as real
 * anchors, so every link is crawlable and works without JavaScript.
 */
export function NoticeBar({ currentSlug }: { currentSlug?: string }) {
  const featured = featuredPost()
  if (!featured || featured.slug === currentSlug) return null

  const latest = latestPostsExcluding(featured.slug, 3)
  const pinned = Boolean(featured.featured)

  return (
    <aside className="notice" aria-label="Featured and latest notes">
      <div className="notice__featured">
        <div className="wrap notice__inner">
          <span className="notice__tag">
            <span className="notice__pulse" aria-hidden="true" />
            {pinned ? 'Featured' : 'New'}
          </span>

          <a className="notice__link" href={postHref(featured.slug)}>
            <span className="notice__title">{featured.title}</span>
            <ArrowRight className="notice__arrow" size={14} aria-hidden="true" />
          </a>

          <time className="notice__date" dateTime={featured.date}>
            {formatDate(featured.date)}
          </time>

          <a className="notice__all" href={blogIndexHref}>
            All {blogPosts.length} notes
          </a>
        </div>
      </div>

      {latest.length > 0 ? (
        <div className="notice__latest">
          <div className="wrap notice__latest-inner">
            <span className="notice__label">Latest</span>
            <ol className="notice__latest-list">
              {latest.map((post) => (
                <li key={post.slug}>
                  <a className="notice__latest-link" href={postHref(post.slug)}>
                    <span className="notice__latest-title">{post.title}</span>
                    <time dateTime={post.date}>{formatDate(post.date)}</time>
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </div>
      ) : null}
    </aside>
  )
}
