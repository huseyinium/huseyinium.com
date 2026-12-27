export interface ExperienceRole {
  title: string
  period: string
  description?: string
}

export type ExperienceCategory = 'professional' | 'voluntary'

export interface ExperienceCompany {
  company: string
  category: ExperienceCategory
  logo?: string
  /** Override the default logo box size (px). Useful when source logos have wildly different aspect ratios. */
  logoWidth?: number
  logoHeight?: number
  roles: ExperienceRole[]
}

export const EXPERIENCE: ExperienceCompany[] = [
  {
    company: 'ARCY AI',
    category: 'professional',
    logo: '/logos/companies/arcy-ai.svg',
    logoWidth: 200,
    roles: [
      {
        title: 'Co-Founder & CEO & Founding Engineer',
        period: 'Apr 2026 - Present · 9 mos',
        description: '',
      },
    ],
  },
  {
    company: 'Microsoft',
    category: 'voluntary',
    logo: '/logos/companies/microsoft.svg',
    logoWidth: 200,
    roles: [
      {
        title: 'AI Innovators Program Intern',
        period: 'May 2026 - Jun 2026 · 2 mos',
        description: '',
      },
    ],
  },
  {
    company: 'McKinsey.org',
    category: 'voluntary',
    logo: '/logos/companies/mckinsey.svg',
    logoWidth: 200,
    logoHeight: 100,
    roles: [
      {
        title: 'Forward Program Alumni',
        period: 'Apr 2026 - Jun 2026 · 3 mos',
        description: '',
      },
    ],
  },
  {
    company: 'Founder Institute',
    category: 'voluntary',
    logo: '/logos/companies/founder-institute.svg',
    logoWidth: 120,
    logoHeight: 100,
    roles: [
      {
        title: 'Finalist, Go Beyond Lab 2026',
        period: 'Jun 2026 - Jul 2026 · 2 mo',
        description: '',
      },
      /*  {
        title: 'Affiliate Founder, Core Program Turkiye 2026, Launch Track',
        period: 'Mar 2026 - Present · 4 mos',
        description: '',
      }, */
    ],
  },
  {
    company: 'TBD Genç Ankara',
    category: 'voluntary',
    roles: [
      {
        title: 'ODTÜ Representative',
        period: 'Jan 2025 - Apr 2025 · 4 mos',
      },
    ],
  },
  {
    company: 'Google Developer Groups on Campus - METU',
    category: 'voluntary',
    roles: [
      {
        title: 'Web/Cloud Team Lead',
        period: 'Jul 2024 - Apr 2025 · 10 mos',
      },
      {
        title: 'Active Member & Community Volunteer',
        period: 'Oct 2023 - Jun 2024 · 9 mos',
      },
    ],
  },
  {
    company: 'ODTÜ Blockchain',
    category: 'voluntary',
    roles: [
      {
        title: 'Developer Team Lead',
        period: 'Sep 2024 - May 2025 · 9 mos',
      },
      {
        title: 'Active Member & Community Volunteer',
        period: 'Jun 2023 - Sep 2024 · 1 yr 4 mos',
      },
      {
        title: 'Software Engineer (Front-End)',
        period: 'Oct 2023 - Mar 2024 · 6 mos',
      },
      {
        title: 'Full-Stack Laravel Developer',
        period: 'Jun 2023 - Oct 2023 · 5 mos',
      },
    ],
  },
  {
    company: 'ODTÜ Genç Yazarlar Topluluğu',
    category: 'voluntary',
    roles: [
      {
        title: 'Active Member & Writer',
        period: 'Nov 2023 - Jun 2024 · 8 mos',
      },
    ],
  },
  {
    company: 'Campus Arc',
    category: 'professional',
    logo: '/logos/companies/campus-arc.svg',
    logoWidth: 210,
    logoHeight: 100,
    roles: [
      {
        title: 'Co-Founder & CEO',
        period: 'May 2025 - Apr 2026 · 1 yr',
        description: '',
      },
      {
        title: 'Founding Software Engineer',
        period: 'May 2025 - Apr 2026 · 1 yr',
        description: '',
      },
    ],
  },
  {
    company: 'Misyon Bank',
    category: 'professional',
    logo: '/logos/companies/misyon-bank.svg',
    logoWidth: 200,
    roles: [
      {
        title: 'Full-Stack Software Engineer',
        period: 'Mar 2025 - May 2025 · 3 mos',
        description: '',
      },
      {
        title: 'Full-Stack Software Engineer',
        period: 'Apr 2024 - Jan 2025 · 10 mos',
        description: '',
      },
      {
        title: 'Software Engineer (Front-End)',
        period: 'Jan 2024 - Mar 2024 · 3 mos',
        description: '',
      },
    ],
  },
  {
    company: 'InvestBuddy',
    category: 'professional',
    roles: [
      {
        title: 'Software Engineer (Front-End)',
        period: 'Jan 2024 - Jun 2024 · 6 mos',
        description: '',
      },
    ],
  },
  {
    company: 'iDateBuddy',
    category: 'professional',
    roles: [
      {
        title: 'Laravel Back-End Developer',
        period: 'Jun 2023 - Oct 2023 · 5 mos',
        description: '',
      },
    ],
  },
  {
    company: 'Hotelasistan',
    category: 'professional',
    roles: [
      {
        title: 'Full-Stack PHP Developer',
        period: 'Jan 2023 - Jul 2023 · 7 mos',
        description: '',
      },
    ],
  },
  {
    company: 'Epifanik',
    category: 'voluntary',
    roles: [
      {
        title: 'Founder & Front-End Developer',
        period: 'Sep 2021 - Jan 2023 · 1 yr 5 mos',
        description: '',
      },
    ],
  },
]
