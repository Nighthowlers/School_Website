import React from 'react'
import SEO from '../components/common/SEO'
import HeroSlider from '../features/home/HeroSlider'
import FeaturesGrid from '../features/home/FeaturesGrid'
import AcademicStages from '../features/home/AcademicStages'
import Accordion from '../components/ui/Accordion'
import Card from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import { Star } from 'lucide-react'
import { faqData } from '../config/faqData'

/**
 * Homepage Route View Component
 * Assemblies hero timeline, USPs cards, academics stages,
 * parent testimonials, and accordion collapsibles.
 */
export default function Home() {
  const testimonials = [
    {
      name: 'Raman Sharma',
      role: 'Parent of Grade 4 Student',
      quote: 'The focus on concept-based learning has changed how my son studies. He is no longer memorizing; he is explaining science topics practically at home.'
    },
    {
      name: 'Sneha Gupta',
      role: 'Parent of KG Student',
      quote: 'The daycare and Pre-Primary environment are exceptionally safe. The CCTV monitoring and caring staff give us complete peace of mind while at work.'
    }
  ]

  return (
    <>
      {/* SEO Document Head */}
      <SEO />

      <main className="flex-grow bg-alabaster">
        {/* Interactive Student Timeline Hero */}
        <HeroSlider />

        {/* Core Value USPs */}
        <FeaturesGrid />

        {/* Program stages cards */}
        <AcademicStages />

        {/* Parent Reviews Section */}
        <section className="py-20 bg-white" aria-labelledby="testimonials-title">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="text-center max-w-2xl mx-auto space-y-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-gold-accent bg-gold-light/45 px-3 py-1 rounded-full">
                Testimonials
              </span>
              <h2 id="testimonials-title" className="text-3xl font-display font-bold text-forest-primary">
                What Parents Say About Us
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {testimonials.map((t, idx) => (
                <Card key={idx} className="border border-sage-light/40 shadow-sm p-6 text-left space-y-4">
                  <div className="flex gap-1 text-gold-accent">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4.5 w-4.5 fill-current" />
                    ))}
                  </div>
                  <p className="font-sans text-sm text-charcoal/80 italic leading-relaxed">
                    "{t.quote}"
                  </p>
                  <div>
                    <h4 className="font-display text-sm font-bold text-forest-primary">
                      {t.name}
                    </h4>
                    <span className="text-xs text-charcoal/50">{t.role}</span>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Collapsible Accordions Section */}
        <section className="py-20 bg-sage-light/20" aria-labelledby="faqs-title">
          <div className="max-w-3xl mx-auto px-4 space-y-12">
            <div className="text-center space-y-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-gold-accent bg-gold-light/45 px-3 py-1 rounded-full">
                Support
              </span>
              <h2 id="faqs-title" className="text-3xl font-display font-bold text-forest-primary">
                Frequently Asked Questions
              </h2>
            </div>
            <div className="space-y-4 text-left">
              {faqData.map((faq, idx) => (
                <Accordion key={idx} title={faq.title}>
                  <p className="font-sans text-xs sm:text-sm text-charcoal/80 leading-relaxed">
                    {faq.content}
                  </p>
                </Accordion>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
