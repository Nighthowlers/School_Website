import React from 'react'
import { Calendar, PhoneCall, FileText, CheckSquare, Shield } from 'lucide-react'
import Card from '../components/ui/Card'
import EnquiryForm from '../features/admissions/EnquiryForm'

/**
 * Admissions Page View Component
 * Showcases step-by-step registration timeline and frames the Enquiry Form.
 */
export default function Admissions() {
  const steps = [
    {
      step: 'Step 1',
      title: 'Submit Online Enquiry',
      desc: 'Fill out our brief details request form to log your child’s name, age, and class level preference.',
      icon: FileText
    },
    {
      step: 'Step 2',
      title: 'Consultation & Visit',
      desc: 'Our counselor will coordinate a scheduled campus tour and parent briefing consult.',
      icon: PhoneCall
    },
    {
      step: 'Step 3',
      title: 'Interaction & Review',
      desc: 'An informal academic review helps identify subject skills and place the child correctly.',
      icon: Calendar
    },
    {
      step: 'Step 4',
      title: 'Seat Allocation',
      desc: 'Finalize documents (Birth Cert, Aadhaar, Report card) and clear school fee structures to secure seat registration.',
      icon: CheckSquare
    }
  ]

  return (
    <main className="min-h-screen bg-alabaster py-12 md:py-20 text-left">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="max-w-3xl space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-gold-accent bg-gold-light/45 px-3 py-1 rounded-full">
            Enrollments 2026-27
          </span>
          <h1 className="text-3xl md:text-5xl font-display font-extrabold text-forest-primary tracking-tight leading-tight">
            Admissions Process Made Simple
          </h1>
          <p className="font-sans text-base md:text-lg text-charcoal/70 leading-relaxed">
            Welcome to Excellence International School. We guide you transparently through every stage of your child's enrollment.
          </p>
        </div>

        {/* Form and Process Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Process Steps */}
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-display text-2xl font-bold text-forest-primary border-b border-sage-light/35 pb-3">
              Registration Timeline
            </h2>
            <div className="space-y-6">
              {steps.map((item, idx) => {
                const Icon = item.icon
                return (
                  <div key={idx} className="flex gap-4 items-start">
                    <div className="h-10 w-10 rounded-xl bg-forest-primary/5 border border-forest-primary/10 flex items-center justify-center shrink-0 mt-0.5 text-forest-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="space-y-1">
                      <div className="text-xs font-bold text-gold-accent uppercase tracking-wider">
                        {item.step}
                      </div>
                      <h3 className="font-display font-bold text-forest-primary text-base">
                        {item.title}
                      </h3>
                      <p className="font-sans text-sm text-charcoal/80 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
            
            {/* Admissions warning card */}
            <Card className="border border-gold-accent/20 bg-gold-light/5 text-left p-6 space-y-2">
              <h4 className="font-display font-bold text-forest-primary flex items-center gap-1.5 text-sm">
                <Shield className="h-4.5 w-4.5 text-gold-accent" />
                Admission Guidelines
              </h4>
              <p className="font-sans text-xs text-charcoal/80 leading-relaxed">
                Pre-Primary registrations require age proofs (under municipal birth certificates). Transfer certificates (TC) are mandatory for admissions starting from Grade 2.
              </p>
            </Card>
          </div>

          {/* Right Column: Enquiry Form Card */}
          <div className="lg:col-span-6">
            <EnquiryForm />
          </div>

        </div>

      </div>
    </main>
  )
}
