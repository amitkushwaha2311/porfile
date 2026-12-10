export type CertificateKind = 'certification' | 'achievement';

export type CertificateCategory =
  | 'AI & ML'
  | 'Cloud & Systems'
  | 'Data & Architecture'
  | 'Web & Design'
  | 'Hackathons & Competitions';

export interface CertificateRecord {
  id: string;
  title: string;
  issuer: string;
  kind: CertificateKind;
  category: CertificateCategory;
  date?: string;
  credentialId?: string;
  assetPath: string | null;
  imageStatus: 'available' | 'pending';
  verificationUrl?: string;
  highlight?: string;
}

/**
 * Central inventory of all 14 unique certificate & competition records.
 * `assetPath` is null (`imageStatus: 'pending'`) until the original uploaded
 * image/PDF file is placed in `public/certificates/`.
 */
export const CERTIFICATES: CertificateRecord[] = [
  // --- Certifications, Courses & Learning (10) ---
  {
    id: 'deloitte-data-analytics',
    title: 'Data Analytics Job Simulation',
    issuer: 'Deloitte',
    kind: 'certification',
    category: 'Data & Architecture',
    assetPath: null,
    imageStatus: 'pending',
    highlight: 'Practical data analysis and forensic business insights simulation.',
  },
  {
    id: 'google-cloud-genai-apac-2026',
    title: 'Google Cloud Gen AI Academy APAC 2026 – Cohort 3',
    issuer: 'Google Cloud / Hack2skill',
    kind: 'certification',
    category: 'AI & ML',
    date: '21 September 2026',
    credentialId: '2026H2S09GCGENAIAPACC3-P02214',
    assetPath: null,
    imageStatus: 'pending',
    highlight: 'Applied Generative AI architectures, foundation models, and cloud workflows.',
  },
  {
    id: 'forage-solutions-architecture',
    title: 'Solutions Architecture Job Simulation',
    issuer: 'Forage',
    kind: 'certification',
    category: 'Data & Architecture',
    assetPath: null,
    imageStatus: 'pending',
    highlight: 'Scalable cloud system design and architectural decision-making.',
  },
  {
    id: 'redhat-rh124-v10',
    title: 'Red Hat System Administration I (RH124 – RHA), Version 10',
    issuer: 'Red Hat',
    kind: 'certification',
    category: 'Cloud & Systems',
    assetPath: null,
    imageStatus: 'pending',
    highlight: 'Linux administration, permissions, storage, and service reliability.',
  },
  {
    id: 'elements-of-ai',
    title: 'Elements of AI',
    issuer: 'University of Helsinki / MinnaLearn',
    kind: 'certification',
    category: 'AI & ML',
    date: '21 July 2026',
    assetPath: null,
    imageStatus: 'pending',
    highlight: 'Foundations of artificial intelligence, search, probability, and machine learning.',
  },
  {
    id: 'eduexpose-aiml',
    title: 'Artificial Intelligence and Machine Learning',
    issuer: 'Eduexpose.in',
    kind: 'certification',
    category: 'AI & ML',
    assetPath: null,
    imageStatus: 'pending',
    highlight: 'Core machine learning workflows, model training, and applied AI.',
  },
  {
    id: 'skilllevel-ai-python',
    title: 'Artificial Intelligence and Python',
    issuer: 'SkillLevel Edutech',
    kind: 'certification',
    category: 'AI & ML',
    assetPath: null,
    imageStatus: 'pending',
    highlight: 'Python programming applied to artificial intelligence tasks.',
  },
  {
    id: 'certiport-ai',
    title: 'IT Specialist – Artificial Intelligence',
    issuer: 'Certiport',
    kind: 'certification',
    category: 'AI & ML',
    assetPath: null,
    imageStatus: 'pending',
    highlight: 'Verified IT Specialist credential in AI/ML concepts and responsible AI.',
  },
  {
    id: 'certiport-html-css',
    title: 'IT Specialist – HTML and CSS',
    issuer: 'Certiport',
    kind: 'certification',
    category: 'Web & Design',
    assetPath: null,
    imageStatus: 'pending',
    highlight: 'Verified IT Specialist credential in semantic HTML5 and responsive CSS.',
  },
  {
    id: 'canva-ai-essentials-2026',
    title: 'AI Essentials 2026',
    issuer: 'Canva Design School',
    kind: 'certification',
    category: 'Web & Design',
    date: '1 October 2026',
    credentialId: 'de36c3',
    assetPath: null,
    imageStatus: 'pending',
    highlight: 'Practical AI-assisted visual communication and creative workflows.',
  },

  // --- Hackathons, Competitions & Achievements (4) ---
  {
    id: 'codesprint-2026',
    title: 'CodeSprint 2026 – Certificate of Appreciation',
    issuer: 'Elite Coders',
    kind: 'achievement',
    category: 'Hackathons & Competitions',
    date: '2026',
    assetPath: null,
    imageStatus: 'pending',
    highlight: 'Top 500 rank among 15,000+ participants.',
  },
  {
    id: 'codeaxis-round-3',
    title: 'CodeAxis – Round 3 Certificate of Completion',
    issuer: 'WeCodeCoders',
    kind: 'achievement',
    category: 'Hackathons & Competitions',
    date: '14 November 2026',
    credentialId: 'CXR-29ADMS',
    assetPath: null,
    imageStatus: 'pending',
    verificationUrl: 'https://wecodecoders.in/verify/CXR-29ADMS',
    highlight: 'Completed Round 3 of the CodeAxis competitive programming challenge.',
  },
  {
    id: 'tata-imagination-2026',
    title: 'Tata Imagination Challenge 2026 – Certificate of Participation',
    issuer: 'Tata Group / Unstop',
    kind: 'achievement',
    category: 'Hackathons & Competitions',
    date: '2026',
    assetPath: null,
    imageStatus: 'pending',
    highlight: 'Representing Parul University in the Tata Imagination Challenge 2026.',
  },
  {
    id: 'promptwar-google-devs',
    title: 'Promptwar',
    issuer: 'Google for Developers',
    kind: 'achievement',
    category: 'Hackathons & Competitions',
    assetPath: null,
    imageStatus: 'pending',
    highlight: 'Competition entry and recognition with Google for Developers.',
  },
];
