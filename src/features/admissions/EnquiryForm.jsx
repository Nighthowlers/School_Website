import React, { useState } from 'react'
import { Sparkles, CheckCircle } from 'lucide-react'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Input from '../../components/ui/Input'
import Badge from '../../components/ui/Badge'
import { validateName, validatePhone, validateGrade } from '../../utils/validators'


/**
 * Admissions EnquiryForm Component
 * Features validation error handling, loading states, 
 * and a success completion screen.
 */
export default function EnquiryForm() {
  const [formData, setFormData] = useState({
    parentName: '',
    studentName: '',
    phone: '',
    grade: '',
    message: ''
  })
  
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    // Clear errors as user types
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Validate form inputs
    const newErrors = {
      parentName: validateName(formData.parentName),
      studentName: validateName(formData.studentName),
      phone: validatePhone(formData.phone),
      grade: validateGrade(formData.grade)
    }

    // Clean up empty error strings
    const activeErrors = Object.keys(newErrors).reduce((acc, key) => {
      if (newErrors[key]) acc[key] = newErrors[key]
      return acc
    }, {})

    if (Object.keys(activeErrors).length > 0) {
      setErrors(activeErrors)
      return
    }

    setIsSubmitting(true)
    
    // Simulate API request delay
    setTimeout(() => {
      setIsSubmitting(false)
      setIsSubmitted(true)
    }, 1500)
  }

  if (isSubmitted) {
    return (
      <Card className="border border-emerald-500/20 bg-emerald-50/20 p-8 text-center space-y-4">
        <div className="h-12 w-12 rounded-full bg-emerald-500/10 text-emerald-600 flex items-center justify-center mx-auto">
          <CheckCircle className="h-6 w-6" />
        </div>
        <h3 className="font-display text-2xl font-bold text-forest-primary">
          Enquiry Submitted!
        </h3>
        <p className="font-sans text-sm text-charcoal/80 max-w-sm mx-auto leading-relaxed">
          Thank you for reaching out. Our admissions office has received your request and will contact you at <strong className="text-forest-primary">{formData.phone}</strong> within 24 working hours.
        </p>
      </Card>
    )
  }

  return (
    <Card className="border border-sage-light/45 shadow-sm p-6 md:p-8 space-y-6">
      <div className="text-left space-y-1">
        <Badge variant="gold" className="text-[10px] uppercase font-bold tracking-wider">
          Enquiry Form 2026-27
        </Badge>
        <h3 className="font-display text-xl font-bold text-forest-primary flex items-center gap-1.5">
          <Sparkles className="h-5 w-5 text-gold-accent" />
          Request Admission Details
        </h3>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 text-left">
        <Input
          label="Parent/Guardian Full Name"
          name="parentName"
          value={formData.parentName}
          onChange={handleChange}
          error={errors.parentName}
          required
        />
        <Input
          label="Student Full Name"
          name="studentName"
          value={formData.studentName}
          onChange={handleChange}
          error={errors.studentName}
          required
        />
        <Input
          label="Contact Mobile Number"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          error={errors.phone}
          required
          placeholder="e.g. 7055582117"
        />

        {/* Grade Selector Dropdown */}
        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-charcoal/90">
            Admissions Class/Grade *
          </label>
          <select
            name="grade"
            value={formData.grade}
            onChange={handleChange}
            className={`w-full rounded-lg border bg-white px-3.5 py-2.5 font-sans text-sm transition-all focus:outline-none focus:ring-2 focus:ring-forest-primary ${
              errors.grade ? 'border-red-500' : 'border-sage-light/60'
            }`}
          >
            <option value="">Select a Grade</option>
            <option value="daycare">Daycare (1.5 Yrs+)</option>
            <option value="nursery">Pre-Primary (Nursery/KG)</option>
            <option value="primary">Primary School (Grades 1-5)</option>
            <option value="middle">Middle School (Grades 6-8)</option>
          </select>
          {errors.grade && (
            <p className="text-[11px] font-medium text-red-500">{errors.grade}</p>
          )}
        </div>

        {/* Message Input Box */}
        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-charcoal/90">
            Additional Message (Optional)
          </label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows="3"
            placeholder="Type any questions or request campus tour..."
            className="w-full rounded-lg border border-sage-light/60 bg-white px-3.5 py-2.5 font-sans text-sm transition-all focus:outline-none focus:ring-2 focus:ring-forest-primary"
          />
        </div>

        <Button
          type="submit"
          variant="primary"
          className="w-full py-3 mt-2"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Sending Request...' : 'Submit Admission Enquiry'}
        </Button>
      </form>
    </Card>
  )
}
