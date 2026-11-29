/**
 * Central portfolio data for Saivignan Bachali.
 * Every fact on the site comes from this file. Update it here and the whole site follows.
 * Only add things that are true and that you have actually done.
 */

export type Palette = { from: string; via: string; to: string; accent: string };

export const profile = {
  fullName: 'Saivignan Bachali',
  displayName: 'Saivignan Bachali',
  firstName: 'SAIVIGNAN',
  seriesTag: 'THE SERIES',
  /** Fictional studio card shown at the very start of the opening sequence. */
  originalLabel: 'A BACHALI ORIGINAL',
  role: 'Aspiring DevOps Engineer',
  tagline: ['Aspiring DevOps Engineer', 'Linux', 'Cloud'],
  intro:
    'A B.Sc Computer Science graduate with an MBA, building a career in DevOps. I am learning Linux, Bash, Git, Docker, AWS and CI/CD through classes and hands-on projects, and sharing everything on GitHub.',
  location: 'Hyderabad, India',
  email: '',
  links: {
    linkedin: 'https://www.linkedin.com/in/saivignan-bachali-340376256',
    github: 'https://github.com/vignan-devop',
  },
  resumePdf: '/assets/Saivignan_Bachali_Resume.pdf',
  portrait: {
    src: '/assets/portrait-720.webp',
    srcSet: '/assets/portrait-420.webp 420w, /assets/portrait-720.webp 720w, /assets/portrait-1100.webp 1100w',
    alt: 'Portrait of Saivignan Bachali',
  },
  interests: ['DevOps', 'Cloud Computing (AWS)', 'CI/CD'],
};

export const education = [
  {
    school: 'Mahatma Gandhi University',
    place: 'Nalgonda',
    degree: 'MBA — Tourism & Travel Management',
    period: 'Completed 2024',
    score: '80.1%',
  },
  {
    school: 'Nagarjuna Degree College',
    place: 'Nalgonda',
    degree: 'B.Sc — Computer Science',
    period: 'Completed 2021',
    score: '79.8%',
  },
];

export const experience = [
  {
    company: 'Origintek Solutions LLC',
    role: 'Lead IT Talent Acquisition Executive',
    place: 'Charlotte, North Carolina (Remote)',
    period: 'August 2025 – Present',
    points: [
      'Lead end-to-end enterprise contract hiring for the US market, from sourcing and screening to closing placements.',
      'Work with US vendors and enterprise clients, and negotiate rates and terms with consultants and clients.',
      'Work with the recruitment team to meet hiring goals, tracking every step in applicant tracking systems.',
      'See first-hand which cloud and DevOps skills employers ask for (Linux, Docker, AWS, CI/CD), which guides what I learn and build.',
    ],
  },
  {
    company: 'Origintek Solutions LLC',
    role: 'Talent Acquisition Executive',
    place: 'Charlotte, North Carolina (Remote)',
    period: 'July 2024 – August 2025',
    points: [
      'Sourced, screened and marketed IT consultants to US vendors and clients.',
      'Built strong relationships with US-based vendors and clients.',
      'Negotiated rates and terms, and gave post-placement support to keep consultants and clients satisfied.',
      'Promoted to Lead IT Talent Acquisition Executive in August 2025.',
    ],
  },
  {
    company: 'Indian Railway Catering and Tourism Corporation (IRCTC)',
    role: 'Intern',
    place: 'India',
    period: 'March 2024 – April 2024',
    points: [
      'Assisted with marketing strategies to promote IRCTC services, focusing on the Bharat Gaurav Special Tourist Train Package.',
      'Conducted research and analysis for the MBA project on tourist satisfaction with the IRCTC Bharat Gaurav Special Tourist Train Package.',
      'Took part in a guided tour on the train to assess customer satisfaction and service efficiency.',
      'Supported customer service and contributed to promotional event planning and market research.',
    ],
  },
];

export type Metric = { value: string; label: string };

export type Project = {
  id: string;
  title: string;
  year: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  /** Omit when the repository isn't public — the GitHub button is hidden instead of linking to a 404. */
  github?: string;
  palette: Palette;
  motif: 'shield' | 'flow' | 'tenants';
};

export const projects: Project[] = [
  {
    id: 'linux-bash-scripts',
    title: 'Linux Bash Scripts',
    year: '2026',
    genre: 'Linux • Bash • Automation',
    logline: 'Bash scripts for everyday Linux tasks: system health checks and folder backups.',
    stack: ['Linux', 'Bash', 'Git', 'GitHub'],
    build: [
      'Wrote Bash scripts that report disk usage, memory usage and top CPU processes on a Linux system.',
      'Wrote a backup script that copies a folder into a dated backup directory, with input checks and usage messages.',
    ],
    features: [
      'System health check script',
      'Dated folder backup script',
      'Documented in a README with run instructions',
    ],
    metrics: [
      { value: 'Bash', label: 'scripting language' },
      { value: 'Linux', label: 'platform' },
    ],
    github: 'https://github.com/vignan-devop/linux-bash-scripts',
    palette: { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' },
    motif: 'flow',
  },
  {
    id: 'dockerized-web-app',
    title: 'Dockerized Web App',
    year: '2026',
    genre: 'Docker • In progress',
    logline: 'In progress: packaging a simple web application into a Docker container.',
    stack: ['Docker', 'Linux'],
    build: [
      'In progress: containerizing a simple web application with a Dockerfile.',
    ],
    features: [
      'Dockerfile for a simple web app',
      'Run the app in a container',
    ],
    metrics: [
      { value: 'Docker', label: 'in progress' },
    ],
    palette: { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' },
    motif: 'tenants',
  },
  {
    id: 'cicd-pipeline',
    title: 'CI/CD Pipeline',
    year: '2026',
    genre: 'CI/CD • In progress',
    logline: 'Planned: an automated build and deploy pipeline using GitHub Actions.',
    stack: ['GitHub Actions', 'Git'],
    build: [
      'Planned: a GitHub Actions workflow that builds and deploys this portfolio on every push.',
    ],
    features: [
      'Automated build on every push',
      'Automatic deployment to GitHub Pages',
    ],
    metrics: [
      { value: 'CI/CD', label: 'planned' },
    ],
    palette: { from: '#2a0610', via: '#7a0f24', to: '#0b0710', accent: '#ff3d5a' },
    motif: 'shield',
  },
];

export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
  link?: string;
};

export const achievements: Achievement[] = [
  {
    id: 'mba',
    title: 'MBA Graduate',
    org: 'Mahatma Gandhi University',
    detail: 'MBA in Tourism & Travel Management, completed in 2024 with 80.1%.',
    laurel: 'MBA 2024',
  },
  {
    id: 'bsc',
    title: 'B.Sc Computer Science',
    org: 'Nagarjuna Degree College',
    detail: 'Completed B.Sc in Computer Science in 2021 with 79.8%.',
    laurel: 'B.Sc 2021',
  },
  {
    id: 'cpp-training',
    title: 'CPP Training',
    org: 'IIT Bombay',
    detail: 'Completed CPP training and earned a certification from IIT Bombay.',
    laurel: 'IIT Bombay',
  },
];

export type Certification = { issuer: string; name: string; link: string };

// Replace each link with the real link to your certificate when you have it.
export const certifications: Certification[] = [
  { issuer: 'IIT Bombay', name: 'CPP Training', link: 'https://www.linkedin.com/in/saivignan-bachali-340376256' },
  { issuer: 'IRCTC', name: 'Internship Certificate', link: 'https://www.linkedin.com/in/saivignan-bachali-340376256' },
];

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'systems',
    title: 'Linux & Scripting',
    subtitle: 'The starting point of DevOps',
    skills: [
      { name: 'Linux', mono: 'Lx', note: 'Learning' },
      { name: 'Bash', mono: 'Sh', note: 'Learning' },
    ],
  },
  {
    id: 'versioncontrol',
    title: 'Version Control',
    subtitle: 'Tracking and sharing work',
    skills: [
      { name: 'Git', mono: 'Gt' },
      { name: 'GitHub', mono: 'Gh' },
    ],
  },
  {
    id: 'containers',
    title: 'Containers',
    subtitle: 'Packaging applications',
    skills: [
      { name: 'Docker', mono: 'Dk', note: 'In progress' },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud',
    subtitle: 'Fundamentals first',
    skills: [
      { name: 'AWS', mono: 'Aw', note: 'Learning' },
    ],
  },
  {
    id: 'automation',
    title: 'Automation',
    subtitle: 'Build and deploy automatically',
    skills: [
      { name: 'CI/CD', mono: 'Ci', note: 'Next' },
      { name: 'GitHub Actions', mono: 'Ga', note: 'Next' },
    ],
  },
  {
    id: 'foundations',
    title: 'Foundations',
    subtitle: 'Education & everyday tools',
    skills: [
      { name: 'Computer Science (B.Sc)', mono: 'Cs' },
      { name: 'MS Office', mono: 'Of' },
      { name: 'Data Analysis', mono: 'Da' },
    ],
  },
];

/**
 * Where each skill appears in the projects, education or certifications.
 * Shown when a skill card is hovered or tapped. Only list what is true.
 */
export const skillEvidence: Record<string, string[]> = {
  Linux: ['Linux Bash Scripts project'],
  Bash: ['Linux Bash Scripts project'],
  Git: ['Linux Bash Scripts project'],
  GitHub: ['All projects and this portfolio'],
  Docker: ['Dockerized Web App (in progress)'],
  AWS: ['AWS fundamentals (in progress)'],
  'CI/CD': ['CI/CD Pipeline project (in progress)'],
  'GitHub Actions': ['Portfolio deployment (planned)'],
  'Computer Science (B.Sc)': ['B.Sc Computer Science, 2021'],
  'MS Office': ['MBA coursework and internship'],
  'Data Analysis': ['MBA project on tourist satisfaction at IRCTC'],
};

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export const seasons: Season[] = [
  {
    number: 1,
    title: 'The Foundation',
    period: 'Until 2021',
    synopsis: 'A degree in Computer Science at Nagarjuna Degree College, Nalgonda.',
    episodes: [
      {
        code: 'S01 E01',
        title: 'The Computer Scientist',
        description: 'B.Sc in Computer Science, completed in 2021 with 79.8%.',
        tags: ['B.Sc', 'Computer Science'],
        runtime: 'Completed 2021',
        palette: amber,
      },
    ],
  },
  {
    number: 2,
    title: 'The Business Mindset',
    period: 'Until 2024',
    synopsis: 'An MBA in Tourism & Travel Management at Mahatma Gandhi University, Nalgonda.',
    episodes: [
      {
        code: 'S02 E01',
        title: 'The MBA',
        description: 'MBA in Tourism & Travel Management, completed in 2024 with 80.1%.',
        tags: ['MBA', 'Management'],
        runtime: 'Completed 2024',
        palette: violet,
      },
      {
        code: 'S02 E02',
        title: 'The Intern',
        description: 'Internship at IRCTC: marketing, research and customer service for the Bharat Gaurav Special Tourist Train Package.',
        tags: ['IRCTC', 'Research', 'Customer Service'],
        runtime: 'Mar 2024 – Apr 2024',
        palette: crimson,
      },
    ],
  },
  {
    number: 3,
    title: 'Into DevOps',
    period: 'Now streaming',
    synopsis: 'Returning to the technical side: classes, daily practice and projects on GitHub.',
    episodes: [
      {
        code: 'S03 E01',
        title: 'The Learner',
        description: 'Attending DevOps classes and practicing Linux, Bash and Git every week.',
        tags: ['Linux', 'Bash', 'Git'],
        runtime: 'In progress',
        palette: jade,
      },
      {
        code: 'S03 E02',
        title: 'The First Project',
        description: 'Linux Bash Scripts: a system health check and a backup script, published on GitHub.',
        tags: ['Linux', 'Bash', 'GitHub'],
        runtime: '2026',
        palette: ocean,
      },
      {
        code: 'S03 E03',
        title: 'The Portfolio',
        description: 'Building this portfolio site and publishing it on GitHub Pages.',
        tags: ['GitHub Pages', 'Portfolio'],
        runtime: '2026',
        palette: violet,
      },
    ],
  },
  {
    number: 4,
    title: "What's Next",
    period: 'Coming soon',
    synopsis: 'Containers, cloud and automation are the next episodes.',
    episodes: [
      {
        code: 'S04 E01',
        title: 'The Container',
        description: 'Dockerizing a simple web application.',
        tags: ['Docker'],
        runtime: 'In production',
        palette: ocean,
      },
      {
        code: 'S04 E02',
        title: 'The Pipeline',
        description: 'Automating build and deployment with CI/CD and GitHub Actions.',
        tags: ['CI/CD', 'GitHub Actions'],
        runtime: 'In production',
        palette: amber,
      },
      {
        code: 'S04 E03',
        title: 'The Cloud',
        description: 'Deploying on AWS and working towards an AWS certification.',
        tags: ['AWS', 'Cloud'],
        runtime: 'In production',
        palette: crimson,
      },
    ],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

export const topPicks: TopPick[] = [
  { label: 'Where it starts', title: 'Linux', detail: 'Learning • used in my Bash scripts project', palette: jade },
  { label: 'The first Original', title: 'Linux Bash Scripts', detail: 'System check and backup scripts', palette: amber },
  { label: 'Everyday tool', title: 'Git & GitHub', detail: 'All my projects live here', palette: violet },
  { label: 'Up next', title: 'Docker', detail: 'Containerizing a web app', palette: ocean },
  { label: 'The goal', title: 'AWS', detail: 'Cloud fundamentals, then certification', palette: crimson },
  { label: 'The foundation', title: 'B.Sc Computer Science', detail: 'Completed 2021', palette: amber },
];

/** Slides for the "▶ Play Intro" cinematic sequence. */
export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
  {
    kicker: 'Education',
    title: 'B.Sc CS · MBA',
    lines: ['B.Sc Computer Science, 2021', 'MBA Tourism & Travel Management, 2024'],
  },
  {
    kicker: 'Skills',
    title: 'Learning DevOps.',
    lines: ['Linux, Bash, Git and GitHub', 'Docker, AWS and CI/CD coming next'],
    chips: ['Linux', 'Bash', 'Git', 'Docker', 'AWS', 'CI/CD'],
  },
  {
    kicker: 'Projects',
    title: 'Building in public',
    lines: ['Linux Bash Scripts is live on GitHub', 'Docker app and CI/CD pipeline are in progress'],
  },
  {
    kicker: 'Goal',
    title: 'Looking for a first role',
    lines: ['Entry-level DevOps or Cloud role', 'Ready to learn from a strong team'],
  },
];

// Keep these ids as they are: other files in the project refer to them.
export type ProfileId = 'sushmita' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}[] = [
  {
    id: 'sushmita',
    name: 'Saivignan',
    blurb: 'The full series, in order',
    color: '#e5132b',
    order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'],
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    blurb: 'Resume, education & skills first',
    color: '#4cc9ff',
    order: ['story', 'moments', 'skills', 'originals', 'about', 'journey', 'picks'],
  },
  {
    id: 'developer',
    name: 'Developer',
    blurb: 'Projects, stack & GitHub first',
    color: '#46e3a8',
    order: ['originals', 'skills', 'journey', 'moments', 'about', 'picks', 'story'],
  },
  {
    id: 'creative',
    name: 'Creative',
    blurb: 'The story arc & highlights first',
    color: '#ffb547',
    order: ['journey', 'picks', 'originals', 'moments', 'about', 'skills', 'story'],
  },
];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Me', meta: 'The Pilot • Education', palette: violet },
  journey: { nav: 'Journey', card: 'My Journey', meta: `${seasons.length} Seasons • ${seasons.reduce((n, s) => n + s.episodes.length, 0)} Episodes`, palette: amber },
  originals: { nav: 'Originals', card: 'My Projects', meta: `${projects.length} Originals • 2026`, palette: crimson },
  picks: { nav: 'Top Picks', card: 'Top Picks', meta: 'My DevOps focus', palette: jade },
  skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} Categories`, palette: ocean },
  moments: { nav: 'Moments', card: 'My Achievements', meta: `${achievements.length} Moments • ${certifications.length} Certifications`, palette: crimson },
  story: { nav: 'Resume', card: 'The Full Story', meta: 'Resume • View & download', palette: violet },
};