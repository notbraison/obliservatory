import { Post } from '@/lib/posts'
import { ArticleCard } from './ArticleCard'

interface ArticleGridProps {
  posts: Post[]
}

export function ArticleGrid({ posts }: ArticleGridProps) {
  if (posts.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-text-secondary text-lg">
          No articles found in this category.
        </p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {posts.map(post => (
        <ArticleCard key={post.id} post={post} />
      ))}
    </div>
  )
}
