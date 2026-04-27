import type { Metadata } from 'next'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { Container } from '@/components/Container'

export const metadata: Metadata = {
  title: 'About — Obliservatory',
  description: 'Learn about Obli and Obliservatory, a platform for essays on fintech, agriculture, and technology in Africa.',
}

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <main className="bg-background min-h-screen">
        <Container size="article" className="py-16 md:py-24">
          <article>
            <h1 className="font-serif text-5xl font-bold mb-8">About Obliservatory</h1>

            <div className="space-y-8 text-lg leading-relaxed">
              <p>
                Obliservatory is a platform for deep thinking about some of the most pressing issues facing the world today. It focuses on the intersection of technology, economics, and development—particularly as these forces shape Africa.
              </p>

              <h2 className="font-serif text-3xl font-bold mt-12 mb-4">About Obli</h2>

              <div className="flex flex-col md:flex-row gap-8 items-start">
                <div className="flex-shrink-0">
                  <img
                    src="/placeholder-user.jpg"
                    alt="Obli"
                    className="w-32 h-32 rounded-lg object-cover"
                  />
                </div>

                <div className="flex-1">
                  <p>
                    Obli is a writer and analyst focused on fintech, agriculture, and sustainable development. With a background in technology and economics, they bring analytical rigor to complex topics that are often oversimplified in mainstream media.
                  </p>

                  <p className="mt-4">
                    Their writing explores how digital innovation, financial technology, and new business models are reshaping developing economies—and what this means for billions of people.
                  </p>
                </div>
              </div>

              <h2 className="font-serif text-3xl font-bold mt-12 mb-4">Focus Areas</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="border border-border rounded-lg p-6">
                  <h3 className="font-serif text-xl font-bold mb-3">Fintech</h3>
                  <p className="text-text-secondary">
                    How digital financial services are transforming banking, lending, and payments—especially in emerging markets.
                  </p>
                </div>

                <div className="border border-border rounded-lg p-6">
                  <h3 className="font-serif text-xl font-bold mb-3">Agriculture</h3>
                  <p className="text-text-secondary">
                    Technology, markets, and policy challenges in feeding the world while building sustainable food systems.
                  </p>
                </div>

                <div className="border border-border rounded-lg p-6">
                  <h3 className="font-serif text-xl font-bold mb-3">Sustainability</h3>
                  <p className="text-text-secondary">
                    Climate adaptation, renewable energy, and the economic transitions required for a sustainable future.
                  </p>
                </div>

                <div className="border border-border rounded-lg p-6">
                  <h3 className="font-serif text-xl font-bold mb-3">Technology in Africa</h3>
                  <p className="text-text-secondary">
                    How technology is reshaping economies, creating new opportunities, and raising new challenges.
                  </p>
                </div>
              </div>

              <h2 className="font-serif text-3xl font-bold mt-12 mb-4">Get in Touch</h2>

              <p>
                Have a story idea or want to discuss these topics? You can reach Obli via email or on social media.
              </p>

              <div className="flex flex-wrap gap-4 mt-6">
                <a
                  href="mailto:hello@obliservatory.com"
                  className="inline-block px-6 py-2 bg-primary text-white rounded-lg hover:opacity-90 transition-opacity"
                >
                  Email
                </a>
                <a
                  href="#"
                  className="inline-block px-6 py-2 border border-primary text-primary hover:bg-primary hover:text-white transition-colors rounded-lg"
                >
                  Twitter
                </a>
                <a
                  href="#"
                  className="inline-block px-6 py-2 border border-primary text-primary hover:bg-primary hover:text-white transition-colors rounded-lg"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </article>
        </Container>
      </main>

      <Footer />
    </>
  )
}
