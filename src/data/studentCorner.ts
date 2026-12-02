export const studentCornerPath = '/student-corner'

export const studentResources = [
  {
    name: 'Knowledge Vault',
    id: 'knowledge-vault',
    icon: 'library',
    description: 'Study resources for Fiscal Administration.',
    intro:
      'Find course materials, tax regulations, and competition prep in the KOSTAF study library.',
    photo: 'student-knowledge.jpg',
    photoAlt: 'Students attending a sharing session',
    links: [
      {
        title: 'Academic Materials',
        label: 'Course notes',
        url: 'https://drive.google.com/drive/folders/1vFfmaNznb5iOLc05U4fS2C7apHhrxaBq?usp=sharing',
      },
      {
        title: 'Tax Regulations',
        label: 'Reference library',
        url: 'https://drive.google.com/drive/folders/1z_M-1khDq1nzNNVbxMkR0UM5TJz1BUjX?usp=sharing',
      },
      {
        title: 'Competition Materials',
        label: 'Practice and preparation',
        url: 'https://drive.google.com/drive/folders/15NjmP6XTeeJA34bODgnn7-lsu2DUvKEr?usp=sharing',
      },
    ],
  },
  {
    name: 'Tax Luthor',
    id: 'tax-luthor',
    icon: 'brief',
    description: 'Explore KOSTAF’s tax learning initiative.',
    intro:
      'Browse the Tax Luthor archives by academic year and revisit past editions at your own pace.',
    photo: 'student-taxcussion.jpg',
    photoAlt: 'A speaker at KOSTAF’s Taxcussion 2026 discussion',
    links: [
      {
        title: '2023–2024 Compilation',
        label: 'Tax Luthor archive',
        url: 'https://drive.google.com/drive/folders/1hCtNbBQ8KBahQ2q0p0GK3QGacwZbxVKA',
      },
      {
        title: '2022–2023 Compilation',
        label: 'Tax Luthor archive',
        url: 'https://drive.google.com/drive/folders/103_dyGW4o8PgM5VdOxENpqNSRvVRjVsl?usp=sharing',
      },
    ],
  },
  {
    name: 'Competition Assistance',
    id: 'competition-assistance',
    icon: 'trophy',
    description: 'Find information and support for competitions.',
    intro:
      'Looking for your next competition? Use the 2025 recap to see past opportunities, then visit the Vault for prep materials.',
    photo: 'student-competition.jpg',
    photoAlt: 'FIA UI students holding their Deloitte Tax Challenge awards',
    links: [
      {
        title: 'Competition Calendar',
        label: '2025 recap',
        url: 'https://bit.ly/COMCALRECAP2025',
      },
      {
        title: 'Competition Materials',
        label: 'Jump to Knowledge Vault',
        url: '#knowledge-vault',
      },
    ],
  },
] as const
