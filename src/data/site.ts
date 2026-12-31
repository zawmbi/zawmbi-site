/* Shared site-wide data used by the layout, nav, footer, and home page. */

export const navLinks: [string, string][] = [
  ['Experience', '/#experience'],
  ['Apps', '/#apps'],
  ['Monitr', '/monitr'],
  ['Shut', '/projects/shut/'],
  ['Research', '/#research'],
  ['Education', '/#education'],
  ['About', '/#about'],
];

/* Recruiter / portfolio contact. App support uses support@zawmbi.com instead. */
export const contactEmail = 'LJMansour02@gmail.com';
export const supportEmail = 'support@zawmbi.com';

/* The company behind the solo apps, shown on the home page. */
export const company = {
  name: 'Zawmbi Productions',
  intro: "Zawmbi Productions LLC is the Illinois software company I founded and own. It's the home for the apps I build on my own:",
  apps: [
    { name: 'Attendize', desc: 'an attendance tracker for college and grad students.' },
    { name: 'Shut', desc: 'a focus timer that starts when you lock your phone.' },
    { name: 'Animal Restaurant Tracker', desc: 'a companion app for the game Animal Restaurant.' },
  ],
};

export const socials = {
  github: 'https://github.com/zawmbi',
  linkedin: 'https://linkedin.com/in/lindamansourr',
  twitter: 'https://twitter.com/zawmbiawmbi',
};

export const appStore = {
  attendize: 'https://apps.apple.com/us/app/attendize/id6760735854',
  shut: 'https://apps.apple.com/us/app/shut-lock-to-focus/id6814712818',
  animalRestaurantTracker: 'https://apps.apple.com/us/app/ar-game-progress-tracker/id6812187067',
  decisio: 'https://apps.apple.com/us/app/decisio-media-streaming-guide/id6747052314',
};

export const repos = {
  shut: 'https://github.com/zawmbi/shut-ios-duo-app',
  attendize: 'https://github.com/zawmbi/class-attendance-tracker-ios-android',
  animalRestaurantTracker: 'https://github.com/zawmbi/animal-restaurant-tracker-app',
  phylabeler: 'https://github.com/zawmbi/phylabeler',
  missmap: 'https://github.com/zawmbi/MissMap',
};

export interface Job {
  role: string;
  place: string;
  href?: string;
  dates: string;
  desc: string;
}

export const experience: Job[] = [
  {
    role: 'Software Engineer Intern',
    place: 'decisio media',
    href: 'https://apps.apple.com/us/app/decisio-media-streaming-guide/id6747052314',
    dates: 'Oct 2026 – present',
    desc: 'Built the company\'s production iOS and Android app in React Native (Expo, TypeScript), replacing a web wrapper, for a product with about 12,000 signups. Designed and built the "For You" ranking service (Node/TypeScript on Firebase Functions, PostgreSQL) with fallback queries so narrow genre filters still return a full batch of 24 titles.',
  },
  {
    role: 'Co-Founder & Software Engineer',
    place: 'Monitr (monitr.xyz)',
    href: 'https://monitr.xyz',
    dates: 'Jan 2026 – present',
    desc: 'Co-built Monitr; I own the Node/Express backend and data layer. One schema for 95+ external APIs including FRED and SEC EDGAR, Redis caching with backup sources, live news summaries on the Anthropic API, Firebase Auth, and Docker and GitHub Actions with Playwright tests in CI.',
  },
  {
    role: 'Research Assistant, Walker Lab',
    place: 'University of Illinois Chicago',
    dates: 'Sept 2023 – present',
    desc: 'Python pipelines with caching and fuzzy species-name matching against the NCBI Entrez API. Built PhyLabeler and MissMap.',
  },
  {
    role: 'Business Analyst Intern',
    place: 'Kearney Activate (formerly Cervello)',
    dates: 'May – Aug 2023',
    desc: 'Automated the data extraction behind reporting dashboards, removing about 80 hours of work a month, and built a Power BI dashboard on Salesforce data.',
  },
  {
    role: 'Teaching Assistant',
    place: 'University of Illinois Chicago',
    dates: 'Aug 2022 – May 2023, Aug 2025 – present',
    desc: 'Lead weekly labs for CS 111 Python Fundamentals, a 460-student course.',
  },
];

export const education = [
  {
    degree: 'M.S. in Biological Sciences',
    place: 'University of Illinois Chicago',
    dates: 'Aug 2025 – present',
    note: 'In progress, and computational at its core. My thesis is MissMap, a Python pipeline that maps which sequence data is public for each plant species, and PhyLabeler comes out of the same work in the Walker Lab. Graduate coursework: Query Processing in Database Systems and ML in Production.',
  },
  {
    degree: 'B.S. in Data Science',
    place: 'University of Illinois Chicago, College of Engineering',
    dates: 'May 2025',
    note: 'Concentration in Bioinformatics.',
  },
];

export const coursework =
  'Data Structures and Database Systems.';

export const skills: [string, string][] = [
  ['Languages', 'TypeScript, JavaScript, Swift, Python, SQL, Bash'],
  ['Web & mobile', 'React, React Native (Expo), SwiftUI, Flutter, Node/Express, REST APIs, Firebase'],
  ['Data', 'PostgreSQL, MySQL, Redis, Pandas'],
  ['Tools', 'Git, GitHub Actions, Playwright, Docker, GCP, Anthropic API'],
];

/* Brand glyphs (paths from simple-icons, 24×24 viewBox) for the footer row. */
export const socialIcons = [
  {
    label: 'GitHub',
    href: socials.github,
    path: 'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12',
  },
  {
    label: 'LinkedIn',
    href: socials.linkedin,
    path: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
  },
  {
    label: 'Twitter',
    href: socials.twitter,
    path: 'M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932L18.901 1.153Zm-1.291 19.49h2.039L6.486 3.24H4.298L17.61 20.643Z',
  },
];
