interface Project {
  title: string
  description: string
  href?: string
  imgSrc?: string
  role?: string
  period?: string
  techStack?: string[]
  impact?: string
  category?: 'work' | 'consulting' | 'client'
  company?: string
}

const projectsData: Project[] = [
  {
    title: 'Sophiie AI Integrations',
    description: `Voice and text AI assistants for trades businesses. I lead the integrations with ServiceM8, Simpro, Jobber and Ascora, and I designed and am building the second-generation sync engine.`,
    role: 'Software Engineer (Contract)',
    period: '2026 - Present',
    techStack: ['Redis', 'Turbo'],
    impact: 'Re-engineered update processing to run about 6x cheaper',
    category: 'consulting',
    company: 'Sophiie AI',
  },
  {
    title: `Keller Williams' Command`,
    description: `Real estate platform and CRM designed exclusively for Keller Williams agents. Handles marketing automation, lead management, and transaction coordination. I built and maintained backend services for listings, communications and marketing: Node.js microservices behind a federated GraphQL layer, with some Go.`,
    imgSrc: '/static/images/command.avif',
    href: 'https://console.command.kw.com',
    role: 'Backend Engineer',
    period: '2020 - 2026',
    techStack: ['Node.js', 'Laravel', 'Golang', 'MongoDB', 'PubSub'],
    impact: 'Platform supporting about 200,000 agents',
    category: 'consulting',
    company: 'Keller Williams',
  },
  {
    title: 'Flight Booking Platform',
    description: `I fixed backend bugs and added input validation across the booking flow services.`,
    role: 'Senior Web Backend Developer (Contract)',
    period: '2024 - 2025',
    techStack: ['Node.js', 'TypeScript', 'gRPC'],
    category: 'consulting',
    company: 'Trinity Wizards',
  },
  {
    title: 'Moladin Dealer Platform',
    description: `Digital financing and loan origination platform for automotive dealers in Indonesia. As engineering manager I directed 10 engineers building it from scratch, then led a squad of 6 on loan origination as tech lead.`,
    imgSrc: '/static/images/moladin-internal.png',
    href: 'https://www.moladin.com',
    role: 'Technical Lead / Engineering Manager',
    period: '2022 - 2024',
    techStack: ['Node.js', 'TypeScript', 'MongoDB', 'Kafka', 'Microservices'],
    impact: '100K+ dealers and agents on platform',
    category: 'work',
    company: 'Moladin',
  },
  {
    title: 'Moladin Internal Marketplace',
    description: `Peer-to-peer marketplace for used cars. Enables dealers and agents to list vehicles, connect with buyers, and manage secure transactions within the ecosystem.`,
    imgSrc: '/static/images/internal-marketplace.jpg',
    href: 'https://play.google.com/store/apps/details?id=com.moladin.mofi&hl=id&pli=1',
    role: 'Senior Software Engineer',
    period: '2022 - 2023',
    techStack: ['Node.js', 'TypeScript', 'MongoDB', 'Docker'],
    impact: 'Thousands of monthly transactions',
    category: 'work',
    company: 'Moladin',
  },
  {
    title: `GudangAda Wholesale Platform`,
    description: `B2B marketplace connecting FMCG wholesalers with retail shops and MSMEs across Indonesia.`,
    imgSrc: '/static/images/gudangada.png',
    href: 'https://gudangada.com',
    role: 'Backend Software Engineer',
    period: '2018 - 2020',
    techStack: ['Drupal 8', 'GraphQL', 'React.js', 'MySQL'],
    category: 'work',
    company: 'GudangAda',
  },
  {
    title: `GTM Vision Analytics Platform`,
    description: `Business intelligence and data analytics platform for strategic decision-making and IT infrastructure optimization.`,
    imgSrc: '/static/images/gtmvision.png',
    role: 'Software Developer',
    period: '2016 - 2018',
    techStack: ['Drupal 7', 'Node.js', 'Python', 'Jenkins'],
    category: 'consulting',
    company: 'Transformative Inventions',
  },
  {
    title: `My Boosters Learning Platform`,
    description: `Educational platform providing resources and productivity tools for personal and professional development.`,
    imgSrc: '/static/images/myboosters.png',
    role: 'Backend Developer',
    period: '2014 - 2015',
    techStack: ['Drupal 7', 'PHP', 'MySQL'],
    category: 'client',
    company: 'My Boosters',
  },
  {
    title: `PLUS! NTUC Membership Program`,
    description: `Membership rewards platform providing exclusive discounts and benefits to NTUC members across Singapore. Delivered as part of client engagement for NTUC.`,
    imgSrc: '/static/images/ntuc.png',
    role: 'Analyst Programmer',
    period: '2013 - 2014',
    techStack: ['Drupal 6', 'PHP', 'MySQL'],
    category: 'work',
    company: 'Maven Lab Pte LTD',
  },
  {
    title: `Open University Document Management System`,
    description: `Digital archive system for managing research papers, theses, and dissertations for Universitas Terbuka Indonesia. Delivered as part of client engagement for Universitas Terbuka.`,
    imgSrc: '/static/images/karil.png',
    role: 'Software Engineer',
    period: '2011 - 2013',
    techStack: ['PHP', 'MySQL', 'JavaScript'],
    category: 'work',
    company: 'Informatika Reka Mandiri',
  },
]

export default projectsData
