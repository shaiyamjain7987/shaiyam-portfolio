export const profile = {
  name: 'Shaiyam Jain',
  initials: 'SJ',
  headlinePrefix: 'Engineering',
  headlineItalic: 'Retrieval, RAG',
  headlineSuffix: '& Cloud Systems.',
  roles: [
    'Software Engineer · Applied AI',
    'GenAI Intern (IBM & NASSCOM)',
    'Research Intern (DRDO)',
    'RAG & Full-Stack Builder',
  ],
  location: 'INDIA // GURUGRAM-READY',
  availability: 'OPEN TO SWE & APPLIED AI',
  email: 'shaiyamjain7987@gmail.com',
  phone: '+91-7987854102',
  linkedin: 'https://www.linkedin.com/in/shaiyam-jain-4915742ab/',
  github: 'https://github.com/shaiyamjain7987',
  leetcode: 'https://leetcode.com/u/shaiyamjain7987/',
  resumeUrl: '/Shaiyam_Jain_Resume.pdf',
  summary:
    'B.Tech CSE (9.75 SGPA, Gold Medalist) building RAG pipelines, semantic search, and cloud-deployed full-stack systems.',
};

export const impactMetrics = [
  {
    value: '95%',
    label: 'AI Accuracy',
    context: 'DistilBERT + live search',
  },
  {
    value: '80%',
    label: 'Efficiency Gain',
    context: 'DRDO 3D FOV tool',
  },
  {
    value: '93%',
    label: 'DRI Validation',
    context: 'EOTS simulation benchmark',
  },
  {
    value: '9.75',
    label: 'SGPA · Gold Medal',
    context: 'TMU CSE (IBM Cloud)',
  },
];

export const ragPipelineStages = [
  { id: 'ingest', label: '01 INGEST', detail: 'Chunk + Index' },
  { id: 'hybrid', label: '02 SEARCH', detail: 'BM25 + Vector' },
  { id: 'rerank', label: '03 RERANK', detail: 'Cross-Encoder' },
  { id: 'eval', label: '04 EVAL', detail: 'Ragas Metrics' },
];

export const valuePillars = [
  {
    id: 'ai-retrieval',
    num: '01 / RETRIEVAL & AI',
    title: 'RAG, Hybrid Search & Evals',
    description:
      'BM25 + vector retrieval, semantic verification, and automated LLM evaluation loops.',
    highlights: ['RAG & Hybrid Search', 'LLM Evaluations', 'PyTorch · Hugging Face'],
  },
  {
    id: 'systems',
    num: '02 / FULL-STACK',
    title: 'Real-Time & API Systems',
    description:
      'Low-latency MERN + Socket.io messaging (100+ sockets) and collision-resistant routing.',
    highlights: ['MERN & Socket.io', 'FastAPI & Flask', '100+ Active Sockets'],
  },
  {
    id: 'cloud-devops',
    num: '03 / CLOUD & DOCKER',
    title: 'Containers & CI/CD',
    description:
      'Dockerized services shipped with GitHub Actions CI/CD across Vercel, GCP, and AWS.',
    highlights: ['Docker & CI/CD', 'GCP · AWS · IBM Cloud', 'Vercel Live'],
  },
];

export const flagshipRagProject = {
  id: 'verirag-search',
  name: 'DocuPulse Hybrid RAG & Eval Engine',
  subtitle: 'Hybrid Search · Citation-Grounded RAG · Ragas Evaluation',
  status: 'Blueprint · Dockerized',
  targetStack: [
    'FastAPI',
    'React',
    'Qdrant / FAISS',
    'BM25 + Dense',
    'Ragas Evals',
    'Docker',
  ],
  description:
    'Hybrid BM25 + vector retrieval with cross-encoder reranking, inline [chunk_id] citations, and automated Ragas evaluation.',
  specs: [
    { label: 'Retrieval', value: 'BM25 + Vector (RRF)' },
    { label: 'Eval Suite', value: 'Faithfulness · Recall' },
    { label: 'Runtime', value: 'Docker + FastAPI' },
    { label: 'Frontend', value: 'React + SSE Stream' },
  ],
  buildChecklist: [
    'Chunk docs (512 tokens) into FAISS/Qdrant + BM25 index fused via RRF.',
    'Rerank top-K chunks and stream citation-grounded FastAPI SSE answers.',
    'Score Faithfulness, Context Recall, and P95 latency via Ragas.',
    'Package multi-stage Docker container with GitHub Actions CI/CD.',
  ],
  repoLink: 'https://github.com/shaiyamjain7987',
};

export const experiences = [
  {
    id: 'ibm-nasscom',
    role: 'Generative AI Intern',
    organization: 'IBM & NASSCOM',
    unit: 'Applied AI & NLP',
    location: 'India',
    period: 'Jul 2025 – Aug 2025',
    impactTag: '95% Accuracy',
    bullets: [
      'Built DistilBERT + GPT-2 + Flask verification pipeline — 95% accuracy using live NewsAPI & Google Search semantic similarity.',
    ],
    technologies: ['Python', 'DistilBERT', 'GPT-2', 'PyTorch', 'Hugging Face', 'Flask', 'REST API'],
  },
  {
    id: 'drdo',
    role: 'Research Intern',
    organization: 'DRDO (IRDE)',
    unit: 'Electro-Optical Tracking Systems',
    location: 'Dehradun, UK',
    period: 'June 2026 – Present',
    impactTag: '+80% Efficiency · 93% Acc',
    bullets: [
      'Engineered MATLAB 3D FOV projection tool for EOTS — +80% testing efficiency and 93% DRI validation accuracy.',
      'Delivered technical demos translating 3D simulation insights for senior stakeholders.',
    ],
    technologies: ['MATLAB', 'Computer Vision', '3D Simulation', 'Mathematical Modeling'],
  },
];

export const projects = [
  {
    id: 'fndc',
    name: 'Fake News Detector (FNDC)',
    subtitle: 'DistilBERT + Dual-API Verification',
    category: 'AI & Retrieval',
    metric: '44K+ Articles',
    deploymentBadge: 'Live · Vercel CI/CD',
    description:
      'NLP misinformation detector trained on 44K+ articles with two live verification APIs.',
    architectureNote: 'Fine-tuned DistilBERT + semantic cross-checks via external REST APIs.',
    businessValue: 'Automates high-throughput claim verification with live corroboration.',
    stack: ['Python', 'DistilBERT', 'Hugging Face', 'Verification APIs'],
    githubUrl: 'https://github.com/shaiyamjain7987/FNDC',
  },
  {
    id: 'realtime-chat',
    name: 'Real-Time Chat App',
    subtitle: 'Concurrent WebSocket Messaging',
    category: 'Real-Time Systems',
    metric: '100+ Sockets',
    deploymentBadge: 'Live · Vercel CI/CD',
    description:
      'Low-latency MERN + Socket.io messaging system built for 100+ concurrent socket connections.',
    architectureNote: 'Event-driven WebSocket rooms engineered for persistent low-latency sync.',
    businessValue: 'Scalable real-time messaging suited for internal healthcare collaboration.',
    stack: ['MongoDB', 'Express.js', 'React', 'Node.js', 'Socket.io'],
    githubUrl: 'https://github.com/shaiyamjain7987/Realtimechat',
  },
  {
    id: 'shortly',
    name: 'SHORTLY',
    subtitle: 'URL Shortener & Routing Engine',
    category: 'Full-Stack & Cloud',
    metric: 'Collision-Resistant',
    deploymentBadge: 'Live · Vercel CI/CD',
    description:
      'Full-stack React + Node.js URL shortener with collision-resistant redirection and build automation.',
    architectureNote: 'Deterministic short-code hashing + automated client-server CI/CD scripts.',
    businessValue: 'Fast, deterministic link routing deployed on cloud infrastructure.',
    stack: ['React.js', 'Node.js', 'Express.js', 'GitHub CI/CD'],
    githubUrl: 'https://github.com/shaiyamjain7987/shortly',
  },
];

export const skillGroups = [
  {
    id: 'ai',
    category: 'AI, RAG & LLM Evals',
    badgeType: 'signal',
    skills: [
      'RAG Pipelines',
      'LLM Evals (Ragas)',
      'Semantic Search',
      'BM25 + Vector Retrieval',
      'Recommendation Systems',
      'DistilBERT',
      'GPT-2',
      'PyTorch',
      'Hugging Face',
      'NLP',
      'Scikit-learn',
      'Computer Vision',
    ],
  },
  {
    id: 'cloud',
    category: 'Docker, Cloud & CI/CD',
    badgeType: 'live',
    skills: ['Docker', 'GCP', 'AWS', 'IBM Cloud', 'GitHub Actions', 'Vercel', 'Firebase', 'Git'],
  },
  {
    id: 'frameworks',
    category: 'Frameworks & APIs',
    badgeType: 'amber',
    skills: ['React', 'Node.js', 'Express.js', 'FastAPI', 'Flask', 'Socket.io', 'Spring Boot', 'React Native'],
  },
  {
    id: 'languages',
    category: 'Languages',
    badgeType: 'signal',
    skills: ['Python', 'JavaScript', 'Java', 'HTML', 'CSS', 'MATLAB'],
  },
  {
    id: 'databases',
    category: 'Databases & Vectors',
    badgeType: 'live',
    skills: ['MongoDB', 'SQL', 'MySQL', 'SQLite', 'Supabase', 'FAISS / Qdrant'],
  },
  {
    id: 'strategy',
    category: 'Tooling & Delivery',
    badgeType: 'amber',
    skills: ['Vite', 'Postman', 'React Testing Library', 'Technical Demos', 'Solution Architecture'],
  },
];

export const education = [
  {
    institution: 'Teerthanker Mahaveer University',
    location: 'Moradabad, UP',
    degree: 'B.Tech CSE (IBM Cloud Collaboration)',
    score: '9.75 SGPA',
    period: '2023 – Present',
  },
  {
    institution: 'Carmel School, Kareli (CBSE)',
    location: 'MP',
    degree: 'Class X & XII (PCM + CS)',
    score: '93% (X) · 78% (XII)',
    period: '2020 – 2023',
  },
];

export const achievements = [
  {
    title: 'Gold Medalist, TMU',
    detail: '9.75 SGPA (5th Sem) & 9.45 SGPA (4th Sem).',
    tag: 'Top Rank',
  },
  {
    title: 'DRDO Selection',
    detail: 'Selected via campus recruitment for IRDE, DRDO.',
    tag: 'Campus Select',
  },
  {
    title: 'NPTEL DSA Gold Medal',
    detail: '84% score — Elite + Gold Medal.',
    tag: 'Elite + Gold',
  },
  {
    title: 'IBM SkillsBuild Cloud',
    detail: 'Certified in Cloud Computing.',
    tag: 'Cloud Cert',
  },
  {
    title: '2x Hackathon Winner',
    detail: 'Two-time Internal Hackathon Winner.',
    tag: '2x Winner',
  },
  {
    title: '1st Place, MCA Hackathon',
    detail: '1st among university participants.',
    tag: '1st Place',
  },
  {
    title: 'IBM SkillsBuild Core',
    detail: 'C, C++, Java, Python, Agile, Big Data, RDBMS.',
    tag: '7 Certs',
  },
];

export const ragSimulatorPresets = [
  {
    id: 'rag',
    tab: 'RAG Eval',
    query: 'How does DocuPulse ground answers?',
    stage: 3,
    answer: 'BM25 + vector RRF, cross-encoder rerank, inline citations & Ragas Faithfulness.',
    metaLeft: 'RRF HYBRID',
    metaRight: 'CITATIONS ON',
  },
  {
    id: 'ai-intern',
    tab: 'IBM AI',
    query: 'Fake News Detector accuracy?',
    stage: 1,
    answer: '95% accuracy using DistilBERT + GPT-2 + NewsAPI & Google Search similarity.',
    metaLeft: 'DISTILBERT + GPT-2',
    metaRight: '95% ACCURACY',
  },
  {
    id: 'drdo',
    tab: 'DRDO',
    query: '3D FOV tool impact?',
    stage: 2,
    answer: '+80% EOTS testing efficiency and 93% DRI validation accuracy in MATLAB.',
    metaLeft: 'IRDE, DRDO',
    metaRight: '+80% EFF · 93% ACC',
  },
];

export const marqueeItems = [
  'RAG Pipelines',
  'Hybrid BM25 + Vector',
  'LLM Evals (Ragas)',
  'DistilBERT & PyTorch',
  'MERN + Socket.io',
  'Docker & CI/CD',
  'GCP · AWS · IBM Cloud',
  'DRDO Research Intern',
  'IBM & NASSCOM AI Intern',
  '9.75 SGPA Gold Medalist',
];
