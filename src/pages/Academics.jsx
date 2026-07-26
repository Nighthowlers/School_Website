import React from 'react'
import { CheckCircle2, ShieldCheck, Cpu, HeartPulse, GraduationCap } from 'lucide-react'
import Card from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import { Link } from 'react-router-dom'
import { academicsData } from '../config/academicsData'

/**
 * Academics Page View Component
 * Dynamically displays educational stage modules, curricular focuses,
 * and academic pillars (Smart classes, STEAM lab, Physical fitness).
 */
export default function Academics() {
  const pillars = [
    {
      title: 'Visual Smart Classrooms',
      desc: 'All classes are equipped with digital interactive panels to visualize textbook chapters and keep children engaged.',
      icon: Cpu,
      color: 'text-indigo-600 bg-indigo-50 border-indigo-100'
    },
    {
      title: 'STREAM Methodology',
      desc: 'Science, Tech, Reading, Engineering, Arts, and Math concept models are woven together in daily learning activities.',
      icon: GraduationCap,
      color: 'text-emerald-700 bg-emerald-50 border-emerald-100'
    },
    {
      title: 'Physical Growth & Yoga',
      desc: 'Regular fitness classes, yoga modules, and gymnastics lessons build cardiovascular strength and team coordination.',
      icon: HeartPulse,
      color: 'text-rose-600 bg-rose-50 border-rose-100'
    }
  ]

  return (
    <main className="min-h-screen bg-alabaster py-12 md:py-20 text-left">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Section Header */}
        <div className="max-w-3xl space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-gold-accent bg-gold-light/45 px-3 py-1 rounded-full">
            Our Curriculum
          </span>
          <h1 className="text-3xl md:text-5xl font-display font-extrabold text-forest-primary tracking-tight leading-tight">
            Comprehensive Academics Built for Discovery
          </h1>
          <p className="font-sans text-base md:text-lg text-charcoal/70 leading-relaxed">
            We follow a structured progression aligning with international CBSE teaching patterns, ensuring our students grasp concepts deeply rather than memorizing facts.
          </p>
        </div>

        {/* Dynamic Curricular Stages Section */}
        <section className="space-y-8 animate-fade-in" aria-label="Academics stages detail">
          {academicsData.map((stage) => (
            <Card key={stage.id} className="border border-sage-light/45 shadow-sm p-6 md:p-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* Stage Visual */}
                <div className="lg:col-span-5 relative h-64 w-full rounded-2xl overflow-hidden bg-forest-primary/5">
                  <img 
                    src={stage.image} 
                    alt={`${stage.title} educational class`} 
                    className="w-full h-full object-cover" 
                    loading="lazy" 
                  />
                  <div className="absolute top-4 left-4">
                    <Badge variant="gold" className="font-bold tracking-wide shadow-sm">{stage.ageGroup}</Badge>
                  </div>
                </div>

                {/* Stage Content */}
                <div className="lg:col-span-7 space-y-5">
                  <h2 className="font-display text-2xl md:text-3xl font-bold text-forest-primary">
                    {stage.title}
                  </h2>
                  <p className="font-sans text-sm md:text-base text-charcoal/80 leading-relaxed">
                    {stage.description}
                  </p>
                  
                  {/* Focus Areas Checklist */}
                  <div className="space-y-3">
                    <h3 className="text-xs font-bold text-forest-primary uppercase tracking-widest border-b border-sage-light/30 pb-2">
                      Key Development Focus Areas:
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                      {stage.focusAreas.map((focus, idx) => (
                        <div key={idx} className="flex items-start gap-2.5 text-xs md:text-sm font-medium text-charcoal/90">
                          <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-gold-accent mt-0.5" />
                          <span>{focus}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </section>

        {/* Academic Pillars Highlights */}
        <section className="space-y-10" aria-label="Academic Pillars">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-forest-primary">
              Core Teaching Methodologies
            </h2>
            <p className="font-sans text-sm text-charcoal/70">
              Our classrooms are structured with modern pillars to provide kids with a balanced educational diet.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pillars.map((item, idx) => {
              const Icon = item.icon
              return (
                <Card key={idx} className="flex flex-col text-left space-y-4 border border-sage-light/40 shadow-sm p-6">
                  <div className={`h-12 w-12 rounded-xl flex items-center justify-center border ${item.color}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-forest-primary">
                    {item.title}
                  </h3>
                  <p className="font-sans text-xs md:text-sm text-charcoal/80 leading-relaxed">
                    {item.desc}
                  </p>
                </Card>
              )
            })}
          </div>
        </section>

        {/* Call to action Banner */}
        <section className="bg-sage-light/25 rounded-3xl p-8 md:p-12 text-center border border-sage-light/50 space-y-6">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-forest-primary">
            Looking to Enroll Your Child?
          </h2>
          <p className="font-sans text-sm md:text-base text-charcoal/75 max-w-xl mx-auto">
            Admissions are currently open for 2026 - 2027. Read our enrollment guidelines or speak with our administrative counselors today.
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/admissions">
              <Button variant="primary">Admissions Procedure</Button>
            </Link>
            <Link to="/contact">
              <Button variant="outline">Contact Coordinates</Button>
            </Link>
          </div>
        </section>

      </div>
    </main>
  )
}
