import Link from 'next/link'
import { Post } from '@/lib/posts'

interface ArticleCardProps {
  post: Post
}

export function ArticleCard({ post }: ArticleCardProps) {
  return (
    <Link href={`/article/${post.slug}`}>
      <article className="group cursor-pointer h-full flex flex-col">
        <div className="relative w-full h-48 overflow-hidden rounded-lg mb-4 bg-gray-200">
          <img
            src={post.coverImage}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>

        <div className="flex-1 flex flex-col">
          <div className="inline-block mb-3 self-start">
            <span className="bg-primary text-white text-xs font-semibold px-2.5 py-1 rounded-full">
              {post.category}
            </span>
          </div>

          <h2 className="text-xl font-serif font-bold mb-2 group-hover:text-primary transition-colors line-clamp-2">
            {post.title}
          </h2>

          <p className="text-text-secondary text-sm mb-4 flex-1 line-clamp-2">
            {post.excerpt}
          </p>

          <div className="flex items-center justify-between text-xs text-text-secondary pt-4 border-t border-border">
            <span>{post.author.name}</span>
            <span>{post.readTime}</span>
          </div>
        </div>
      </article>
    </Link>
  )
}
