import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Sparkles, BookOpen } from 'lucide-react'
import { Link } from 'react-router-dom'
import Button from '../../components/ui/Button'

// Import local high-quality assets
import assemblyImg from '../../assets/hero-banner.webp'
import classesImg from '../../assets/pre-primary.webp'
import stemImg from '../../assets/primary.webp'
import sportsImg from '../../assets/day-care.webp'
import artsImg from '../../assets/gallery/activity-2.webp'

/**
 * Interactive Timeline Journey Component: "A Day at Excellence"
 * Compact version designed to fit standard screens without overflow.
 */
export default function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0)
  const autoPlayRef = useRef(null)

  const steps = [
    {
      time: '08:00 AM',
      icon: '🌅',
      label: 'Morning Assembly',
      title: 'Character & Spiritual Focus',
      description: 'The school day starts with morning prayers, general assembly, and moral briefings to align minds for discipline and learning.',
      image: assemblyImg,
      stats: [
        { label: 'Participation', value: '100%' },
        { label: 'Daily Focus', value: 'Values & Ethics' }
      ]
    },
    {
      time: '09:00 AM',
      icon: '📚',
      label: 'Interactive Classes',
      title: 'Concept-Based Learning',
      description: 'Textbooks come alive through smart boards and peer discussions, focusing on understanding principles rather than memorization.',
      image: classesImg,
      stats: [
        { label: 'Method', value: 'Interactive' },
        { label: 'Structure', value: 'Concept-Led' }
      ]
    },
    {
      time: '11:00 AM',
      icon: '🧪',
      label: 'STREAM & Labs',
      title: 'Hands-On Discovery',
      description: 'Science lab hours allow students to conduct live experiments, bridging theoretical chemistry and physics with real-world insight.',
      image: stemImg,
      stats: [
        { label: 'Labs', value: 'STREAM Tech' },
        { label: 'Approach', value: 'Experiential' }
      ]
    },
    {
      time: '01:00 PM',
      icon: '⚽',
      label: 'Sports & Play',
      title: 'Physical Development',
      description: 'Indoor & outdoor physical fitness programs, yoga sessions, and athletics help students build team spirit and motor skills.',
      image: sportsImg,
      stats: [
        { label: 'Sports', value: 'Yoga & Athletics' },
        { label: 'Tracking', value: 'Health First' }
      ]
    },
    {
      time: '03:00 PM',
      icon: '🎨',
      label: 'Arts & Creativity',
      title: 'Visual & Performing Arts',
      description: 'Creative music, dance, drawing, and theatrical projects spark imagination, fostering emotional intelligence and design thinking.',
      image: artsImg,
      stats: [
        { label: 'Programs', value: 'Music & Arts' },
        { label: 'Goal', value: 'Creative Expression' }
      ]
    }
  ]

  const startAutoplay = () => {
    stopAutoplay()
    autoPlayRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % steps.length)
    }, 8000)
  }

  const stopAutoplay = () => {
    if (autoPlayRef.current) {
      clearInterval(autoPlayRef.current)
    }
  }

  useEffect(() => {
    startAutoplay()
    return () => stopAutoplay()
  }, [])

  const currentStep = steps[activeIndex]

  return (
    <section 
      onMouseEnter={stopAutoplay}
      onMouseLeave={startAutoplay}
      className="relative h-[480px] md:h-[530px] lg:h-[560px] w-full bg-forest-primary overflow-hidden" 
      aria-label="A Day at Excellence: Student Journey"
    >
      {/* Background Image Container with Crossfade Animations */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${currentStep.image})` }}
          />
        </AnimatePresence>
        
        {/* Layered Overlays for Optimal Text Readability */}
        <div className="absolute inset-0 bg-black/45" />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-primary/95 via-forest-primary/75 to-transparent" />
      </div>

      {/* Main Overlay Content */}
      <div className="absolute inset-0 z-10 flex items-center">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          
          {/* Left Column: Frosted Glass Information Display Card */}
          <div className="lg:col-span-7 text-left space-y-4 md:space-y-5">
            
            {/* Timeline Tag */}
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest bg-gold-accent/20 text-gold-accent border border-gold-accent/30 shadow-sm">
              <Sparkles className="h-2.5 w-2.5 animate-pulse" />
              A Day at Excellence
            </span>

            {/* Step Heading Block */}
            <div className="min-h-[120px] flex flex-col justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                  className="space-y-2"
                >
                  <div className="text-gold-accent font-display text-lg font-bold tracking-tight">
                    {currentStep.time} &mdash; {currentStep.label}
                  </div>
                  <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight !text-white leading-[1.2] drop-shadow-sm">
                    {currentStep.title}
                  </h1>
                  <p className="font-sans text-xs sm:text-sm md:text-base !text-white/80 leading-relaxed max-w-xl">
                    {currentStep.description}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Dynamic Step-specific Statistics */}
            <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-3 min-h-[50px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="col-span-2 grid grid-cols-2 gap-4"
                >
                  {currentStep.stats.map((stat, i) => (
                    <div key={i} className="space-y-0.5 text-left">
                      <div className="text-lg md:text-xl font-display font-extrabold text-gold-accent">
                        {stat.value}
                      </div>
                      <div className="text-[10px] font-semibold text-white/50 uppercase tracking-widest">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Action Row */}
            <div className="flex flex-wrap gap-3 pt-1">
              <Link to="/admissions" className="focus-visible:outline-none">
                <Button variant="secondary" className="flex items-center gap-2 group px-5 py-2.5 text-xs md:text-sm">
                  <span>Admissions Procedure</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </Button>
              </Link>
              <Link to="/contact" className="focus-visible:outline-none">
                <Button variant="outline" className="border-white/35 text-white hover:bg-white/10 flex items-center gap-2 px-5 py-2.5 text-xs md:text-sm">
                  <BookOpen className="h-4 w-4 text-gold-accent" />
                  <span>Enquire Now</span>
                </Button>
              </Link>
            </div>

          </div>

          {/* Right Column: Timeline Interactive Progress Nav (Desktop version) */}
          <div className="hidden lg:col-span-5 lg:flex flex-col items-end">
            <nav className="flex flex-col gap-2.5 w-72" aria-label="Timeline navigation">
              {steps.map((step, idx) => {
                const isActive = activeIndex === idx
                return (
                  <button
                    key={idx}
                    onClick={() => {
                      setActiveIndex(idx)
                      startAutoplay()
                    }}
                    type="button"
                    className={`flex items-center justify-between w-full p-3 rounded-xl border text-left transition-all duration-300 outline-none focus-visible:ring-2 focus-visible:ring-gold-accent ${
                      isActive 
                        ? 'bg-white/10 backdrop-blur-md border-gold-accent/40 shadow-sm translate-x-[-6px]' 
                        : 'border-white/5 bg-black/10 hover:bg-white/5 hover:border-white/10 text-white/70 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="text-lg" role="img" aria-label={step.label}>{step.icon}</span>
                      <div>
                        <span className="block text-[10px] font-semibold uppercase tracking-wider text-white/50">
                          {step.time}
                        </span>
                        <span className="block text-xs font-bold font-display">
                          {step.label}
                        </span>
                      </div>
                    </div>
                    {isActive && (
                      <motion.div 
                        layoutId="active-bar"
                        className="h-1.5 w-1.5 rounded-full bg-gold-accent"
                      />
                    )}
                  </button>
                )
              })}
            </nav>
          </div>

        </div>
      </div>

      {/* Floating Timeline Navigator (Mobile / Touch Devices) */}
      <div className="absolute bottom-5 left-0 right-0 z-20 flex justify-center gap-2 px-4 lg:hidden">
        {steps.map((step, idx) => {
          const isActive = activeIndex === idx
          return (
            <button
              key={idx}
              onClick={() => {
                setActiveIndex(idx)
                startAutoplay()
              }}
              type="button"
              className={`flex items-center justify-center p-2 rounded-full transition-all duration-300 outline-none focus-visible:ring-2 focus-visible:ring-gold-accent ${
                isActive 
                  ? 'bg-gold-accent text-forest-primary scale-110 shadow-sm' 
                  : 'bg-black/45 text-white/70 border border-white/5 hover:bg-black/60'
              }`}
              title={step.label}
            >
              <span className="text-xs" role="img" aria-label={step.label}>{step.icon}</span>
            </button>
          )
        })}
      </div>
    </section>
  )
}
