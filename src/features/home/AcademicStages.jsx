import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import Card from '../../components/ui/Card'
import Badge from '../../components/ui/Badge'
import { academicsData } from '../../config/academicsData'

/**
 * AcademicStages Component
 * Renders the primary stages grid using configured list details.
 */
export default function AcademicStages() {
  return (
    <section className="py-20 bg-sage-light/20" aria-labelledby="academic-stages-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-gold-accent bg-gold-light/45 px-3 py-1 rounded-full">
            Our Curriculum
          </span>
          <h2 id="academic-stages-title" className="text-3xl md:text-4xl font-display font-bold text-forest-primary">
            Nurturing Journeys at Every Academic Stage
          </h2>
          <p className="font-sans text-charcoal/70 leading-relaxed">
            Our academic structure is designed to support development from early childhood care up to advanced middle school prep levels.
          </p>
        </div>

        {/* Stages Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {academicsData.map((stage) => (
            <Card
              key={stage.id}
              hoverable
              className="flex flex-col h-full overflow-hidden border border-sage-light/40 shadow-sm"
            >
              {/* Stage Visual */}
              <div className="relative h-44 -mx-6 -mt-6 mb-6 overflow-hidden bg-forest-primary/5">
                <img
                  src={stage.image}
                  alt={`${stage.title} educational activity`}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute top-3 left-3">
                  <Badge variant="gold">{stage.ageGroup}</Badge>
                </div>
              </div>

              {/* Card Meta Content */}
              <div className="flex-grow flex flex-col justify-between space-y-4">
                <div className="space-y-2 text-left">
                  <h3 className="font-display text-xl font-bold text-forest-primary">
                    {stage.title}
                  </h3>
                  <p className="font-sans text-sm text-charcoal/80 leading-relaxed">
                    {stage.description}
                  </p>
                </div>

                {/* Focus List */}
                <ul className="space-y-2 text-left pt-2 border-t border-sage-light/30">
                  {stage.focusAreas.slice(0, 3).map((focus, index) => (
                    <li key={index} className="flex items-center gap-2 text-xs font-medium text-charcoal/90">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-gold-accent" />
                      <span>{focus}</span>
                    </li>
                  ))}
                </ul>

                {/* Footer Link Action */}
                <div className="pt-2 text-left">
                  <Link
                    to="/academics"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest-primary hover:text-gold-accent transition-colors duration-200 group"
                  >
                    <span>Curriculum Details</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
