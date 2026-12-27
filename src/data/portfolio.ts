export type ProjectCategory =
  | "All"
  | "AI & Agents"
  | "Research & ML"
  | "Full-Stack";

export interface ProjectScreenshot {
  src: string;
  alt: string;
  label?: string;
  caption?: string;
}

export interface PipelineStep {
  label: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, "All">;
  period: string;
  context: string;
  role: string;
  statusLabel?: string;
  summary: string;
  highlightMetrics: string[];
  stack: string[];
  links: {
    live?: string;
    github?: string;
    writeup?: string;
  };
  problem: string;
  solution: string[];
  engineeringHighlights: { title: string; detail: string }[];
  pipeline?: PipelineStep[];
  /**
   * Drop images inside /public/images/ and list them here:
   * e.g. { src: "/images/make-my-quiz-1.png", alt: "Quiz generator upload UI" }
   */
  screenshots: ProjectScreenshot[];
  diagramType?: "quiz-pipeline" | "nmt-arch" | "kmb-eval" | "research-agent";
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  projectTitle: string;
  period: string;
  location: string;
  highlights: string[];
  metrics: string[];
  stack: string[];
}

export interface ServiceItem {
  index: string;
  title: string;
  description: string;
  deliverables: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface BlogPost {
  title: string;
  topicTag: string;
  summary: string;
  keyTakeaways: string[];
  status: string;
  /** Add your published URL (Medium / Substack / Hashnode / etc.) once live */
  url: string | null;
  readTime?: string;
  paperRef: string;
}

export const PROFILE = {
  name: "Rajeev Kandpal",
  shortName: "Rajeev",
  title: "AI Engineer & Independent Builder",
  headlineStart: "Building reliable",
  headlineItalic: "agentic AI",
  headlineEnd: "from research to production.",
  bio: "I build production multi-agent systems, train and evaluate ML/NLP models, and ship full-stack AI applications. Previously trained classifiers, built RAG systems, and automated ~60% of L1 enterprise helpdesk workflows at EZAIX Inc. — now solo-building Achal AI to help teams debug and regression-test agents.",
  email: "rajeevk3130@gmail.com",
  location: "India · Remote worldwide",
  educationShort: "B.Tech, IIT Jammu '25",
  status: "Open to select freelance & full-time roles",
  currently: "Solo-building Achal AI",
  focusAreas: "Agentic AI · ML Model Training · LLM Evals · Full-Stack",
  resumePath: "/Rajeev_Kandpal_Resume.pdf",
  socials: {
    github: "https://github.com/raja904",
    linkedin: "https://www.linkedin.com/in/rajeevkandpal/",
    twitter: "https://x.com/kandpalrajeev1",
  },
} as const;

export const CURRENT_STARTUP = {
  eyebrow: "Current Startup · Solo Founder",
  name: "Achal AI",
  tagline: "AI Agent Debugging & Human-in-the-Loop Regression Testing",
  websiteUrl: "https://tryachal.com",
  engineUrl: "https://engine.tryachal.com",
  duration: "Focused build · Last 3 months",
  summary:
    "AI agents fail in subtle, multi-step ways that raw observability exports make painful to trace. I'm building Achal AI to let engineering teams upload execution traces, inspect timelines with full context, verify flagged failures with real evidence, and turn confirmed bugs into editable regression tests.",
  problemBullets: [
    "Reading raw trace exports from agent frameworks obscures where reasoning or tool calling actually drifted.",
    "Confirmed failures rarely become structured tests — so the same regressions return after prompt or model updates.",
    "Engineers distrust blind auto-judges; they need linked evidence to verify real bugs versus noise.",
  ],
  capabilities: [
    {
      title: "Multi-Format Trace Import",
      detail:
        "Normalizes execution traces from LangSmith, Langfuse, and LangGraph workflows (plus built-in demo traces) into one unified view.",
    },
    {
      title: "Interactive Trace Inspector",
      detail:
        "Searchable Trace Library and split-pane inspector with a collapsible timeline and structured Input / Output / Meta views.",
    },
    {
      title: "Human-in-the-Loop Failure Review",
      detail:
        "Server-side analysis flags candidate issues with linked evidence. Engineers explicitly Confirm or Dismiss each finding and jump straight to the step.",
    },
    {
      title: "Regression Test Builder",
      detail:
        "Converts confirmed failures into editable regression test drafts tied back to their original trace context inside a dedicated workspace.",
    },
    {
      title: "Auth, Isolation & Privacy",
      detail:
        "Firebase Auth (Google + verified email/password), per-user isolated IndexedDB storage, Cloud Firestore, and transparent data-handling controls.",
    },
  ],
  stack: [
    "React",
    "TypeScript",
    "Vite",
    "Tailwind CSS",
    "IndexedDB (Dexie)",
    "Firebase Auth",
    "Cloud Firestore",
    "Vercel Serverless API",
  ],
  screenshots: [
    {
      src: "/images/achal-trace-inspector.png",
      label: "Trace Inspector",
      alt: "Achal AI Trace Inspector showing a LangGraph execution timeline alongside human-in-the-loop failure review findings",
      caption:
        "Split-pane Trace Inspector showing a real LangGraph trace, detected HTTP 404 & repeated tool call findings, and human review actions.",
    },
    {
      src: "/images/achal-regression-test.png",
      label: "Regression Tests",
      alt: "Achal AI Regression Tests workspace listing saved test assertions generated from human-confirmed failures",
      caption:
        "Confirmed failures automatically converted into editable regression test assertions linked back to their original execution traces.",
    },
  ] as ProjectScreenshot[],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "make-my-quiz",
    title: "Make My Quiz",
    subtitle: "AI-Powered PDF-to-Quiz Platform",
    category: "Full-Stack",
    period: "Production Build",
    context: "End-to-End AI SaaS",
    role: "Full-Stack & AI Engineer (Product, Backend, Frontend, Deployment)",
    statusLabel: "GitHub · Product Overview",
    summary:
      "Turns textbooks, lecture slides, and scanned handouts into validated, interactive multiple-choice quizzes with instant grading, explanations, and saved quiz history.",
    highlightMetrics: [
      "Native & scanned PDFs",
      "Instant grading & review",
      "Saved quiz history",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "FastAPI",
      "LLM Integration",
      "OCR Support",
      "Supabase",
      "PostgreSQL",
      "Docker",
    ],
    links: {
      github: "https://github.com/Raja904/quiz-generator",
    },
    problem:
      "Students, tutors, and training teams spend hours manually converting dense PDFs and scanned notes into practice questions. Most simple AI tools struggle with non-study boilerplate, scanned pages, inconsistent formatting, or missing context.",
    solution: [
      "Built a clean web platform where users sign in with Google, upload PDFs, pick custom page ranges and question counts, and generate interactive quizzes in seconds.",
      "Supports both digital and scanned PDFs while keeping uploaded files out of persistent disk storage and filtering out irrelevant front/back matter before generation.",
      "Delivers difficulty-tagged questions, shuffled options, instant scoring with color-coded answer review, explanations, one-click export, and a personal history dashboard for retakes.",
      "Engineered for dependable, cost-efficient cloud deployment with multi-user data isolation and automated test coverage.",
    ],
    engineeringHighlights: [
      {
        title: "Reliable document handling",
        detail:
          "Gracefully processes both native-text and scanned PDFs while focusing generation strictly on meaningful educational content.",
      },
      {
        title: "Quality-first question output",
        detail:
          "Produces clean, standalone multiple-choice questions with explanations and transparent feedback when a document lacks enough testable material.",
      },
      {
        title: "Cost-efficient cloud readiness",
        detail:
          "Architected to run reliably on modest cloud infrastructure with containerized deployments and clean multi-user isolation.",
      },
      {
        title: "Reusable SaaS blueprint",
        detail:
          "Adaptable to EdTech study apps, tutor assessment builders, or internal onboarding and compliance knowledge checks.",
      },
    ],
    pipeline: [
      { label: "Upload PDF", detail: "Select page range & question count" },
      { label: "Prepare Content", detail: "Text/OCR extraction & cleanup" },
      { label: "Generate Quiz", detail: "Difficulty-tagged MCQs & answers" },
      { label: "Validate Output", detail: "Quality checks & clean formatting" },
      { label: "Practice & Score", detail: "Interactive UI with explanations" },
      { label: "Save & Reuse", detail: "Dashboard history & one-click copy" },
    ],
    screenshots: [],
    diagramType: "quiz-pipeline",
  },
  {
    id: "research-agent",
    title: "Technical Research Agent",
    subtitle: "LangGraph Web, GitHub & Reliability Investigation Platform",
    category: "AI & Agents",
    period: "Open Source",
    context: "Agentic AI · FastAPI",
    role: "AI Engineer & Backend Architect",
    statusLabel: "Open Source · GitHub",
    summary:
      "A production-ready FastAPI + LangGraph platform combining a 3-node autonomous technical research agent (web search, scraping, GitHub inspection, live SSE UI) with a stateful chatbot and a ContextVar failure-injection harness for trace testing.",
    highlightMetrics: [
      "3-node LangGraph",
      "4 async tools",
      "Failure injection harness",
    ],
    stack: [
      "Python 3.13",
      "FastAPI",
      "LangGraph",
      "LangChain",
      "OpenRouter / OpenAI",
      "Serper + DDG",
      "GitHub REST API",
      "Langfuse",
      "Prometheus · Grafana",
      "PostgreSQL + pgvector",
      "mem0ai",
      "Docker",
    ],
    links: {
      github: "https://github.com/Raja904/research-agent",
    },
    problem:
      "Deep engineering research requires jumping across search results, documentation, and live source code inside GitHub repos — while production agent teams also lack deterministic ways to reproduce timeouts, rate limits, and tool failures for trace debugging.",
    solution: [
      "Built a 3-node conditional LangGraph StateGraph (entry_node JSON router → create_react_agent with 4 tools → generate_report) returning concise direct answers or structured cited reports over REST and real-time SSE streams.",
      "Implemented 4 concurrent async research tools: web_search (Serper + DuckDuckGo fallback), list-wise fetch_webpage HTML scraper (stdlib HTMLParser), github_repo metadata/tree inspector, and github_file reader with branch fallback (main → master → default).",
      "Added a companion 2-node stateful chatbot (LangGraphAgent) with PostgreSQL checkpointing (AsyncPostgresSaver), mem0ai + pgvector semantic memory, Valkey caching, JWT auth, and ask_human HITL interrupts.",
      "Shipped a live SSE streaming UI (node transitions, active tool badges, syntax-highlighted Markdown reports, clickable source pills) alongside Langfuse tracing, Prometheus metrics, Grafana dashboards, and Docker Compose orchestration.",
    ],
    engineeringHighlights: [
      {
        title: "ContextVar-scoped failure injection",
        detail:
          "Built a FailureInjector exposed via POST /api/v1/research/experiment to deterministically simulate 504 timeouts, 429 rate limits, 4xx/5xx HTTP errors, and corrupted responses for trace inspection and regression testing.",
      },
      {
        title: "Multi-provider LLM resilience",
        detail:
          "ResearchLLMService supports OpenRouter, Mistral, and OpenAI with tenacity exponential-backoff retries, automatic model fallback chains against rate limits, and reasoning-token extraction.",
      },
      {
        title: "Concurrent tool & fallback design",
        detail:
          "web_search executes up to 3 queries in parallel with Serper-to-DDGS fallback; fetch_webpage scrapes URLs concurrently with Content-Type checks and boilerplate stripping; github_file resolves flexible blob/branch paths.",
      },
      {
        title: "Full observability & production guardrails",
        detail:
          "Wired Langfuse CallbackHandler tracing, custom Prometheus counters/histograms into Grafana + cAdvisor, slowapi rate limiting, structlog with correlation IDs, and Alembic migrations.",
      },
    ],
    pipeline: [
      { label: "entry_node", detail: "Strict JSON router (simple vs research)" },
      { label: "web_search", detail: "3 concurrent queries · Serper → DDGS" },
      { label: "fetch_webpage", detail: "Concurrent httpx + HTMLParser strip" },
      { label: "GitHub Tools", detail: "github_repo & github_file reader" },
      { label: "generate_report", detail: "Cited Markdown report or direct answer" },
      { label: "SSE & Langfuse", detail: "Live node stream, metrics & tracing" },
    ],
    screenshots: [],
    diagramType: "research-agent",
  },
  {
    id: "kmb-metacognition",
    title: "KMB — Kandpal Metacognition Benchmark",
    subtitle: "Google DeepMind Kaggle Competition Write-up",
    category: "Research & ML",
    period: "Mar – Apr 2026",
    context: "Google DeepMind · Kaggle",
    role: "Benchmark & Evaluation Designer",
    statusLabel: "Published Write-up",
    summary:
      "A 100-point benchmark and 235-sample synthetic dataset evaluating LLM uncertainty calibration, self-correction, and abstention across nine frontier models.",
    highlightMetrics: [
      "235-sample dataset",
      "100-pt eval framework",
      "9 frontier models",
    ],
    stack: [
      "Dataset Design",
      "ECE & Brier Score",
      "BGE Embeddings",
      "LLM-as-a-Judge",
      "Statistical Evaluation",
    ],
    links: {
      writeup:
        "https://www.kaggle.com/competitions/kaggle-measuring-agi/writeups/kmb-the-kandpal-metacognition-benchmark",
    },
    problem:
      "Standard accuracy benchmarks miss whether a model actually knows what it knows — rewarding confident guesses while failing to measure calibration, honest abstention, or self-correction.",
    solution: [
      "Constructed a 235-sample synthetic dataset specifically probing LLM uncertainty, self-correction, and knowledge boundaries.",
      "Designed a 100-point scoring framework combining ECE, Brier score, confabulation penalties, and correction rate.",
      "Blended deterministic rule-based scoring with BGE embeddings and LLM-as-a-Judge to evaluate free-text reasoning reliably.",
      "Benchmarked nine frontier models and mapped systematic calibration and failure patterns.",
    ],
    engineeringHighlights: [
      {
        title: "Hybrid scoring pipeline",
        detail:
          "Balanced objective calibration math (ECE, Brier score) with semantic free-text grading via BGE embeddings and LLM-as-a-Judge.",
      },
      {
        title: "Actionable failure taxonomy",
        detail:
          "Exposed distinct knowledge-boundary and confabulation profiles across nine frontier models beyond raw pass/fail accuracy.",
      },
    ],
    screenshots: [],
    diagramType: "kmb-eval",
  },
  {
    id: "nmt-transformers",
    title: "Neural Machine Translation",
    subtitle: "Seq2Seq & Transformer Architectures From Scratch",
    category: "Research & ML",
    period: "2026",
    context: "IIT Delhi · MISN Lab",
    role: "ML Research Engineer",
    statusLabel: "Open Source · GitHub",
    summary:
      "Implemented BiLSTM Seq2Seq with Bahdanau attention on 200K parallel sentence pairs alongside BERT-style (110M) and GPT-style (124M) Transformers built from scratch in PyTorch.",
    highlightMetrics: [
      "200K sentence pairs",
      "-24% degeneration",
      "+0.59 BLEU gain",
    ],
    stack: ["PyTorch", "SentencePiece", "Weights & Biases", "Seq2Seq", "Transformers"],
    links: {
      github: "https://github.com/Raja904/indic-lm-translation",
    },
    problem:
      "Understanding sequence modeling and decoding bottlenecks deeply requires building core architectures from first principles and systematically measuring generation behavior.",
    solution: [
      "Trained a BiLSTM Seq2Seq model with Bahdanau attention on 200K parallel sentence pairs using SentencePiece tokenization and Weights & Biases tracking.",
      "Achieved BLEU 7.97 and CHRF 32.41 after 16 epochs on the baseline Seq2Seq setup.",
      "Implemented BERT-style (110M parameter) and GPT-style (124M parameter) Transformer architectures from scratch in PyTorch.",
      "Applied beam search with repetition blocking, reducing greedy-decoding degeneration cases by 24% and improving BLEU by 0.59.",
    ],
    engineeringHighlights: [
      {
        title: "From-scratch Transformer parity",
        detail:
          "Wrote encoder-only (110M) and decoder-only (124M) Transformer blocks, attention mechanisms, and training loops without high-level wrappers.",
      },
      {
        title: "Decoding quality analysis",
        detail:
          "Targeted greedy-decoding loops with repetition-blocked beam search — cutting degeneration by 24% with a measurable +0.59 BLEU boost.",
      },
    ],
    screenshots: [],
    diagramType: "nmt-arch",
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "ezaix",
    company: "EZAIX Inc.",
    role: "AI Engineer",
    projectTitle: "AIX: Enterprise Agentic AI Platform",
    period: "Jul 2025 – Apr 2026",
    location: "Remote · Florida, USA",
    metrics: [
      "~60% L1 workload automated",
      "30K → 700 tokens context",
      "91% classifier accuracy",
    ],
    highlights: [
      "Created the agentic harness and orchestration layer for a production multi-agent enterprise helpdesk platform, coordinating domain agents, tool calling, RAG, and enterprise APIs — automating approximately 60% of L1 helpdesk workload.",
      "Designed and executed RAG and end-to-end agentic evaluations, tracing tool/workflow behavior and analyzing failure modes with LangSmith and evaluation datasets.",
      "Built and deployed a chat-context classifier using BGE embeddings and SVM (91% accuracy); curated and manually labeled production data, evaluated offline, and supported a controlled rollout.",
      "Developed a semantic retrieval and ranking pipeline that compressed LLM context from ~30,000 to 700 tokens, cutting irrelevant context and improving inference efficiency.",
      "Built platform analytics tracking token costs, cost per query, ROI, and ticket deflection; contributed to FrontierFirm IQ AI-readiness scoring and Agent-7 executive summaries, PDF reports, and audio briefings.",
    ],
    stack: [
      "Python",
      "LangGraph",
      "LangChain",
      "OpenAI API",
      "Pinecone",
      "MongoDB",
      "Microsoft Graph API",
      "Azure",
      "ServiceNow",
      "Docker",
      "BGE",
      "SVM",
      "LangSmith",
    ],
  },
  {
    id: "clearquote",
    company: "ClearQuote Technologies",
    role: "AI/ML Intern",
    projectTitle: "Natural Language to SQL/NoSQL Data Access System",
    period: "Jan – Apr 2025",
    location: "Remote · Cardiff, UK",
    metrics: ["79% retrieval accuracy", "75% query-gen accuracy"],
    highlights: [
      "Built a RAG pipeline enabling natural-language access to structured data, achieving 79% table/collection retrieval accuracy and 75% query-generation accuracy.",
      "Identified data representation and schema design as core bottlenecks; validated improvements through migration toward a relational MySQL schema and preprocessing/transformation workflows.",
    ],
    stack: ["Python", "OpenAI API", "RAG", "Chroma", "MySQL", "MongoDB"],
  },
  {
    id: "aviz",
    company: "Aviz Networks",
    role: "Member of Technical Staff Intern",
    projectTitle: "Multi-Source Knowledge Integration via ReAct Prompting",
    period: "Jun – Aug 2024",
    location: "Onsite · Hyderabad, India",
    metrics: ["RAG + SQL + Neo4j POCs", "Real router/switch configs"],
    highlights: [
      "Built POCs combining vector-database RAG, SQL-integrated retrieval, and a Neo4j graph database for network operations; evaluated retrieval on real switch/router configurations.",
      "Tested and evaluated the existing end-to-end product and RAG pipeline, comparing outputs and retrieval accuracy across vector-search and Neo4j-based approaches.",
    ],
    stack: ["ReAct", "RAG", "SQL", "Neo4j", "Evaluation"],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    index: "01",
    title: "Agentic AI & RAG Systems",
    description:
      "Production multi-agent workflows, tool-calling orchestration, and high-precision semantic retrieval built to reduce token waste and handle real edge cases.",
    deliverables: [
      "LangGraph / LangChain orchestration",
      "Hybrid vector, SQL & graph RAG",
      "Context compression & ranking",
    ],
  },
  {
    index: "02",
    title: "ML Model Training & LLM Evaluation",
    description:
      "End-to-end model training, custom classifiers, offline error analysis, and structured LLM eval harnesses so models and agents improve measurably.",
    deliverables: [
      "PyTorch & scikit-learn model training",
      "Eval datasets, calibration & LLM-as-a-Judge",
      "LangSmith / Langfuse trace regression tests",
    ],
  },
  {
    index: "03",
    title: "Full-Stack AI Software",
    description:
      "End-to-end production software — from clean Next.js/React interfaces to secure FastAPI backends, PostgreSQL auth, and reliable cloud deployments.",
    deliverables: [
      "Next.js, TypeScript & FastAPI apps",
      "Document / OCR processing pipelines",
      "Docker, Auth, RLS & CI/CD setup",
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "ML Model Training & NLP",
    items: [
      "PyTorch",
      "From-Scratch Training",
      "Seq2Seq & Transformers",
      "Supervised Learning",
      "scikit-learn",
      "Feature Engineering",
      "SVM & Classifiers",
      "BGE Embeddings",
      "Weights & Biases",
      "Error Analysis",
    ],
  },
  {
    category: "Generative AI & Agents",
    items: [
      "LangGraph",
      "LangChain",
      "Agentic Harnesses",
      "Multi-Agent Orchestration",
      "RAG",
      "LLM-as-a-Judge",
      "LLM Evaluation",
      "LangSmith",
      "Langfuse",
      "Prompt Engineering",
    ],
  },
  {
    category: "Data, Stats & Storage",
    items: [
      "Python",
      "SQL (Advanced)",
      "Pandas & NumPy",
      "Statistical Evaluation",
      "ECE & Brier Calibration",
      "Dataset Design",
      "PostgreSQL",
      "MySQL & MongoDB",
      "Pinecone / Chroma",
      "Neo4j",
    ],
  },
  {
    category: "Backend, Frontend & Ops",
    items: [
      "FastAPI",
      "Flask",
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Microsoft Azure",
      "Docker",
      "Supabase",
      "Firebase / Vercel",
    ],
  },
];

export const CREDENTIALS = {
  education: {
    degree: "B.Tech in Mechanical Engineering (CS Minor)",
    institute: "Indian Institute of Technology, Jammu",
    period: "2025",
    score: "CGPA 7.48",
  },
  achievements: [
    {
      title: "AIR 2367 — GATE 2025 (Data Science & AI)",
      meta: "National-level competitive examination · 2025",
    },
    {
      title: "INSPIRE Scholarship (DST, Govt. of India)",
      meta: "Awarded to top 1% of students · 2020",
    },
    {
      title: "Governor of Uttarakhand Award",
      meta: "Securing IIT admission without coaching · 2022",
    },
  ],
  certifications: [
    "Generative AI with Large Language Models — AWS & DeepLearning.AI",
    "Advanced Learning Algorithms — Stanford Online (Andrew Ng)",
  ],
};

export const BLOG_POST: BlogPost = {
  topicTag: "Paper Breakdown · Video Generation",
  title: "Generative Image Dynamics — Creating Realistic Motion Video From a Single Image",
  summary:
    "A plain-English technical walkthrough of the Generative Image Dynamics research paper — breaking down how a single still photo can be transformed into realistic, seamlessly looping natural motion videos (like swaying foliage, ripples, and subtle wind dynamics), paired with my own intuition and visual examples.",
  keyTakeaways: [
    "Intuition behind modeling natural oscillatory motion in the frequency domain",
    "How spectral volumes predict plausible motion fields from a single frame",
    "Turning predicted dynamics into seamless, physically grounded looping videos",
  ],
  status: "Published on Medium",
  url: "https://medium.com/@rajeevk3130/generative-image-dynamics-creating-realistic-motion-video-from-a-single-image-686374676478",
  paperRef: "Medium · Paper breakdown & implementation",
};
