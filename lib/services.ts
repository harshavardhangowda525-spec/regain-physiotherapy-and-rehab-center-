import { clinic } from './site'
/**
 * Physiotherapy services — the NINE services confirmed by the client on 21 Dec 2026,
 * in the client's order. "Not sure / General" is a booking option, not a service.
 *
 * Old URLs from the six-service site are permanently redirected in next.config.ts
 * (see LEGACY_SLUGS below).
 *
 * Copy is deliberately general and educational: no guaranteed outcomes, no success
 * rates, no recovery timelines, no diagnosis. NEW COPY AWAITS CLIENT REVIEW (see HANDOVER.md).
 */

export type Faq = { q: string; a: string }

export type ServicePhoto = {
  src: string
  width: number
  height: number
  alt: string
  /** CSS object-position: the part of the photo that must stay in view when it is cropped to the 3:2 frame. */
  focus?: string
  /** 'contain' shows the whole image (for charts/infographics that must not be cropped). */
  fit?: 'cover' | 'contain'
}

export type Service = {
  slug: string
  /** Card title — as named by the client. */
  name: string
  /** Page H1, written for local search. */
  heading: string
  seoTitle: string
  seoDescription: string
  summary: string
  intro: string
  conditions: string[]
  whoMayBenefit: string[]
  approach: string[]
  expect: string[]
  faqs: Faq[]
  related: string[]
  /** Client-supplied service photo (never a picture of Dr. Anandharaj). */
  photo: ServicePhoto | null
  /** Line illustration, used when there is no photo yet. */
  art: 'spine' | 'sprint' | 'shoulder' | 'knee' | 'strength' | 'stairs' | 'home'
}

const photo = (slug: string, width: number, height: number, alt: string, focus = '50% 50%', fit: 'cover' | 'contain' = 'cover'): ServicePhoto => ({ src: `/services/${slug}.webp`, width, height, alt, focus, fit })

export const services: Service[] = [
  {
    slug: 'joint-pain-management',
    name: 'Joints Pain Management',
    heading: 'Joint Pain Physiotherapy in Parappana Agrahara',
    seoTitle: 'Joint Pain Physiotherapy in Parappana Agrahara | Regain',
    seoDescription:
      'Physiotherapy assessment and care for knee, shoulder, hip, neck and back joint pain at Regain Physiotherapy & Rehab, Parappana Agrahara, Bangalore.',
    summary:
      'Reaching overhead, climbing stairs or getting up from a chair can make joint pain more noticeable. An assessment explores how range, strength and movement affect those tasks.',
    intro:
      'Joint pain often shows up in everyday moments — kneeling, climbing stairs, reaching overhead or turning your neck. A physiotherapy assessment looks at how the joint moves, how the surrounding muscles support it and which daily tasks you would like to manage more comfortably.',
    conditions: [
      'Knee, hip, shoulder, elbow, wrist or ankle pain with daily tasks',
      'Neck and back stiffness or discomfort',
      'Joint stiffness that makes routine activities harder',
      'Reduced range of movement in a joint',
    ],
    whoMayBenefit: [
      'Adults noticing joint pain or stiffness during everyday activities',
      'People whose work involves repetitive lifting, kneeling or reaching',
      'Anyone who wants guidance on staying active with joint discomfort',
    ],
    approach: [
      'A conversation about when the pain appears and what you want to achieve',
      'Assessment of joint range, strength and movement control',
      'A personalised plan that may include exercise therapy and manual therapy, as clinically appropriate',
      'Advice on pacing and modifying daily activities',
    ],
    expect: [
      'Questions about which tasks feel difficult',
      'Gentle movement and strength testing',
      'A clear explanation of the plan and any home exercises',
    ],
    faqs: [
      { q: 'Which joints can be assessed?', a: 'Shoulders, elbows, wrists, hips, knees, ankles, the neck and the back can all be discussed. Call the clinic if you are unsure whether your concern is suitable.' },
      { q: 'Do I need a doctor’s referral?', a: 'You can contact the clinic directly to enquire. If you already have reports or referral notes, bring them to your visit.' },
      { q: 'How many sessions will I need?', a: 'This varies from person to person. Your physiotherapist will discuss a plan with you after the assessment.' },
    ],
    related: ['muscular-physiotherapy', 'geriatric-physiotherapy', 'post-surgical-rehabilitation'],
    photo: photo('joint-pain-management', 370, 251, 'Illustration of the human body highlighting common areas of joint pain in the neck, shoulder, knee, ankle and back', '50% 50%', 'contain'),
    art: 'shoulder',
  },
  {
    slug: 'post-surgical-rehabilitation',
    name: 'Post Surgical Rehabilitation',
    heading: 'Post Surgical Rehabilitation in Parappana Agrahara',
    seoTitle: 'Post Surgical Rehabilitation in Parappana Agrahara | Regain',
    seoDescription:
      'Post surgical physiotherapy and rehabilitation at Regain Physiotherapy & Rehab, Parappana Agrahara, Bangalore — planned around your surgeon’s instructions.',
    summary:
      'After surgery, everyday tasks can raise new questions. Rehabilitation is planned around your surgeon’s instructions and the daily activities you want to get back to.',
    intro:
      'After an operation, rehabilitation helps you work towards everyday activities step by step. Post surgical physiotherapy is planned around your surgeon’s instructions, your current stage of recovery and what you want to get back to — walking, stairs, work or sport.',
    conditions: [
      'Rehabilitation after knee, hip, shoulder or spine surgery',
      'Recovery after fracture management',
      'Rebuilding strength and movement after a period of reduced activity',
      'Regaining confidence with walking, stairs and daily tasks',
    ],
    whoMayBenefit: [
      'People who have been advised to have physiotherapy after surgery',
      'Patients returning home after a hospital stay',
      'Family members who want to understand how to support recovery',
    ],
    approach: [
      'Following your surgeon’s plan: reviewing your surgical notes and instructions first',
      'Progressive exercises matched to your stage of recovery',
      'Practice of daily tasks such as walking, transfers and stairs',
      'Regular review so the plan keeps pace with your progress',
    ],
    expect: [
      'Please bring your discharge summary and any surgeon’s instructions',
      'An assessment adapted to your current stage of recovery',
      'A plan that is explained clearly and reviewed as you progress',
    ],
    faqs: [
      { q: 'When should I start physiotherapy after surgery?', a: 'Follow your surgeon’s advice on timing. Bring any instructions you have been given to your first visit.' },
      { q: 'What should I bring?', a: 'Your discharge summary, surgical notes, any imaging reports and the list of instructions from your surgeon, if available.' },
      { q: 'Can a family member come with me?', a: 'Yes. A family member or carer is welcome to accompany you.' },
    ],
    related: ['joint-pain-management', 'geriatric-physiotherapy', 'home-care-physiotherapy'],
    photo: photo('post-surgical-rehabilitation', 678, 452, 'Person wearing a knee brace walking with crutches, supported by a physiotherapist', '55% 35%'),
    art: 'knee',
  },
  {
    slug: 'sports-injury',
    name: 'Sports Injury',
    heading: 'Sports Injury Physiotherapy in Parappana Agrahara',
    seoTitle: 'Sports Injury Physiotherapy in Parappana Agrahara | Regain',
    seoDescription:
      'Physiotherapy assessment and rehabilitation for sports injuries — sprains, strains and overuse — at Regain Physiotherapy & Rehab, Parappana Agrahara, Bangalore.',
    summary:
      'A sprain, strain or niggle that won’t settle can stop you training. Sports injury physiotherapy assesses what happened and plans a structured rehabilitation.',
    intro:
      'Sports injuries range from a sudden sprain or strain to discomfort that builds up over weeks of training. A physiotherapy assessment looks at how the injury happened, how you are moving now and what your sport asks of your body, so rehabilitation can be planned around it.',
    conditions: [
      'Sprains and strains related to sport or exercise',
      'Overuse discomfort that builds up with training',
      'Pain during or after running, jumping or lifting',
      'Muscle tightness or weakness affecting performance',
    ],
    whoMayBenefit: [
      'Recreational and competitive athletes',
      'Runners, cricketers, footballers, badminton players and gym-goers',
      'Anyone whose exercise routine has been interrupted by an injury',
    ],
    approach: [
      'Assessment of the injured area and how you move',
      'A rehabilitation plan that may include exercise therapy, manual therapy and load management, as clinically appropriate',
      'Advice on which activities to modify while you rehabilitate',
    ],
    expect: [
      'A discussion of your sport, training and how the injury happened',
      'Movement and strength testing appropriate to the injury',
      'A staged plan with clear next steps',
    ],
    faqs: [
      { q: 'Should I stop training completely?', a: 'Not necessarily. Your physiotherapist can discuss which activities to modify while you work through your rehabilitation plan.' },
      { q: 'What should I wear?', a: 'Comfortable sports clothing. Bringing the shoes you train in can also be helpful.' },
    ],
    related: ['returning-to-sport', 'muscular-physiotherapy', 'joint-pain-management'],
    photo: photo('sports-injury', 732, 402, 'Runner at the starting blocks with the leg bones highlighted', '62% 55%'),
    art: 'sprint',
  },
  {
    slug: 'returning-to-sport',
    name: 'Returning to Sport',
    heading: 'Return to Sport Physiotherapy in Parappana Agrahara',
    seoTitle: 'Return to Sport Physiotherapy, Parappana Agrahara | Regain',
    seoDescription:
      'Return-to-sport rehabilitation at Regain Physiotherapy & Rehab in Parappana Agrahara, Bangalore — a gradual, structured plan back to your game.',
    summary:
      'Running in a straight line and changing direction put different demands on your body. A return-to-sport plan builds back the movements your game requires.',
    intro:
      'Every sport asks something different of your body — sprinting, jumping, landing, twisting or repeating the same movement many times. Return-to-sport physiotherapy looks at the specific demands of your activity and helps you plan a gradual, structured return after an injury or a break.',
    conditions: [
      'Returning to activity after an injury or surgery',
      'Reduced confidence when running, jumping or changing direction',
      'Getting back to training after a long break',
      'Building sport-specific strength and control',
    ],
    whoMayBenefit: [
      'Recreational and competitive athletes',
      'Runners, cricketers, footballers, badminton players and gym-goers',
      'Anyone returning to sport after time away',
    ],
    approach: [
      'Assessment of the movements your sport requires',
      'Progressive strength, mobility and control exercises',
      'Graded return-to-activity planning, coordinated with your coach or doctor where relevant',
    ],
    expect: [
      'A discussion of your sport, training load and goals',
      'Functional movement testing appropriate to your activity',
      'A staged plan with clear next steps',
    ],
    faqs: [
      { q: 'How is this different from sports injury physiotherapy?', a: 'Sports injury care focuses on the injury itself; return-to-sport work focuses on rebuilding the movements, strength and confidence your sport needs. Many people need a bit of both — your physiotherapist will advise.' },
      { q: 'Can I bring my training shoes?', a: 'Yes — bringing the shoes you train in can be helpful when looking at running or sport-specific movement.' },
    ],
    related: ['sports-injury', 'post-surgical-rehabilitation', 'muscular-physiotherapy'],
    photo: photo('returning-to-sport', 1024, 1024, 'Athletes doing box squats and cutting drills on a training turf, watched by a coach, under the words Rehab, Return to Sport and Performance', '50% 42%'),
    art: 'sprint',
  },
  {
    slug: 'neuro-rehabilitation',
    name: 'Neuro Rehabilitation',
    heading: 'Neuro Rehabilitation Physiotherapy in Parappana Agrahara',
    seoTitle: 'Neuro Rehabilitation Physiotherapy, Parappana Agrahara | Regain',
    seoDescription:
      'Neurological rehabilitation physiotherapy at Regain Physiotherapy & Rehab, Parappana Agrahara, Bangalore — movement, balance and daily-task practice.',
    summary:
      'Neurological conditions can change how you move, balance and manage daily tasks. Neuro rehabilitation works on the movements that matter most to you.',
    intro:
      'Conditions affecting the brain, spinal cord or nerves can change strength, balance, coordination and the way everyday tasks feel. Neuro rehabilitation physiotherapy looks at how you are moving now and works on the activities that matter most to you and your family, alongside the advice of your doctor.',
    conditions: [
      'Movement and balance changes after a stroke',
      'Rehabilitation related to Parkinson’s disease, nerve injury or other neurological conditions, as advised by your doctor',
      'Weakness, stiffness or reduced coordination affecting daily tasks',
      'Difficulty with walking, transfers or sitting balance',
    ],
    whoMayBenefit: [
      'People living with a neurological condition',
      'Patients returning home after a hospital stay for a neurological condition',
      'Family members and carers who want to understand how to help',
    ],
    approach: [
      'Reviewing your medical reports and your doctor’s advice',
      'Assessment of strength, balance, coordination and everyday tasks',
      'Task-based exercises and practice built around your goals',
      'Guidance for family members and carers on safe support at home',
    ],
    expect: [
      'Please bring any medical reports, discharge summaries and medication list',
      'A calm, unhurried assessment — family members are welcome',
      'A plan that is explained clearly and reviewed as you progress',
    ],
    faqs: [
      { q: 'Can a family member or carer come with me?', a: 'Yes, and it is often helpful. They can learn how to support exercises and daily tasks at home.' },
      { q: 'What should I bring?', a: 'Any medical reports, discharge summaries, imaging reports and your current medication list, if available.' },
    ],
    related: ['geriatric-physiotherapy', 'home-care-physiotherapy', 'post-surgical-rehabilitation'],
    photo: photo('neuro-rehabilitation', 1000, 667, 'Man in a wheelchair lifting light dumbbells while a physiotherapist supports his arm', '50% 30%'),
    art: 'strength',
  },
  {
    slug: 'paediatric-physiotherapy',
    name: 'Paediatric Physiotherapy',
    heading: 'Paediatric Physiotherapy in Parappana Agrahara',
    seoTitle: 'Paediatric Physiotherapy (Children) in Parappana Agrahara | Regain',
    seoDescription:
      'Physiotherapy for children at Regain Physiotherapy & Rehab, Parappana Agrahara, Bangalore — rehabilitation for cerebral palsy, muscular dystrophy and developmental delay, and play-based work on movement, balance and strength.',
    summary:
      'Children move, play and grow in their own way. Paediatric physiotherapy uses play-based activities to look at movement, balance and strength.',
    intro:
      'Paediatric physiotherapy is physiotherapy for babies, children and teenagers. Sessions are play-based wherever possible, and look at how your child moves, balances and plays, with parents involved at every step.',
    conditions: [
      'Concerns about movement, balance or coordination',
      'Rehabilitation after a childhood injury or fracture',
      'Rehabilitation for children diagnosed with cerebral palsy, muscular dystrophy or developmental delay',
      'Specific sports training and cupping therapy',
    ],
    whoMayBenefit: [
      'Babies, children and teenagers',
      'Parents with questions about their child’s movement',
      'Young athletes recovering from a sports injury',
    ],
    approach: [
      'A conversation with parents about your concerns and your child’s routine',
      'Play-based assessment of movement, balance and strength',
      'Fun, age-appropriate activities, with simple home activities for parents',
    ],
    expect: [
      'A parent or guardian stays with the child throughout',
      'Please bring any reports or notes from your child’s doctor',
      'Comfortable clothing your child can move and play in',
    ],
    faqs: [
      { q: 'Can I stay with my child during the session?', a: 'Yes. A parent or guardian stays with the child throughout, and is involved in the activities.' },
      { q: 'What should my child wear?', a: 'Comfortable clothing that lets them move and play freely.' },
    ],
    related: ['sports-injury', 'neuro-rehabilitation', 'muscular-physiotherapy'],
    photo: photo('paediatric-physiotherapy', 986, 656, 'Child doing a balance exercise on a red therapy ball, guided by a therapist', '62% 40%'),
    art: 'stairs',
  },
  {
    slug: 'geriatric-physiotherapy',
    name: 'Geriatric Physiotherapy',
    heading: 'Geriatric Physiotherapy (Elderly Care) in Parappana Agrahara',
    seoTitle: 'Geriatric Physiotherapy for the Elderly, Parappana Agrahara | Regain',
    seoDescription:
      'Physiotherapy for older adults at Regain Physiotherapy & Rehab, Parappana Agrahara, Bangalore — walking, balance, strength and everyday mobility.',
    summary:
      'Walking outdoors, using stairs and getting out of a car all call for different kinds of movement. Geriatric physiotherapy helps older adults work on the tasks that matter.',
    intro:
      'Geriatric physiotherapy is physiotherapy for older adults. It focuses on the movements that keep you independent — walking outdoors, managing stairs, getting in and out of a car or rising from a chair — and on staying strong and steady on your feet.',
    conditions: [
      'Difficulty with walking distance, stairs or uneven ground',
      'Concerns about balance or steadiness',
      'Joint stiffness or weakness that makes getting up or down harder',
      'Reduced activity after illness or a hospital stay',
    ],
    whoMayBenefit: [
      'Older adults and their families',
      'People who feel less steady on their feet',
      'Anyone wanting to stay active and independent at home',
    ],
    approach: [
      'Assessment of walking, balance, strength and transfers',
      'Gentle, practical exercises built around your daily routine',
      'Advice on pacing, home setup and walking aids where appropriate',
    ],
    expect: [
      'A calm, unhurried assessment — family members are welcome',
      'Practice of everyday movements',
      'Simple, clear home guidance',
    ],
    faqs: [
      { q: 'Can a family member come with me?', a: 'Yes. A family member or carer is welcome to accompany you.' },
      { q: 'Is the clinic accessible?', a: 'Please call the clinic before your visit to discuss access needs so they can help you plan your arrival. You can also ask about home care physiotherapy.' },
    ],
    related: ['home-care-physiotherapy', 'joint-pain-management', 'neuro-rehabilitation'],
    photo: photo('geriatric-physiotherapy', 554, 554, 'Smiling older man walking with a walking frame, supported by a physiotherapist', '50% 18%'),
    art: 'stairs',
  },
  {
    slug: 'muscular-physiotherapy',
    name: 'Muscular Physiotherapy',
    heading: 'Muscular Physiotherapy in Parappana Agrahara',
    seoTitle: 'Muscle Pain & Stiffness Physiotherapy, Parappana Agrahara | Regain',
    seoDescription:
      'Physiotherapy for muscle pain, tightness and stiffness — back, neck and shoulders — at Regain Physiotherapy & Rehab, Parappana Agrahara, Bangalore.',
    summary:
      'Long desk sessions, heavy lifting or a sudden movement can leave muscles tight and sore. Muscular physiotherapy assesses the cause and the movements that feel restricted.',
    intro:
      'Muscle pain and tightness often show up after long hours at a desk, driving, lifting or a sudden awkward movement. Muscular physiotherapy looks at which muscles are involved, how you move and what in your routine may be adding to the problem.',
    conditions: [
      'Muscle tightness, spasm or soreness in the back, neck or shoulders',
      'Muscle strains from lifting, sport or a sudden movement',
      'Stiffness after long periods of sitting or desk work',
      'Posture-related muscle discomfort',
    ],
    whoMayBenefit: [
      'Office and remote workers who sit for long periods',
      'Drivers, commuters and people whose work involves lifting',
      'People who want guidance on staying active with muscle discomfort',
    ],
    approach: [
      'A conversation about when the discomfort appears and what you want to achieve',
      'Assessment of muscle length, strength and movement',
      'A personalised plan that may include manual therapy, stretching and exercise, as clinically appropriate',
      'Practical suggestions for desk setup, breaks and daily routines',
    ],
    expect: [
      'Questions about your routine, work and goals',
      'A movement assessment in comfortable clothing',
      'A discussion of options and a plan you understand',
    ],
    faqs: [
      { q: 'What should I wear?', a: 'Comfortable clothing that lets you move freely, so the area can be assessed easily.' },
      { q: 'Will I get exercises to do at home?', a: 'Home exercises are often part of a physiotherapy plan. Your physiotherapist will explain anything recommended for you.' },
    ],
    related: ['joint-pain-management', 'sports-injury', 'returning-to-sport'],
    photo: photo('muscular-physiotherapy', 1200, 675, 'Physiotherapist applying manual therapy to a patient’s upper back', '45% 45%'),
    art: 'spine',
  },
  {
    slug: 'home-care-physiotherapy',
    name: 'Home Care Physiotherapy',
    heading: 'Home Care Physiotherapy in Parappana Agrahara',
    seoTitle: 'Home Visit Physiotherapy in Parappana Agrahara | Regain',
    seoDescription:
      'Ask Regain Physiotherapy & Rehab, Parappana Agrahara, Bangalore about home care physiotherapy — physiotherapy visits at home for people who find travel difficult.',
    summary:
      'When travelling to the clinic is difficult, physiotherapy can come to you — in Parappana Agrahara, HSR Layout, Electronic City and nearby areas. Call or WhatsApp to arrange a visit.',
    intro:
      'Home care physiotherapy brings physiotherapy to your home — helpful when travelling to the clinic is difficult, for example after surgery, during a long illness or for older family members. Sessions can work on the tasks that matter in your own home, such as getting in and out of bed, walking between rooms or managing steps.',
    conditions: [
      'Rehabilitation at home after surgery or a hospital stay',
      'Older adults who find travelling difficult',
      'Neurological conditions that make travel tiring',
      'Practising daily tasks in your own home setting',
    ],
    whoMayBenefit: [
      'People who are unable to travel to the clinic comfortably',
      'Older adults and their families',
      'Carers who want guidance on safe support at home',
    ],
    approach: [
      'A conversation by phone or WhatsApp about your needs and whether a home visit is suitable',
      'Assessment of movement and daily tasks in your home setting',
      'Exercises and practical advice that fit your home and routine',
    ],
    expect: [
      'Call or WhatsApp the clinic to ask about home visits',
      'Please keep any medical reports and discharge summaries ready',
      'A family member or carer is welcome to be present',
    ],
    faqs: [
      { q: 'Which areas do you visit?', a: `Home visits are available in ${clinic.homeVisitAreas.join(', ')}. Call or WhatsApp the clinic to arrange a visit.` },
      { q: 'How do I arrange a home visit?', a: 'Call or WhatsApp the clinic. The physiotherapy consultation at home is free; treatment after the consultation is charged.' },
    ],
    related: ['geriatric-physiotherapy', 'post-surgical-rehabilitation', 'neuro-rehabilitation'],
    photo: photo('home-care-physiotherapy', 1200, 800, 'Physiotherapist explaining exercises to an older man and his son at home, with a walking frame beside them', '50% 40%'),
    art: 'home',
  },
]

/** Old slugs from the six-service site → new slug (301 redirects in next.config.ts). */
export const LEGACY_SLUGS: Record<string, string> = {
  'joint-muscle': 'joint-pain-management',
  'post-operative': 'post-surgical-rehabilitation',
  sports: 'returning-to-sport',
  exercise: 'neuro-rehabilitation',
  mobility: 'geriatric-physiotherapy',
  'back-neck': 'muscular-physiotherapy',
}

export const getService = (slug: string) => services.find((s) => s.slug === slug)

/** Booking option for visitors who don't know which treatment they need. Always listed LAST. */
export const GENERAL_OPTION = 'General physiotherapy / not sure'

export const serviceOptions = [...services.map((s) => s.name), GENERAL_OPTION]
