// All site copy and links live here, so edits don't need to touch layout code.

export const SUBSTACK_URL = 'https://substack.com/@pranikkoirala';
// RSS feed for the Blog section. Fetched at build time.
export const SUBSTACK_FEED = 'https://pranikkoirala.substack.com/feed';
/** Substack's own signup form, shown in the Blog section. */
export const SUBSTACK_EMBED = 'https://pranikkoirala.substack.com/embed';
export const GEORAMIC_URL = 'https://georamic.com';
export const EMAIL = 'hi@pranikkoirala.com';
export const SCHOLAR_URL = 'https://scholar.google.com/citations?user=F_cwboMAAAAJ&hl=en&oi=ao';
export const INSTAGRAM_URL = 'https://www.instagram.com/bypranik';
export const LETTERBOXD_URL = 'https://letterboxd.com/pranik/';

// YouTube video id for the Creative section. Leave empty to show the placeholder.
export const AI_VIDEO_YOUTUBE_ID = 'uyKbebrex1Y'; // YouTube Short (vertical 9:16)

export const HERO = 'Designing streets by day. Building tools, automations and stories by night.';

// Titles shown under the logo as each set of lines lights up while scrolling.
export const STORY = ['Tools and automations', 'Creative', 'Engineering and research'];

// Tags: h = Tools (horizontal), d = Creative (diagonal), v = Engineering (vertical)
export type Tag = 'h' | 'd' | 'v';
export const PROJECTS: { title: string; tags: Tag[]; copy: string; href: string }[] = [
  {
    title: 'Georamic',
    tags: ['h', 'v'],
    copy: 'Web-based engineering and planning tools, plus geospatial utilities for everyday problems.',
    href: GEORAMIC_URL,
  },
  {
    title: "Brooklyn's Brightest",
    tags: ['h', 'd'],
    copy: 'A Shopify storefront built from scratch and launched in one week, plus the Meta ad campaigns behind it. Now building tools for math teachers for the brand.',
    href: 'https://brooklynsbrightest.org/',
  },
  {
    title: 'Hybrid-AI video',
    tags: ['h', 'd'],
    copy: 'A short video that mixes my photography with generative AI, including a talking character.',
    href: '#creative',
  },
  {
    title: 'Substack-to-social engine',
    tags: ['h', 'd'],
    copy: 'Watches my Substack and drafts native social posts and short video scripts, with me approving every one.',
    href: '#writing',
  },
  {
    title: 'Transportation research',
    tags: ['v'],
    copy: 'Published research on multimodal transportation, mobility data for natural disasters, connected vehicle data and traffic simulation.',
    href: SCHOLAR_URL,
  },
];

export const TIMELINE = [
  { years: '2025 – now', role: 'Traffic Engineer', org: 'DEA, AtkinsRéalis · TN', note: 'Smart Mobility Group: traffic analysis, signal design and safety.' },
  { years: '2023 – 2025', role: 'Engineer in Training', org: 'CONSOR Engineers · Austin, TX', note: 'Traffic operations in Synchro and road safety studies.' },
  { years: '2022 – 2023', role: 'Student Researcher', org: 'Texas A&M Transportation Institute', note: 'E-scooter crash safety for USDOT Safe-D, shared use path design tools for TxDOT, injury-severity machine learning, crowdsourced bike and pedestrian counts.' },
  { years: '2022', role: 'Student Researcher', org: 'Urban Resilience.AI Lab, Texas A&M', note: 'Big mobility data on how communities recovered after Winter Storm Uri and Hurricane Ida.' },
  { years: '2021', role: 'Graduate Assistant', org: 'Texas A&M University', note: 'Traffic engineering courses with Dr. Gene Hawkins.' },
  { years: '2021', role: 'Transportation Engineer', org: 'Realpath Engineering', note: 'Demand forecasting and feasibility for Gautam Buddha International Airport.' },
  { years: '2019 – 2020', role: 'Civil Engineer', org: 'ISID', note: 'Surveys and the master plan for Gokuleswor Airport.' },
];

export const BLOG_INTRO = "I write about AI in engineering and planning, the tools I'm building, and what's working for small businesses.";

export const SOCIALS = [
  { label: EMAIL, href: `mailto:${EMAIL}` },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/pranik-koirala/' },
  { label: 'Instagram', href: INSTAGRAM_URL },
  { label: 'X', href: 'https://x.com/pranikkoirala' },
  { label: 'Substack', href: SUBSTACK_URL },
  { label: 'GitHub', href: 'https://github.com/code8848' },
  { label: 'Letterboxd', href: LETTERBOXD_URL },
];
