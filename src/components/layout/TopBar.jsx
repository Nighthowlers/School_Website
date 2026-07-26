import React from 'react'
import { Phone, Mail, Sparkles } from 'lucide-react'

/**
 * TopBar Component
 * Displays main school contact detail tags and standard admissions open notices.
 */
export default function TopBar() {
  return (
    <div className="bg-forest-primary text-alabaster border-b border-forest-accent/50 py-2 px-4 text-xs">
      <div className="mx-auto max-w-7xl flex flex-col sm:flex-row justify-between items-center gap-2">
        {/* Left Side: Contact Details */}
        <div className="flex flex-wrap justify-center gap-4 text-alabaster/90">
          <a
            href="tel:+917055582117"
            className="flex items-center gap-1.5 hover:text-gold-accent transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold-accent rounded"
          >
            <Phone className="h-3 w-3 text-gold-accent" />
            <span className="font-sans font-medium">+91 7055582117</span>
          </a>
          <a
            href="mailto:info@excellenceinternationalschool.com"
            className="flex items-center gap-1.5 hover:text-gold-accent transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold-accent rounded"
          >
            <Mail className="h-3 w-3 text-gold-accent" />
            <span className="font-sans font-medium">info@excellenceinternationalschool.com</span>
          </a>
        </div>

        {/* Right Side: Admissions Indicator Badge */}
        <div className="flex items-center gap-1.5 text-gold-accent font-semibold tracking-wide">
          <Sparkles className="h-3.5 w-3.5 animate-pulse" />
          <span className="font-display uppercase">Admissions Open 2026 - 2027</span>
        </div>
      </div>
    </div>
  )
}
