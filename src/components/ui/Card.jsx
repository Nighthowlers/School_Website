import React from 'react'

/**
 * Reusable Card Wrapper Component
 * Offers a 'hoverable' property for elevation and translate animations.
 */
export default function Card({
  children,
  className = '',
  hoverable = false,
  ...props
}) {
  const baseStyles = 'bg-white rounded-2xl border border-sage-light/60 p-6 shadow-sm transition-all duration-300'
  const hoverStyles = hoverable 
    ? 'hover:-translate-y-1 hover:shadow-md hover:border-forest-primary/10 cursor-pointer' 
    : ''

  return (
    <div
      className={`${baseStyles} ${hoverStyles} ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}
