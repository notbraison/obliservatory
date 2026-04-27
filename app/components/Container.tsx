import React from 'react'

interface ContainerProps {
  children: React.ReactNode
  className?: string
  size?: 'default' | 'article' | 'full'
}

export function Container({ children, className = '', size = 'default' }: ContainerProps) {
  let maxWidthClass = 'max-w-7xl'
  
  if (size === 'article') {
    maxWidthClass = 'max-w-article'
  } else if (size === 'full') {
    maxWidthClass = 'w-full'
  }

  return (
    <div className={`mx-auto px-5 md:px-10 lg:px-20 ${maxWidthClass} ${className}`}>
      {children}
    </div>
  )
}
