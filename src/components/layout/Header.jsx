import React, { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import logoImg from '../../assets/logo.png'
import { menuConfig } from '../../config/menuConfig'

/**
 * Header Navigation Component
 * Features glassmorphism filters, active NavLink styles, 
 * and a sliding mobile drawer utilizing Framer Motion.
 */
export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-sage-light/60 bg-white/85 backdrop-blur-md transition-all duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo Brand Link */}
          <Link to="/" className="flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-primary rounded-lg">
            <img 
              src={logoImg} 
              alt="Excellence International School Logo" 
              className="h-14 w-auto object-contain" 
            />
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Main Navigation">
            {menuConfig.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `font-display text-sm font-semibold tracking-wide transition-colors duration-200 focus-visible:outline-none focus-visible:text-gold-accent ${
                    isActive
                      ? 'text-gold-accent border-b-2 border-gold-accent pb-1'
                      : 'text-forest-primary hover:text-gold-accent'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link 
              to="/admissions" 
              className="inline-flex items-center justify-center font-display font-semibold transition-all duration-200 rounded-lg bg-forest-primary text-white hover:bg-forest-accent shadow-sm px-4 py-2 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-primary focus-visible:ring-offset-2"
            >
              Apply Now
            </Link>
          </nav>

          {/* Mobile Hamburger Button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="inline-flex items-center justify-center rounded-md p-2 text-forest-primary hover:bg-forest-primary/5 focus:outline-none"
              aria-controls="mobile-menu"
              aria-expanded={isOpen}
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer (Collapses dynamically) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden border-t border-sage-light/30 bg-white"
          >
            <nav className="space-y-1 px-4 pb-6 pt-4 flex flex-col gap-3">
              {menuConfig.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `block px-3 py-2 rounded-md font-display text-base font-semibold tracking-wide transition-all duration-200 ${
                      isActive
                        ? 'bg-gold-light/45 text-gold-accent'
                        : 'text-forest-primary hover:bg-forest-primary/5 hover:text-gold-accent'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <div className="pt-2 px-3">
                <Link
                  to="/admissions"
                  onClick={() => setIsOpen(false)}
                  className="w-full text-center block font-display font-semibold transition-all duration-200 rounded-lg bg-forest-primary text-white hover:bg-forest-accent shadow-sm px-4 py-2.5 text-sm"
                >
                  Apply Now
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
