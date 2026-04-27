import Link from 'next/link'
import { getLatestPosts } from '@/lib/posts'

export function Sidebar() {
  const latestPosts = getLatestPosts(5)

  return (
    <aside className="hidden lg:block">
      <div className="sticky top-24">
        <h3 className="font-serif text-xl font-bold mb-6">Latest Stories</h3>
        
        <ul className="space-y-6">
          {latestPosts.map(post => (
            <li key={post.id}>
              <Link 
                href={`/article/${post.slug}`}
                className="group"
              >
                <h4 className="font-serif font-bold text-sm mb-2 group-hover:text-primary transition-colors line-clamp-2">
                  {post.title}
                </h4>
                <p className="text-xs text-text-secondary">
                  {post.readTime}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  )
}
