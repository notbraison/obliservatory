import { ContentBlock } from '@/lib/posts'

interface ContentRendererProps {
  blocks: ContentBlock[]
}

export function ContentRenderer({ blocks }: ContentRendererProps) {
  return (
    <>
      {blocks.map((block, index) => {
        switch (block.type) {
          case 'paragraph':
            return (
              <p key={index} className="text-lg leading-relaxed mb-6 text-foreground">
                {block.text}
              </p>
            )

          case 'heading':
            return (
              <h2 key={index} className="font-serif text-2xl font-bold mt-8 mb-4 text-foreground">
                {block.text}
              </h2>
            )

          case 'quote':
            return (
              <blockquote 
                key={index} 
                className="border-l-4 border-primary pl-6 italic text-lg text-text-secondary my-6 py-2"
              >
                <p className="mb-2">{block.text}</p>
                {block.author && (
                  <footer className="text-sm font-medium text-foreground">
                    — {block.author}
                  </footer>
                )}
              </blockquote>
            )

          case 'image':
            return (
              <figure key={index} className="my-8">
                <img
                  src={block.src}
                  alt={block.caption || 'Article image'}
                  className="w-full rounded-lg"
                />
                {block.caption && (
                  <figcaption className="text-sm text-text-secondary mt-3 text-center italic">
                    {block.caption}
                  </figcaption>
                )}
              </figure>
            )

          case 'list':
            return (
              <ul key={index} className="list-disc list-inside space-y-2 mb-6 text-lg leading-relaxed">
                {block.items?.map((item, itemIndex) => (
                  <li key={itemIndex} className="text-foreground">
                    {item}
                  </li>
                ))}
              </ul>
            )

          default:
            return null
        }
      })}
    </>
  )
}
