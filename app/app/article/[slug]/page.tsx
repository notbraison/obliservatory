import { notFound } from 'next/navigation'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { Container } from '@/components/Container'
import { ContentRenderer } from '@/components/ContentRenderer'
import { AuthorCard } from '@/components/AuthorCard'
import { RelatedArticles } from '@/components/RelatedArticles'
import { getPostBySlug, posts } from '@/lib/posts'

interface ArticlePageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return posts.map(post => ({
    slug: post.slug,
  }))
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params
  const post = getPostBySlug(slug)

  if (!post) {
    notFound()
  }

  return (
    <>
      <Navbar />

      <main className="bg-background min-h-screen">
        {/* Cover Image */}
        <div className="w-full h-64 md:h-96 lg:h-[500px] bg-gray-200 overflow-hidden">
          <img
            src={post.coverImage}
            alt={post.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Article Content */}
        <Container size="article" className="py-12 md:py-16">
          {/* Meta and Title */}
          <article>
            <div className="mb-6">
              <span className="inline-block bg-primary text-white text-xs font-semibold px-3 py-1 rounded-full">
                {post.category}
              </span>
            </div>

            <h1 className="font-serif text-4xl md:text-5xl lg:text-5xl font-bold mb-6">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-4 mb-8 text-text-secondary">
              <time dateTime={post.date}>
                {new Date(post.date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </time>
              <span>•</span>
              <span>{post.readTime}</span>
              <span>•</span>
              <span>{post.author.name}</span>
            </div>

            {/* Author Card */}
            <AuthorCard author={post.author} />

            {/* Content */}
            <div className="prose prose-lg max-w-none mb-12">
              <ContentRenderer blocks={post.content} />
            </div>

            {/* Author Bio */}
            <section className="border-t border-b border-border py-8 my-12">
              <div className="flex gap-4 items-start">
                <img
                  src={post.author.avatar}
                  alt={post.author.name}
                  className="w-20 h-20 rounded-full object-cover flex-shrink-0"
                />
                
                <div>
                  <h3 className="font-serif font-bold text-lg mb-2">
                    About {post.author.name}
                  </h3>
                  <p className="text-text-secondary leading-relaxed">
                    {post.author.bio}
                  </p>
                </div>
              </div>
            </section>

            {/* Related Articles */}
            <RelatedArticles post={post} />
          </article>
        </Container>
      </main>

      <Footer />
    </>
  )
}
