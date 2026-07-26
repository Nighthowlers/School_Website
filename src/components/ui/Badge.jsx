import React from 'react'

/**
 * Reusable Badge Component
 * Useful for grade categories, status chips (Admissions Open) and label highlights.
 */
export default function Badge({
  children,
  variant = 'gold',
  className = '',
  ...props
}) {
  const baseStyles = 'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider font-display'
  
  const variants = {
    gold: 'bg-gold-light text-gold-accent border border-gold-accent/10',
    forest: 'bg-forest-primary/5 text-forest-primary border border-forest-primary/10',
    success: 'bg-emerald-50 text-emerald-700 border border-emerald-200'
  }

  return (
    <span
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </span>
  )
}
