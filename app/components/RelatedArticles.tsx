import { Post, getRelatedPosts } from '@/lib/posts'
import { ArticleCard } from './ArticleCard'

interface RelatedArticlesProps {
  post: Post
}

export function RelatedArticles({ post }: RelatedArticlesProps) {
  const relatedPosts = getRelatedPosts(post, 3)

  if (relatedPosts.length === 0) {
    return null
  }

  return (
    <section className="mt-16 pt-12 border-t border-border">
      <h3 className="font-serif text-2xl font-bold mb-8">More Stories</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {relatedPosts.map(relatedPost => (
          <ArticleCard key={relatedPost.id} post={relatedPost} />
        ))}
      </div>
    </section>
  )
}
