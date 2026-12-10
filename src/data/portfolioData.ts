import generatedContent from './generatedContent.json';

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  tags: string[];
  link: string;
  liveUrl?: string;
  highlights: string[];
  previewVariant: 'ai-gallery' | 'handwriting' | 'thinknotes' | 'deepseek' | 'custom';
  previewImage?: string;
  folderPath: string;
  source: 'base' | 'git-folder';
  gitStatus?: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  category: string;
  date: string;
  description: string;
  skills: string[];
  link?: string;
  credentialId?: string;
  previewImage?: string;
  folderPath: string;
  source: 'base' | 'git-folder';
  gitStatus?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  current?: boolean;
  bullets: string[];
  stack: string[];
}

export interface CodeQuote {
  id: string;
  category: 'Coding' | 'Development' | 'Cybersecurity' | 'Technology';
  language: 'typescript' | 'python' | 'bash' | 'rust';
  filename: string;
  code: string;
  author: string;
}

export const PROFILE = {
  name: 'Sumit Upadhyay',
  handle: 'SolutionsOfSumit',
  headline: 'Hello.',
  editorialSubtitle: 'this is me building intelligent systems.',
  title: 'Full-Stack Developer • AI & Computer Vision Engineer • MLOps',
  location: 'Hyderabad, India',
  phone: '+91 8319619088',
  email: 'officially.sumit.upadhyay@gmail.com',
  github: 'https://github.com/SolutionsOfSumit',
  githubLabel: 'github.com/SolutionsOfSumit',
  linkedin: 'https://linkedin.com/in/solutionsofsumit',
  linkedinLabel: 'linkedin.com/in/solutionsofsumit',
  summary:
    'Full-Stack Developer with hands-on experience delivering web and mobile applications and developing ML and computer vision solutions. Experienced with MERN, React Native, Python, FastAPI, PostgreSQL, OpenCV, and machine learning—taking real client products from concept to deployment.',
  education: {
    university: 'Woxsen University',
    location: 'Hyderabad, India',
    degree: 'B.Tech in Computer Science Engineering',
    cgpa: '8.1 / 10',
    expected: 'Expected March 2027',
  },
  images: {
    heroHoodie: '/subject/inhuddie.png',
    studioHeadshot: '/subject/professional.jpeg',
    standing: '/subject/standinup.png',
    casual: '/subject/casualFace.png',
    signature: '/subject/SignatureWhite.png',
  },
};

export const SERVICES = [
  {
    number: '01',
    title: 'Web Developer',
    description:
      'Editorial-grade interfaces, high-performance React/Next.js web applications, and responsive interactive digital experiences crafted with precision.',
    stack: ['Next.js', 'React', 'TypeScript', 'Modern CSS'],
  },
  {
    number: '02',
    title: 'AI Engineer',
    description:
      'Applied machine learning, OpenCV computer vision pipelines, LLM integrations, and intelligent prompt-driven workflows built for real production data.',
    stack: ['Python', 'OpenCV', 'TensorFlow', 'LLMs & Agents'],
  },
  {
    number: '03',
    title: 'MLOps',
    description:
      'End-to-end model packaging, FastAPI inference services, Docker/Kubernetes containerization, and reliable automated deployment pipelines.',
    stack: ['Docker', 'Kubernetes', 'FastAPI', 'Linux & Git'],
  },
  {
    number: '04',
    title: 'Full Stack Developer',
    description:
      'Complete product architecture spanning UI systems, RESTful APIs, MongoDB/PostgreSQL data modeling, validation, testing, and cloud delivery.',
    stack: ['MERN', 'React Native', 'PostgreSQL', 'REST APIs'],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'white-gold-agro',
    role: 'Junior ML & OpenCV Engineer | Full-Stack Support',
    company: 'White Gold Agro Farm',
    location: 'Indore, India',
    period: 'July 2026 – Present',
    current: true,
    bullets: [
      'Developed and fine-tuned Machine Learning models for image classification, detection, and analysis of mushroom samples.',
      'Built and optimized OpenCV-based computer vision pipelines for image/data capture and preprocessing.',
      "Developed and maintained the company's website and digital content, supporting both front-end and back-end requirements.",
      'Integrated ML outputs into usable dashboards and tools in collaboration with research and design teams.',
    ],
    stack: ['Python', 'OpenCV', 'TensorFlow / PyTorch', 'Scikit-learn', 'REST APIs', 'Git'],
  },
  {
    id: 'freelance-fullstack-ai',
    role: 'Freelance | Full-Stack & AI',
    company: 'Self Employed',
    location: 'Hyderabad, India',
    period: 'October 2025 – Present',
    current: true,
    bullets: [
      'Developed and delivered web and mobile applications using MERN, React Native, and Wix.',
      'Worked directly with clients to understand requirements, design solutions, implement features, and deliver production-ready applications.',
      'Managed end-to-end development including UI development, REST APIs, database integration, testing, debugging, and deployment.',
      'Delivered projects for clients including White Gold Agro Farm, KoderSpark, and Nextturn.',
    ],
    stack: ['MERN', 'React Native', 'REST APIs', 'MongoDB', 'Deployment'],
  },
  {
    id: 'woxsen-times',
    role: 'Digital Manager | Full-Stack Support',
    company: 'Woxsen Times',
    location: 'Hyderabad, India',
    period: 'March 2024 – August 2025',
    bullets: [
      "Developed and maintained the newspaper's website, managing its technical implementation and ongoing updates.",
      'Managed digital content, ensuring articles and media were organized and published effectively across digital platforms.',
      'Coordinated digital publishing workflows and worked with the editorial team to translate content requirements into an effective digital experience.',
      'Handled website improvements, troubleshooting, and day-to-day digital operations.',
    ],
    stack: ['Web Engineering', 'CMS & Publishing', 'Frontend UI', 'Operations'],
  },
];

export const SKILL_GROUPS = [
  {
    group: 'Frameworks',
    items: ['MERN Stack', 'React Native', 'FastAPI', 'Next.js', 'TypeScript'],
  },
  {
    group: 'Databases',
    items: ['MongoDB', 'PostgreSQL'],
  },
  {
    group: 'Data & ML',
    items: ['Pandas', 'NumPy', 'Scikit-learn', 'TensorFlow', 'PyTorch', 'OpenCV'],
  },
  {
    group: 'AI & Cloud',
    items: ['Generative AI', 'LLMs', 'AI Agents', 'Cloud Computing'],
  },
  {
    group: 'DevOps & Systems',
    items: ['Docker', 'Kubernetes', 'Linux', 'Git'],
  },
  {
    group: 'Core Concepts',
    items: ['OOP', 'REST APIs', 'Data Validation', 'Database Management', 'CRUD', 'API Development'],
  },
];

export const CODE_QUOTES: CodeQuote[] = [
  {
    id: 'quote-dev-1',
    category: 'Coding',
    language: 'typescript',
    filename: 'philosophy.ts',
    author: 'Martin Fowler // Clean Code',
    code: `const craft = (code: Source): Architecture => {
  // Any fool can write code a computer understands.
  // Good engineers write code humans understand.
  return refactor(code, { clarity: true, ego: 0 });
};`,
  },
  {
    id: 'quote-sec-1',
    category: 'Cybersecurity',
    language: 'bash',
    filename: 'zero_trust.sh',
    author: 'Security Principle // Zero Trust',
    code: `#!/usr/bin/env bash
# Trust is not a perimeter; verify every packet & payload.
verify_boundary --inputs="untrusted" --principle="least-privilege"
echo "Security is a continuous process, never a static product."`,
  },
  {
    id: 'quote-ai-1',
    category: 'Technology',
    language: 'python',
    filename: 'vision_pipeline.py',
    author: 'Applied AI // Engineering',
    code: `def intelligence(data, model):
    # Simplicity scales further than cleverness.
    features = extract_signal(data, noise_floor=0.02)
    return model.predict(features) if validate(features) else None`,
  },
  {
    id: 'quote-dev-2',
    category: 'Development',
    language: 'rust',
    filename: 'ship_fast.rs',
    author: 'Systems Mindset // Reliability',
    code: `fn deploy(build: Artifact) -> Result<Production, Error> {
    // Make it work, make it right, make it resilient.
    let verified = build.test_boundaries()?.audit_security()?;
    verified.ship_with_confidence()
}`,
  },
  {
    id: 'quote-sec-2',
    category: 'Cybersecurity',
    language: 'python',
    filename: 'threat_model.py',
    author: 'Defensive Engineering',
    code: `while system.is_online():
    # Attackers look for one overlooked assumption.
    # Defenders design so one flaw cannot break the vault.
    enforce_defense_in_depth(layer="api", audit=True)`,
  },
];

const BASE_PROJECTS: ProjectItem[] = [
  {
    id: 'ai-gallery',
    title: 'AI Gallery',
    description:
      'AI-assisted image gallery engineered on the MERN stack that lets users upload visuals and automatically generate rich creative prompts and metadata through an interactive studio interface.',
    tags: ['AI Engineering', 'FullStack', 'MERN', 'JavaScript'],
    link: 'https://github.com/SolutionsOfSumit/AI-Gallery-',
    highlights: [
      'Uploaded image analysis & AI prompt generation workflow',
      'Interactive dark-room visual gallery experience',
      'Full-stack MERN API & persistence pipeline',
    ],
    previewVariant: 'ai-gallery',
    folderPath: './projects/AI-Gallery',
    source: 'base',
  },
  {
    id: 'handwriting-recognition',
    title: 'Handwriting Recognition System',
    description:
      'Python and OpenCV computer vision pipeline powered by machine learning to segment, preprocess, and convert handwritten inputs into clean machine-readable text.',
    tags: ['Machine Learning', 'Python', 'OpenCV'],
    link: 'https://github.com/SolutionsOfSumit/Hand-Writing-Recognization-Project',
    highlights: [
      'OpenCV contour detection, thresholding & noise normalization',
      'ML classification pipeline for handwritten glyph recognition',
      'End-to-end image-to-text extraction workflow',
    ],
    previewVariant: 'handwriting',
    folderPath: './projects/Handwriting-Recognition',
    source: 'base',
  },
  {
    id: 'thinknotes',
    title: 'ThinkNotes',
    description:
      'Full-stack note-taking and structured knowledge workspace designed for rapid capture, clean organization, and streamlined cloud deployment.',
    tags: ['Full Stack', 'Web Dev', 'Deployment'],
    link: 'https://github.com/SolutionsOfSumit',
    highlights: [
      'Structured markdown & tag-based knowledge organization',
      'Fast responsive UI with RESTful persistence',
      'Production-ready build & cloud deployment workflow',
    ],
    previewVariant: 'thinknotes',
    folderPath: './projects/ThinkNotes',
    source: 'base',
  },
  {
    id: 'deepseek-clone',
    title: 'DeepSeek Clone',
    description:
      'Next.js and TypeScript conversational AI assistant interface crafted to replicate low-latency AI chat UX, structured reasoning blocks, and clean developer ergonomics.',
    tags: ['Next.js', 'TypeScript', 'AI'],
    link: 'https://github.com/SolutionsOfSumit',
    highlights: [
      'Built with Next.js & strict TypeScript architecture',
      'Conversational thread layout with code-block rendering',
      'Modern AI assistant interaction patterns',
    ],
    previewVariant: 'deepseek',
    folderPath: './projects/DeepSeek-Clone',
    source: 'base',
  },
];

const BASE_CERTIFICATES: CertificateItem[] = [
  {
    id: 'nptel-cyber-security',
    title: 'Internet Crimes and Cyber Security',
    issuer: 'NPTEL',
    category: 'Cybersecurity & Forensics',
    date: 'Certified',
    description:
      'Comprehensive academic and practical study of cybercrime vectors, digital forensics, threat defense, and legal-technical security frameworks.',
    skills: ['Cyber Security', 'Digital Forensics', 'Threat Analysis', 'Web Defense'],
    folderPath: './certificates/NPTEL',
    source: 'base',
  },
  {
    id: 'ibm-network-security',
    title: 'Computer Networks and Network Security',
    issuer: 'IBM',
    category: 'Networking & Defense',
    date: 'Certified',
    description:
      'Foundational and applied training in TCP/IP networking architectures, cryptographic protocols, firewalling, intrusion detection, and hardened network topologies.',
    skills: ['Network Security', 'TCP/IP', 'Firewalls & ACLs', 'Security Protocols'],
    folderPath: './certificates/IBM',
    source: 'base',
  },
];

interface GeneratedProject {
  id: string;
  folderName: string;
  title: string;
  description: string;
  highlights: string[];
  tags: string[];
  link: string;
  liveUrl?: string;
  previewImage?: string;
  gitStatus?: string;
}

interface GeneratedCert {
  id: string;
  folderName: string;
  title: string;
  issuer?: string;
  date?: string;
  credentialId?: string;
  link?: string;
  description: string;
  tags: string[];
  previewImage?: string;
  gitStatus?: string;
}

const dynamicProjects: ProjectItem[] = (generatedContent.projects as GeneratedProject[]).map((p) => ({
  id: p.id,
  title: p.title,
  description: p.description,
  tags: p.tags.length > 0 ? p.tags : ['Git Folder Project'],
  link: p.link || 'https://github.com/SolutionsOfSumit',
  liveUrl: p.liveUrl,
  highlights: p.highlights.length > 0 ? p.highlights : ['Synced automatically from Git Markdown folder'],
  previewVariant: 'custom',
  previewImage: p.previewImage || undefined,
  folderPath: `./projects/${p.folderName}`,
  source: 'git-folder',
  gitStatus: p.gitStatus,
}));

const dynamicCertificates: CertificateItem[] = (generatedContent.certificates as GeneratedCert[]).map((c) => ({
  id: c.id,
  title: c.title,
  issuer: c.issuer || 'Verified Credential',
  category: 'Git Synced Credential',
  date: c.date || 'Verified',
  credentialId: c.credentialId || undefined,
  link: c.link || undefined,
  description: c.description,
  skills: c.tags.length > 0 ? c.tags : ['Certified'],
  previewImage: c.previewImage || undefined,
  folderPath: `./certificates/${c.folderName}`,
  source: 'git-folder',
  gitStatus: c.gitStatus,
}));

function mergeUniqueById<T extends { id: string }>(dynamicList: T[], baseList: T[]): T[] {
  const seen = new Set(dynamicList.map((item) => item.id));
  return [...dynamicList, ...baseList.filter((item) => !seen.has(item.id))];
}

export const PROJECTS: ProjectItem[] = mergeUniqueById(dynamicProjects, BASE_PROJECTS);
export const CERTIFICATES: CertificateItem[] = mergeUniqueById(dynamicCertificates, BASE_CERTIFICATES);

export const GIT_TELEMETRY = generatedContent.gitTelemetry;
export const SYNCED_AT = generatedContent.syncedAt;
