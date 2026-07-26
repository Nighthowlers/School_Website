import React from 'react'

/**
 * Reusable Accessible Labeled Input Component
 * Includes built-in error message displays and custom focus visual rings.
 */
export default function Input({
  label,
  id,
  type = 'text',
  error = '',
  className = '',
  required = false,
  ...props
}) {
  const baseInputStyles = 'w-full px-4 py-2.5 rounded-lg border bg-white font-sans text-sm transition-all duration-200 outline-none'
  const stateStyles = error
    ? 'border-red-400 focus:border-red-500 focus:ring-1 focus:ring-red-500'
    : 'border-sage-light focus:border-forest-primary focus:ring-1 focus:ring-forest-primary'

  return (
    <div className={`text-left ${className}`}>
      {label && (
        <label
          htmlFor={id}
          className="block mb-1.5 font-display text-xs font-semibold uppercase tracking-wider text-charcoal/70"
        >
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}
      <input
        id={id}
        type={type}
        required={required}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`${baseInputStyles} ${stateStyles}`}
        {...props}
      />
      {error && (
        <span
          id={`${id}-error`}
          className="block mt-1 text-xs text-red-500 font-medium animate-fade-in"
        >
          {error}
        </span>
      )}
    </div>
  )
}
