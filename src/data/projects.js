export const projects = [
  {
    title: 'Tally – team expense tracker',
    year: '2026',
    tagline: 'Cut month-end reconciliation from two days to two hours.',
    description:
      'A web app for small teams to log expenses, attach receipts and export to accounting software. I built the React front end, the Node API and the receipt-parsing pipeline, and set up CI with end-to-end tests.',
    tech: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Playwright'],
    links: [
      { label: 'Live demo', href: '#' },
      { label: 'Source code', href: '#' },
    ],
  },
  {
    title: 'Trailhead – hiking route planner',
    year: '2025',
    tagline: 'Offline-first maps for hikers with patchy signal.',
    description:
      'A mobile-friendly progressive web app that downloads route maps and elevation data for offline use. Routes load in under a second on a mid-range phone, even with no connection.',
    tech: ['Svelte', 'Service workers', 'MapLibre', 'Python'],
    links: [
      { label: 'Live demo', href: '#' },
      { label: 'Source code', href: '#' },
    ],
  },
  {
    title: 'Relay – webhook inspector',
    year: '2024',
    tagline: 'See, replay and debug webhooks without leaving the browser.',
    description:
      'An open-source developer tool with over 800 GitHub stars. It captures incoming webhooks, shows request details in real time and lets you replay them against a local server.',
    tech: ['Go', 'WebSockets', 'Docker', 'SQLite'],
    links: [
      { label: 'Source code', href: '#' },
      { label: 'Documentation', href: '#' },
    ],
  },
]
