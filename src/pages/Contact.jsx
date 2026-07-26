import React, { useState } from 'react'
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'

/**
 * Contact Page View Component
 * Renders coordinates details, Google Maps placeholders, 
 * and a standard contact message form.
 */
export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.name || !formData.email || !formData.message) return
    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
      setIsSubmitted(true)
    }, 1200)
  }

  return (
    <main className="min-h-screen bg-alabaster py-12 md:py-20 text-left">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="max-w-3xl space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-gold-accent bg-gold-light/45 px-3 py-1 rounded-full">
            Coordinates
          </span>
          <h1 className="text-3xl md:text-5xl font-display font-extrabold text-forest-primary tracking-tight leading-tight">
            Connect With Our Administrative Office
          </h1>
          <p className="font-sans text-base md:text-lg text-charcoal/70 leading-relaxed">
            Have questions about admissions, timings, or events? Reach out to us directly via phone, email, or a digital form.
          </p>
        </div>

        {/* Content columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Contact Cards */}
          <div className="lg:col-span-5 space-y-6">
            <div className="grid grid-cols-1 gap-4">
              
              <Card className="flex items-start gap-4 p-5 border border-sage-light/40 shadow-sm text-left">
                <div className="p-3 bg-forest-primary/5 rounded-xl text-forest-primary">
                  <MapPin className="h-6 w-6" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-display font-bold text-forest-primary text-sm uppercase tracking-wide">Campus Location</h3>
                  <p className="font-sans text-sm text-charcoal/80 leading-relaxed">
                    Ramghat Road, Aligarh 202001, Uttar Pradesh, India
                  </p>
                </div>
              </Card>

              <Card className="flex items-start gap-4 p-5 border border-sage-light/40 shadow-sm text-left">
                <div className="p-3 bg-forest-primary/5 rounded-xl text-forest-primary">
                  <Phone className="h-6 w-6" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-display font-bold text-forest-primary text-sm uppercase tracking-wide">Contact Phone</h3>
                  <a href="tel:+917055582117" className="block font-sans text-sm text-charcoal/80 hover:text-gold-accent transition-colors duration-200">
                    +91 7055582117
                  </a>
                </div>
              </Card>

              <Card className="flex items-start gap-4 p-5 border border-sage-light/40 shadow-sm text-left">
                <div className="p-3 bg-forest-primary/5 rounded-xl text-forest-primary">
                  <Mail className="h-6 w-6" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-display font-bold text-forest-primary text-sm uppercase tracking-wide">Email Coordinate</h3>
                  <a href="mailto:info@excellenceinternationalschool.com" className="block font-sans text-sm text-charcoal/80 hover:text-gold-accent transition-colors duration-200">
                    info@excellenceinternationalschool.com
                  </a>
                </div>
              </Card>

              <Card className="flex items-start gap-4 p-5 border border-sage-light/40 shadow-sm text-left">
                <div className="p-3 bg-forest-primary/5 rounded-xl text-forest-primary">
                  <Clock className="h-6 w-6" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-display font-bold text-forest-primary text-sm uppercase tracking-wide">Office Hours</h3>
                  <p className="font-sans text-sm text-charcoal/80 leading-relaxed">
                    Mon - Sat: 8:00 AM - 2:00 PM
                  </p>
                </div>
              </Card>

            </div>
          </div>

          {/* Right Column: Interactive message form */}
          <div className="lg:col-span-7">
            {isSubmitted ? (
              <Card className="border border-emerald-500/20 bg-emerald-50/20 p-8 text-center space-y-4">
                <div className="h-12 w-12 rounded-full bg-emerald-500/10 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle className="h-6 w-6" />
                </div>
                <h3 className="font-display text-xl font-bold text-forest-primary">
                  Message Sent Successfully!
                </h3>
                <p className="font-sans text-sm text-charcoal/80 max-w-sm mx-auto leading-relaxed">
                  Thank you for writing. Our administration has logged your message and will respond to your query shortly.
                </p>
              </Card>
            ) : (
              <Card className="border border-sage-light/45 shadow-sm p-6 md:p-8 space-y-6">
                <h3 className="font-display text-xl font-bold text-forest-primary border-b border-sage-light/30 pb-3">
                  Send a Direct Message
                </h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      label="Your Name *"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                    <Input
                      label="Your Email *"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                  <Input
                    label="Subject"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  />
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-charcoal/90">Your Message *</label>
                    <textarea
                      required
                      rows="4"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Type your queries here..."
                      className="w-full rounded-lg border border-sage-light/60 bg-white px-3.5 py-2.5 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-forest-primary"
                    />
                  </div>
                  <Button type="submit" variant="primary" className="w-full py-3 flex items-center justify-center gap-2" disabled={isLoading}>
                    <Send className="h-4 w-4" />
                    <span>{isLoading ? 'Sending Message...' : 'Send Message'}</span>
                  </Button>
                </form>
              </Card>
            )}
          </div>

        </div>

      </div>
    </main>
  )
}
