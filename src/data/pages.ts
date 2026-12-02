import { programCatalog, programsPath } from './programs'

export const pageGroups = [
  {
    label: 'Core',
    pages: [
      {
        path: '/',
        title: 'Home',
      },
      {
        path: '/about-us-2026',
        title: 'About Us',
      },
      {
        path: '/student-corner',
        title: 'Student Corner',
      },
      {
        path: '/recruitment-2026',
        title: 'Recruitment',
      },
    ],
  },
  {
    label: 'Programs',
    pages: [
      { path: programsPath, title: 'All' },
      ...programCatalog
        .filter(({ to }) => to.startsWith('/'))
        .map(({ name, to }) => ({ path: to, title: name })),
    ],
  },
  {
    label: 'Tax Update',
    pages: [
      { path: '/tax-update', title: 'All' },
      {
        path: '/fiscals-lab',
        title: 'Fiscal’s Lab',
      },
      {
        path: '/rujak',
        title: 'Rujak',
      },
    ],
  },
]
