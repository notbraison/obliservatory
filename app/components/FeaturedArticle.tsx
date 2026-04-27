import Link from 'next/link'
import Image from 'next/image'
import { Post } from '@/lib/posts'

interface FeaturedArticleProps {
  post: Post
}

export function FeaturedArticle({ post }: FeaturedArticleProps) {
  return (
    <Link href={`/article/${post.slug}`}>
      <article className="group cursor-pointer">
        <div className="relative w-full h-64 md:h-96 lg:h-[500px] overflow-hidden rounded-lg mb-6 bg-gray-200">
          <img
            src={post.coverImage}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        
        <div>
          <div className="inline-block mb-4">
            <span className="bg-primary text-white text-xs font-semibold px-3 py-1 rounded-full">
              {post.category}
            </span>
          </div>

          <h1 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold mb-4 group-hover:text-primary transition-colors">
            {post.title}
          </h1>

          <p className="text-lg text-text-secondary mb-4 leading-relaxed">
            {post.excerpt}
          </p>

          <div className="flex items-center gap-4 text-sm text-text-secondary">
            <span>{post.author.name}</span>
            <span>•</span>
            <time dateTime={post.date}>
              {new Date(post.date).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </time>
            <span>•</span>
            <span>{post.readTime}</span>
          </div>
        </div>
      </article>
    </Link>
  )
}
