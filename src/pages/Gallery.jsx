import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react'
import Card from '../components/ui/Card'
import Badge from '../components/ui/Badge'

// Import gallery images
import img1 from '../assets/gallery/activity-1.webp'
import img2 from '../assets/gallery/activity-2.webp'
import img3 from '../assets/gallery/activity-3.webp'
import img4 from '../assets/gallery/activity-4.webp'
import img5 from '../assets/gallery/activity-5.webp'
import img6 from '../assets/gallery/activity-6.webp'
import img7 from '../assets/gallery/activity-7.webp'
import img8 from '../assets/gallery/activity-8.webp'
import img9 from '../assets/gallery/activity-9.webp'
import img10 from '../assets/gallery/activity-10.webp'
import img11 from '../assets/gallery/activity-11.webp'
import img12 from '../assets/gallery/activity-12.webp'
import img13 from '../assets/gallery/activity-13.webp'

/**
 * Gallery View Component
 * Features dynamic category filters, animated re-layouts via Framer Motion,
 * and a keyboard-accessible touch modal lightbox.
 */
export default function Gallery() {
  const [selectedFilter, setSelectedFilter] = useState('all')
  const [lightboxIndex, setLightboxIndex] = useState(null)

  const categories = [
    { key: 'all', label: 'All Photos' },
    { key: 'preschool', label: 'Preschool Study' },
    { key: 'play', label: 'Play & Sports' },
    { key: 'dining', label: 'Dining & Care' },
    { key: 'campus', label: 'Campus Life' }
  ]

  const galleryItems = [
    { id: 1, src: img1, category: 'preschool', caption: 'Preschool Playground Slides' },
    { id: 2, src: img2, category: 'play', caption: 'Creative Building Blocks Table' },
    { id: 3, src: img3, category: 'dining', caption: 'Preschool Lunch Assembly' },
    { id: 4, src: img4, category: 'play', caption: 'Sensory Dinosaur Activity' },
    { id: 5, src: img5, category: 'campus', caption: 'Student Classroom Drawing' },
    { id: 6, src: img6, category: 'dining', caption: 'Lunchtime Teacher Supervision' },
    { id: 7, src: img7, category: 'campus', caption: 'Pre-Primary Doll Play Activity' },
    { id: 8, src: img8, category: 'play', caption: 'Interactive Ring Toss Game' },
    { id: 9, src: img9, category: 'preschool', caption: 'Storytelling in Dolphin Classroom' },
    { id: 10, src: img10, category: 'preschool', caption: 'Visual Math Smartboard Study' },
    { id: 11, src: img11, category: 'dining', caption: 'Healthy Lunch Groups' },
    { id: 12, src: img12, category: 'campus', caption: 'Student Writing Development' },
    { id: 13, src: img13, category: 'preschool', caption: 'Reading Corner Library Hours' }
  ]

  const filteredItems = selectedFilter === 'all'
    ? galleryItems
    : galleryItems.filter(item => item.category === selectedFilter)

  // Keyboard navigation for lightbox
  useEffect(() => {
    if (lightboxIndex === null) return
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null)
      if (e.key === 'ArrowRight') setLightboxIndex(prev => (prev + 1) % filteredItems.length)
      if (e.key === 'ArrowLeft') setLightboxIndex(prev => (prev - 1 + filteredItems.length) % filteredItems.length)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [lightboxIndex, filteredItems])

  return (
    <main className="min-h-screen bg-alabaster py-12 md:py-20 text-left">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="max-w-3xl space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-gold-accent bg-gold-light/45 px-3 py-1 rounded-full">
            Campus Visuals
          </span>
          <h1 className="text-3xl md:text-5xl font-display font-extrabold text-forest-primary tracking-tight leading-tight">
            Explore Life at Excellence International
          </h1>
          <p className="font-sans text-base md:text-lg text-charcoal/70 leading-relaxed">
            Take a look inside our smart classroom layouts, STREAM experimental labs, dining halls, and indoor sports playrooms.
          </p>
        </div>

        {/* Dynamic Category Filter bar */}
        <div className="flex flex-wrap gap-2.5 border-b border-sage-light/35 pb-5" aria-label="Photo filters">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => {
                setSelectedFilter(cat.key)
                setLightboxIndex(null)
              }}
              type="button"
              className={`font-display text-sm font-semibold tracking-wide transition-all duration-200 rounded-full px-5 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-primary ${
                selectedFilter === cat.key
                  ? 'bg-forest-primary text-white shadow-sm'
                  : 'bg-white hover:bg-forest-primary/5 text-forest-primary border border-sage-light/45'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Dynamic Animated Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item, idx) => (
            <Card
              key={item.id}
              hoverable
              onClick={() => setLightboxIndex(idx)}
              className="group cursor-pointer overflow-hidden p-0 border border-sage-light/40 shadow-sm flex flex-col h-full"
            >
              <div className="relative aspect-4/3 w-full overflow-hidden bg-forest-primary/5">
                <img
                  src={item.src}
                  alt={item.caption}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                {/* Visual Overlay Zoom Icon */}
                <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="p-3 rounded-full bg-white/95 text-forest-primary shadow-md">
                    <Maximize2 className="h-5 w-5" />
                  </div>
                </div>
              </div>
              <div className="p-4 text-left space-y-1">
                <Badge variant="gold" className="text-[10px] uppercase font-bold tracking-wider">
                  {item.category}
                </Badge>
                <h3 className="font-display font-bold text-forest-primary text-sm line-clamp-1">
                  {item.caption}
                </h3>
              </div>
            </Card>
          ))}
        </div>

      </div>

      {/* Lightbox Modal Overlay */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/90 p-4"
            role="dialog"
            aria-modal="true"
          >
            {/* Close Button */}
            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute top-6 right-6 text-white/70 hover:text-white p-2 outline-none focus-visible:ring-2 focus-visible:ring-gold-accent rounded-lg"
              title="Close Lightbox"
            >
              <X className="h-6 w-6" />
            </button>

            {/* Lightbox Container */}
            <div className="relative flex items-center justify-center max-w-5xl w-full h-[70vh]">
              {/* Previous Button */}
              <button
                onClick={() => setLightboxIndex(prev => (prev - 1 + filteredItems.length) % filteredItems.length)}
                className="absolute left-2 md:left-6 text-white/70 hover:text-white p-3 outline-none focus-visible:ring-2 focus-visible:ring-gold-accent rounded-full bg-white/5 hover:bg-white/10 z-10"
                title="Previous Image"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>

              {/* Active Image Visual */}
              <motion.img
                key={lightboxIndex}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                src={filteredItems[lightboxIndex].src}
                alt={filteredItems[lightboxIndex].caption}
                className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
              />

              {/* Next Button */}
              <button
                onClick={() => setLightboxIndex(prev => (prev + 1) % filteredItems.length)}
                className="absolute right-2 md:right-6 text-white/70 hover:text-white p-3 outline-none focus-visible:ring-2 focus-visible:ring-gold-accent rounded-full bg-white/5 hover:bg-white/10 z-10"
                title="Next Image"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </div>

            {/* Caption & Index tag */}
            <div className="text-center mt-4 space-y-1">
              <p className="text-white font-display text-sm font-semibold tracking-wide">
                {filteredItems[lightboxIndex].caption}
              </p>
              <p className="text-white/40 text-xs font-semibold uppercase tracking-widest">
                Image {lightboxIndex + 1} of {filteredItems.length}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}
