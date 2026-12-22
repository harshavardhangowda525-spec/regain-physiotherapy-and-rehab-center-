import { clinic } from './site'
import type { Faq } from './services'

export const faqs: Faq[] = [
  {
    q: 'How do I request an appointment?',
    a: `Choose a treatment, day and time in the booking card on this website and tap “Book on WhatsApp” — WhatsApp opens with your request ready to send. You can also call ${clinic.phoneDisplay}. The clinic will reply to confirm a time.`,
  },
  {
    q: 'Is my appointment confirmed when I send the request?',
    a: 'Booking opens WhatsApp with your appointment request ready to send to the clinic. Your appointment is confirmed only when the clinic replies.',
  },
  {
    q: 'What are the clinic timings?',
    a: `The clinic is open 7 days: Monday to Friday 8:00–10:00 AM and 2:00–10:00 PM, and Saturday and Sunday 9:00 AM–10:00 PM. Please call ahead if you are planning to visit at short notice.`,
  },
  {
    q: 'Who will I see at Regain?',
    a: `${clinic.doctor.name}, ${clinic.doctor.qualification}, physiotherapist at ${clinic.name}.`,
  },
  {
    q: 'What if I’m unsure which treatment to choose?',
    a: `Choose “Not sure / general” when you book. You can discuss your goals with ${clinic.doctor.name} at your visit.`,
  },
  {
    q: 'What should I bring to my first visit?',
    a: 'Bring any relevant reports, prescriptions or referral notes you already have. Wear comfortable clothing that allows you to move freely.',
  },
  {
    q: 'Do you offer physiotherapy at home?',
    a: `Yes. Home visits are available in ${clinic.homeVisitAreas.join(', ')}. The consultation at home is free; treatment after it is charged. Call ${clinic.phoneDisplay} or WhatsApp the clinic to arrange a visit.`,
  },
  {
    q: 'Where is Regain located?',
    a: `${clinic.name} is at ${clinic.fullAddress}.`,
  },
]
