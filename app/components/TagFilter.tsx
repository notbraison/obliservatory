'use client'

import { getAllCategories } from '@/lib/posts'

interface TagFilterProps {
  activeTag: string | null
  onTagChange: (tag: string | null) => void
}

export function TagFilter({ activeTag, onTagChange }: TagFilterProps) {
  const categories = getAllCategories()

  return (
    <div className="flex flex-wrap gap-2 mb-12">
      <button
        onClick={() => onTagChange(null)}
        className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
          activeTag === null
            ? 'bg-primary text-white'
            : 'bg-border text-foreground hover:bg-primary hover:text-white'
        }`}
      >
        All
      </button>
      
      {categories.map(category => (
        <button
          key={category}
          onClick={() => onTagChange(category)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
            activeTag === category
              ? 'bg-primary text-white'
              : 'bg-border text-foreground hover:bg-primary hover:text-white'
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  )
}
