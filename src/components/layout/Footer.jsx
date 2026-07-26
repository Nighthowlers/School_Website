import React from 'react'
import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail, Clock, ShieldCheck } from 'lucide-react'
import logoImg from '../../assets/logo.png'

/**
 * Footer Component
 * Displays dynamic structured maps, academic paths, 
 * contact card listings, and copyright details.
 */
export default function Footer() {
  return (
    <footer className="bg-forest-primary text-white border-t border-forest-accent/50">
      {/* Upper Content Section */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Column 1: School Identity */}
          <div className="space-y-4">
            <Link to="/" className="inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-accent rounded-lg">
              <img 
                src={logoImg} 
                alt="Excellence International School Crest" 
                className="h-16 w-auto object-contain brightness-0 invert" 
              />
            </Link>
            <p className="text-sm text-alabaster/70 font-sans leading-relaxed">
              Excellence International School is committed to shaping future leaders through holistic, value-based education, modern infrastructure, and concept-based learning.
            </p>
            <div className="flex items-center gap-2 text-xs font-semibold text-gold-accent bg-forest-accent/60 w-fit px-3 py-1.5 rounded-full">
              <ShieldCheck className="h-4 w-4" />
              <span>CBSE Pattern Curriculum</span>
            </div>
          </div>

          {/* Column 2: Our Academics */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-gold-accent">
              Academics
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/academics" className="text-alabaster/70 hover:text-gold-accent transition-colors duration-200">
                  Pre-Primary Education
                </Link>
              </li>
              <li>
                <Link to="/academics" className="text-alabaster/70 hover:text-gold-accent transition-colors duration-200">
                  Primary School (Grades 1-5)
                </Link>
              </li>
              <li>
                <Link to="/academics" className="text-alabaster/70 hover:text-gold-accent transition-colors duration-200">
                  Middle School (Grades 6-8)
                </Link>
              </li>
              <li>
                <Link to="/academics" className="text-alabaster/70 hover:text-gold-accent transition-colors duration-200">
                  Daycare Facility
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-gold-accent">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/about" className="text-alabaster/70 hover:text-gold-accent transition-colors duration-200">
                  Who We Are (About Us)
                </Link>
              </li>
              <li>
                <Link to="/admissions" className="text-alabaster/70 hover:text-gold-accent transition-colors duration-200">
                  Admission Procedure
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="text-alabaster/70 hover:text-gold-accent transition-colors duration-200">
                  School Gallery
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-alabaster/70 hover:text-gold-accent transition-colors duration-200">
                  Contact Coordinates
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Details & Office Hours */}
          <div className="space-y-4">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-gold-accent">
              Reach Us
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-5 w-5 shrink-0 text-gold-accent" />
                <span className="text-alabaster/70 font-sans leading-relaxed">
                  Ramghat Road, Aligarh 202001, Uttar Pradesh, India
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-gold-accent" />
                <a href="tel:+917055582117" className="text-alabaster/70 hover:text-gold-accent transition-colors duration-200">
                  +91 7055582117
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-gold-accent" />
                <a href="mailto:info@excellenceinternationalschool.com" className="text-alabaster/70 hover:text-gold-accent transition-colors duration-200">
                  info@excellenceinternationalschool.com
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 text-gold-accent" />
                <span className="text-alabaster/70 font-sans">
                  Mon - Sat: 8:00 AM - 2:00 PM
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Area */}
      <div className="bg-forest-accent py-6 border-t border-forest-accent/50 text-xs text-alabaster/60">
        <div className="mx-auto max-w-7xl px-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-sans text-center md:text-left">
            &copy; {new Date().getFullYear()} Excellence International School. All Rights Reserved.
          </p>
          <p className="font-sans text-center md:text-right">
            Designed for Excellence
          </p>
        </div>
      </div>
    </footer>
  )
}
