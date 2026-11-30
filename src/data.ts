import type { Experience, Pillar, PillarId, Project, ProjectCategory, Service } from './types';

/* ──────────────────────────────────────────────────────────────────────
 *  All the text and projects on the site live in this file.
 *
 *  ➜ Add a new project
 *    1. Put its image in  public/images/work/
 *       (WebP or JPG, about 1400px wide, ideally under 300 KB)
 *    2. Copy one of the entries in PROJECTS below and edit it.
 *       - category:  'web' | 'ai'
 *       - featured:  true  → also shows in the "Selected work" scroller
 *       - cover:     optional 4:3 picture for cards (e.g. a mockup);
 *                    the project page still shows `image` and `gallery`
 *       - links:     optional extra buttons (GitHub, Hugging Face…)
 *       - no image yet?    → leave `image` out and a cover is generated
 *    The project lists, filters and counters update automatically.
 *
 *  ➜ Change the profile photo
 *    Replace  public/images/profile.webp         (portrait, 4:5)
 *    and      public/images/profile-avatar.webp  (square, face in the middle)
 * ────────────────────────────────────────────────────────────────────── */

export const SITE = {
  name: 'Thareah',
  location: 'Phnom Penh, Cambodia',
  timeZone: 'Asia/Phnom_Penh',
  email: 'dohloot@gmail.com',
  intro:
    "Hi, I'm Thareah, a freelance full-stack developer and AI engineer, and the founder of ThaFlow. I build websites, web apps and AI tools that look sharp and work smart.",
  // Words wrapped in *stars* are highlighted.
  statement:
    "I'm a full-stack developer and AI engineer. I help businesses turn ideas into *websites,* *web* *apps* and *AI* *tools* that are clean, fast and genuinely useful.",
  // Paste your profile links here. Entries with an empty url are hidden.
  socials: [
    { label: 'Telegram', url: '' },
    { label: 'LinkedIn', url: '' },
    { label: 'GitHub', url: 'https://github.com/chestharastan' },
    { label: 'Hugging Face', url: 'https://huggingface.co/Thareah' },
  ],
};

// The "who I am" block in the About section
export const PROFILE = {
  photo: '/images/profile.webp',
  avatar: '/images/profile-avatar.webp',
  role: 'Full-stack developer, AI engineer & founder of ThaFlow',
  lead: 'I work with businesses on websites, web apps and AI tools, from the first idea to the finished product.',
  text: 'I also run ThaFlow, my own initiative for practical, private AI that speaks Khmer: document OCR, speech to text and a CV builder that run on your own device.',
  facts: [
    { label: 'Based in', value: 'Phnom Penh, Cambodia' },
    { label: 'Focus', value: 'Web & AI' },
    { label: 'Building', value: 'ThaFlow' },
    { label: 'Works in', value: 'Khmer & English' },
  ],
  // The project that opens from "See ThaFlow"
  projectId: 'thaflow',
};

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

export const CATEGORIES: { id: ProjectCategory; label: string }[] = [
  { id: 'web', label: 'Web' },
  { id: 'ai', label: 'AI' },
];

export const categoryLabel = (id: ProjectCategory) =>
  CATEGORIES.find((category) => category.id === id)?.label ?? id;

export const PILLARS: Pillar[] = [
  {
    id: 'web',
    title: 'Web',
    text: 'Responsive websites, dashboards and full-stack web apps.',
    categories: ['web'],
    showcase: ['solara-sands-resort', 'novahq', 'thaflow-cv'],
  },
  {
    id: 'ai',
    title: 'AI',
    text: 'AI agents, RAG chatbots, Khmer OCR and speech to text.',
    categories: ['ai'],
    showcase: ['thaflow-ocr', 'thaflow', 'diabetes-xai'],
  },
];

export const projectsInPillar = (id: PillarId) => {
  const pillar = PILLARS.find((p) => p.id === id);
  return PROJECTS.filter((project) => pillar?.categories.includes(project.category));
};

export const SERVICES: Service[] = [
  {
    title: 'Website Development',
    description:
      'Fast, responsive websites for businesses: clear layouts, smooth interactions and pages that load quickly on any device.',
    deliverables: ['Business & landing pages', 'Responsive layouts', 'Scroll animations'],
  },
  {
    title: 'Web App Development',
    description:
      'Scalable web apps with React, Next.js, Node.js and FastAPI, from dashboards to internal management systems.',
    deliverables: ['Admin dashboards', 'Business management systems', 'REST API integration'],
  },
  {
    title: 'AI Agent Development',
    description:
      'AI agents that automate workflows, answer customer questions and search your knowledge base with RAG, on Telegram or the web.',
    deliverables: ['Telegram AI bots', 'Web AI assistants', 'RAG & knowledge bases'],
  },
  {
    title: 'Telegram E-Commerce',
    description:
      'Sell directly inside Telegram: show products, take orders, handle customer requests and automate your sales workflow.',
    deliverables: ['Product catalog', 'Order management', 'Payments & notifications'],
  },
];

export const EXPERIENCE: Experience[] = [
  {
    year: '2026 – Present',
    title: 'ThaFlow',
    role: 'Founder & Developer',
    organization: 'Independent AI initiative',
    description:
      'Building practical, private AI tools and open models that start with Khmer: document OCR in the browser, the Tha-ASR speech model and a CV builder.',
    tech: ['PyTorch', 'Whisper', 'ONNX Runtime', 'Next.js', 'Three.js'],
  },
  {
    year: '2026',
    title: 'Khmer OCR Research Pipeline',
    role: 'Computer Vision Research Assistant / Lead Developer',
    organization: 'Academic NLP Laboratories',
    description:
      'Leading deep learning experiments for Khmer layout analysis and for handwritten and printed text recognition on complex, degraded scans.',
    tech: ['Python', 'PyTorch', 'OpenCV', 'OCR'],
  },
  {
    year: '2024 – 2025',
    title: 'Web Application Development',
    role: 'Full-Stack Developer',
    organization: 'Independent projects & client builds',
    description:
      'Built responsive front-ends, dashboards, REST APIs and full-stack platforms for business-facing web apps.',
    tech: ['React', 'TypeScript', 'Node.js', 'REST APIs'],
  },
  {
    year: '2023',
    title: 'Face Recognition System',
    role: 'Computer Vision Engineer / Researcher',
    organization: 'Computer vision research projects',
    description:
      'Built a face recognition pipeline (detection, feature extraction and embedding comparison), the foundation for later OCR work.',
    tech: ['Python', 'OpenCV', 'Embeddings', 'Face detection'],
  },
];

export const PROJECTS: Project[] = [
  // ── ThaFlow (my own products) ────────────────────────────────────────
  {
    id: 'thaflow',
    title: 'ThaFlow',
    category: 'ai',
    year: '2026',
    summary: 'My own AI initiative: practical, private tools and open models that start with Khmer.',
    description:
      'ThaFlow is the independent AI initiative I founded. It builds practical tools and open models that work close to the user: private by design and fluent in Khmer. Its website is one page that travels down a river of light, made with Three.js and custom shaders. Each product is a stone in the stream, and scrolling moves the camera from one to the next, in English and Khmer, by night and by day.',
    image: '/images/work/thaflow.webp',
    cover: '/images/work/thaflow-cover.webp',
    gallery: [
      '/images/work/thaflow-products.webp',
      '/images/work/thaflow-light.webp',
      '/images/work/thaflow-about.webp',
    ],
    tags: ['Three.js', 'WebGL shaders', 'Vite', 'Khmer & English'],
    liveUrl: 'https://thaflow.thareah.com/',
    links: [{ label: 'GitHub', url: 'https://github.com/chestharastan/ThaFlow' }],
    featured: true,
  },
  {
    id: 'thaflow-ocr',
    title: 'ThaFlow OCR',
    category: 'ai',
    year: '2026',
    summary: 'Khmer and English document OCR that runs in the browser. Nothing is uploaded.',
    description:
      'A document scanner for Khmer and English that works without a server. Six small models run in the browser to find the layout, the text lines, the reading order and the tables, then turn photos, scans and PDFs into text you can edit and save as Word or PDF. Files stay on the device, with no account.',
    image: '/images/work/thaflow-ocr.webp',
    cover: '/images/work/thaflow-ocr-cover.webp',
    gallery: ['/images/work/thaflow-ocr-demo.webp', '/images/work/thaflow-ocr-features.webp'],
    tags: ['ONNX Runtime Web', 'WebGPU / WASM', 'CRNN + CTC', 'YOLO11', 'JavaScript'],
    metrics: [
      { label: 'Printed Khmer CER', value: '0.225%' },
      { label: 'English CER', value: '0.84%' },
    ],
    liveUrl: 'https://thaflow-ocr.thareah.com/',
    links: [
      { label: 'Models on Hugging Face', url: 'https://huggingface.co/Thareah/ThaOCR-models' },
      { label: 'GitHub', url: 'https://github.com/chestharastan/ThaFlow-OCR' },
    ],
    featured: true,
  },
  {
    id: 'tha-asr',
    title: 'Tha-ASR',
    category: 'ai',
    year: '2026',
    summary: 'Open speech-to-text model for Khmer, English and the two mixed in one sentence.',
    description:
      'A Whisper-small model fine-tuned to transcribe Khmer, English and Khmer–English code-switched speech. It writes Khmer in Khmer script and English in Latin script, with punctuation. The weights are open under the MIT licence, with the test results and the known limits published in the model card.',
    image: '/images/work/tha-asr.webp',
    cover: '/images/work/tha-asr-cover.webp',
    gallery: ['/images/work/tha-asr-model.webp'],
    tags: ['Whisper', 'PyTorch', 'Transformers', 'Hugging Face', 'Speech recognition'],
    metrics: [
      { label: 'Khmer CER (FLEURS)', value: '12.57%' },
      { label: 'English WER (FLEURS)', value: '8.27%' },
    ],
    links: [
      { label: 'Model on Hugging Face', url: 'https://huggingface.co/Thareah/Tha-ASR' },
      { label: 'Training code', url: 'https://github.com/chestharastan/Tha-ASR' },
    ],
  },
  {
    id: 'thaflow-cv',
    title: 'ThaFlow CV',
    category: 'web',
    year: '2026',
    summary: 'CV builder for Khmer and English: answer a few questions, pick a template, download.',
    description:
      'A CV builder in the ThaFlow family. Answer a few questions, pick one of 30 templates and download the CV as PDF or Word, in Khmer or English. There is no account and no CV database: the CV lives in the browser and the app works offline. An existing CV can be read from a PDF, a Word file, a scan or a photo, on the device. AI help is optional.',
    image: '/images/work/thaflow-cv.webp',
    cover: '/images/work/thaflow-cv-cover.webp',
    gallery: ['/images/work/thaflow-cv-templates.webp', '/images/work/thaflow-cv-home.webp'],
    tags: ['Next.js', 'TypeScript', 'PWA', 'IndexedDB', 'On-device OCR'],
    liveUrl: 'https://thaflow-cv.thareah.com/',
    links: [{ label: 'GitHub', url: 'https://github.com/chestharastan/ThaFlow-CV' }],
  },

  // ── Web ──────────────────────────────────────────────────────────────
  {
    id: 'solara-sands-resort',
    title: 'Solara Sands Resort',
    category: 'web',
    year: '2025',
    summary: 'Luxury resort website with a cinematic hero, suites, amenities and a booking-first layout.',
    description:
      'A polished, fully responsive marketing website for a luxury resort. A cinematic hero, room and amenity showcases and a booking-focused structure, with smooth scroll animations and fast delivery on Vercel.',
    image: '/images/work/solara-sands-resort.webp',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Motion', 'Vercel'],
    liveUrl: 'https://solara-sands-resort.vercel.app/',
    featured: true,
  },
  {
    id: 'novahq',
    title: 'NovaHQ',
    category: 'web',
    year: '2025',
    summary: 'Premium website for a business-center development, with editorial type and cinematic imagery.',
    description:
      'An immersive marketing website for NovaHQ, a Class A business center. Elegant editorial typography, cinematic photography and layered scroll reveals present the towers, offices and amenities. Fully responsive and deployed on Vercel.',
    image: '/images/work/novahq.webp',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Motion', 'Vercel'],
    liveUrl: 'https://novahq-livid.vercel.app/',
    featured: true,
  },
  {
    id: 'oceanhire',
    title: 'OceanHire',
    category: 'web',
    year: '2025',
    summary: 'Recruitment website for maritime and cruise careers.',
    description:
      'A recruitment website that connects skilled professionals with cruise lines and shipping companies. Clear calls to action, department overviews, an application section, FAQ and contact. Fully responsive and deployed on Vercel.',
    image: '/images/work/oceanhire.webp',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://novahq-fzwo.vercel.app/',
  },
  {
    id: 'exhibition-sandbox',
    title: 'Exhibition Sandbox',
    category: 'web',
    year: '2025',
    summary: 'Interactive tool for planning retail and museum displays, with AI-generated layouts.',
    description:
      'A visual-merchandising playground inspired by Japanese minimalist display design. Curators arrange pedestals, lights and screens on a floor plan, and Gemini can suggest a complete exhibition layout, including lighting mood, colour palette and curator notes.',
    image: '/images/work/exhibition-sandbox.webp',
    tags: ['React', 'Motion', 'Tailwind CSS', 'Gemini API'],
  },

  // ── AI ───────────────────────────────────────────────────────────────
  {
    id: 'diabetes-xai',
    title: 'Explainable AI for Diabetes Risk',
    category: 'ai',
    year: '2025',
    summary: 'Interpretable machine learning that predicts diabetes risk and shows doctors why.',
    description:
      'A clinical decision-support prototype for community clinics. It predicts diabetes risk and uses SHAP explanations to turn each prediction into clear, visual insights about the patient’s biometrics, so doctors can see exactly why a risk score is high.',
    image: '/images/work/diabetes-xai-app.webp',
    tags: ['Python', 'SHAP / XAI', 'Scikit-learn', 'FastAPI', 'React', 'D3.js'],
    metrics: [
      { label: 'Accuracy', value: '96.4%' },
      { label: 'SHAP latency', value: '<15 ms' },
    ],
    featured: true,
  },
  {
    id: 'khmer-ocr',
    title: 'Deep Khmer OCR',
    category: 'ai',
    year: '2024',
    summary: 'Deep learning OCR for the complex Khmer script: printed, handwritten and historical scans.',
    description:
      'An OCR pipeline built for Khmer text, including handwritten and historical documents. It combines U-Net segmentation with projection-profile analysis to separate stacked glyphs, improving accuracy on low-contrast and damaged scans.',
    image: '/images/work/khmer-ocr-scan.webp',
    tags: ['PyTorch', 'OpenCV', 'CUDA', 'TypeScript'],
    metrics: [
      { label: 'Segmentation', value: '94.6%' },
      { label: 'CUDA speed-up', value: '3.4×' },
    ],
    featured: true,
  },
  {
    id: 'knowledge-base-chatbot',
    title: 'AI Knowledge Base Chatbot',
    category: 'ai',
    year: '2025',
    summary: 'Private, local-first RAG assistant that answers company questions with cited sources.',
    description:
      'An enterprise knowledge assistant that pairs local vector search with Gemini’s reasoning. Smart document chunking and self-correcting queries deliver accurate answers with source citations, while company data stays private.',
    image: '/images/work/knowledge-base-chatbot.webp',
    tags: ['LlamaIndex', 'Gemini', 'ChromaDB', 'Node.js', 'Express'],
    metrics: [
      { label: 'Retrieval recall', value: '98.2%' },
      { label: 'Context window', value: '128K' },
    ],
  },
];
