export type ProgramPageAction = {
  afterSection: number
  label: string
  href: string
}

export const programPageHiddenSections: Record<string, readonly number[]> = {
  '/accountax': [6],
  '/tax-essay-competition': [9],
  '/taxtion': [6],
}

export const programPageActions: Record<string, readonly ProgramPageAction[]> =
  {
    '/copy-of-taxtion': [
      {
        afterSection: 5,
        label: 'Register for the Workshop',
        href: 'https://bit.ly/PendaftaranWorkshopTXP2026',
      },
    ],
    '/accountax': [
      {
        afterSection: 6,
        label: 'Accountax guide',
        href: 'https://bit.ly/GuideAccountaxTaxplore26',
      },
      {
        afterSection: 6,
        label: 'Register for Accountax',
        href: 'https://docs.google.com/forms/d/e/1FAIpQLSekPptK104l-OWn1z8LdtDICaUDKc8NfpLrje09Tdo3MNeEVA/viewform',
      },
    ],
    '/tax-essay-competition': [
      {
        afterSection: 9,
        label: 'Competition guide',
        href: 'http://bit.ly/GuideTECTaxplore26',
      },
      {
        afterSection: 9,
        label: 'Register for the competition',
        href: 'https://docs.google.com/forms/d/e/1FAIpQLSem-t24rPu5nS7Ys-RUBWhQmYcCGe_2IuhGaP7cJMmqto_AVA/viewform',
      },
    ],
    '/taxtion': [
      {
        afterSection: 6,
        label: 'Taxtion guide',
        href: 'https://bit.ly/GuideTaxtionTaxplore26',
      },
      {
        afterSection: 6,
        label: 'Register for Taxtion',
        href: 'https://docs.google.com/forms/u/2/d/e/1FAIpQLScKpYTVytNOCAGN3rx0sbKfIdKP74xzKhYz9xF83mW98LTkAw/viewform?usp=pp_url',
      },
    ],
  }
