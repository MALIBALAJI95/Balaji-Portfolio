import {
  ProfileOption,
  Project,
  JourneySeason,
  WorkExperience,
  SkillGroup,
  AchievementItem
} from '../types';

export const PERSONAL_INFO = {
  name: 'Balaji Jyotiram Mali',
  shortName: 'Balaji Mali',
  title: 'AI ENGINEER | SOFTWARE DEVELOPER',
  specializations: 'APPLIED MACHINE LEARNING • GENERATIVE AI • DISTRIBUTED SYSTEMS',
  seriesTitle: 'BALAJI — THE ENGINEERING SERIES',
  tagline: 'Engineering Intelligence. Building What Comes Next.',
  bio: 'Fourth-year Data Science (Honours) student at RV University and Backend Engineer Intern at PropSeekr. Specializing in high-throughput backend APIs, cloud-deployed architectures on AWS, fine-tuned transformer models, and grounded Generative AI systems.',
  location: 'Bengaluru, India',
  email: 'malibalaji1050@gmail.com',
  phone: '+91 9970237888',
  github: 'https://github.com/MALIBALAJI95',
  linkedin: 'https://www.linkedin.com/in/balaji-mali0905/',
  portfolio: 'https://balaji-mali095.lovable.app/',
  education: {
    degree: 'B.Sc. (Hons.) Data Science',
    institution: 'RV University',
    location: 'Bengaluru, India',
    period: '2023 – 2027',
    status: '4th-Year Honours Scholar',
    keyFocus: 'Machine Learning, Deep Neural Architectures, Distributed Systems, Cloud Computing & Algorithms'
  },
  metrics: [
    { label: 'Deployment Overhead Cut', value: '80%' },
    { label: 'Engineering Seasons', value: '04' },
    { label: 'Production Systems', value: '12+' },
    { label: 'Match Rating', value: '99%' }
  ]
};

export const VIEWER_PROFILES: ProfileOption[] = [
  {
    id: 'recruiter',
    name: 'Recruiter',
    role: 'Talent Scout / Tech Lead',
    subtitle: 'Streamline hire evaluation with direct access to experience, measurable metrics, and resume.',
    description: 'Jump straight into verified industry experience at PropSeekr, RV University leadership, AWS deployments, and verifiable milestones.',
    avatarBg: 'from-red-600 to-rose-900',
    avatarIcon: 'Briefcase',
    focusBadge: 'FAST-TRACK RESUME & ROLES',
    targetSection: '#experience',
    features: ['PropSeekr Core Backend', '80% CI/CD Efficiency Metric', 'RV University Placement Coordinator', 'Instant PDF Resume Access']
  },
  {
    id: 'developer',
    name: 'Developer',
    role: 'Peer Engineer / Architect',
    subtitle: 'Inspect system architecture, tech stacks, GitHub repos, and deep technical decisions.',
    description: 'Explore multi-path RAG pipelines (VeriWeave), payment state machines, multi-tenant SaaS isolation, ClinicalBERT NLP, and AWS microservices.',
    avatarBg: 'from-blue-600 to-cyan-900',
    avatarIcon: 'Code2',
    focusBadge: 'SYSTEMS & CODE EXPLORER',
    targetSection: '#projects',
    features: ['Payment Gateway State Machine', 'Multi-Tenant SaaS Platform', 'VeriWeave RAG Architecture', 'ClinicalBERT Medical NLP']
  },
  {
    id: 'explorer',
    name: 'Explorer',
    role: 'Curious Storyteller',
    subtitle: 'Stream the chronological saga across 4 seasons from university foundations to future AI.',
    description: 'Experience the complete cinematic journey from early algorithms and voice-first rural apps (Ganit-Mitra) to autonomous AI.',
    avatarBg: 'from-amber-600 to-orange-950',
    avatarIcon: 'Sparkles',
    focusBadge: 'CHRONOLOGICAL SAGA',
    targetSection: '#journey',
    features: ['4 Complete Seasons', 'Ganit-Mitra Rural Voice App', 'GI Connect Artisan Tech', 'Future AI Vision 2027']
  }
];

export const FEATURED_PROJECTS: Project[] = [
  {
    id: 'payment-gateway',
    title: 'PAYMENT GATEWAY SYSTEM',
    seriesTag: 'B ORIGINAL',
    category: 'Fintech & Security',
    subheadingTags: 'FULL-STACK • FINTECH • MICROSERVICES',
    themeColor: 'amber',
    iconType: 'credit-card',
    matchScore: '99% Match',
    year: '2026',
    status: 'In Production',
    posterBadge: 'FINTECH CORE',
    featured: true,
    coverImage: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=800&q=80',
    backdropImage: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=1600&q=85',
    shortDescription: 'A full-stack UPI & card payment gateway built around a strict payment state machine.',
    overview: 'A robust, mission-critical payment orchestration engine designed for high transaction volume, idempotent order processing, and zero-loss financial reconciliation. Implements strict state transitions (INITIATED -> PENDING -> AUTHORIZED -> CAPTURED -> SETTLED) with asynchronous webhook signatures and double-entry ledger bookkeeping.',
    problemStatement: 'Fintech systems face catastrophic data corruption and double charges when distributed networks drop packets or fire concurrent webhook retries during checkout.',
    proposedSolution: 'Engineered an immutable payment state machine in Node.js & PostgreSQL backed by distributed Redis locks for strict idempotency. Integrated UPI dynamic intent routes, card tokenization vaults, and append-only financial balance ledgers.',
    architectureDetails: [
      'Idempotent API Gateway with Redis Distributed Mutex Locks',
      'Strict Deterministic State Machine for Payment Lifecycles',
      'UPI Intent & Collect Asynchronous Webhook Handlers',
      'Double-Entry Immutable Transaction Ledger with Audit Logs',
      'PCI-DSS Compliant Card Tokenization Vault Sandbox'
    ],
    techStack: ['Node.js', 'Express', 'PostgreSQL', 'React', 'Docker', 'Redis'],
    keyContributions: [
      'Architected end-to-end payment state machine preventing duplicate authorizations and race conditions.',
      'Developed real-time webhook listeners with cryptographic HMAC SHA-256 signature verification.',
      'Containerized the service with Docker and orchestrated automated migration scripts.'
    ],
    results: [
      'Sub-50ms transaction state update latency',
      '100% idempotency guarantee under simulated concurrent duplicate hits'
    ],
    githubUrl: 'https://github.com/MALIBALAJI95',
    liveUrl: 'https://balaji-mali095.lovable.app/'
  },
  {
    id: 'multi-tenant-saas',
    title: 'MULTI-TENANT SAAS PLATFORM',
    seriesTag: 'B ORIGINAL',
    category: 'Cloud & Distributed Systems',
    subheadingTags: 'SAAS • SECURITY • DEVOPS',
    themeColor: 'cyan',
    iconType: 'multi-tenant',
    matchScore: '98% Match',
    year: '2026',
    status: 'In Production',
    posterBadge: 'ENTERPRISE SAAS',
    featured: true,
    coverImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80',
    backdropImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1600&q=85',
    shortDescription: 'Shared-database multi-tenancy with strict tenant isolation and 4-level JWT/RBAC.',
    overview: 'An enterprise multi-tenant SaaS architecture offering resource isolation, workspace routing, automated tenant provisioning, and fine-grained access control (SuperAdmin, OrgAdmin, Member, Viewer). Built for horizontal scalability and high compliance.',
    problemStatement: 'Shared-database SaaS architectures risk cross-tenant data leaks and permission escalation if tenant tenancy context is not strictly enforced at database and query layers.',
    proposedSolution: 'Implemented tenant scoping middleware with PostgreSQL Row-Level Security (RLS) policies and cryptographically verified JWT claims, ensuring no workspace can ever inspect another tenant’s records.',
    architectureDetails: [
      'Tenant Scoping Middleware with PostgreSQL Row-Level Security (RLS)',
      '4-Level Role-Based Access Control (RBAC) & Permission Matrices',
      'Automated Workspace Provisioning & Custom Domain Routing',
      'Docker Compose Multi-Container Orchestration with Healthchecks'
    ],
    techStack: ['Node.js', 'React', 'PostgreSQL', 'Docker Compose', 'TypeScript', 'Tailwind CSS'],
    keyContributions: [
      'Constructed database abstraction layer automatically injecting tenant IDs across all SQL queries.',
      'Designed responsive dashboard with real-time membership invitations and audit logs.',
      'Built automated test suites verifying cross-tenant leakage prevention.'
    ],
    results: [
      'Zero cross-tenant data leaks across comprehensive security test suites',
      'Instant sub-second workspace provisioning and onboarding'
    ],
    githubUrl: 'https://github.com/MALIBALAJI95',
    liveUrl: 'https://balaji-mali095.lovable.app/'
  },
  {
    id: 'sentinel-ai-cyber',
    title: 'SENTINEL AI — INTRUSION DETECTION',
    seriesTag: 'B ORIGINAL',
    category: 'Fintech & Security',
    subheadingTags: 'AI • CYBERSECURITY • DEEP LEARNING',
    themeColor: 'red',
    iconType: 'shield',
    matchScore: '99% Match',
    year: '2026',
    status: 'Deployed',
    posterBadge: 'CYBER AI',
    featured: true,
    coverImage: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80',
    backdropImage: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1600&q=85',
    shortDescription: 'Machine learning threat detection engine identifying network anomalies and malicious packet flows in real time.',
    overview: 'Advanced cybersecurity threat detection system developed to safeguard modern cloud infrastructure from distributed denial of service (DDoS), port scanning, and anomalous network intrusions using deep neural networks and gradient-boosted trees.',
    problemStatement: 'Rule-based firewalls cannot detect novel zero-day attacks and produce overwhelming numbers of false-positive alerts on high-throughput enterprise networks.',
    proposedSolution: 'Built a streaming feature extraction pipeline analyzing packet flow vectors in microsecond intervals, feeding an ensemble classifier that flags security anomalies with minimal false-alarm overhead.',
    architectureDetails: [
      'Streaming Packet Flow Ingestion & Feature Normalization',
      'Deep Neural Anomaly Detector & Random Forest Ensemble',
      'Automated IP Quarantine & Alert Notification Dispatcher',
      'FastAPI Microservice with Low-Latency Inference Runtime'
    ],
    techStack: ['Python', 'PyTorch', 'Scikit-learn', 'FastAPI', 'Docker', 'Pandas'],
    keyContributions: [
      'Extracted high-order statistical features from network flow records.',
      'Trained ensemble model achieving exceptional detection accuracy across diverse threat classes.',
      'Built interactive security analyst console for threat telemetry.'
    ],
    results: [
      'Over 97% detection accuracy on malicious flow signatures',
      'Sub-15ms inference latency per network flow sample'
    ],
    githubUrl: 'https://github.com/MALIBALAJI95',
    liveUrl: 'https://balaji-mali095.lovable.app/'
  },
  {
    id: 'veriweave',
    title: 'VERIWEAVE — GROUNDED RAG',
    seriesTag: 'B ORIGINAL',
    category: 'AI & Deep Learning',
    subheadingTags: 'GENERATIVE AI • RAG • VECTOR SYSTEMS',
    themeColor: 'purple',
    iconType: 'rag-network',
    matchScore: '99% Match',
    year: '2026',
    status: 'In Production',
    posterBadge: 'FLAGSHIP AI',
    featured: true,
    coverImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
    backdropImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1600&q=85',
    shortDescription: 'Adaptive Multi-Path Retrieval & Grounded Generation Engine with hallucination guardrails.',
    overview: 'VeriWeave is a high-precision enterprise Retrieval-Augmented Generation (RAG) platform. It eliminates LLM hallucinations by employing an adaptive multi-path query decomposition router, combining dense neural vector search with sparse BM25 indexing, followed by cross-encoder re-ranking and evidence citation synthesis.',
    problemStatement: 'Conventional RAG architectures struggle with multi-hop questions, sparse vocabulary misses, and unverified source attribution, leading to inaccurate answers in domain-specific tasks.',
    proposedSolution: 'Developed an adaptive hybrid retrieval orchestrator with evidence verification gates. Incoming queries are semantically broken down into atomic intents, searched across vector (Qdrant) and lexical (BM25) indexes, cross-ranked via sentence transformers, and verified with citation alignment before returning the synthesized response.',
    architectureDetails: [
      'Query Decomposition & Semantic Intent Router',
      'Hybrid Retrieval: Dense (Vector Embeddings) + Sparse (BM25)',
      'Cross-Encoder Neural Re-Ranking Pipeline',
      'Fact-Verification & Citation Alignment Guardrails',
      'FastAPI Microservice Backend with Docker Containerization'
    ],
    techStack: ['Python', 'LangChain', 'Qdrant', 'PyTorch', 'FastAPI', 'Docker', 'OpenAI API'],
    keyContributions: [
      'Architected multi-path query router delivering verifiable citations for every generated paragraph.',
      'Constructed benchmark evaluation suite measuring precision, recall, and grounding faithfulness.',
      'Packaged the complete pipeline into containerized microservices ready for enterprise deployment.'
    ],
    results: [
      'Sub-250ms median retrieval latency across large document corpora',
      'Zero unverifiable hallucinations in grounded benchmark evaluation sets'
    ],
    githubUrl: 'https://github.com/MALIBALAJI95',
    liveUrl: 'https://balaji-mali095.lovable.app/'
  },
  {
    id: 'clinicalbert-icd',
    title: 'CLINICALBERT — MEDICAL NLP',
    seriesTag: 'B ORIGINAL',
    category: 'AI & Deep Learning',
    subheadingTags: 'HEALTHCARE AI • TRANSFORMERS • NLP',
    themeColor: 'emerald',
    iconType: 'medical-dna',
    matchScore: '98% Match',
    year: '2025',
    status: 'Research Paper',
    posterBadge: 'NLP RESEARCH',
    featured: true,
    coverImage: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80',
    backdropImage: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1600&q=85',
    shortDescription: 'Automated ICD medical diagnostic code prediction from unstructured clinical discharge notes.',
    overview: 'An applied healthcare Natural Language Processing project fine-tuning ClinicalBERT representations to automate the multi-label classification of International Classification of Diseases (ICD-9/ICD-10) codes directly from unstructured electronic health record (EHR) discharge summaries.',
    problemStatement: 'Manual medical coding from voluminous physician notes is laborious, error-prone, and causes multi-million dollar billing delays and administrative overhead in hospital networks.',
    proposedSolution: 'Engineered a specialized tokenization and domain-adapted transformer classifier leveraging pre-trained ClinicalBERT weights. Implemented asymmetric focal loss to resolve extreme label imbalance across thousands of rare medical codes.',
    architectureDetails: [
      'Clinical Text Preprocessing & EHR Section Segmentation',
      'Domain-adapted ClinicalBERT Transformer Backbone',
      'Hierarchical Multi-Label Classification Head',
      'Asymmetric Loss Function to counter extreme class skew'
    ],
    techStack: ['Python', 'PyTorch', 'Hugging Face Transformers', 'ClinicalBERT', 'Scikit-learn', 'Pandas'],
    keyContributions: [
      'Preprocessed large-scale MIMIC-III clinical records with specialized medical tokenizers.',
      'Fine-tuned bio-clinical transformer layers with custom learning rate schedules and gradient clipping.',
      'Achieved superior Micro-F1 and Macro-AUC scores compared to standard baseline BERT.'
    ],
    results: [
      'High diagnostic classification accuracy on top 50 clinical ICD categories',
      'Robust generalization across noisy discharge summaries and physician acronyms'
    ],
    githubUrl: 'https://github.com/MALIBALAJI95',
    liveUrl: 'https://balaji-mali095.lovable.app/'
  },
  {
    id: 'propseekr-engine',
    title: 'PROPSEEKR MATCHING ENGINE',
    seriesTag: 'B ORIGINAL',
    category: 'Cloud & Distributed Systems',
    subheadingTags: 'DISTRIBUTED SYSTEMS • AWS CLOUD • REDIS',
    themeColor: 'rose',
    iconType: 'cloud-engine',
    matchScore: '99% Match',
    year: '2026',
    status: 'In Production',
    posterBadge: 'AWS CLOUD',
    featured: true,
    coverImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
    backdropImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=85',
    shortDescription: 'Scalable backend API and property-broker matching workflow running on AWS.',
    overview: 'Core server-side systems and intelligent matching engine powering PropSeekr. Handles real-time pairing of commercial and residential property inventory with broker requisitions, automated notifications, and cloud-native microservices.',
    problemStatement: 'Real estate brokers and buyers face massive friction with fragmented listings, stale inventory, and slow manual matchmaking, causing high turnaround latency.',
    proposedSolution: 'Engineered high-throughput REST APIs and an indexed query engine on PostgreSQL & Redis. Automated the complete cloud deployment pipeline using AWS ECS and GitHub Actions, slashing release deployment cycles by 80%.',
    architectureDetails: [
      'Modular Node.js / Express REST API Services',
      'Relational PostgreSQL with optimized B-tree & Geospatial indexes',
      'Redis Cache Layer for sub-10ms listing queries',
      'AWS ECS, S3, RDS cloud infrastructure with automated CI/CD'
    ],
    techStack: ['Node.js', 'Express', 'PostgreSQL', 'Redis', 'AWS ECS', 'Docker', 'GitHub Actions'],
    keyContributions: [
      'Owned backend feature life-cycle from system design through staging and AWS production release.',
      'Cut deployment overhead by 80% through GitHub Actions CI/CD automation.',
      'Implemented Redis caching, reducing server database load by over 60% during peak traffic.'
    ],
    results: [
      '80% reduction in deployment effort & zero-downtime rolling updates on AWS',
      'Real-time matchmaking latency dropped to sub-50ms'
    ],
    githubUrl: 'https://github.com/MALIBALAJI95',
    liveUrl: 'https://balaji-mali095.lovable.app/'
  },
  {
    id: 'cropradar',
    title: 'CROPRADAR — AGRIVISION AI',
    seriesTag: 'B ORIGINAL',
    category: 'AI & Deep Learning',
    subheadingTags: 'COMPUTER VISION • REMOTE SENSING • PYTORCH',
    themeColor: 'lime',
    iconType: 'satellite',
    matchScore: '97% Match',
    year: '2025',
    status: 'Deployed',
    posterBadge: 'COMPUTER VISION',
    featured: true,
    coverImage: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=800&q=80',
    backdropImage: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1600&q=85',
    shortDescription: 'Satellite and remote sensing computer vision system for agricultural crop health monitoring.',
    overview: 'An applied AI remote sensing system utilizing multi-spectral satellite imagery and deep learning vision models to identify crop varieties, compute NDVI vegetation indices, and detect early moisture stress anomalies for precision agriculture.',
    problemStatement: 'Farmers and agricultural enterprises suffer unpredictable yield losses due to delayed detection of crop diseases, drought stress, and irregular vegetation development over massive acreages.',
    proposedSolution: 'Developed an automated satellite ingestion and computer vision pipeline that processes multi-spectral bands, normalizes atmospheric interference, and performs semantic segmentation to predict crop vigor and stress hotspots.',
    architectureDetails: [
      'Multi-spectral Satellite Image Ingestion Pipeline',
      'NDVI & EVI Vegetation Index Computing Engine',
      'PyTorch Deep Convolutional Vision Classifier',
      'Interactive Streamlit & FastAPI Analytics Dashboard'
    ],
    techStack: ['Python', 'PyTorch', 'OpenCV', 'Earth Engine API', 'NumPy', 'FastAPI', 'Streamlit'],
    keyContributions: [
      'Integrated satellite multi-spectral bands for normalized difference vegetation index extraction.',
      'Trained convolutional vision models to classify multiple crop categories with high fidelity.',
      'Built a dashboard enabling farmers to inspect field-level health scores in real time.'
    ],
    results: [
      '94% classification accuracy across major regional crop types',
      'Early detection of irrigation anomalies days ahead of visible ground symptoms'
    ],
    githubUrl: 'https://github.com/MALIBALAJI95',
    liveUrl: 'https://balaji-mali095.lovable.app/'
  },
  {
    id: 'ganit-mitra',
    title: 'GANIT-MITRA (गणित-मित्र)',
    seriesTag: 'B ORIGINAL',
    category: 'Social Impact & EdTech',
    subheadingTags: 'ACCESSIBLE AI • SPEECH RECOGNITION • PWA',
    themeColor: 'orange',
    iconType: 'voice-sound',
    matchScore: '98% Match',
    year: '2025',
    status: 'Deployed',
    posterBadge: 'VOICE AI',
    featured: true,
    coverImage: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80',
    backdropImage: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1600&q=85',
    shortDescription: '100% offline, voice-first Marathi mathematics learning application for rural students.',
    overview: 'Ganit-Mitra is an offline, voice-driven educational tool designed specifically for primary school students in rural Maharashtra. It enables children to speak answers and learn foundational math concepts in their native Marathi language without requiring internet connectivity.',
    problemStatement: 'Millions of children in rural areas lack consistent broadband access and struggle with non-native language interfaces, creating severe barriers to STEM learning.',
    proposedSolution: 'Engineered an offline speech recognition pipeline utilizing compact acoustic models capable of recognizing Marathi numeral speech directly on low-spec hardware.',
    architectureDetails: [
      'Offline Marathi Speech-to-Text Recognition Engine',
      'Adaptive Arithmetic Problem Generator',
      'Gamified Audio Feedback with Native Voice Synthesis',
      'Lightweight PWA Architecture for entry-level mobile devices'
    ],
    techStack: ['Python', 'Vosk Offline ASR', 'React', 'PWA', 'Tailwind CSS', 'SQLite'],
    keyContributions: [
      'Implemented lightweight offline Marathi acoustic models that run smoothly on budget Android phones.',
      'Designed interactive voice prompt exercises tailored to Marathi regional dialect phonemes.',
      'Ensured 100% zero-network capability so schools without internet can deploy instantly.'
    ],
    results: [
      'Over 90% speech recognition accuracy on elementary Marathi digits',
      'Zero cellular data consumed; runs reliably on sub-$100 hardware'
    ],
    githubUrl: 'https://github.com/MALIBALAJI95',
    liveUrl: 'https://balaji-mali095.lovable.app/'
  },
  {
    id: 'gi-connect',
    title: 'GI CONNECT — ARTISAN COMMERCE',
    seriesTag: 'B ORIGINAL',
    category: 'Social Impact & EdTech',
    subheadingTags: 'E-COMMERCE • PROVENANCE • AI ASSISTANT',
    themeColor: 'amber',
    iconType: 'artisan',
    matchScore: '97% Match',
    year: '2025',
    status: 'Deployed',
    posterBadge: 'ARTISAN MARKET',
    featured: false,
    coverImage: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80',
    backdropImage: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1600&q=85',
    shortDescription: 'Marketplace platform connecting Indian GI-certified artisans with buyers with AI support.',
    overview: 'A digital marketplace dedicated to preserving India’s heritage by directly connecting Geographical Indication (GI) certified artisans with global consumers. Includes verified certificate tracking, video storytelling, UPI/COD payments, and an AI advisory chatbot.',
    problemStatement: 'Authentic Indian artisans lose significant revenue to counterfeits and middlemen due to lack of direct access to verified modern commerce channels.',
    proposedSolution: 'Built a full-stack e-commerce marketplace featuring administrative certificate verification, artisan video stories, robust payment integration, and a customer support AI assistant.',
    architectureDetails: [
      'Admin-verified GI Certificate Validation Engine',
      'Artisan Video Profile & Product Showcase Streaming',
      'Seamless Checkout with UPI and Cash on Delivery',
      'Integrated AI Assistant for artisan and product history queries'
    ],
    techStack: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS', 'REST API'],
    keyContributions: [
      'Engineered artisan portal with video upload capabilities showcasing authentic craftsmanship.',
      'Developed secure multi-method payment flows and order fulfillment tracking.',
      'Integrated conversational AI to answer buyer queries regarding GI provenance.'
    ],
    results: [
      'Direct artisan monetization with transparent provenance verification',
      'Positive reception across artisan clusters in initial pilot testing'
    ],
    githubUrl: 'https://github.com/MALIBALAJI95',
    liveUrl: 'https://balaji-mali095.lovable.app/'
  },
  {
    id: 'edgeloop',
    title: 'EDGELOOP — ACTIVE MLOPS',
    seriesTag: 'B ORIGINAL',
    category: 'Cloud & Distributed Systems',
    subheadingTags: 'MLOPS • ACTIVE LEARNING • FASTAPI',
    themeColor: 'blue',
    iconType: 'active-loop',
    matchScore: '96% Match',
    year: '2025',
    status: 'Open Source',
    posterBadge: 'ACTIVE LEARNING',
    featured: false,
    coverImage: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80',
    backdropImage: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1600&q=85',
    shortDescription: 'Active learning and uncertainty triage engine for continuous model refinement.',
    overview: 'EdgeLoop is a continuous machine learning workflow system that monitors model inference confidence scores in real time, routes borderline edge cases to human annotators, and triggers automated retraining loops.',
    problemStatement: 'Production machine learning models experience accuracy decay due to concept drift, yet manually labeling thousands of data points is prohibitively expensive.',
    proposedSolution: 'Created an intelligent active learning queue that samples only informative, high-uncertainty data points, routes them through a web review portal, and automatically updates the training pipeline.',
    architectureDetails: [
      'Uncertainty Sampling & Entropy Scoring Service',
      'Human Review Queue with React Annotation UI',
      'FastAPI Orchestration & Webhook Triggers',
      'Automated Retraining and Model Registry Checkpointing'
    ],
    techStack: ['Python', 'FastAPI', 'React', 'TypeScript', 'Docker', 'PostgreSQL'],
    keyContributions: [
      'Implemented entropy-based sampling algorithms that minimize required annotation volume.',
      'Built responsive human annotation interface with keyboard shortcut review capabilities.',
      'Containerized the orchestration pipeline with Docker Compose for local and cloud testing.'
    ],
    results: [
      'Reduced required manual annotation effort by up to 65%',
      'Maintained consistent model accuracy over simulated drift scenarios'
    ],
    githubUrl: 'https://github.com/MALIBALAJI95',
    liveUrl: 'https://balaji-mali095.lovable.app/'
  },
  {
    id: 'smart-classroom-erp',
    title: 'SMART CLASSROOM ERP',
    seriesTag: 'B ORIGINAL',
    category: 'Full-Stack Engineering',
    subheadingTags: 'FULL-STACK • EDTECH • POSTGRESQL',
    themeColor: 'indigo',
    iconType: 'classroom',
    matchScore: '95% Match',
    year: '2024',
    status: 'Deployed',
    posterBadge: 'CAMPUS ERP',
    featured: false,
    coverImage: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=800&q=80',
    backdropImage: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1600&q=85',
    shortDescription: 'Full-stack campus management system with attendance, scheduling, and analytics.',
    overview: 'A comprehensive educational ERP web application developed to modernize classroom administration. Features automated attendance workflows, interactive faculty-student schedules, and longitudinal performance dashboards.',
    problemStatement: 'Manual paper-based classroom operations cause communication friction and make tracking student attendance trends cumbersome.',
    proposedSolution: 'Constructed an intuitive full-stack portal with role-based access control (Student, Faculty, Admin), real-time schedule conflict resolution, and attendance analytics.',
    architectureDetails: [
      'Role-Based Authorization Architecture (JWT & Session Guards)',
      'Real-Time Class Scheduling and Room Allocation Engine',
      'Student Attendance Metrics & Graphical Reporting',
      'Clean Modular REST API with PostgreSQL'
    ],
    techStack: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Tailwind CSS'],
    keyContributions: [
      'Designed database schema with ACID guarantees for scheduling and grading tables.',
      'Built responsive dashboard with dynamic charts and attendance export tools.',
      'Deployed application for live internal university testing.'
    ],
    results: [
      '100% elimination of manual paper attendance logging in pilot cohorts',
      'Instant schedule conflict alerts for instructors'
    ],
    githubUrl: 'https://github.com/MALIBALAJI95',
    liveUrl: 'https://balaji-mali095.lovable.app/'
  },
  {
    id: 'localcart',
    title: 'LOCALCART — HYPERLOCAL COMMERCE',
    seriesTag: 'B ORIGINAL',
    category: 'Full-Stack Engineering',
    subheadingTags: 'HYPERLOCAL • SUPABASE • TYPESCRIPT',
    themeColor: 'teal',
    iconType: 'cart',
    matchScore: '94% Match',
    year: '2024',
    status: 'Deployed',
    posterBadge: 'HYPERLOCAL',
    featured: false,
    coverImage: 'https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?auto=format&fit=crop&w=800&q=80',
    backdropImage: 'https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?auto=format&fit=crop&w=1600&q=85',
    shortDescription: 'Hyperlocal commerce platform connecting neighborhood merchants with local buyers.',
    overview: 'LocalCart empowers neighborhood mom-and-pop stores with a rapid digital storefront, localized inventory cataloging, real-time order notifications, and doorstep pickup coordination.',
    problemStatement: 'Traditional neighborhood brick-and-mortar stores lose market share to delivery conglomerates due to technical and commission barriers.',
    proposedSolution: 'Built a lightweight, high-performance web app on React and Supabase that enables any local merchant to launch a live digital storefront in under 5 minutes.',
    architectureDetails: [
      'Instant Storefront Setup Engine with Supabase Backend',
      'Real-Time PostgreSQL Database subscriptions for orders',
      'Client Cart and Order Tracking Interface',
      'TypeScript Type-Safe Architecture'
    ],
    techStack: ['React', 'Supabase', 'TypeScript', 'Tailwind CSS', 'Vite'],
    keyContributions: [
      'Created real-time merchant order inbox utilizing Supabase WebSocket subscriptions.',
      'Implemented responsive mobile-first shopping UI for seamless checkout.',
      'Structured type-safe inventory management schemas.'
    ],
    results: [
      'Live order latency under 100ms via real-time WebSocket channels',
      'Zero commission model designed for local vendor empowerment'
    ],
    githubUrl: 'https://github.com/MALIBALAJI95',
    liveUrl: 'https://balaji-mali095.lovable.app/'
  }
];

export const JOURNEY_SEASONS: JourneySeason[] = [
  {
    seasonNumber: 1,
    seasonTitle: 'FOUNDATIONS',
    tagline: 'Code, Mathematics & Algorithmic Discovery',
    timeframe: '2023 – 2024',
    episodes: [
      {
        id: 's01e01',
        episodeNumber: 1,
        title: 'The Inception: RV University & Data Science',
        period: 'August 2023',
        role: 'Honours Scholar',
        organization: 'RV University, Bengaluru',
        synopsis: 'Embarked on the 4-year B.Sc. (Hons.) Data Science degree at RV University. Deepened core foundations in linear algebra, multivariable calculus, probability, Python programming, and object-oriented paradigms.',
        technicalMilestones: [
          'Mastered algorithmic problem solving, computational complexity, and data structures in Python & Java.',
          'Formulated mathematical foundations for optimization algorithms and gradient-based learning.',
          'Built early data exploration pipelines analyzing demographic and economic datasets.'
        ],
        techStack: ['Python', 'Java', 'Data Structures', 'Linear Algebra', 'NumPy', 'Pandas']
      },
      {
        id: 's01e02',
        episodeNumber: 2,
        title: 'Anomalies in the Wire: AI & Cybersecurity',
        period: 'June 2024 – July 2024',
        role: 'AI & Cybersecurity Intern',
        organization: 'Dhee Center for AI and Data Science',
        synopsis: 'Stepped into applied machine learning research at Dhee Center. Engineered intrusion detection models to classify malicious traffic patterns and network anomalies using Scikit-learn and statistical feature extractors.',
        technicalMilestones: [
          'Preprocessed high-dimensional network flow logs with zero-leakage normalization.',
          'Trained ensemble classifiers (Random Forest, XGBoost) achieving superior detection rates against DDoS/Port-Scan signatures.',
          'Authored technical reports on false-positive reduction strategies for production network intrusion detection.'
        ],
        techStack: ['Python', 'Scikit-learn', 'Cybersecurity Data', 'Pandas', 'Matplotlib']
      },
      {
        id: 's01e03',
        episodeNumber: 3,
        title: 'Full-Stack Awakening: Smart Classroom & LocalCart',
        period: 'Late 2024',
        role: 'Software Developer',
        organization: 'Independent Engineering',
        synopsis: 'Expanded beyond data science notebooks into production full-stack engineering. Shipped the Smart Classroom ERP and LocalCart platforms to bridge real-world organizational bottlenecks.',
        technicalMilestones: [
          'Constructed REST APIs with Express and PostgreSQL ensuring data integrity and transactional consistency.',
          'Implemented responsive UI states with React, TypeScript, and modern Tailwind CSS.',
          'Adopted Supabase real-time subscriptions for instant order and notification delivery.'
        ],
        techStack: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Supabase', 'Tailwind CSS']
      }
    ]
  },
  {
    seasonNumber: 2,
    seasonTitle: 'BUILDING INTELLIGENCE',
    tagline: 'Deep Learning, Transformers & Social Impact',
    timeframe: '2024 – 2025',
    episodes: [
      {
        id: 's02e01',
        episodeNumber: 1,
        title: 'ClinicalBERT: Deciphering the Medical Lexicon',
        period: 'Late 2024 – Early 2025',
        role: 'NLP Researcher',
        organization: 'Academic Research Cohort',
        synopsis: 'Tackled the challenging domain of healthcare natural language processing. Fine-tuned ClinicalBERT to automate International Classification of Diseases (ICD) code assignments on unstructured EHR records.',
        technicalMilestones: [
          'Engineered clinical text preprocessing scripts handling doctor abbreviations, section tags, and noisy hospital records.',
          'Fine-tuned bio-clinical transformer layers using custom asymmetric focal loss for extreme multi-label imbalance.',
          'Validated model predictions against thousands of rare medical codes in benchmark corpora.'
        ],
        techStack: ['PyTorch', 'Transformers', 'ClinicalBERT', 'NLP', 'Scikit-learn', 'Pandas']
      },
      {
        id: 's02e02',
        episodeNumber: 2,
        title: 'Ganit-Mitra: A Native Voice for Rural Classrooms',
        period: 'Early 2025',
        role: 'AI & Social Innovation Lead',
        organization: 'Social Impact Project',
        synopsis: 'Recognized that rural primary students in Maharashtra lacked accessible math tools. Architected Ganit-Mitra, a 100% offline, voice-first Marathi mathematics learning application running on budget hardware.',
        technicalMilestones: [
          'Integrated offline Vosk speech recognition engine fine-tuned for Marathi numeral phonetics.',
          'Built a gamified Progressive Web App interface that functions without any cellular network.',
          'Designed adaptive problem sets that dynamically adjust difficulty to child mastery levels.'
        ],
        techStack: ['Python', 'Offline Speech AI', 'React PWA', 'Marathi NLP', 'Tailwind CSS']
      },
      {
        id: 's02e03',
        episodeNumber: 3,
        title: 'GI Connect: Elevating Rural Artisans',
        period: 'Mid 2025',
        role: 'Full-Stack Developer',
        organization: 'Heritage & Artisan Initiative',
        synopsis: 'Created GI Connect to safeguard authentic Indian Geographical Indication handicrafts from counterfeiters and connect artisans directly with global conscious shoppers.',
        technicalMilestones: [
          'Constructed an administrative verification workflow for artisan GI certification documents.',
          'Integrated video-story media streaming and UPI/COD checkout mechanisms.',
          'Developed an AI customer support bot answering questions on artisan craft provenance.'
        ],
        techStack: ['React', 'Node.js', 'Express', 'MongoDB', 'AI Assistant', 'Tailwind CSS']
      }
    ]
  },
  {
    seasonNumber: 3,
    seasonTitle: 'ENGINEERING IN PRODUCTION',
    tagline: 'AWS Cloud, High-Throughput APIs & Microservices',
    timeframe: '2025 – 2026',
    episodes: [
      {
        id: 's03e01',
        episodeNumber: 1,
        title: 'Fintech & Multi-Tenancy: Payment Gateway & SaaS Core',
        period: 'Late 2025 – Early 2026',
        role: 'Systems Architect',
        organization: 'Production Systems Engineering',
        synopsis: 'Engineered a mission-critical full-stack payment gateway system with strict state machines, UPI/card routes, and an enterprise multi-tenant SaaS platform with Row-Level Security.',
        technicalMilestones: [
          'Architected idempotent UPI & card payment processing engine with Redis mutex locks.',
          'Enforced multi-tenant data isolation with PostgreSQL RLS and 4-tier JWT authentication.',
          'Built automated Docker Compose test suites for concurrent race condition testing.'
        ],
        techStack: ['Node.js', 'PostgreSQL', 'Docker', 'Redis', 'Express', 'React']
      },
      {
        id: 's03e02',
        episodeNumber: 2,
        title: 'The Core Engine: PropSeekr & AWS Scalability',
        period: 'June 2026 – Present',
        role: 'Backend Engineer Intern (Core Team)',
        organization: 'PropSeekr',
        synopsis: 'Joined PropSeekr’s core team to architect high-performance property-broker matchmaking services, database query engines, and cloud microservices on Amazon Web Services.',
        technicalMilestones: [
          'Developed core matching algorithms pairing real estate inventory with broker demands in real time.',
          'Managed production cloud infrastructure on AWS ECS, RDS PostgreSQL, and S3.',
          'Engineered Redis caching layers for high-throughput query acceleration.'
        ],
        techStack: ['AWS', 'Node.js', 'Express', 'PostgreSQL', 'Redis', 'Docker']
      },
      {
        id: 's03e03',
        episodeNumber: 3,
        title: 'Slashing Overhead: The 80% CI/CD Optimization',
        period: 'Late 2026',
        role: 'DevOps & Backend Engineer',
        organization: 'PropSeekr',
        synopsis: 'Automated manual deployment bottlenecks by architecting end-to-end continuous integration and deployment pipelines using GitHub Actions, Docker, and AWS ECS.',
        technicalMilestones: [
          'Automated linting, testing, image containerization, and ECS rolling updates.',
          'Achieved an 80% reduction in deployment effort, ensuring seamless zero-downtime releases.',
          'Established full feature ownership from initial design specification to live production monitoring.'
        ],
        techStack: ['GitHub Actions', 'AWS ECS', 'Docker', 'CI/CD Pipelines', 'Linux']
      }
    ]
  },
  {
    seasonNumber: 4,
    seasonTitle: 'WHAT’S NEXT',
    tagline: 'Multi-Path RAG, Agentic AI & Placement Leadership',
    timeframe: '2026 – 2027+',
    episodes: [
      {
        id: 's04e01',
        episodeNumber: 1,
        title: 'Guiding the Cohort: RVU Student Placement Leadership',
        period: 'March 2026 – Present',
        role: 'Student Placement Coordinator',
        organization: 'RV University',
        synopsis: 'Appointed as Student Placement Coordinator for the 2027 graduating batch. Leading communication channels between corporate recruiters, academic leadership, and peer students to foster high-impact career opportunities.',
        technicalMilestones: [
          'Coordinated campus recruitment pipelines and structured tech interview preparation programs.',
          'Facilitated dialogues with leading tech companies and tech hiring committees.',
          'Fostered peer mentorship across data science and software engineering specializations.'
        ],
        techStack: ['Leadership', 'Corporate Relations', 'Talent Placement', 'Event Coordination']
      },
      {
        id: 's04e02',
        episodeNumber: 2,
        title: 'VeriWeave: The Frontier of Grounded AI',
        period: 'Current Focus',
        role: 'AI Systems Architect',
        organization: 'Independent R&D',
        synopsis: 'Pioneering VeriWeave—an adaptive multi-path RAG and hallucination verification engine. Combining hybrid vector/sparse retrieval, cross-encoder re-ranking, and fact verification to build bulletproof Generative AI.',
        technicalMilestones: [
          'Benchmarked state-of-the-art vector databases (Qdrant, Pinecone) with hybrid lexical BM25 matching.',
          'Engineered evidence citation guardrails that eliminate model hallucinations in enterprise documents.',
          'Drafting architectural whitepapers and preparing open-source developer tooling.'
        ],
        techStack: ['LangChain', 'Qdrant', 'PyTorch', 'FastAPI', 'Docker', 'RAG']
      },
      {
        id: 's04e03',
        episodeNumber: 3,
        title: 'Autonomous Systems & Distributed Intelligence',
        period: 'Future Vision 2027',
        role: 'AI Engineer & Builder',
        organization: 'Future Horizons',
        synopsis: 'Designing next-generation autonomous AI agent workflows capable of multi-step task execution, robust tool integration, and distributed cloud execution with human-in-the-loop safeguards.',
        technicalMilestones: [
          'Building agent orchestration systems with persistent memory and reflection loops.',
          'Deploying distributed microservice workers running on Kubernetes and cloud serverless fabrics.',
          'Continuing to bridge cutting-edge artificial intelligence with robust production software engineering.'
        ],
        techStack: ['Agentic AI', 'Kubernetes', 'Distributed Systems', 'Applied ML', 'Future Tech']
      }
    ]
  }
];

export const WORK_EXPERIENCE: WorkExperience[] = [
  {
    id: 'propseekr',
    company: 'PropSeekr',
    role: 'Backend Engineer Intern (Core Team)',
    period: 'June 2026 – Present',
    location: 'Bengaluru, India',
    type: 'Core Team Internship',
    badge: 'CORE BACKEND',
    summary: 'Driving backend architecture, scalable APIs, and AWS cloud infrastructure for PropSeekr’s high-traffic commercial real estate matching platform.',
    responsibilities: [
      'Architected and implemented core backend RESTful APIs powering the PropSeekr platform.',
      'Designed the high-speed matching engine connecting property inventory with broker requisitions.',
      'Managed cloud infrastructure on AWS (ECS, RDS PostgreSQL, S3) ensuring 99.9% service availability.',
      'Automated CI/CD release workflows with GitHub Actions, slashing deployment turnaround by 80%.',
      'Took end-to-end engineering ownership of features from technical RFC through production deployment.'
    ],
    techStack: ['AWS (ECS, RDS, S3)', 'Node.js', 'Express', 'PostgreSQL', 'Redis', 'Docker', 'GitHub Actions', 'REST APIs'],
    stats: [
      { label: 'Deployment Overhead', value: '-80%' },
      { label: 'API Uptime Target', value: '99.9%' },
      { label: 'Architecture', value: 'AWS Microservices' }
    ]
  },
  {
    id: 'rvu-coordinator',
    company: 'RV University',
    role: 'Student Placement Coordinator (2027 Batch)',
    period: 'March 2026 – Present',
    location: 'Bengaluru, India',
    type: 'Academic Leadership',
    badge: 'LEADERSHIP',
    summary: 'Selected to represent and lead placement operations for the 2027 batch, liaising between recruiters, faculty, and hundreds of candidate students.',
    responsibilities: [
      'Coordinate and execute placement and internship drives in partnership with corporate talent acquisition teams.',
      'Manage student communications, preparation workshops, and recruiter interview logistics.',
      'Organize technical mock interviews and resume verification sessions for data science peers.'
    ],
    techStack: ['Campus Recruitment', 'Corporate Relations', 'Team Coordination', 'Student Mentorship'],
    stats: [
      { label: 'Batch Managed', value: '2027' },
      { label: 'Focus', value: 'Tech Placements' }
    ]
  },
  {
    id: 'thrivetogether',
    company: 'ThriveTogether',
    role: 'AI-Web Development Intern',
    period: 'February 2025 – May 2025',
    location: 'Bengaluru, India',
    type: 'Startup Internship',
    badge: 'AI WEB SYSTEMS',
    summary: 'Engineered AI-integrated features, conversational chatbot workflows, and responsive web components for an emerging tech startup.',
    responsibilities: [
      'Built and deployed interactive AI chatbot features and user onboarding funnels.',
      'Developed server-side API endpoints in Node.js and Express to handle conversational payloads.',
      'Crafted mobile-responsive React UI components with smooth animations and accessibility standards.'
    ],
    techStack: ['React', 'Node.js', 'Express', 'Chatbot APIs', 'Tailwind CSS', 'REST APIs'],
    stats: [
      { label: 'Focus', value: 'AI Chatbots' },
      { label: 'Stack', value: 'React + Node' }
    ]
  },
  {
    id: 'dhee-center',
    company: 'Dhee Center for AI and Data Science',
    role: 'AI & Cybersecurity Intern',
    period: 'June 2024 – July 2024',
    location: 'Bengaluru, India',
    type: 'Research Internship',
    badge: 'AI & ML RESEARCH',
    summary: 'Developed machine learning models to detect cyber threats, network intrusions, and anomalous traffic patterns on enterprise datasets.',
    responsibilities: [
      'Preprocessed and engineered features from complex network packet capture and flow datasets.',
      'Trained and evaluated machine learning classifiers (Random Forest, XGBoost) in Python.',
      'Formulated anomaly detection heuristics to filter out false positive security alerts.'
    ],
    techStack: ['Python', 'Scikit-learn', 'NumPy', 'Pandas', 'Cybersecurity Datasets'],
    stats: [
      { label: 'Domain', value: 'Intrusion Detection' },
      { label: 'Tooling', value: 'Python / ML' }
    ]
  }
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'ai-ml',
    title: 'AI & Machine Learning',
    iconName: 'Cpu',
    description: 'Applied deep learning, language models, and intelligent retrieval systems',
    skills: [
      { name: 'Python', highlighted: true, tag: 'Primary' },
      { name: 'PyTorch', highlighted: true, tag: 'Core' },
      { name: 'TensorFlow', highlighted: false },
      { name: 'Scikit-learn', highlighted: true },
      { name: 'ClinicalBERT / Transformers', highlighted: true, tag: 'NLP' },
      { name: 'RAG & Vector Search', highlighted: true, tag: 'GenAI' },
      { name: 'LangChain & LlamaIndex', highlighted: true },
      { name: 'Computer Vision (OpenCV)', highlighted: false },
      { name: 'Qdrant / Pinecone', highlighted: true },
      { name: 'Pandas & NumPy', highlighted: true }
    ]
  },
  {
    id: 'backend-systems',
    title: 'Backend & Distributed Systems',
    iconName: 'Server',
    description: 'High-throughput APIs, caching, and resilient database architectures',
    skills: [
      { name: 'Node.js', highlighted: true, tag: 'Production' },
      { name: 'Express', highlighted: true },
      { name: 'FastAPI', highlighted: true, tag: 'AI Backends' },
      { name: 'PostgreSQL', highlighted: true, tag: 'Relational & RLS' },
      { name: 'Redis', highlighted: true, tag: 'In-Memory Cache & Locks' },
      { name: 'MongoDB', highlighted: false },
      { name: 'Supabase', highlighted: true },
      { name: 'RESTful API Design', highlighted: true },
      { name: 'Payment State Machines', highlighted: true, tag: 'Fintech' }
    ]
  },
  {
    id: 'cloud-devops',
    title: 'Cloud & DevOps Infrastructure',
    iconName: 'Cloud',
    description: 'Automated deployment pipelines and scalable AWS infrastructure',
    skills: [
      { name: 'AWS (ECS, RDS, S3, EC2)', highlighted: true, tag: 'Core Cloud' },
      { name: 'Docker & Docker Compose', highlighted: true },
      { name: 'GitHub Actions (CI/CD)', highlighted: true, tag: '-80% Effort' },
      { name: 'Google Cloud Platform (GCP)', highlighted: false },
      { name: 'Linux System Administration', highlighted: true },
      { name: 'Git & Version Control', highlighted: true }
    ]
  },
  {
    id: 'languages-core',
    title: 'Languages & Core Computer Science',
    iconName: 'Terminal',
    description: 'Fundamental algorithmic thinking and typed programming languages',
    skills: [
      { name: 'Python', highlighted: true },
      { name: 'TypeScript', highlighted: true },
      { name: 'JavaScript (ES6+)', highlighted: true },
      { name: 'SQL', highlighted: true },
      { name: 'Java', highlighted: false },
      { name: 'C / C++', highlighted: false },
      { name: 'Data Structures & Algorithms', highlighted: true },
      { name: 'System Design', highlighted: true }
    ]
  },
  {
    id: 'frontend-creative',
    title: 'Frontend & Interactive UI',
    iconName: 'Layers',
    description: 'Modern component architectures, streaming interfaces, and responsive experiences',
    skills: [
      { name: 'React 18', highlighted: true },
      { name: 'TypeScript', highlighted: true },
      { name: 'Tailwind CSS', highlighted: true },
      { name: 'Vite', highlighted: true },
      { name: 'Framer Motion', highlighted: true },
      { name: 'Responsive Web Design', highlighted: true },
      { name: 'PWA Development', highlighted: false }
    ]
  }
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'placement-lead',
    title: 'Appointed Student Placement Coordinator (Batch 2027)',
    organization: 'RV University, Bengaluru',
    date: 'March 2026',
    description: 'Entrusted with leading placement relations, industry outreach, and mock interview preparations for hundreds of graduating peers.',
    badge: 'LEADERSHIP',
    category: 'Leadership'
  },
  {
    id: 'cicd-optimization',
    title: '80% Deployment Overhead Reduction at PropSeekr',
    organization: 'PropSeekr Core Engineering',
    date: '2026',
    description: 'Designed and implemented full-pipeline GitHub Actions CI/CD workflows for AWS ECS, transforming manual deployment into automated zero-downtime rolling updates.',
    badge: 'CLOUD IMPACT',
    category: 'Certification'
  },
  {
    id: 'clinicalbert-research',
    title: 'ClinicalBERT Research on Medical ICD Classification',
    organization: 'Data Science Research Cohort',
    date: '2025',
    description: 'Fine-tuned domain-specific transformers on complex EHR summaries, addressing severe multi-label imbalance with asymmetric focal loss.',
    badge: 'AI RESEARCH',
    category: 'Academic'
  },
  {
    id: 'fintech-saas-architecture',
    title: 'Full-Stack Fintech & Multi-Tenant SaaS Architecture',
    organization: 'Production Systems Engineering',
    date: '2026',
    description: 'Built an idempotent UPI & card payment gateway with deterministic state machines alongside an enterprise multi-tenant SaaS platform with Row-Level Security.',
    badge: 'FINTECH & SAAS',
    category: 'Certification'
  },
  {
    id: 'ganit-mitra-impact',
    title: 'Offline Marathi Voice-AI for Rural Education',
    organization: 'Community STEM Initiative',
    date: '2025',
    description: 'Architected Ganit-Mitra to provide 100% offline, voice-interactive mathematics drills for rural students in Maharashtra on budget devices.',
    badge: 'SOCIAL IMPACT',
    category: 'Hackathon'
  }
];
