export interface SkillArea {
  id: string;
  number: string;
  category: 'development' | 'coding' | 'design' | 'security';
  title: string;
  summary: string;
  items: string[];
}

export interface CoreSubject {
  code: string;
  name: string;
  note: string;
}

export interface DetailRow {
  label: string;
  value: string;
  copyable?: boolean;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  url: string;
  hostLabel: string;
  highlights: string[];
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'scuc-random-mc',
    number: '01',
    title: 'SCUC.Random.MC',
    category: 'Web App · Random Chat',
    description:
      'Anonymous 1-on-1 random text chat platform for Bangladesh and worldwide, built with zero signup, zero chat history, instant matching, and community safety moderation.',
    url: 'https://scuc-random-mc.onrender.com/',
    hostLabel: 'scuc-random-mc.onrender.com',
    highlights: ['Anonymous 1-on-1 Chat', 'Zero Signup', 'Instant Matching', 'Safety Moderation'],
  },
  {
    id: 'myoform',
    number: '02',
    title: 'MyoForm',
    category: 'Web App · 3D Anatomy & Fitness',
    description:
      'Interactive full-body muscle and joint exercise directory with Standard and Advanced views, 360° 3D animated form tutorials, and an AI camera food and nutrition packet calorie scanner.',
    url: 'https://myoform.netlify.app',
    hostLabel: 'myoform.netlify.app',
    highlights: ['Interactive Anatomy', '3D Form Tutorials', 'Food Calorie Scanner', 'Exercise Directory'],
  },
  {
    id: 'airpulse-studio',
    number: '03',
    title: 'AirPulse Studio',
    category: 'Web App · Hand-Tracking Studio',
    description:
      'Webcam-based hand-tracking interactive studio featuring Air Guitar, JARVIS 3D Draw, and Air Fight Arena for gesture-controlled web experiences.',
    url: 'https://airpulsestudio.netlify.app/',
    hostLabel: 'airpulsestudio.netlify.app',
    highlights: ['Hand Tracking', 'Air Guitar', 'JARVIS 3D Draw', 'Air Fight Arena'],
  },
  {
    id: 'talvoro-dj-mixer',
    number: '04',
    title: 'Talvoro DJ Mixer',
    category: 'Web App · DJ & Audio Mixer',
    description:
      'Full-featured browser DJ mixer with dual decks, EQ, filter, crossfader, live FX, 16 sound pads, beat loops, vinyl scratching, and live mix recording.',
    url: 'https://talvoro.netlify.app/',
    hostLabel: 'talvoro.netlify.app',
    highlights: ['Dual Decks & Crossfader', '16 Sound Pads', 'Live FX & Loops', 'Mix Recording'],
  },
];

export const PROFILE = {
  name: 'Al Amin Ifran',
  shortMark: 'Al Amin Ifran',
  initials: 'AAI',
  roles: ['Developer', 'Web & App Builder', 'Designer', 'White Hat Hacker'],
  bio: 'I develop web and applications, work on design and editing, write code, and practice cybersecurity as a white hat hacker.',
  extendedBio:
    'Based in Dhaka, Bangladesh, I balance my Class 12 Science studies with hands-on software building, visual design, and ethical cybersecurity practice. I focus on turning ideas into clean, responsive interfaces and safe, practical systems.',
  education: {
    level: 'Class 12, Science Group',
    exam: 'HSC 2027',
    board: 'Dhaka Board',
    location: 'Dhaka, Bangladesh',
  },
  personal: {
    dob: 'February 20, 2008',
    bloodGroup: 'A+ (A Positive)',
    religion: 'Islam',
    location: 'Dhaka, Bangladesh',
    email: 'alaminifran8@gmail.com',
  },
  social: {
    facebook: 'https://www.facebook.com/al.amin.ifran.2025',
    instagram: 'https://www.instagram.com/al_amin_ifran/',
    threads: 'https://www.threads.com/@al_amin_ifran',
    telegram: 'https://t.me/al_amin_ifran',
    email: 'alaminifran8@gmail.com',
  },
};

export const PERSONAL_DETAILS: DetailRow[] = [
  { label: 'Date of Birth', value: 'February 20, 2008' },
  { label: 'Blood Group', value: 'A+ (A Positive)' },
  { label: 'Religion', value: 'Islam' },
  { label: 'Relationship', value: 'Single' },
  { label: 'Location', value: 'Dhaka, Bangladesh' },
  { label: 'Education', value: 'Class 12 · Science Group' },
  { label: 'Board & Batch', value: 'Dhaka Board · HSC 2027' },
  { label: 'Email', value: 'alaminifran8@gmail.com', copyable: true },
];

export const SKILL_AREAS: SkillArea[] = [
  {
    id: 'web-app-dev',
    number: '01',
    category: 'development',
    title: 'Web & App Development',
    summary:
      'Building clean, fast, and responsive websites, interactive web applications, and practical mobile apps tailored for everyday users.',
    items: ['Responsive Websites', 'Web Applications', 'Mobile Apps'],
  },
  {
    id: 'coding-tools',
    number: '02',
    category: 'coding',
    title: 'Coding & Tools',
    summary:
      'Writing maintainable code and shipping projects using modern programming languages, version control, cloud hosting, and developer platforms.',
    items: [
      'Python',
      'HTML',
      'Java',
      'JavaScript',
      'GitHub',
      'Vercel',
      'Netlify',
      'Supabase',
      'AI Studio',
    ],
  },
  {
    id: 'design-editing',
    number: '03',
    category: 'design',
    title: 'Design & Editing',
    summary:
      'Crafting balanced visual identities, clean typography, and crisp digital media with careful attention to spacing and color harmony.',
    items: [
      'Graphic Design',
      'Logos',
      'Banners',
      'Photo Cards',
      'Visual Editing',
    ],
  },
  {
    id: 'cybersecurity',
    number: '04',
    category: 'security',
    title: 'Cybersecurity',
    summary:
      'Exploring defensive security fundamentals, spotting vulnerabilities responsibly, and encouraging safer digital habits and systems.',
    items: [
      'White Hat Hacking',
      'Security Awareness',
      'Vulnerability Understanding',
      'Safe Systems Practice',
    ],
  },
];

export const CORE_SUBJECTS: CoreSubject[] = [
  {
    code: 'PHY',
    name: 'Physics',
    note: 'Mechanics, electricity, magnetism, and modern physical systems.',
  },
  {
    code: 'CHM',
    name: 'Chemistry',
    note: 'Organic, inorganic, and quantitative chemical foundations.',
  },
  {
    code: 'BIO',
    name: 'Biology',
    note: 'Botany, zoology, cellular structure, and living systems.',
  },
  {
    code: 'MAT',
    name: 'Higher Mathematics',
    note: 'Calculus, matrices, vectors, and analytical problem solving.',
  },
  {
    code: 'ICT',
    name: 'Information & Communication Technology',
    note: 'Web fundamentals, programming logic, networking, and databases.',
  },
];
