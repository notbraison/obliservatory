'use client'

import { useState, useMemo } from 'react'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { Container } from '@/components/Container'
import { FeaturedArticle } from '@/components/FeaturedArticle'
import { ArticleGrid } from '@/components/ArticleGrid'
import { TagFilter } from '@/components/TagFilter'
import { Sidebar } from '@/components/Sidebar'
import { posts, getFeaturedPosts, getPostsByCategory } from '@/lib/posts'

export default function HomePage() {
  const [activeTag, setActiveTag] = useState<string | null>(null)
  
  const featuredPost = getFeaturedPosts()[0]
  
  const filteredPosts = useMemo(() => {
    if (activeTag === null) {
      return posts.filter(p => !p.featured)
    }
    return getPostsByCategory(activeTag).filter(p => !p.featured)
  }, [activeTag])

  return (
    <>
      <Navbar />
      
      <main className="bg-background">
        <Container className="py-12 md:py-16">
          {/* Featured Article Section */}
          {featuredPost && (
            <section className="mb-16 md:mb-20">
              <FeaturedArticle post={featuredPost} />
            </section>
          )}

          {/* Tag Filter */}
          <section className="mb-12">
            <TagFilter activeTag={activeTag} onTagChange={setActiveTag} />
          </section>

          {/* Main Content Grid with Sidebar */}
          <section>
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              <div className="lg:col-span-3">
                <ArticleGrid posts={filteredPosts} />
              </div>
              <Sidebar />
            </div>
          </section>
        </Container>
      </main>

      <Footer />
    </>
  )
}
