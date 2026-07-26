import React from 'react'

/**
 * Reusable UI Button Component
 * Supported variants: 'primary', 'secondary', 'outline'
 * Focus states are customized for WCAG keyboard accessibility.
 */
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  disabled = false,
  ...props
}) {
  // Theme styling definitions
  const baseStyles = 'inline-flex items-center justify-center font-display font-semibold transition-all duration-200 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-primary focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none'
  
  const variants = {
    primary: 'bg-forest-primary text-white hover:bg-forest-accent shadow-sm',
    secondary: 'bg-gold-accent text-forest-primary hover:bg-gold-accent/90 shadow-sm',
    outline: 'border border-forest-primary/20 text-forest-primary hover:bg-forest-primary/5'
  }

  const sizes = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-7 py-3 text-base'
  }

  const combinedStyles = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`

  return (
    <button
      type={type}
      className={combinedStyles}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  )
}
