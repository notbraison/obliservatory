'use client'

import Link from 'next/link'
import { Container } from './Container'

export function Navbar() {
  return (
    <nav className="border-b border-border bg-background sticky top-0 z-50">
      <Container className="flex items-center justify-between py-6">
        <Link href="/" className="flex items-center gap-2">
          <div className="font-serif text-2xl font-bold text-foreground">
            Obliservatory
          </div>
        </Link>
        
        <div className="hidden md:flex items-center gap-8">
          <Link 
            href="/" 
            className="text-foreground hover:text-primary transition-colors"
          >
            Essays
          </Link>
          <Link 
            href="/about" 
            className="text-foreground hover:text-primary transition-colors"
          >
            About
          </Link>
        </div>

        <div className="md:hidden">
          <button className="text-foreground text-xl">
            ☰
          </button>
        </div>
      </Container>
    </nav>
  )
}
