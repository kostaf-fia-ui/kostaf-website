export const programsPath = '/programs'
export const taxcussionPath = '/taxcussion-2026'
export const taxcussionPressPath = '/press-release-taxcussion-2026'
export const taxplorePath = '/taxplore'
export const taxcussionPressSection = 'taxcussion-press-release'

export const programCategories = {
  forums: 'Forums & Workshops',
  competitions: 'Competitions & Festivals',
  community: 'Career & Community',
} as const

export type ProgramCategory = keyof typeof programCategories

export type Program = {
  name: string
  to: string
  category: ProgramCategory
  logo: string
  description: string
}

const artwork = '/assets/programs'

export const programCatalog: Program[] = [
  {
    name: 'Taxcussion 2026',
    to: taxcussionPath,
    category: 'forums',
    logo: `${artwork}/taxcussion.webp`,
    description:
      'KOSTAF’s annual tax policy forum. The 2026 edition explored Indonesia’s fiscal resilience amid global economic pressure.',
  },
  {
    name: 'Taxplore UI',
    to: '/taxplore',
    category: 'competitions',
    logo: '/assets/home/taxplore.webp',
    description:
      'A national taxation event with academic competitions, a pre-event workshop, and a national seminar.',
  },
  {
    name: 'Taxplore Pre-Event Workshop',
    to: '/copy-of-taxtion',
    category: 'forums',
    logo: `${artwork}/workshop.webp`,
    description:
      'A public speaking and slide design workshop for turning ideas into clear, confident presentations.',
  },
  {
    name: 'Seminar Nasional',
    to: '/seminar-nasional-taxplore',
    category: 'forums',
    logo: `${artwork}/seminar-nasional.webp`,
    description:
      'Taxplore’s national seminar brings speakers together to discuss Indonesia’s fiscal challenges and policy choices.',
  },
  {
    name: 'Accountax',
    to: '/accountax',
    category: 'competitions',
    logo: `${artwork}/accountax.webp`,
    description:
      'A national olympiad that tests participants’ knowledge of accounting and taxation.',
  },
  {
    name: 'Tax Essay Competition',
    to: '/tax-essay-competition',
    category: 'competitions',
    logo: `${artwork}/tax-essay.webp`,
    description:
      'A writing competition for students to research a tax issue, build an argument, and propose a policy response.',
  },
  {
    name: 'Taxtion',
    to: '/taxtion',
    category: 'competitions',
    logo: `${artwork}/taxtion.webp`,
    description:
      'Taxplore’s tax competition for high school students to apply what they know about taxation.',
  },
  {
    name: 'Article Writing Fair',
    to: '/article-writin',
    category: 'competitions',
    logo: `${artwork}/article-writing.webp`,
    description:
      'A Taxplore pre-event where participants write articles on fiscal policy and share their ideas for reform.',
  },
  {
    name: 'Tax Seminar',
    to: '/tax-seminar',
    category: 'forums',
    logo: `${artwork}/tax-seminar.webp`,
    description:
      'A Fiscal Career Week seminar that explored how the digital economy is reshaping the tax base.',
  },
  {
    name: 'Fiscal Career Week',
    to: 'https://fiscalcareerweek.com/',
    category: 'community',
    logo: '/assets/home/fcw.webp',
    description:
      'A job fair, company visits, and workshops for students exploring careers in taxation and related fields.',
  },
  {
    name: 'Jelajah',
    to: 'https://instagram.com/jelajahfiskal',
    category: 'community',
    logo: '/assets/home/jelajah.webp',
    description:
      'An introduction to Fiscal Administration at UI, from classes and student organizations to campus culture.',
  },
  {
    name: 'Mangkal',
    to: 'https://instagram.com/mangkal.kuy',
    category: 'community',
    logo: '/assets/home/mangkal.webp',
    description:
      'Malam Temu Angkatan Fiskal brings students from different years together for performances and time to get to know each other.',
  },
]

export const localProgramOverviews = programCatalog.filter(
  ({ to }) => to.startsWith('/') && to !== taxcussionPath,
)
