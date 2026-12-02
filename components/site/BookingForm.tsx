'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Loader2, CheckCircle2 } from 'lucide-react'
import { whatsappLink } from '@/lib/site'
import { track, visitorSource } from '@/lib/track'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

const bookingSchema = z.object({
  fullName: z.string().min(2, 'Please enter your full name'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(7, 'Please enter your phone number'),
  organization: z.string().optional(),
  serviceType: z.string().min(1, 'Please select a service type'),
  preferredDate: z.string().optional(),
  preferredTime: z.string().optional(),
  message: z.string().optional(),
})

type BookingData = z.infer<typeof bookingSchema>

export function BookingForm() {
  const [success, setSuccess] = useState(false)
  const { register, handleSubmit, setValue, formState: { errors, isSubmitting }, reset } = useForm<BookingData>({ resolver: zodResolver(bookingSchema) })

  const [failed, setFailed] = useState('')

  const onSubmit = async (data: BookingData) => {
    const rescue = `Hello Healths.ng, I tried to book a call on your website.\nName: ${data.fullName}\nPhone: ${data.phone}\nEmail: ${data.email}`
    setFailed('')
    try {
      const res = await fetch('/api/booking', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...data, source: visitorSource() }) })
      if (res.ok) { track('generate_lead', { form: 'booking' }); setSuccess(true); reset() } else setFailed(rescue)
    } catch { setFailed(rescue) }
  }

  if (success) {
    return (
      <div className="flex flex-col items-center gap-3 py-12 text-center">
        <CheckCircle2 size={40} className="text-brand-green" />
        <p className="font-display font-bold text-xl text-brand-charcoal">Booking request sent!</p>
        <p className="text-gray-600">We&apos;ll confirm your appointment within 24 hours.</p>
        <Button onClick={() => setSuccess(false)} variant="outline" className="mt-2">Make another booking</Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="bf-name" className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
          <Input id="bf-name" placeholder="Dr. Jane Okonkwo" {...register('fullName')} aria-invalid={!!errors.fullName} />
          {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName.message}</p>}
        </div>
        <div>
          <label htmlFor="bf-email" className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
          <Input id="bf-email" type="email" placeholder="jane@clinic.ng" {...register('email')} aria-invalid={!!errors.email} />
          {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="bf-phone" className="block text-sm font-medium text-gray-700 mb-1">Phone *</label>
          <Input id="bf-phone" type="tel" placeholder="+234 703 051 5183" {...register('phone')} aria-invalid={!!errors.phone} />
          {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
        </div>
        <div>
          <label htmlFor="bf-org" className="block text-sm font-medium text-gray-700 mb-1">Organization</label>
          <Input id="bf-org" placeholder="Your clinic / organization" {...register('organization')} />
        </div>
      </div>
      <div>
        <label htmlFor="bf-service" className="block text-sm font-medium text-gray-700 mb-1">Service Type *</label>
        <Select onValueChange={(v) => setValue('serviceType', v)}>
          <SelectTrigger id="bf-service" aria-invalid={!!errors.serviceType}>
            <SelectValue placeholder="What do you need help with?" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="healthcare-digital">Healthcare website / digital presence</SelectItem>
            <SelectItem value="professional-visibility">Researcher / professional visibility</SelectItem>
            <SelectItem value="conference-institutional">Conference or institutional website</SelectItem>
            <SelectItem value="health-media">Health media & content</SelectItem>
            <SelectItem value="training">Training & capacity building</SelectItem>
            <SelectItem value="consulting">Brand & media consulting</SelectItem>
            <SelectItem value="general">General Discovery Call</SelectItem>
          </SelectContent>
        </Select>
        {errors.serviceType && <p className="text-red-500 text-xs mt-1">{errors.serviceType.message}</p>}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="bf-date" className="block text-sm font-medium text-gray-700 mb-1">Preferred Date</label>
          <Input id="bf-date" type="date" {...register('preferredDate')} min={new Date().toISOString().split('T')[0]} />
        </div>
        <div>
          <label htmlFor="bf-time" className="block text-sm font-medium text-gray-700 mb-1">Preferred Time</label>
          <Select onValueChange={(v) => setValue('preferredTime', v)}>
            <SelectTrigger id="bf-time"><SelectValue placeholder="Select time..." /></SelectTrigger>
            <SelectContent>
              <SelectItem value="9am-11am">9:00 AM – 11:00 AM (WAT)</SelectItem>
              <SelectItem value="11am-1pm">11:00 AM – 1:00 PM (WAT)</SelectItem>
              <SelectItem value="2pm-4pm">2:00 PM – 4:00 PM (WAT)</SelectItem>
              <SelectItem value="4pm-6pm">4:00 PM – 6:00 PM (WAT)</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <div>
        <label htmlFor="bf-message" className="block text-sm font-medium text-gray-700 mb-1">Additional Notes</label>
        <Textarea id="bf-message" placeholder="Any specific topics or questions you'd like to discuss..." rows={3} {...register('message')} />
      </div>
      <Button type="submit" disabled={isSubmitting} className="w-full bg-brand-gold hover:bg-brand-gold-light text-brand-charcoal font-bold h-12">
        {isSubmitting ? <Loader2 size={16} className="animate-spin mr-2" /> : null}
        {isSubmitting ? 'Submitting...' : 'Book My Free Call'}
      </Button>
      {failed && <p role="alert" className="text-center text-sm text-red-700">We could not send your booking. <a href={whatsappLink(failed)} target="_blank" rel="noopener noreferrer" className="font-bold underline">Send these details on WhatsApp instead.</a></p>}
      <p className="text-center text-xs text-gray-500">We confirm within 24 hours. No commitment required.</p>
    </form>
  )
}
