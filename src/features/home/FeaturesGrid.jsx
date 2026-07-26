import React from 'react'
import { GraduationCap, Compass, Users, ShieldCheck } from 'lucide-react'
import Card from '../../components/ui/Card'

/**
 * FeaturesGrid Component
 * Highlights the school's unique selling points (USPs)
 * styled inside a clean card layout grid.
 */
export default function FeaturesGrid() {
  const usps = [
    {
      title: 'Strong Academic System',
      description: 'Well-planned daily lessons, regular revisions, and periodic performance tracking build a solid academic base.',
      icon: GraduationCap,
      color: 'text-forest-primary bg-forest-primary/5 border-forest-primary/10'
    },
    {
      title: 'Concept-Based Learning',
      description: 'We prioritize deep cognitive understanding over memorization, developing logical, critical and analytical minds.',
      icon: Compass,
      color: 'text-gold-accent bg-gold-accent/5 border-gold-accent/10'
    },
    {
      title: 'Expert & Dedicated Faculty',
      description: 'Qualified educators monitor student progress closely, utilizing technology and interactive projects in classrooms.',
      icon: Users,
      color: 'text-emerald-700 bg-emerald-50 border-emerald-200'
    },
    {
      title: 'Safe & Secure Campus',
      description: 'CCTV surveillance, guarded entry/exit systems, and dedicated student supervisions ensure a safe sanctuary.',
      icon: ShieldCheck,
      color: 'text-blue-700 bg-blue-50 border-blue-100'
    }
  ]

  return (
    <section className="py-20 bg-white" aria-labelledby="usps-section-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-gold-accent bg-gold-light/45 px-3 py-1 rounded-full">
            Our Pillars
          </span>
          <h2 id="usps-section-title" className="text-3xl md:text-4xl font-display font-bold text-forest-primary">
            Why Excellence International School is the Best Choice
          </h2>
          <p className="font-sans text-charcoal/70 leading-relaxed">
            We merge comprehensive academics with character development to foster a nurturing and safe school environment.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {usps.map((usp, index) => {
            const IconComponent = usp.icon
            return (
              <Card
                key={index}
                className="flex flex-col text-left space-y-5 border border-sage-light/40 shadow-sm"
              >
                {/* Icon Circle */}
                <div className={`h-12 w-12 rounded-xl flex items-center justify-center border ${usp.color}`}>
                  <IconComponent className="h-6 w-6" />
                </div>

                {/* Text Description */}
                <div className="space-y-2">
                  <h3 className="font-display text-lg font-bold text-forest-primary">
                    {usp.title}
                  </h3>
                  <p className="font-sans text-sm text-charcoal/80 leading-relaxed">
                    {usp.description}
                  </p>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
