import React from 'react'
import { Shield, Sparkles, Heart, Compass, Target, GraduationCap } from 'lucide-react'
import Card from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import crestImg from '../assets/logo-crest.webp'

/**
 * About Page View Component
 * Showcases school vision, mission, crest values, and leadership greeting.
 */
export default function About() {
  const pillars = [
    {
      title: 'Our Vision',
      desc: 'To provide holistic quality education that fosters academic excellence, moral integrity, and social responsibility in a nurturing, encouraging environment.',
      icon: Target,
      color: 'text-forest-primary bg-forest-primary/5'
    },
    {
      title: 'Our Mission',
      desc: 'To implement concept-based learning systems, nurture individual talents, maintain a highly secure campus, and prepare global citizens with deep moral values.',
      icon: Compass,
      color: 'text-gold-accent bg-gold-accent/5'
    }
  ]

  return (
    <main className="min-h-screen bg-alabaster py-12 md:py-20 text-left">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Section Header */}
        <div className="max-w-3xl space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-gold-accent bg-gold-light/45 px-3 py-1 rounded-full">
            Who We Are
          </span>
          <h1 className="text-3xl md:text-5xl font-display font-extrabold text-forest-primary tracking-tight leading-tight">
            Nurturing Hearts and Minds Since Inception
          </h1>
          <p className="font-sans text-base md:text-lg text-charcoal/70 leading-relaxed">
            Excellence International School is built on the pillars of character, discipline, and learning, preparing students to lead in an evolving global landscape.
          </p>
        </div>

        {/* Vision & Mission Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8" aria-label="Vision and Mission">
          {pillars.map((item, idx) => {
            const Icon = item.icon
            return (
              <Card key={idx} className="flex flex-col space-y-4 p-8 border border-sage-light/45 shadow-sm">
                <div className={`h-12 w-12 rounded-xl flex items-center justify-center ${item.color}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <h2 className="font-display text-2xl font-bold text-forest-primary">
                  {item.title}
                </h2>
                <p className="font-sans text-sm md:text-base text-charcoal/80 leading-relaxed">
                  {item.desc}
                </p>
              </Card>
            )
          })}
        </section>

        {/* Brand Crest Values Callout */}
        <section className="bg-forest-primary text-white rounded-3xl p-8 md:p-12 relative overflow-hidden" aria-label="Core Values">
          {/* Subtle Background decoration */}
          <div className="absolute right-0 bottom-0 opacity-10 translate-x-12 translate-y-12">
            <img src={crestImg} alt="" className="h-96 w-auto object-contain" />
          </div>

          <div className="relative z-10 max-w-3xl space-y-6">
            <Badge variant="gold" className="uppercase font-bold tracking-wider">
              Our Core Identity
            </Badge>
            <h2 className="font-display text-3xl md:text-4xl font-bold leading-tight !text-white">
              Character. Discipline. Learning.
            </h2>
            <p className="font-sans text-sm md:text-base text-alabaster/95 leading-relaxed">
              Every policy, curriculum design, and classroom session at Excellence is structured around our core crest values. We believe that learning is incomplete without the discipline to apply it, and academic talent is fragile without strong moral character.
            </p>
            <div className="flex flex-wrap gap-6 pt-2">
              <div className="flex items-center gap-2 text-gold-accent font-semibold text-sm">
                <Shield className="h-4 w-4" />
                <span>Value-Based Guidance</span>
              </div>
              <div className="flex items-center gap-2 text-gold-accent font-semibold text-sm">
                <GraduationCap className="h-4 w-4" />
                <span>CBSE Syllabus Patterns</span>
              </div>
            </div>
          </div>
        </section>

        {/* Message from leadership */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center" aria-label="Director Message">
          <div className="lg:col-span-4 flex justify-center">
            <div className="relative p-2 border border-sage-light/50 rounded-2xl bg-white shadow-sm max-w-sm">
              <img 
                src={crestImg} 
                alt="Excellence School Official Crest" 
                className="w-full h-auto object-contain p-6" 
              />
            </div>
          </div>
          <div className="lg:col-span-8 space-y-4 text-left">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-forest-primary">
              Welcome message from the Director
            </h2>
            <blockquote className="font-sans text-sm md:text-base text-charcoal/80 leading-relaxed italic border-l-4 border-gold-accent pl-4">
              "At Excellence International School, we are dedicated to moving past simple rote learning to foster true conceptual clarity and creative insight. We pledge to maintain a safe, welcoming, and academically rigorous space where your children can discover their full potential."
            </blockquote>
            <p className="font-sans text-xs font-bold text-forest-primary uppercase tracking-widest pt-2">
              &mdash; Director, Excellence International School
            </p>
          </div>
        </section>

      </div>
    </main>
  )
}
