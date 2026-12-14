import { clinic } from './site'
import type { Faq } from './services'

export const faqs: Faq[] = [
  {
    q: 'How do I request an appointment?',
    a: `Use the appointment form on this website, call ${clinic.phoneDisplay} or send a WhatsApp message. The clinic will contact you to confirm a time.`,
  },
  {
    q: 'Is my appointment confirmed when I submit the form?',
    a: 'Submitting the form sends an appointment enquiry. Your appointment is confirmed only when the clinic contacts you.',
  },
  {
    q: 'What are the clinic timings?',
    a: `Clinic timings are ${clinic.hours.display}. Please call ahead if you are planning to visit at short notice.`,
  },
  {
    q: 'Who will I see at Regain?',
    a: `${clinic.doctor.name}, ${clinic.doctor.qualification}, physiotherapist at ${clinic.name}.`,
  },
  {
    q: 'What if I’m unsure which treatment to choose?',
    a: `Select “General physiotherapy / not sure” when you enquire. You can discuss your goals with ${clinic.doctor.name} at your visit.`,
  },
  {
    q: 'What should I bring to my first visit?',
    a: 'Bring any relevant reports, prescriptions or referral notes you already have. Wear comfortable clothing that allows you to move freely.',
  },
  {
    q: 'Where is Regain located?',
    a: `${clinic.name} is at ${clinic.fullAddress}.`,
  },
]
