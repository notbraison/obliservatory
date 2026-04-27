import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Obliservatory — Essays on Fintech, Agriculture & Africa',
  description: 'Read thoughtful essays on fintech, agriculture, sustainability, and technology in Africa.',
}

export default function ArticleLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
