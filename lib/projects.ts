export type ProjectStatus = "Completed" | "In Progress"

export type ProjectCategory = "LLMs & Agents" | "Computer Vision" | "ML & Data" | "Products" | "Research"

export const CATEGORIES: ProjectCategory[] = ["LLMs & Agents", "Computer Vision", "ML & Data", "Products", "Research"]

export interface ProjectLink {
  /** Public GitHub repository. Leave out for private or client work. */
  repo?: string
  /** Hosted, publicly reachable demo. */
  demo?: string
  /** Published model weights. */
  model?: string
  /** Shown instead of a code link when there is no public repo. */
  visibility?: "Private repo" | "Client work"
}

export interface FeaturedProject extends ProjectLink {
  slug: string
  title: string
  kicker: string
  summary: string
  highlights: string[]
  tech: string[]
  year: string
  video: string
  poster: string
  /** width / height of the video, so the frame never jumps. */
  aspect: "16/9" | "1/1"
  credit?: string
}

export interface Project extends ProjectLink {
  slug: string
  title: string
  description: string
  year: string
  status: ProjectStatus
  category: ProjectCategory
  tech: string[]
}

export const FEATURED: FeaturedProject[] = [
  {
    slug: "clinical-digital-twin",
    title: "Clinical Digital Twin",
    kicker: "Healthcare AI · decision support",
    summary:
      "A personalized patient simulator trained on 534k+ MIMIC-IV hospital admissions. From the first 24 hours of a stay it estimates mortality, readmission, ICU admission, length of stay and deterioration, and its assistant refuses rather than fabricates.",
    highlights: [
      "Five calibrated risk models with SHAP attribution",
      "A completeness gate that names what is missing before any model runs",
      "Grounded RAG over clinical guidelines, with a verifier that checks its own answers",
    ],
    tech: ["LightGBM", "XGBoost", "SHAP", "FastAPI", "React", "RAG"],
    year: "2024/26",
    video: "/projects/clinical-digital-twin.mp4",
    poster: "/projects/clinical-digital-twin.jpg",
    aspect: "16/9",
    visibility: "Private repo",
  },
  {
    slug: "spoofsentinel",
    title: "SpoofSentinel",
    kicker: "Audio deepfake detection · research",
    summary:
      "A detector for synthetic speech, built to answer an honest question: does it hold up on voices it has never heard? Trained on 25,380 clips and tested on 103,016 it never saw, including unseen synthesis attacks and real In-the-Wild recordings.",
    highlights: [
      "25 training runs across CNN, LCNN, ResNet-18, RawNet and self-supervised front-ends",
      "Reports the generalization gap openly: 0.00% EER on seen attacks, 14.80% on unseen, 45.19% in the wild",
      "Served through a FastAPI demo that scores overlapping 4-second windows, packaged with Docker and covered by 76 tests",
    ],
    tech: ["PyTorch", "ResNet-18", "ASVspoof 2019", "FastAPI", "Docker"],
    year: "2026",
    video: "/projects/spoofsentinel.mp4",
    poster: "/projects/spoofsentinel.jpg",
    aspect: "16/9",
    repo: "https://github.com/igmoiiz/SpoofSentinel",
    demo: "https://spoofsentinel.onrender.com",
    model: "https://huggingface.co/igmoiiz/SpoofSentinel",
  },
  {
    slug: "nexus",
    title: "NEXUS",
    kicker: "Enterprise AI · multi-tenant SaaS",
    summary:
      "A governed action layer for operations. Employees ask questions answered from their own documents, hand off work in a sentence, and every organization runs it through its own task types, approval chains and schedules.",
    highlights: [
      "Permissions enforced inside retrieval, so answers only cite what the user may read",
      "The assistant drafts typed tasks that wait for each organization's own sign-off",
      "Multi-tenant from day one, with every AI action audited and runnable on local models",
      "Single sign-on with OpenID Connect, and two-step sign-in with recovery codes",
    ],
    tech: ["Python", "TypeScript", "Next.js", "Flutter", "RAG", "Multi-tenant"],
    year: "2026",
    video: "/projects/nexus.mp4",
    poster: "/projects/nexus.jpg",
    aspect: "1/1",
    visibility: "Private repo",
  },
  {
    slug: "neural-observatory",
    title: "Neural Observatory",
    kicker: "Developer tools · model interpretability",
    summary:
      "A local-first platform that shows you the shape of an AI model instead of its code. Point it at a repository and it finds the models, traces them, and draws an architecture graph you can follow down to the source line. The first end-to-end version works, and I'm still building.",
    highlights: [
      "Scans repositories by reading source only, without running project code",
      "Traces PyTorch models in separate, approved runs, for code you trust",
      "Labels every part of the graph with its evidence: static, structural, traced, runtime or inferred",
    ],
    tech: ["Python", "PyTorch", "TypeScript", "Next.js"],
    year: "2026",
    video: "/projects/neural-observatory.mp4",
    poster: "/projects/neural-observatory.jpg",
    aspect: "16/9",
    credit: "In progress",
    repo: "https://github.com/igmoiiz/Neural-Observatory",
  },
  {
    slug: "shoppulse",
    title: "ShopPulse",
    kicker: "Distributed systems · Apache Spark",
    summary:
      "Fault-tolerant analysis for a ~9 GB e-commerce click dataset: what sells, where shoppers give up, and which visitors are bots. Benchmarked on the 5.7 GB October file, 42 million events, across three ordinary machines.",
    highlights: [
      "Matched the sequential Python baseline byte for byte in all 20 cluster runs",
      "Kept the same answer in all five runs where a machine was killed mid-job",
      "Reports its limits: over home Wi-Fi, three machines were no faster than one",
    ],
    tech: ["Apache Spark", "PySpark", "Python", "Streamlit"],
    year: "2026",
    video: "/projects/shoppulse.mp4",
    poster: "/projects/shoppulse.jpg",
    aspect: "16/9",
    repo: "https://github.com/igmoiiz/ShopPulse",
  },
  {
    slug: "atlasllm",
    title: "AtlasLLM",
    kicker: "Language models · from scratch",
    summary:
      "A decoder-only Transformer built from the ground up on a single GTX 1070: data, tokenizer, architecture, training, evaluation and inference. Its 48M-parameter model trained for 95,000 steps and survived five power cuts along the way.",
    highlights: [
      "Cut perplexity on unseen text from 225 to 125 by scaling from 13M to 48M parameters",
      "Resumes training from its last checkpoint after an interruption",
      "Honest about its limits: it writes fluently, but its facts are still often wrong",
    ],
    tech: ["PyTorch", "CUDA", "Transformers", "Python"],
    year: "2026",
    video: "/projects/atlasllm.mp4",
    poster: "/projects/atlasllm.jpg",
    aspect: "16/9",
    repo: "https://github.com/igmoiiz/AtlasLLM",
  },
  {
    slug: "vision-guard",
    title: "VisionGuard",
    kicker: "Computer vision · live video",
    summary:
      "A platform that watches live video and tells you what matters. It detects and follows people, vehicles and objects from webcams, USB, RTSP and IP cameras, then checks every movement against your rules.",
    highlights: [
      "Nine event rules, from line crossing and intrusion to loitering and crowding",
      "YOLO11 detection and ByteTrack tracking, designed for ordinary CPUs",
      "A desktop dashboard, plus a FastAPI and WebSocket API",
    ],
    tech: ["YOLO11", "ByteTrack", "OpenCV", "FastAPI", "PySide6"],
    year: "2026",
    video: "/projects/vision-guard.mp4",
    poster: "/projects/vision-guard.jpg",
    aspect: "16/9",
    repo: "https://github.com/igmoiiz/VisionGuard",
  },
  {
    slug: "friday",
    title: "F.R.I.D.A.Y",
    kicker: "Local AI assistant · voice",
    summary:
      "An AI companion that lives on your own PC. Say her name and she talks, searches, codes and looks after your machine, and when memory runs low she pauses, keeps her place, and tells you why.",
    highlights: [
      "Starts speaking in 193 ms on a GTX 1070, with a voice pipeline that runs locally",
      "52 tools, with your approval required before system changes",
      "A resource guard that pauses a task instead of running out of memory",
    ],
    tech: ["FastAPI", "Whisper", "Ollama", "Next.js", "sherpa-onnx"],
    year: "2026",
    video: "/projects/friday.mp4",
    poster: "/projects/friday.jpg",
    aspect: "16/9",
    visibility: "Private repo",
  },
  {
    slug: "al-safeena",
    title: "Al Safeena",
    kicker: "Home services marketplace · Saudi Arabia",
    summary:
      "A home services marketplace covering 18 categories, from AC repair to cleaning and car washes. Customers book verified, quality-ranked pros, approve the price before work starts, and pay from their wallet once the job is done.",
    highlights: [
      "Flutter app for customers and providers, with a Node.js backend and real-time chat",
      "Verified providers, ranked with quality badges",
      "Customers approve the price first, and payment moves only once the job is done",
    ],
    tech: ["Flutter", "Dart", "Node.js", "MongoDB", "Socket.IO"],
    year: "2025/26",
    video: "/projects/al-safeena.mp4",
    poster: "/projects/al-safeena.jpg",
    aspect: "16/9",
    visibility: "Client work",
    credit: "Built for Uxelerate",
  },
]

export const PROJECTS: Project[] = [
  // LLMs & Agents
  {
    slug: "researchmate",
    title: "ResearchMate",
    description:
      "A 3B instruction model fine-tuned with LoRA on PubMedQA and arXiv to answer research questions from scientific literature, evaluated on latency, quality and hallucination.",
    year: "2026",
    status: "Completed",
    category: "LLMs & Agents",
    tech: ["Qwen2.5-3B", "LoRA", "TRL"],
    repo: "https://github.com/igmoiiz/ResearchMate-AI",
  },
  {
    slug: "math-tutor",
    title: "Math Tutor",
    description:
      "Qwen2.5-1.5B-Instruct fine-tuned on GSM8K with QLoRA to solve problems step by step. Trained on a Kaggle T4 in 4-bit and published to Hugging Face.",
    year: "2026",
    status: "Completed",
    category: "LLMs & Agents",
    tech: ["QLoRA", "PEFT", "GSM8K"],
    repo: "https://github.com/igmoiiz/Qwen-Tutor",
  },
  {
    slug: "agentic-security",
    title: "Agentic Security Attack Search",
    description:
      "A model-agnostic attack search for Kaggle's AI Agent Security competition on multi-step tool attacks. It treats the scorer's replay budget as a hard constraint and fills it greedily.",
    year: "2026",
    status: "Completed",
    category: "LLMs & Agents",
    tech: ["Python", "LLM security", "Kaggle"],
    visibility: "Private repo",
  },
  {
    slug: "repomedic",
    title: "RepoMedic",
    description:
      "A local-first debugging system that investigates a repository, forms and tests hypotheses, repairs the root cause, and proves whether the repair works.",
    year: "2026",
    status: "In Progress",
    category: "LLMs & Agents",
    tech: ["Python", "Agents", "pytest"],
    repo: "https://github.com/igmoiiz/RepoMedic",
  },
  {
    slug: "jarvis",
    title: "J.A.R.V.I.S",
    description:
      "A privacy-focused voice assistant with Whisper speech-to-text, Qwen2.5 reasoning, 40+ tool actions and persistent memory.",
    year: "2026",
    status: "In Progress",
    category: "LLMs & Agents",
    tech: ["Whisper", "Ollama", "Qwen2.5"],
    repo: "https://github.com/igmoiiz/Jarvis",
  },
  {
    slug: "echo-projectx",
    title: "Echo-ProjectX",
    description:
      "An offline file-system automation assistant: the engineering foundation for an agent that runs without the cloud.",
    year: "2026",
    status: "In Progress",
    category: "LLMs & Agents",
    tech: ["Python", "Automation"],
    repo: "https://github.com/igmoiiz/Echo-ProjectX",
  },

  // Computer Vision
  {
    slug: "visionsense",
    title: "VisionSense",
    description:
      "A config-driven desktop vision app: detection, segmentation, pose, tracking, line and zone counting, recording, dataset capture and one-call fine-tuning from a single webcam.",
    year: "2026",
    status: "Completed",
    category: "Computer Vision",
    tech: ["YOLO11", "OpenCV", "ByteTrack"],
    repo: "https://github.com/igmoiiz/CVision",
  },
  {
    slug: "visionforge",
    title: "VisionForge",
    description: "Real-time, gesture-controlled AR effects. Hand and pose tracking drive overlays on live camera input.",
    year: "2026",
    status: "Completed",
    category: "Computer Vision",
    tech: ["OpenCV", "Gesture Control", "AR"],
    repo: "https://github.com/igmoiiz/VisionForge",
  },
  {
    slug: "cat-vs-dog",
    title: "Cat vs Dog CNN",
    description:
      "A TensorFlow CNN pipeline with dataset cleaning, augmentation, early stopping, ROC/AUC evaluation and a self-contained Keras export.",
    year: "2026",
    status: "Completed",
    category: "Computer Vision",
    tech: ["TensorFlow", "Keras", "CNN"],
    repo: "https://github.com/igmoiiz/Cat-VS-Dog-Classification",
  },

  // ML & Data
  {
    slug: "smartphone-addiction",
    title: "Smartphone Addiction (Kaggle)",
    description:
      "A reproducible solution for Kaggle's Playground S6E8: a cross-validated LightGBM, XGBoost, CatBoost and HistGB ensemble with fold-safe target encoding and Optuna tuning.",
    year: "2026",
    status: "Completed",
    category: "ML & Data",
    tech: ["LightGBM", "CatBoost", "Optuna"],
    visibility: "Private repo",
  },
  {
    slug: "rbc-anomaly",
    title: "RBC Anomaly Detection",
    description:
      "A diagnostic pipeline that detects red blood cell anomalies with XGBoost (~92%+ validated accuracy) and SHAP, plus LLM-written clinical reports with a rule-based fallback.",
    year: "2024/25",
    status: "Completed",
    category: "ML & Data",
    tech: ["XGBoost", "SHAP", "Ollama"],
    repo: "https://github.com/igmoiiz/Red-Blood-Cell-Anomaly-Detection-Pipeline",
  },
  {
    slug: "diabetes-risk",
    title: "Diabetes Risk Prediction",
    description:
      "An end-to-end pipeline from EDA through tuning and SHAP explanations to a Streamlit app that sorts patients into high, low and pre-diabetes risk with a confidence score.",
    year: "2026",
    status: "Completed",
    category: "ML & Data",
    tech: ["scikit-learn", "SHAP", "Streamlit"],
    repo: "https://github.com/igmoiiz/Diabetes-Risk-Prediction",
  },
  {
    slug: "student-performance-rust",
    title: "Student Performance in Rust",
    description:
      "Grade prediction written entirely in Rust with linfa: logistic regression, a class-weighted random forest and a soft-voting ensemble, with zero Python.",
    year: "2026",
    status: "Completed",
    category: "ML & Data",
    tech: ["Rust", "linfa", "ndarray"],
    repo: "https://github.com/igmoiiz/Student-Performance-Prediction-RUST",
  },

  // Products
  {
    slug: "equilense",
    title: "EquiLense",
    description:
      "A Flutter app that compares two PSX-listed companies from three years of their own statements: on-device extraction, ratios, forecasts and a transparent 100-point verdict.",
    year: "2026",
    status: "Completed",
    category: "Products",
    tech: ["Flutter", "Riverpod", "Supabase"],
    repo: "https://github.com/igmoiiz/EquiLense",
  },
  {
    slug: "aumc-workload",
    title: "AUMC Workload Panel",
    description:
      "Faculty workload and course allocation for Air University's CS department, imported from the planning workbook, with an HOD approval workflow.",
    year: "2026",
    status: "Completed",
    category: "Products",
    tech: ["Next.js", "Prisma", "Supabase"],
    visibility: "Private repo",
  },
  {
    slug: "smart-inventory",
    title: "Smart Inventory & Analytics",
    description:
      "A dashboard that demonstrates advanced PostgreSQL in practice: OLAP cubes, triggers, JSONB, transactions and concurrency control on a live Supabase database.",
    year: "2026",
    status: "Completed",
    category: "Products",
    tech: ["PostgreSQL", "Supabase", "Recharts"],
    repo: "https://github.com/igmoiiz/Smart-Inventory-And-Analytics-Engine",
  },

  // Research
  {
    slug: "neurovulnerability",
    title: "NeuroVulnerability",
    description:
      "Maps neurodegenerative disease genetics onto healthy brain transcriptomics to predict which regions degenerate. Specification and architecture are defined, and the pipeline is being built.",
    year: "2026",
    status: "In Progress",
    category: "Research",
    tech: ["Python", "Genomics", "Neuroscience"],
    visibility: "Private repo",
  },
  {
    slug: "blackholelab",
    title: "BlackHoleLab",
    description:
      "A C++ physics simulator exploring black hole dynamics, particle trajectories, photon paths, gravitational lensing and relativistic effects.",
    year: "2026",
    status: "In Progress",
    category: "Research",
    tech: ["C++", "Simulation"],
    repo: "https://github.com/igmoiiz/BlackHoleLab",
  },
]
