// Who the site is about. Kept apart from the layout so content edits stay here.

export const PROFILE = {
  name: 'Nikolaos Galerakis',
  role: 'Senior Software Engineer',
  focus: 'Backend · Elixir/OTP · Distributed systems · LLM pipelines',
  location: 'Heraklion, Crete, Greece',
  pitch: [
    '10+ years building production systems, 7+ of them in Elixir. I own systems end to end, ' +
      'from architecture and implementation through deployment and monitoring.',
    'Below are the systems I have designed and built on my own, each with its interactive ' +
      'C4 architecture, followed by my professional experience.',
  ],
  links: {
    email: 'nikolisgal@gmail.com',
    linkedin: 'https://www.linkedin.com/in/nikolaos-galerakis-925a3b54/',
    github: 'https://github.com/nikolis',
    cv: '/Nikolaos_Galerakis_CV.pdf',
  },
}

export type Job = {
  role: string
  company: string
  context: string
  period: string
  points: string[]
}

export const EXPERIENCE: Job[] = [
  {
    role: 'Senior Elixir Engineer',
    company: 'Aptaliko',
    context: 'Non-profit preserving rembetiko music culture',
    period: 'Jun 2025 – present',
    points: [
      'Maintain a production fork of Mobilizon with custom features for the community',
      'Own the backend architecture of several services, including the radio platform',
    ],
  },
  {
    role: 'Software Consultant',
    company: 'Summer Stores',
    context: 'Convenience retail chain',
    period: 'Nov 2023 – Jun 2025',
    points: [
      'Designed an event-driven distributed system for real-time stock redistribution across the store network',
      'Cut out-of-stock incidents by 20% through automated inventory management',
      'Took it from proof of concept to production, owning functional and non-functional requirements',
    ],
  },
  {
    role: 'Senior Backend Engineer',
    company: 'Clefer',
    context: 'Music-learning app startup',
    period: 'Dec 2020 – Sep 2023',
    points: [
      'Led backend development of the CMS (Elixir/Phoenix, AWS Lambda) behind the app',
      'Introduced libcluster on ECS for parallel file processing: content creation went from hours to minutes',
      'Reduced AWS cost by 20% at 99% uptime; mentored developers and set the backend reference architecture',
    ],
  },
  {
    role: 'Full-Stack Developer (freelance)',
    company: 'Greek Coin',
    context: 'Cryptocurrency point-of-sale platform',
    period: 'Jan 2020 – Dec 2020',
    points: [
      'Built the POS platform in Elixir and Elm, with Kraken as liquidity provider over WebSockets',
    ],
  },
  {
    role: 'Backend Engineer',
    company: 'Docflix',
    context: 'Social network for doctors',
    period: 'Oct 2018 – Dec 2019',
    points: ['Built a media-streaming platform in Elixir and Elm'],
  },
  {
    role: 'Application Developer',
    company: 'Compart AG',
    context: 'Document management software',
    period: 'May 2015 – Oct 2017',
    points: ['Java (OSGi) products; co-initiated a new Spring Boot product with the system architect'],
  },
]

export const EDUCATION = 'BSc Computer Engineering, International Hellenic University (2012)'
