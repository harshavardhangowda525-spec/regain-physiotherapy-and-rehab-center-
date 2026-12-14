/**
 * Physiotherapy services.
 *
 * These are the SIX services present on the client-approved website (same slugs/URLs).
 * The brief refers to eight services; the remaining two have not been supplied and are
 * listed in PENDING_SERVICES — they must be confirmed by the client, never guessed.
 *
 * Copy is deliberately general and educational: no guaranteed outcomes, no success
 * rates, no diagnosis. Please have the clinic review before final publication.
 */

export type Faq = { q: string; a: string }

export type Service = {
  slug: string
  /** Card title — as approved on the existing site. */
  name: string
  /** Page H1, written for local search. */
  heading: string
  seoTitle: string
  seoDescription: string
  /** Approved card summary text from the existing site. */
  summary: string
  intro: string
  conditions: string[]
  whoMayBenefit: string[]
  approach: string[]
  expect: string[]
  faqs: Faq[]
  related: string[]
  art: 'spine' | 'sprint' | 'shoulder' | 'knee' | 'strength' | 'stairs'
}

export const services: Service[] = [
  {
    slug: 'back-neck',
    name: 'Back and neck movement',
    heading: 'Back & Neck Physiotherapy in Parappana Agrahara',
    seoTitle: 'Back & Neck Pain Physiotherapy in Parappana Agrahara | Regain',
    seoDescription:
      'Physiotherapy assessment and care for back and neck stiffness and discomfort at Regain Physiotherapy & Rehab, Parappana Agrahara, Bangalore.',
    summary:
      'Long desk sessions or turning to look behind you can make stiffness more noticeable. Explore how a physiotherapist can assess the movements that feel restricted.',
    intro:
      'Back and neck discomfort often shows up in everyday moments — after a long day at a desk, while driving, or when turning to look over your shoulder. A physiotherapy assessment looks at how you move, which positions are difficult and what you would like to do more comfortably.',
    conditions: [
      'Stiffness after long periods of sitting or desk work',
      'Discomfort when bending, lifting or turning',
      'Neck tension associated with screen use or posture habits',
      'Reduced ease of movement in the upper or lower back',
    ],
    whoMayBenefit: [
      'Office and remote workers who sit for long periods',
      'Drivers and commuters',
      'People who want guidance on staying active with back or neck discomfort',
    ],
    approach: [
      'A conversation about when discomfort appears and what you want to achieve',
      'Observation of how you turn, bend and reach',
      'A personalised plan that may include guided exercise, manual therapy and movement advice, as clinically appropriate',
      'Practical suggestions for desk setup, breaks and daily routines',
    ],
    expect: [
      'Questions about your routine, work and goals',
      'A movement assessment in comfortable clothing',
      'A discussion of options and a plan you understand',
    ],
    faqs: [
      { q: 'Do I need a doctor’s referral?', a: 'You can contact the clinic directly to enquire. If you already have reports or referral notes, bring them to your visit.' },
      { q: 'What should I wear?', a: 'Comfortable clothing that lets you move freely, so your back and neck movement can be observed easily.' },
      { q: 'How many sessions will I need?', a: 'This varies from person to person. Your physiotherapist will discuss a plan with you after the assessment.' },
    ],
    related: ['joint-muscle', 'exercise', 'mobility'],
    art: 'spine',
  },
  {
    slug: 'sports',
    name: 'Returning to sport',
    heading: 'Sports Physiotherapy & Rehabilitation in Parappana Agrahara',
    seoTitle: 'Sports Physiotherapy in Parappana Agrahara, Bangalore | Regain',
    seoDescription:
      'Sports rehabilitation and return-to-sport physiotherapy at Regain Physiotherapy & Rehab in Parappana Agrahara, Bangalore. Enquire about an appointment.',
    summary:
      'Running in a straight line and changing direction put different demands on your body. Sports rehabilitation looks at the movements your game requires.',
    intro:
      'Every sport asks something different of your body — sprinting, jumping, landing, twisting or repeating the same movement many times. Sports physiotherapy looks at the specific demands of your activity and helps you plan a gradual, structured return.',
    conditions: [
      'Sprains and strains related to sport or exercise',
      'Discomfort that appears during or after training',
      'Reduced confidence when running, jumping or changing direction',
      'Returning to activity after a break or an injury',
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
      { q: 'Should I stop training completely?', a: 'Not necessarily. Your physiotherapist can discuss which activities to modify while you work through your rehabilitation plan.' },
      { q: 'Can I bring my training shoes?', a: 'Yes — bringing the shoes you train in can be helpful when looking at running or sport-specific movement.' },
    ],
    related: ['joint-muscle', 'exercise', 'post-operative'],
    art: 'sprint',
  },
  {
    slug: 'joint-muscle',
    name: 'Shoulder and joint movement',
    heading: 'Shoulder & Joint Physiotherapy in Parappana Agrahara',
    seoTitle: 'Shoulder & Joint Pain Physiotherapy, Parappana Agrahara | Regain',
    seoDescription:
      'Physiotherapy for shoulder, knee and joint movement at Regain Physiotherapy & Rehab, Parappana Agrahara, Bangalore. Personalised assessment and care.',
    summary:
      'Reaching overhead, carrying groceries or putting on a shirt can reveal a change in joint movement. An assessment can explore how range and strength affect those tasks.',
    intro:
      'Joints and muscles work together in everyday tasks such as reaching, carrying, kneeling and climbing. When one of these tasks becomes harder, a physiotherapy assessment can explore range of movement, strength and control around the joint.',
    conditions: [
      'Shoulder stiffness or discomfort when reaching overhead',
      'Knee, hip, elbow, wrist or ankle discomfort with daily tasks',
      'Muscle tightness or weakness affecting movement',
      'Joint stiffness that makes routine activities harder',
    ],
    whoMayBenefit: [
      'Adults noticing reduced range of movement in a joint',
      'People whose work involves repetitive lifting or reaching',
      'Older adults who want to keep everyday tasks comfortable',
    ],
    approach: [
      'Assessment of joint range, strength and movement control',
      'Exercise therapy and manual therapy as clinically appropriate',
      'Advice on pacing and modifying daily activities',
    ],
    expect: [
      'Questions about which tasks feel difficult',
      'Gentle movement and strength testing',
      'A clear explanation of the plan and home exercises',
    ],
    faqs: [
      { q: 'Which joints can be assessed?', a: 'Shoulders, elbows, wrists, hips, knees and ankles can all be discussed. Call the clinic if you are unsure whether your concern is suitable.' },
      { q: 'Will I get exercises to do at home?', a: 'Home exercises are often part of a physiotherapy plan. Your physiotherapist will explain anything recommended for you.' },
    ],
    related: ['back-neck', 'sports', 'exercise'],
    art: 'shoulder',
  },
  {
    slug: 'post-operative',
    name: 'After surgery',
    heading: 'Post-Operative Rehabilitation in Parappana Agrahara',
    seoTitle: 'Post-Surgery Physiotherapy & Rehab in Parappana Agrahara | Regain',
    seoDescription:
      'Post-operative physiotherapy and rehabilitation at Regain Physiotherapy & Rehab, Parappana Agrahara, Bangalore — planned around your surgeon’s instructions.',
    summary:
      'After surgery, everyday tasks can raise new questions. Rehabilitation planning takes your surgeon’s instructions and your daily routine into account.',
    intro:
      'After an operation, rehabilitation helps you work towards everyday activities step by step. Physiotherapy after surgery is planned around your surgeon’s instructions, your current stage of recovery and what you want to get back to.',
    conditions: [
      'Rehabilitation after knee, hip or shoulder surgery',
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
      'Reviewing your surgical notes and your surgeon’s guidance',
      'Progressive exercises matched to your stage of recovery',
      'Practice of daily tasks such as walking, transfers and stairs',
    ],
    expect: [
      'Please bring your discharge summary and any surgeon’s instructions',
      'An assessment adapted to your current stage of recovery',
      'A plan that is reviewed as you progress',
    ],
    faqs: [
      { q: 'When should I start physiotherapy after surgery?', a: 'Follow your surgeon’s advice on timing. Bring any instructions you have been given to your first visit.' },
      { q: 'What should I bring?', a: 'Your discharge summary, surgical notes, any imaging reports and the list of instructions from your surgeon, if available.' },
    ],
    related: ['mobility', 'exercise', 'joint-muscle'],
    art: 'knee',
  },
  {
    slug: 'exercise',
    name: 'Strength training',
    heading: 'Therapeutic Exercise & Strength Training in Parappana Agrahara',
    seoTitle: 'Therapeutic Exercise & Strength Training, Parappana Agrahara | Regain',
    seoDescription:
      'Physiotherapist-guided strength training and therapeutic exercise at Regain Physiotherapy & Rehab, Parappana Agrahara, Bangalore.',
    summary:
      'Strength training can focus on everyday goals like rising from a chair or lifting a bag. Discuss how resistance, technique and equipment could suit your starting point.',
    intro:
      'Strength and conditioning is not only for athletes. Physiotherapist-guided exercise can focus on practical goals — rising from a chair, carrying shopping, climbing stairs or getting back to the gym with confidence.',
    conditions: [
      'General weakness or deconditioning',
      'Returning to exercise after a long break',
      'Building strength alongside other physiotherapy care',
      'Improving balance and control for everyday tasks',
    ],
    whoMayBenefit: [
      'Beginners who want supervised, safe-feeling exercise',
      'Older adults who want to stay strong and independent',
      'People returning to exercise after injury, illness or surgery',
    ],
    approach: [
      'Understanding your starting point and goals',
      'Exercise selection, technique coaching and gradual progression',
      'A home or gym programme you can follow between visits',
    ],
    expect: [
      'Simple strength and movement checks',
      'Coaching on technique',
      'A programme matched to your routine',
    ],
    faqs: [
      { q: 'I have never done strength training. Is that okay?', a: 'Yes. Exercise is chosen to suit your current starting point and progressed gradually.' },
      { q: 'Do I need gym equipment at home?', a: 'Not necessarily. Many exercises can be done with body weight or simple equipment.' },
    ],
    related: ['mobility', 'sports', 'post-operative'],
    art: 'strength',
  },
  {
    slug: 'mobility',
    name: 'Everyday mobility',
    heading: 'Mobility & Balance Physiotherapy in Parappana Agrahara',
    seoTitle: 'Mobility & Balance Physiotherapy in Parappana Agrahara | Regain',
    seoDescription:
      'Physiotherapy for walking, balance and everyday mobility at Regain Physiotherapy & Rehab, Parappana Agrahara, Bangalore. Enquire about an appointment.',
    summary:
      'Walking outdoors, using stairs and getting out of a car all call for different kinds of movement. Explore which parts of your routine feel most difficult.',
    intro:
      'Everyday mobility covers the movements that keep you independent — walking outdoors, managing stairs, getting in and out of a car or rising from the floor. Physiotherapy can look at which of these feel most difficult and how to work on them.',
    conditions: [
      'Difficulty with walking distance, stairs or uneven ground',
      'Concerns about balance or steadiness',
      'Stiffness that makes getting up or down harder',
      'Reduced activity after illness or a hospital stay',
    ],
    whoMayBenefit: [
      'Older adults and their families',
      'People who feel less steady on their feet',
      'Anyone wanting to stay active and independent at home',
    ],
    approach: [
      'Assessment of walking, balance and transfers',
      'Practical exercises built around your daily routine',
      'Advice on pacing, home setup and walking aids where appropriate',
    ],
    expect: [
      'A calm, unhurried assessment — family members are welcome',
      'Practice of everyday movements',
      'Simple, clear home guidance',
    ],
    faqs: [
      { q: 'Can a family member come with me?', a: 'Yes. A family member or carer is welcome to accompany you.' },
      { q: 'Is the clinic accessible?', a: 'Please call the clinic before your visit to discuss access needs so they can help you plan your arrival.' },
    ],
    related: ['post-operative', 'exercise', 'back-neck'],
    art: 'stairs',
  },
]

/** Services referenced by the brief ("eight services") but not supplied — awaiting client confirmation. */
export const PENDING_SERVICES = 2

export const getService = (slug: string) => services.find((s) => s.slug === slug)

export const serviceOptions = ['General physiotherapy / not sure', ...services.map((s) => s.name)]
