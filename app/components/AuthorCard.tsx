import { Post } from '@/lib/posts'

interface AuthorCardProps {
  author: Post['author']
}

export function AuthorCard({ author }: AuthorCardProps) {
  return (
    <div className="flex gap-4 items-start bg-gray-50 p-6 rounded-lg my-8">
      <img
        src={author.avatar}
        alt={author.name}
        className="w-16 h-16 rounded-full object-cover flex-shrink-0"
      />
      
      <div className="flex-1">
        <h3 className="font-serif font-bold text-lg mb-2">{author.name}</h3>
        <p className="text-text-secondary text-sm leading-relaxed mb-4">
          {author.bio}
        </p>
        <button className="text-primary hover:underline text-sm font-medium">
          Follow
        </button>
      </div>
    </div>
  )
}
