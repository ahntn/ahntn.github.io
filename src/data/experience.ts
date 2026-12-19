export interface Experience {
  org: string;
  role: string;
  period: string;
  summary: string;
  bullets: string[];
  url?: string;
}

// Newest first. Every claim here must match the resume.
export const experience: Experience[] = [
  {
    org: 'OpenDev',
    role: 'Senior Software Engineer',
    period: 'Jan 2024 – Nov 2026',
    summary:
      'Remote work across a React and TypeScript front end, its back end and AWS infrastructure.',
    bullets: [
      'Made form rendering 30% faster by leading a front-end rebuild with XState',
      'Built AI services that extract structured data from PDF and Word files, with validation and human review',
      'Replaced manual releases with a Docker-based deployment flow on AWS',
    ],
  },
  {
    org: 'Gambasoft',
    role: 'Founder and Software Engineer',
    period: 'Mar 2023 – present',
    summary:
      'Founded a software company that is moving from client consulting toward its own products.',
    bullets: [
      'Built a UI component library and an Nx monorepo for a medical SaaS platform',
      "Upgraded a fintech client's React app and helped enable type-safe APIs through OpenAPI",
    ],
    url: 'https://gambasoft.com',
  },
  {
    org: 'Dapper Labs',
    role: 'Software Engineer',
    period: 'Apr 2022 – Feb 2023',
    summary:
      'Built the account platform for managing crypto wallets on the FLOW network, with Next.js, GraphQL and XState.',
    bullets: [
      'Delivered wallet connection, deposits, withdrawals and partner integrations',
    ],
  },
  {
    org: 'Commit',
    role: 'Engineering Partner',
    period: 'Oct 2021 – Apr 2022',
    summary: 'Built front-end features for an internal tool.',
    bullets: [],
  },
  {
    org: 'OpenDev',
    role: 'Software Engineer',
    period: 'Sep 2019 – Oct 2021',
    summary: 'Built a CRM front end with React, Redux and SignalR.',
    bullets: [
      'Built a dynamic form builder that handles hundreds of fields with real-time updates',
    ],
  },
  {
    org: 'Earlier roles',
    role: 'Web Developer',
    period: '2015 – 2019',
    summary:
      'Signage, e-commerce, booking and WordPress sites for agencies and freelance clients in Canada and Vietnam.',
    bullets: [],
  },
];

export const education: Experience[] = [
  {
    org: 'Conestoga College',
    role: 'Postgraduate Certificate, Web Design and Development',
    period: '2018 – 2019',
    summary: "GPA 3.94, President's Honour List.",
    bullets: [],
  },
  {
    org: 'Banking University of Ho Chi Minh City',
    role: "Bachelor's degree, E-Commerce",
    period: '2012 – 2016',
    summary: '',
    bullets: [],
  },
];
