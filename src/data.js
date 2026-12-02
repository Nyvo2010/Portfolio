export const site = {
  email: 'niekyuwen@gmail.com',
  nav: [
    { label: 'Projects', href: '#projects' },
    { label: 'About', href: '#about' },
    { label: 'Stack', href: '#stack' },
    { label: 'Lab', href: '/labs/' },
  ],
  footerNav: [
    { label: 'Top', href: '#top' },
    { label: 'Projects', href: '#projects' },
    { label: 'About', href: '#about' },
    { label: 'Stack', href: '#stack' },
    { label: 'Lab', href: '/labs/' },
  ],
  socials: [
    { label: 'Email', href: 'mailto:niekyuwen@gmail.com' },
    { label: 'GitHub', href: 'https://github.com/Nyvo2010' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/niek-vogelaar' },
    { label: 'X (Twitter)', href: 'https://x.com/nyvo4real', header: false },
  ],
};

/* image is optional: a project without a mockup shows no hover media */
export const projects = [
  {
    name: 'Sauron',
    desc: 'Forest fire detection drone as a school project',
    date: '08.09.26',
    image: '/assets/projects/sauron.webp',
    body: 'A school project exploring autonomous drone-based detection of forest fires. Built around on-board vision and a lightweight detection pipeline, with the goal of catching smoke early enough to matter. Focused on the sensing and perception side rather than the airframe.',
    gallery: ['/assets/projects/sauron.webp', '/assets/lab/drone.webp', '/assets/lab/machine-architecture.webp'],
  },
  {
    name: 'Veritas',
    desc: 'OS deep research agent',
    date: '10.10.26',
    image: '/assets/projects/veritas.webp',
    body: 'An operating-system level deep research agent. Explores how a research agent can live closer to the metal, with tool use, memory and retrieval wired into a single coherent loop rather than bolted on.',
    gallery: ['/assets/projects/veritas.webp', '/assets/lab/terminal-blue.webp', '/assets/lab/vanta-brands.webp'],
  },
  {
    name: 'Betonbouw',
    desc: 'Site for Betonbouw made during internship',
    date: '19.05.26',
    image: '/assets/projects/betonbouw.webp',
    body: 'A site for Betonbouw, built during an internship. A real client, a real deadline and a real codebase to ship into.',
    gallery: ['/assets/projects/betonbouw.webp', '/assets/lab/betonbouw-hero.webp', '/assets/lab/our-works.webp'],
  },
  {
    name: 'Rubus',
    desc: 'Personal AI assistant',
    date: '10.12.25',
    image: '/assets/projects/rubus.webp',
    body: 'A personal AI assistant built to be actually useful day to day. Focused on a calm interface, reliable memory and a small set of tools done well instead of a long list done badly.',
    gallery: ['/assets/projects/rubus.webp', '/assets/lab/avatar-3d.webp', '/assets/lab/quiet-page.webp'],
  },
  {
    name: 'PXL Webworks',
    desc: 'Creative web design studio',
    date: '15.04.26',
    image: '/assets/projects/pxl-webworks.webp',
    body: 'A creative web design studio site. Built to showcase work with strong typography and motion, and to feel like a studio rather than a template.',
    gallery: ['/assets/projects/pxl-webworks.webp', '/assets/lab/pxl-webworks-hero.webp', '/assets/lab/our-works.webp'],
  },
  {
    name: 'Vanta',
    desc: 'Concept site for brand',
    date: '15.04.26',
    image: '/assets/projects/vanta.webp',
    body: 'A concept site for a brand. An exercise in restraint: a single strong idea carried through layout, type and motion without decoration.',
    gallery: ['/assets/projects/vanta.webp', '/assets/lab/vanta-brands.webp', '/assets/lab/follow-a-vision.webp'],
  },
  {
    name: 'Vamos Hablando',
    desc: 'Website for Spanish tutoring business',
    date: '12.03.26',
    image: '/assets/projects/vamos-hablando.webp',
    body: 'A website for a Spanish tutoring business. Clear structure, warm tone and a booking flow that gets out of the way.',
    gallery: ['/assets/projects/vamos-hablando.webp', '/assets/lab/sizzle-lunch.webp', '/assets/lab/betonbouw-hero.webp'],
  },
  {
    name: 'Kicks',
    desc: 'Concept site for brand',
    date: '15.04.26',
    image: '/assets/projects/kicks.webp',
    body: 'A concept site for a brand. Built around a single product moment, with motion doing the selling rather than copy.',
    gallery: ['/assets/projects/kicks.webp', '/assets/lab/kicks-hero.webp', '/assets/lab/signature-projects.webp'],
  },
  {
    name: 'Alto AI',
    desc: 'School project',
    date: '18.05.26',
    image: '/assets/projects/alto-ai.webp',
    body: 'A school project in the AI space. Explored how a small model and a tight interface can feel like a product rather than a demo.',
    gallery: ['/assets/projects/alto-ai.webp', '/assets/lab/cmd-z.webp', '/assets/lab/explore-limits.webp'],
  },
  {
    name: 'Atlas',
    desc: 'Personal experiment with agents',
    date: '10.08.25',
    image: '/assets/projects/atlas.webp',
    body: 'A personal experiment with agents. A sandbox for trying ideas about tool use, planning and how much autonomy to hand over.',
    gallery: ['/assets/projects/atlas.webp', '/assets/lab/avatar-3d.webp', '/assets/lab/laptop-outside.webp'],
  },
  {
    name: 'Monolith',
    desc: 'Concept site for brand',
    date: '15.04.26',
    image: '/assets/projects/monolith.webp',
    body: 'A concept site for a brand. Heavy, quiet and architectural: one composition, very little chrome.',
    gallery: ['/assets/projects/monolith.webp', '/assets/lab/betonbouw-hero.webp', '/assets/lab/that-font-looks-familiar.webp'],
  },
];

/*
 * The homepage teaser shows exactly these pieces, in this order:
 * cmd-z, drone, avatar 3d, sour first instinct, betonbouw hero.
 *
 * The lab page itself is read from public/assets/lab at build time, so every
 * other image is discovered from the folder: drop a file in or delete one and
 * the canvas follows without touching a list.
 */
export const labHome = [
  'cmd-z',
  'drone',
  'avatar-3d',
  'sour-first-instinct',
  'betonbouw-hero',
];

export const stack = [
  { name: 'Visual Studio Code', desc: 'Code editor', icon: 'vscode' },
  { name: 'GitHub', desc: 'Version control', icon: 'github' },
  { name: 'Figma', desc: 'Design', icon: 'figma' },
  { name: 'React', desc: 'JavaScript library', icon: 'react' },
  { name: 'JavaScript', desc: 'Language', icon: 'javascript' },
  { name: 'OpenCode', desc: 'Coding agent', icon: 'opencode' },
  { name: 'TypeScript', desc: 'Language', icon: 'typescript' },
  { name: 'Python', desc: 'Language', icon: 'python' },
];
