// Central data store for Sharon Robinson's portfolio.
// Update SOCIAL_LINKS below once your live GitHub and LinkedIn profile URLs are ready.

export const SOCIAL_LINKS = {
  email: 'sharon05012008@gmail.com',
  github: 'https://github.com/sharon05012008-oss/perplexity',
  linkedin:
    'https://www.linkedin.com/in/sharon-robinson-0835ab429?utm_source=share_via&utm_content=profile&utm_medium=member_android',
};

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'bio', label: 'Bio' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'github', label: 'GitHub Contributions' },
  { id: 'contact', label: 'Contact' },
];

export const HERO_ROLES = [
  'Aspiring Software Engineer',
  'Creative Thinker',
  'Tech Explorer',
  'Competitive Athlete',
  'Future Innovator',
];

export const ABOUT_PARAGRAPHS = [
  'I am currently pursuing my first year of B.Tech in Computer Science at Newton School of Technology.',
  'I am deeply passionate about technology, learning programming, and exploring creative ideas that bring purposeful software to life.',
  'I am currently at the beginning of my coding journey and firmly believe in learning through practice and experimentation.',
  'I enjoy understanding how things work, experimenting with new technologies, solving problems, and turning ideas into functional projects.',
  'For me, coding is not just about writing lines of code; it is about curiosity, creativity, and continuously improving.',
  'When I am not writing code or exploring algorithms, you can find me drawing parallels between the high-pressure discipline of competitive athletics and the perseverance required to debug complex programs.',
];

export const BIO_CARDS = [
  {
    id: 'basketball',
    eyebrow: 'COURT DISCIPLINE',
    title: 'Basketball',
    description:
      'I love playing basketball. It has taught me teamwork, coordination, discipline, and the importance of trusting the process.',
    traits: ['Teamwork', 'Coordination', 'Trust the Process'],
    accent: '#FF1493',
    span: 'lg:col-span-3',
  },
  {
    id: 'sprint',
    eyebrow: 'EXPLOSIVE FOCUS',
    title: '100M Sprint',
    description:
      'I love the 100-meter sprint. Speed, focus, determination, and consistency are some of the qualities I carry from athletics into my everyday life.',
    traits: ['Speed', 'Focus', 'Consistency'],
    accent: '#FF00A8',
    span: 'lg:col-span-3',
  },
  {
    id: 'national-athlete',
    eyebrow: 'COMPETITIVE EXCELLENCE',
    title: 'National-Level Athlete',
    description:
      'I am a national-level player and have been awarded Athlete of the Year twice during my school journey.',
    traits: ['National Level', '2× Athlete of the Year'],
    accent: '#FF69B4',
    span: 'lg:col-span-2',
  },
  {
    id: 'leadership',
    eyebrow: 'LEADING TEAMS',
    title: 'Leadership',
    description:
      'I served as Sports Captain during my school days, where I developed leadership, responsibility, team management, and communication skills.',
    traits: ['Sports Captain', 'Responsibility', 'Communication'],
    accent: '#FF1493',
    span: 'lg:col-span-2',
  },
  {
    id: 'ncc',
    eyebrow: 'UNITY & DISCIPLINE',
    title: 'NCC Journey',
    description:
      "I was part of the National Cadet Corps (NCC), attended multiple camps, and earned my NCC 'A' Certificate.",
    traits: ['Multiple Camps', "NCC 'A' Certificate"],
    accent: '#FF00A8',
    span: 'lg:col-span-2',
  },
];

export const EDUCATION_TIMELINE = [
  {
    institution: 'Newton School of Technology',
    credential: 'B.Tech – Computer Science',
    status: 'First Year | Currently Pursuing',
    current: true,
    details: 'Building strong foundations in programming, computer science, and hands-on software experimentation.',
  },
  {
    institution: 'OP Jindal School',
    credential: 'Completed Class 10 and Class 12.',
    status: 'Schooling Completed',
    current: false,
    details: 'Academic foundation paired with national-level athletics, NCC camps, and student sports leadership.',
  },
];

export const ACHIEVEMENTS_LIST = [
  {
    id: 'ame-cet',
    category: 'Examination',
    title: 'Cleared AME-CET Exam – AIR 183',
    subtitle: 'All India Rank 183',
    icon: 'sparkles',
    link: 'https://drive.google.com/file/d/1gN1PpYjYrcEfavmbFmUluYa5n9FmIn8V/view?usp=drivesdk',
    linkLabel: 'View Result',
  },
  {
    id: 'google-ambassadors',
    category: 'Certification',
    title: 'Google Ambassadors – Certificate of Participation',
    subtitle: 'Tech Community Participation',
    icon: 'award',
    link: 'https://drive.google.com/file/d/172QaeDUtCWwKuYQDhAMzT8ZWNqNO04Sr/view?usp=drivesdk',
    linkLabel: 'View Certificate',
  },
  {
    id: 'national-sports',
    category: 'Athletics',
    title: 'National-Level Sports Participation',
    subtitle: 'Competitive Athletics',
    icon: 'trophy',
  },
  {
    id: 'athlete-of-year',
    category: 'Honour',
    title: 'Athlete of the Year – 2 Times',
    subtitle: 'School Athletic Recognition',
    icon: 'medal',
  },
  {
    id: 'ncc-a',
    category: 'Certification',
    title: 'National Cadet Corps (NCC) – A Certificate',
    subtitle: 'Discipline & Camp Training',
    icon: 'shield',
  },
  {
    id: 'sports-captain',
    category: 'Leadership',
    title: 'School Sports Captain',
    subtitle: 'Student Leadership & Team Management',
    icon: 'crown',
  },
];

export const PROJECTS = [
  {
    number: '01',
    id: 'llm-playground',
    title: 'LLM PLAYGROUND',
    description:
      'An interactive playground designed to explore language models and experiment with the fascinating world of AI.',
    tags: ['AI Exploration', 'Language Models', 'Interactive Web'],
    url: 'https://llmproject-alpha.vercel.app/',
    visualType: 'playground',
  },
  {
    number: '02',
    id: 'llm-pipeline-explorer',
    title: 'LLM PIPELINE EXPLORER',
    description:
      'An educational interactive experience that explains how language models process text, transform tokens, build context, and generate responses.',
    tags: ['Tokenization', 'Context Building', 'Educational UI'],
    url: 'https://llm2-pink.vercel.app/',
    visualType: 'pipeline',
  },
  {
    number: '03',
    id: 'perplexity-explorer',
    title: 'PERPLEXITY EXPLORER',
    description:
      'An exploration of search experiences and AI-powered information discovery, designed to make exploring information more interactive.',
    tags: ['AI Discovery', 'Search Experience', 'Interactive UX'],
    url: 'https://perplexity2-six.vercel.app/',
    visualType: 'perplexity',
  },
  {
    number: '04',
    id: 'mini-google',
    title: 'MINI GOOGLE',
    description:
      'A miniature search engine project exploring how search systems work, including keyword matching, ranking, and information retrieval.',
    tags: ['Keyword Matching', 'Ranking Logic', 'Information Retrieval'],
    url: 'https://mini-googlee.vercel.app/',
    visualType: 'search',
  },
];

export const PR_CONTRIBUTIONS = [
  {
    index: 1,
    taskCode: 'r41-t021',
    title: 'feat(r41-t021): validate data contract for MNIST – k-NN baseline — PR #99',
    prNumber: 'PR #99',
    dataset: 'MNIST',
    model: 'k-NN Baseline',
    focus: 'Data Contract Validation',
    description:
      'Focused on validating input schema, shape, and data contract assumptions before running a k-Nearest Neighbors baseline on the MNIST handwritten digit dataset.',
  },
  {
    index: 2,
    taskCode: 'r41-t022',
    title: 'feat(r41-t022): prevent split leakage for Abalone age – regression — PR #100',
    prNumber: 'PR #100',
    dataset: 'Abalone Age',
    model: 'Regression',
    focus: 'Split Leakage Prevention',
    description:
      'Ensured train/test boundaries stay strictly isolated so preprocessing and evaluation on the Abalone age regression task remain free from data split leakage.',
  },
  {
    index: 3,
    taskCode: 'r41-t023',
    title: 'feat(r41-t023): compare a minimal baseline for Auto MPG – regression',
    prNumber: null,
    dataset: 'Auto MPG',
    model: 'Regression',
    focus: 'Minimal Baseline Comparison',
    description:
      'Established and compared a clean minimal baseline on the Auto MPG regression dataset to anchor model performance before adding complexity.',
  },
  {
    index: 4,
    taskCode: 'r41-t024',
    title: 'feat(r41-t024): cross-check classification evaluation for Loan Approval – decision tree',
    prNumber: null,
    dataset: 'Loan Approval',
    model: 'Decision Tree',
    focus: 'Classification Evaluation Cross-Check',
    description:
      'Cross-checked classification evaluation metrics and verification logic for a decision tree workflow trained on the Loan Approval dataset.',
  },
  {
    index: 5,
    taskCode: 'r41-t025',
    title: 'feat(r41-t025): make numeric preprocessing explicit for Zoo animals – decision tree — PR #107',
    prNumber: 'PR #107',
    dataset: 'Zoo Animals',
    model: 'Decision Tree',
    focus: 'Explicit Numeric Preprocessing',
    description:
      'Made numeric preprocessing steps explicit and transparent for the Zoo animals decision tree pipeline so transformations are clear and reproducible.',
  },
  {
    index: 6,
    taskCode: 'r41-t026',
    title: 'feat(r41-t026): add bounded CPU smoke run for Building energy efficiency – regression — PR #108',
    prNumber: 'PR #108',
    dataset: 'Building Energy Efficiency',
    model: 'Regression',
    focus: 'Bounded CPU Smoke Run',
    description:
      'Added a fast, bounded CPU smoke run for the Building energy efficiency regression workflow to verify end-to-end execution reliably under constrained compute.',
  },
  {
    index: 7,
    taskCode: 'r41-t027',
    title: 'feat(r41-t027): record reproducible configuration for Banknote authentication – SVM — PR #109',
    prNumber: 'PR #109',
    dataset: 'Banknote Authentication',
    model: 'SVM',
    focus: 'Reproducible Configuration',
    description:
      'Captured and recorded explicit reproducible configuration parameters for the Support Vector Machine workflow on the Banknote authentication dataset.',
  },
  {
    index: 8,
    taskCode: 'r41-t028',
    title: 'feat(r41-t028): add error-analysis report for Twitter airline sentiment – Naive Bayes',
    prNumber: null,
    dataset: 'Twitter Airline Sentiment',
    model: 'Naive Bayes',
    focus: 'Error-Analysis Reporting',
    description:
      'Created a structured error-analysis report inspecting misclassifications from a Naive Bayes model on the Twitter airline sentiment dataset.',
  },
  {
    index: 9,
    taskCode: 'r41-t029',
    title: 'feat(r41-t029): add robustness fixture for Goodbooks-10k – content-based recommender — PR #111',
    prNumber: 'PR #111',
    dataset: 'Goodbooks-10k',
    model: 'Content-Based Recommender',
    focus: 'Robustness Fixture',
    description:
      'Introduced a dedicated robustness test fixture for the Goodbooks-10k content-based recommender to verify graceful behavior on edge-case inputs.',
  },
  {
    index: 10,
    taskCode: 'r41-t030',
    title: 'feat(r41-t030): define saved-pipeline interface for Global CO2 emissions – trend forecast — PR #112',
    prNumber: 'PR #112',
    dataset: 'Global CO2 Emissions',
    model: 'Trend Forecast',
    focus: 'Saved-Pipeline Interface',
    description:
      'Defined a clean saved-pipeline interface for the Global CO2 emissions trend forecasting task to standardize serialization and repeatable inference.',
  },
];

export const SKILLS = [
  {
    name: 'Python',
    category: 'Core & Code',
    stage: 'Practicing Daily',
    note: 'Core language for algorithms, scripting, and ML experiments',
  },
  {
    name: 'Git',
    category: 'Workflow',
    stage: 'Hands-On Learning',
    note: 'Branching, clean commits, and structured contribution workflows',
  },
  {
    name: 'GitHub',
    category: 'Workflow',
    stage: '10 PRs Raised',
    note: 'Pull requests, task iteration, and collaborative code review',
  },
  {
    name: 'HTML',
    category: 'Web Foundations',
    stage: 'Building Projects',
    note: 'Semantic structure and accessible web foundations',
  },
  {
    name: 'Machine Learning',
    category: 'AI & ML',
    stage: 'Exploring Foundations',
    note: 'Baselines, regression, decision trees, SVM, and data hygiene',
  },
  {
    name: 'Artificial Intelligence',
    category: 'AI & ML',
    stage: 'Curious Explorer',
    note: 'Exploring intelligent applications and human-AI experiences',
  },
  {
    name: 'Large Language Models',
    category: 'AI & ML',
    stage: 'Experimenting',
    note: 'Tokenization, context pipelines, and interactive LLM playgrounds',
  },
  {
    name: 'Problem Solving',
    category: 'Mindset',
    stage: 'Continuous Growth',
    note: 'Breaking down complex challenges through iteration and grit',
  },
];
