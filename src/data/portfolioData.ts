export interface StatItem {
  id: string;
  value: number;
  suffix: string;
  label: string;
  note: string;
  accent: 'cyan' | 'magenta' | 'indigo' | 'pink';
}

export interface ExpertiseArea {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  keywords: string[];
  accent: string;
}

export interface TimelineEntry {
  id: string;
  period: string;
  category:
    | 'Educational Background'
    | 'Academic Qualifications'
    | 'Professional Experience'
    | 'Teaching Experience'
    | 'Academic Leadership'
    | 'Professional Development';
  title: string;
  organization: string;
  location: string;
  description: string;
  highlights: string[];
  accent: 'cyan' | 'magenta' | 'indigo' | 'pink';
  isIllustrative?: boolean;
}

export interface ResearchProject {
  id: string;
  title: string;
  category: 'Artificial Intelligence' | 'Machine Learning' | 'Data Science' | 'Systems & Networks' | 'Emerging Technologies';
  status: 'Ongoing' | 'Completed' | 'Collaborative';
  year: string;
  summary: string;
  description: string;
  methodology: string;
  outcomes: string[];
  technologies: string[];
  collaborators: string;
  image: string;
  isIllustrative: boolean;
}

export interface Publication {
  id: string;
  title: string;
  authors: string;
  year: number;
  category:
    | 'Research Papers'
    | 'Journal Publications'
    | 'Conference Papers'
    | 'Books and Chapters'
    | 'Other Academic Contributions';
  venue: string;
  description: string;
  referenceNote: string;
  tags: string[];
  isIllustrative: boolean;
}

export interface Course {
  id: string;
  code: string;
  title: string;
  level: 'Undergraduate' | 'Postgraduate' | 'Doctoral Seminar';
  semester: string;
  description: string;
  pedagogy: string;
  topics: string[];
}

export interface Achievement {
  id: string;
  year: string;
  category:
    | 'Academic Recognition'
    | 'Awards and Honours'
    | 'Research Contributions'
    | 'Conference Participation'
    | 'Professional Development'
    | 'Institutional Contributions';
  title: string;
  issuer: string;
  description: string;
  isIllustrative: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category:
    | 'Academic Events'
    | 'Conferences'
    | 'Classroom'
    | 'Workshops'
    | 'Research Activities'
    | 'Student Interactions';
  caption: string;
  date: string;
  location: string;
  image: string;
  aspect: 'portrait' | 'landscape' | 'square';
}

export const PROFESSOR_PROFILE = {
  initials: 'SM',
  name: 'Dr. Siddharth Malhotra',
  designation: 'Professor',
  department: 'Department of Computer Engineering',
  institution: 'Modern Institute of Technology, Pune',
  experience: '15+ Years',
  specialization: 'Artificial Intelligence, Machine Learning, Computer Science & Emerging Technologies',
  identity: ['Educator', 'Researcher', 'Mentor', 'Academic Leader'],
  tagline: 'Shaping Minds. Advancing Knowledge. Inspiring Innovation.',
  designLanguage: 'Academic Spectrum — Where Knowledge Meets Innovation.',
  quote:
    'Education is not just about sharing knowledge; it is about creating the confidence to explore what is possible.',
  shortBio:
    'Dr. Siddharth Malhotra is a Professor in the Department of Computer Engineering at Modern Institute of Technology, Pune, with over 15 years of dedicated experience in higher education, applied AI research, and student mentorship.',
  contact: {
    email: 'siddharth.malhotra@mitpune-sample.edu.in',
    phone: '+91 20 0000 4210 (Office Placeholder)',
    office: 'Room 402, Academic Block B, Department of Computer Engineering, Modern Institute of Technology, Pune 411038',
    officeHours: 'Tuesday & Thursday, 3:00 PM – 5:00 PM IST',
    linkedin: 'https://linkedin.com/in/dr-siddharth-malhotra-placeholder',
  },
};

export const ACADEMIC_HIGHLIGHTS: StatItem[] = [
  {
    id: 'experience',
    value: 15,
    suffix: '+',
    label: 'Years of Experience',
    note: 'Teaching, research & academic leadership',
    accent: 'cyan',
  },
  {
    id: 'contributions',
    value: 40,
    suffix: '+',
    label: 'Research Contributions',
    note: 'Illustrative sample figure — editable',
    accent: 'magenta',
  },
  {
    id: 'mentored',
    value: 2000,
    suffix: '+',
    label: 'Students Mentored',
    note: 'Illustrative sample figure — editable',
    accent: 'indigo',
  },
  {
    id: 'workshops',
    value: 20,
    suffix: '+',
    label: 'Academic Workshops',
    note: 'Illustrative sample figure — editable',
    accent: 'pink',
  },
];

export const EXPERTISE_AREAS: ExpertiseArea[] = [
  {
    id: 'ai',
    title: 'Artificial Intelligence',
    subtitle: 'Reasoning, Knowledge Representation & Ethical AI',
    description:
      'Designing interpretable intelligent systems that bridge symbolic reasoning with modern neural architectures for high-stakes decision support.',
    keywords: ['Explainable AI', 'Multi-Agent Systems', 'Knowledge Graphs'],
    accent: '#079ED1',
  },
  {
    id: 'ml',
    title: 'Machine Learning',
    subtitle: 'Representation Learning & Adaptive Models',
    description:
      'Investigating robust statistical learning, federated optimization, and domain adaptation under resource-constrained computing environments.',
    keywords: ['Federated Learning', 'Transfer Learning', 'Model Compression'],
    accent: '#EF55B0',
  },
  {
    id: 'ds',
    title: 'Data Science',
    subtitle: 'Large-Scale Analytics & Decision Intelligence',
    description:
      'Transforming complex, heterogeneous temporal and spatial datasets into actionable insights for urban mobility, healthcare, and education.',
    keywords: ['Time-Series Modeling', 'Visual Analytics', 'Causal Inference'],
    accent: '#334B91',
  },
  {
    id: 'cn',
    title: 'Computer Networks',
    subtitle: 'Edge Intelligence & Resilient Architectures',
    description:
      'Exploring software-defined networking, low-latency edge orchestration, and secure communication protocols for distributed IoT ecosystems.',
    keywords: ['Edge Computing', 'SDN', 'Network Security'],
    accent: '#00B5D9',
  },
  {
    id: 'se',
    title: 'Software Engineering',
    subtitle: 'Modular Architecture & AI-Assisted Engineering',
    description:
      'Advancing empirical software engineering, automated testing pipelines, and maintainable systems design for mission-critical applications.',
    keywords: ['System Architecture', 'Automated Testing', 'DevOps'],
    accent: '#C72BA5',
  },
  {
    id: 'et',
    title: 'Emerging Technologies',
    subtitle: 'Edge-AI, Digital Twins & Sustainable Computing',
    description:
      'Evaluating next-generation computing paradigms including neuromorphic accelerators, green AI workloads, and human-centered automation.',
    keywords: ['Green AI', 'Digital Twins', 'Human-AI Teaming'],
    accent: '#302064',
  },
];

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    id: 'tl-1',
    period: '2021 — Present',
    category: 'Academic Leadership',
    title: 'Professor, Department of Computer Engineering',
    organization: 'Modern Institute of Technology, Pune',
    location: 'Pune, India',
    description:
      'Leading curriculum modernization in Artificial Intelligence & Data Science, mentoring doctoral and postgraduate researchers, and directing departmental innovation initiatives.',
    highlights: [
      'Spearheaded outcome-based curriculum updates for AI & ML electives',
      'Established collaborative student-faculty research reading groups',
      'Guided interdisciplinary capstone projects with industry mentors',
    ],
    accent: 'cyan',
    isIllustrative: false,
  },
  {
    id: 'tl-2',
    period: '2017 — 2021',
    category: 'Teaching Experience',
    title: 'Associate Professor of Computer Engineering',
    organization: 'Modern Institute of Technology, Pune',
    location: 'Pune, India',
    description:
      'Taught core undergraduate and postgraduate courses in Machine Learning, Algorithms, and Distributed Systems while expanding applied research laboratories.',
    highlights: [
      'Designed hands-on laboratory modules integrating Python and PyTorch',
      'Coordinated annual technical symposiums and faculty development workshops',
      'Mentored over 400 undergraduate students through honours research tracks',
    ],
    accent: 'magenta',
    isIllustrative: true,
  },
  {
    id: 'tl-3',
    period: '2013 — 2017',
    category: 'Professional Experience',
    title: 'Assistant Professor (Senior Grade)',
    organization: 'Sample Regional Engineering University',
    location: 'Maharashtra, India',
    description:
      'Illustrative faculty appointment focused on foundational computer science instruction, departmental accreditation documentation, and early-stage machine learning research.',
    highlights: [
      'Delivered foundational courses in Data Structures, OS, and Computer Networks',
      'Initiated student coding mentorship circles and peer-learning cohorts',
    ],
    accent: 'indigo',
    isIllustrative: true,
  },
  {
    id: 'tl-4',
    period: '2010 — 2014',
    category: 'Academic Qualifications',
    title: 'Ph.D. in Computer Science & Engineering (Illustrative)',
    organization: 'Illustrative Doctoral Research University',
    location: 'India',
    description:
      'Illustrative doctoral qualification focusing on adaptive machine learning algorithms for noisy, high-dimensional real-world data streams.',
    highlights: [
      'Thesis focus: Scalable Representation Learning for Streaming Telemetry',
      'Presented early findings at national and regional computing colloquia',
    ],
    accent: 'pink',
    isIllustrative: true,
  },
  {
    id: 'tl-5',
    period: '2008 — 2010',
    category: 'Educational Background',
    title: 'M.Tech. in Computer Engineering (Illustrative)',
    organization: 'Illustrative Institute of Engineering & Technology',
    location: 'India',
    description:
      'Illustrative postgraduate degree specializing in distributed computing architectures, pattern recognition, and compiler design.',
    highlights: [
      'Graduate dissertation on energy-aware task scheduling in cluster environments',
      'Graduate teaching assistant for undergraduate programming laboratories',
    ],
    accent: 'cyan',
    isIllustrative: true,
  },
  {
    id: 'tl-6',
    period: '2022 — 2025',
    category: 'Professional Development',
    title: 'Executive Certifications & Academic Leadership Programs (Illustrative)',
    organization: 'National & International Academic Consortia',
    location: 'Hybrid / Pune',
    description:
      'Continuous professional development in generative AI pedagogy, responsible computing ethics, and academic accreditation leadership.',
    highlights: [
      'Completed intensive faculty workshops on Responsible & Explainable AI',
      'Participated in curriculum innovation roundtables for NEP-aligned engineering',
    ],
    accent: 'magenta',
    isIllustrative: true,
  },
];

export const RESEARCH_PROJECTS: ResearchProject[] = [
  {
    id: 'explainable-clinical-triage',
    title: 'Interpretable Multi-Modal Triage Models for Rural Telemedicine',
    category: 'Artificial Intelligence',
    status: 'Ongoing',
    year: '2024 — Present',
    summary:
      'Developing lightweight, explainable AI decision-support models that provide transparent feature attributions for primary healthcare workers.',
    description:
      'Illustrative research initiative investigating how calibrated uncertainty estimates and visual saliency explanations improve clinician trust when deploying machine learning tools in bandwidth-constrained rural clinics.',
    methodology:
      'Combines compact transformer encoders with post-hoc Shapley value approximations and human-in-the-loop clinician feedback loops.',
    outcomes: [
      'Prototype decision-support dashboard evaluated in simulated triage scenarios',
      '22% reduction in model memory footprint via structured pruning (illustrative)',
      'Open-source educational benchmark dataset for undergraduate AI labs',
    ],
    technologies: ['Python', 'PyTorch', 'SHAP', 'ONNX Runtime', 'FastAPI'],
    collaborators: 'AI & Healthcare Computing Group (Illustrative)',
    image: '/images/research-lab.jpg',
    isIllustrative: true,
  },
  {
    id: 'federated-edge-iot',
    title: 'Privacy-Preserving Federated Learning at the Campus Edge',
    category: 'Machine Learning',
    status: 'Ongoing',
    year: '2023 — Present',
    summary:
      'Investigating communication-efficient federated aggregation protocols across heterogeneous edge nodes without centralizing raw telemetry.',
    description:
      'Illustrative systems-ML project studying non-IID data drift across distributed sensor clusters, designing adaptive client selection and gradient quantization strategies.',
    methodology:
      'Simulated and hardware-in-the-loop testbed using Raspberry Pi clusters and custom federated orchestration middleware.',
    outcomes: [
      '3.4x reduction in uplink bandwidth overhead during federated rounds (illustrative)',
      'Resilient convergence under intermittent node connectivity',
      'Adopted as a postgraduate lab module in Distributed ML',
    ],
    technologies: ['Flower', 'PyTorch', 'MQTT', 'Docker', 'Edge TPU'],
    collaborators: 'Distributed Systems & Edge Lab (Illustrative)',
    image: '/images/workshop-seminar.jpg',
    isIllustrative: true,
  },
  {
    id: 'urban-mobility-digital-twin',
    title: 'Spatio-Temporal Graph Analytics for Urban Transit Corridors',
    category: 'Data Science',
    status: 'Completed',
    year: '2022 — 2024',
    summary:
      'Modeling commuter flow bottlenecks and public transit schedule resilience using graph neural networks on synthetic city mobility traces.',
    description:
      'Illustrative data science project exploring how dynamic graph attention networks capture cascading delays across interconnected bus and metro corridors.',
    methodology:
      'Temporal Graph Attention Networks trained on open-source synthetic transit feeds with interactive geospatial visualization.',
    outcomes: [
      'Interactive corridor stress-testing visualizer for student researchers',
      'Published illustrative technical report and reproducible codebase',
    ],
    technologies: ['PyTorch Geometric', 'Pandas', 'GeoPandas', 'React', 'D3.js'],
    collaborators: 'Smart Mobility Research Circle (Illustrative)',
    image: '/images/university-campus.jpg',
    isIllustrative: true,
  },
  {
    id: 'sdn-zero-trust',
    title: 'Adaptive Anomaly Detection in Software-Defined Campus Networks',
    category: 'Systems & Networks',
    status: 'Collaborative',
    year: '2023 — 2025',
    summary:
      'Real-time flow classification and automated micro-segmentation policies using lightweight autoencoders in SDN controllers.',
    description:
      'Illustrative networking research focusing on low-latency packet-header inspection without compromising throughput on high-density academic Wi-Fi and wired backbones.',
    methodology:
      'Mininet-based SDN emulation paired with streaming isolation forests and automated OpenFlow rule synthesis.',
    outcomes: [
      'Sub-15ms anomaly flagging latency in emulated testbeds (illustrative)',
      'Guided 4 undergraduate final-year capstone teams',
    ],
    technologies: ['Mininet', 'Ryu SDN', 'Scikit-Learn', 'eBPF', 'Go'],
    collaborators: 'Network Security Interest Group (Illustrative)',
    image: '/images/academic-conference.jpg',
    isIllustrative: true,
  },
  {
    id: 'green-ai-benchmark',
    title: 'Energy-Aware Neural Architecture Search for Sustainable AI',
    category: 'Emerging Technologies',
    status: 'Ongoing',
    year: '2024 — Present',
    summary:
      'Quantifying carbon and watt-hour trade-offs during model training and inference to promote sustainable academic computing practices.',
    description:
      'Illustrative emerging-tech study developing multi-objective optimization criteria that balance predictive accuracy against GPU energy draw and thermal footprint.',
    methodology:
      'Hardware power telemetry profiling paired with Pareto-optimal architecture search across vision and NLP benchmarks.',
    outcomes: [
      'Campus "Green AI" carbon-awareness toolkit for student compute clusters',
      'Integrated into postgraduate Emerging Technologies seminar',
    ],
    technologies: ['CodeCarbon', 'JAX', 'NVIDIA-SMI', 'TypeScript', 'Weights & Biases'],
    collaborators: 'Sustainable Computing Initiative (Illustrative)',
    image: '/images/classroom-lecture.jpg',
    isIllustrative: true,
  },
];

export const PUBLICATIONS: Publication[] = [
  {
    id: 'pub-1',
    title: 'Calibrated Attribution Maps for Interpretable Clinical Decision Support on Edge Devices',
    authors: 'S. Malhotra, A. Deshmukh, R. Kulkarni (Illustrative Sample)',
    year: 2025,
    category: 'Journal Publications',
    venue: 'Journal of Applied Intelligent Systems (Illustrative Venue)',
    description:
      'Presents a quantized attribution pipeline that preserves explanation fidelity while running under strict memory budgets on clinical edge hardware.',
    referenceNote: 'Illustrative sample entry — replace with verified DOI/URL',
    tags: ['Explainable AI', 'Edge Computing', 'Healthcare AI'],
    isIllustrative: true,
  },
  {
    id: 'pub-2',
    title: 'Bandwidth-Adaptive Federated Aggregation Under Non-IID Sensor Drift',
    authors: 'S. Malhotra, P. Joshi (Illustrative Sample)',
    year: 2024,
    category: 'Conference Papers',
    venue: 'International Symposium on Distributed Machine Learning (Illustrative Venue)',
    description:
      'Introduces a dynamic gradient-sparsification schedule that reduces uplink communication costs across heterogeneous IoT nodes.',
    referenceNote: 'Illustrative sample entry — replace with verified proceedings link',
    tags: ['Federated Learning', 'IoT', 'Optimization'],
    isIllustrative: true,
  },
  {
    id: 'pub-3',
    title: 'Foundations of Modern Machine Learning Systems: Theory, Code & Ethics',
    authors: 'Dr. Siddharth Malhotra (Illustrative Sample)',
    year: 2024,
    category: 'Books and Chapters',
    venue: 'Academic Spectrum Press — Teaching Monograph (Illustrative)',
    description:
      'A structured textbook and laboratory companion designed for senior undergraduate and postgraduate Computer Engineering cohorts.',
    referenceNote: 'Illustrative sample entry — ISBN/publisher placeholder',
    tags: ['Textbook', 'Pedagogy', 'Machine Learning'],
    isIllustrative: true,
  },
  {
    id: 'pub-4',
    title: 'Spatio-Temporal Graph Attention for Resilient Urban Transit Forecasting',
    authors: 'N. Patil, S. Malhotra, V. Sharma (Illustrative Sample)',
    year: 2023,
    category: 'Research Papers',
    venue: 'Computational Urban Informatics Review (Illustrative Venue)',
    description:
      'Demonstrates multi-horizon passenger flow prediction using attention-weighted transit network graphs.',
    referenceNote: 'Illustrative sample entry — replace with verified DOI/URL',
    tags: ['Graph Neural Networks', 'Data Science', 'Smart Cities'],
    isIllustrative: true,
  },
  {
    id: 'pub-5',
    title: 'Integrating Responsible AI Benchmarks into Undergraduate Engineering Curricula',
    authors: 'S. Malhotra (Illustrative Sample)',
    year: 2023,
    category: 'Other Academic Contributions',
    venue: 'National Workshop on Computing Education & Pedagogy (Illustrative)',
    description:
      'Whitepaper outlining practical rubric frameworks for evaluating fairness, robustness, and reproducibility in student capstone projects.',
    referenceNote: 'Illustrative sample entry — curriculum whitepaper',
    tags: ['Engineering Education', 'Responsible AI', 'Curriculum'],
    isIllustrative: true,
  },
  {
    id: 'pub-6',
    title: 'Energy-Aware Pruning Strategies for Vision Transformers in Academic Clusters',
    authors: 'S. Malhotra, K. Nair (Illustrative Sample)',
    year: 2022,
    category: 'Journal Publications',
    venue: 'Sustainable Computing & Architectures Quarterly (Illustrative Venue)',
    description:
      'Evaluates structured attention-head pruning techniques to lower GPU energy consumption without significant accuracy degradation.',
    referenceNote: 'Illustrative sample entry — replace with verified DOI/URL',
    tags: ['Green AI', 'Transformers', 'Model Compression'],
    isIllustrative: true,
  },
];

export const COURSES: Course[] = [
  {
    id: 'c-1',
    code: 'CE-401',
    title: 'Artificial Intelligence & Knowledge Systems',
    level: 'Undergraduate',
    semester: 'Final Year B.Tech',
    description:
      'Covers heuristic search, probabilistic reasoning, knowledge graphs, and modern neuro-symbolic AI architectures.',
    pedagogy: 'Socratic case studies paired with weekly Python implementation studios.',
    topics: ['Search & Planning', 'Bayesian Networks', 'LLM Reasoning', 'AI Ethics'],
  },
  {
    id: 'c-2',
    code: 'CE-406',
    title: 'Machine Learning & Deep Neural Architectures',
    level: 'Undergraduate',
    semester: 'Third / Final Year B.Tech',
    description:
      'Builds mathematical intuition and engineering fluency across supervised learning, CNNs, transformers, and model evaluation.',
    pedagogy: 'Flipped classroom sessions with live Jupyter notebook experiments.',
    topics: ['Statistical Learning', 'Backpropagation', 'Transformers', 'Model Calibration'],
  },
  {
    id: 'c-3',
    code: 'CE-602',
    title: 'Distributed Data Science & Scalable Systems',
    level: 'Postgraduate',
    semester: 'M.Tech Semester II',
    description:
      'Explores high-throughput data pipelines, graph analytics, federated optimization, and fault-tolerant compute clusters.',
    pedagogy: 'Paper-reading seminars combined with production-grade benchmark projects.',
    topics: ['Stream Processing', 'Graph ML', 'Federated Learning', 'MLOps'],
  },
  {
    id: 'c-4',
    code: 'CE-710',
    title: 'Emerging Technologies & Responsible Computing',
    level: 'Doctoral Seminar',
    semester: 'Ph.D. / Honours Track',
    description:
      'Critically examines frontier computing topics including Green AI, digital twins, algorithmic fairness, and human-AI collaboration.',
    pedagogy: 'Roundtable critiques, peer-review simulations, and research proposal clinics.',
    topics: ['Sustainable AI', 'Explainability', 'Research Methodology', 'Peer Review'],
  },
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'ach-1',
    year: '2025',
    category: 'Awards and Honours',
    title: 'Excellence in Engineering Pedagogy Award (Illustrative)',
    issuer: 'Academic Excellence Forum (Illustrative)',
    description:
      'Recognized for pioneering interactive laboratory frameworks and mentoring undergraduate research publications.',
    isIllustrative: true,
  },
  {
    id: 'ach-2',
    year: '2024',
    category: 'Conference Participation',
    title: 'Keynote Speaker — Scalable & Ethical AI Systems (Illustrative)',
    issuer: 'International Conference on Emerging Computing',
    description:
      'Delivered an invited keynote addressing interpretable machine learning deployment in resource-constrained environments.',
    isIllustrative: true,
  },
  {
    id: 'ach-3',
    year: '2023',
    category: 'Research Contributions',
    title: 'Best Paper Recognition — Distributed Edge Intelligence Track (Illustrative)',
    issuer: 'Regional Computing Research Symposium',
    description:
      'Co-authored work on communication-efficient federated learning recognized for clarity and reproducibility.',
    isIllustrative: true,
  },
  {
    id: 'ach-4',
    year: '2023',
    category: 'Institutional Contributions',
    title: 'Lead Coordinator — AI & Data Science Curriculum Modernization',
    issuer: 'Modern Institute of Technology, Pune',
    description:
      'Chaired the departmental syllabus revision committee integrating hands-on ML, cloud computing, and ethics modules.',
    isIllustrative: true,
  },
  {
    id: 'ach-5',
    year: '2022',
    category: 'Academic Recognition',
    title: 'Editorial & Technical Program Committee Member (Illustrative)',
    issuer: 'Regional & National Computing Conferences',
    description:
      'Served as technical reviewer and session chair for tracks in Artificial Intelligence and Software Engineering.',
    isIllustrative: true,
  },
  {
    id: 'ach-6',
    year: '2021',
    category: 'Professional Development',
    title: 'Faculty Innovation & Mentorship Fellowship (Illustrative)',
    issuer: 'Higher Education Technology Consortium',
    description:
      'Completed intensive leadership cohort focused on building sustainable campus research ecosystems.',
    isIllustrative: true,
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Keynote Address on Ethical & Scalable AI',
    category: 'Conferences',
    caption: 'Delivering the opening keynote on interpretable machine learning architectures.',
    date: 'November 2025',
    location: 'Main Auditorium, Pune',
    image: '/images/academic-conference.jpg',
    aspect: 'landscape',
  },
  {
    id: 'gal-2',
    title: 'Neural Networks & Optimization Lecture',
    category: 'Classroom',
    caption: 'Interactive undergraduate lecture exploring gradient descent and model generalization.',
    date: 'September 2025',
    location: 'Lecture Hall 204, MIT Pune',
    image: '/images/classroom-lecture.jpg',
    aspect: 'landscape',
  },
  {
    id: 'gal-3',
    title: 'Capstone Project Mentorship Circle',
    category: 'Student Interactions',
    caption: 'Reviewing system architecture diagrams with final-year Computer Engineering students.',
    date: 'August 2025',
    location: 'Innovation Hub, Academic Block B',
    image: '/images/student-mentoring.jpg',
    aspect: 'landscape',
  },
  {
    id: 'gal-4',
    title: 'AI & High-Performance Computing Lab',
    category: 'Research Activities',
    caption: 'Collaborative workstation environment for postgraduate machine learning experiments.',
    date: 'July 2025',
    location: 'AI Research Lab, Pune',
    image: '/images/research-lab.jpg',
    aspect: 'landscape',
  },
  {
    id: 'gal-5',
    title: 'Hands-On Deep Learning Faculty Workshop',
    category: 'Workshops',
    caption: 'Guiding workshop participants through transformer architecture diagrams and lab exercises.',
    date: 'March 2025',
    location: 'Seminar Room 1, MIT Pune',
    image: '/images/workshop-seminar.jpg',
    aspect: 'landscape',
  },
  {
    id: 'gal-6',
    title: 'Faculty Research & Manuscript Preparation',
    category: 'Academic Events',
    caption: 'Preparing curriculum frameworks and research manuscripts in the faculty study.',
    date: 'January 2025',
    location: 'Department of Computer Engineering',
    image: '/images/professor-office.jpg',
    aspect: 'landscape',
  },
  {
    id: 'gal-7',
    title: 'Campus Courtyard & Academic Block',
    category: 'Academic Events',
    caption: 'Morning walk across the engineering campus courtyard between lectures.',
    date: 'December 2024',
    location: 'Modern Institute of Technology, Pune',
    image: '/images/university-campus.jpg',
    aspect: 'landscape',
  },
  {
    id: 'gal-8',
    title: 'Official Faculty Editorial Portrait',
    category: 'Academic Events',
    caption: 'Portrait session for the annual academic prospectus and departmental directory.',
    date: 'October 2024',
    location: 'Faculty Wing, MIT Pune',
    image: '/images/professor-portrait.jpg',
    aspect: 'portrait',
  },
];
