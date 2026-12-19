/**
 * Single source of truth for deployment and identity.
 *
 * Moving to a custom domain: set `site` to the domain, `base` to '/',
 * and add a `public/CNAME` file containing the domain.
 */
export const siteConfig = {
  // Deployment
  site: 'https://ahntn.github.io',
  base: '/',

  // Identity
  name: 'Anh Tuan (Nathan) Nguyen',
  title: 'Anh Tuan (Nathan) Nguyen — Full-Stack AI Engineer',
  description:
    'Full-stack AI engineer building web products since 2015. React and TypeScript first, with Node.js and Python.',
  positioning:
    'Full-stack AI engineer building web products since 2015. React and TypeScript first, with Node.js and Python.',
  jobTitle: 'Full-Stack AI Engineer',
  openToWork: 'Open to full-time remote roles.',

  // Links (email is intentionally not public; see README)
  links: {
    github: 'https://github.com/ahntn',
    linkedin: 'https://www.linkedin.com/in/ahntn',
    gambasoft: 'https://gambasoft.com',
  },

  // Resume PDF in /public. Placeholder until the real file is added.
  resumePdf: '/resume.pdf',
} as const;

export type SiteConfig = typeof siteConfig;
