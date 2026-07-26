import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

/**
 * Reusable Accessible Accordion Component
 * Uses Framer Motion for smooth height expansions.
 * Handles keyboard interaction via default button tags.
 */
export default function Accordion({ items, className = '' }) {
  const [openIndex, setOpenIndex] = useState(null)

  const toggleIndex = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <div className={`space-y-3 ${className}`}>
      {items.map((item, index) => {
        const isOpen = openIndex === index
        
        return (
          <div
            key={index}
            className="rounded-xl border border-sage-light/60 bg-white overflow-hidden shadow-sm transition-all duration-300 hover:border-forest-primary/10"
          >
            <button
              type="button"
              onClick={() => toggleIndex(index)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between px-5 py-4 text-left font-display font-semibold text-forest-primary hover:bg-forest-primary/5 transition-colors duration-200 outline-none focus-visible:bg-forest-primary/5"
            >
              <span className="pr-4">{item.title}</span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-forest-primary/70 transition-transform duration-300 ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="px-5 pb-5 pt-1 font-sans text-sm text-charcoal/80 leading-relaxed border-t border-sage-light/30">
                    {item.content}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
