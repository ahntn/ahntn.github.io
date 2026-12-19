export interface SkillGroup {
  depth: 'Deep' | 'Working' | 'Learning';
  blurb: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    depth: 'Deep',
    blurb: 'Where I am fastest and most opinionated.',
    skills: ['React', 'TypeScript', 'XState'],
  },
  {
    depth: 'Working',
    blurb: 'Used in production, comfortable owning.',
    skills: [
      'Next.js',
      'Redux',
      'GraphQL',
      'Node.js',
      'REST APIs',
      'OpenAI API',
      'MySQL',
      'AWS',
      'Docker',
      'SignalR',
      'Nx',
    ],
  },
  {
    depth: 'Learning',
    blurb: 'Actively deepening, mostly in Python and AI.',
    skills: ['Python', 'FastAPI', 'MCP servers', 'Local LLMs', 'LLM evals'],
  },
];
