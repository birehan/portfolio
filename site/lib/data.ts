export type Experience = {
  company: string;
  role: string;
  location?: string;
  start: string;
  end: string;
  current?: boolean;
  track?: "full-time" | "freelance";
  bullets: string[];
  stack?: string[];
};

export const experience: Experience[] = [
  {
    company: "Tasklet",
    role: "Co-founder and Full-Stack AI Engineer",
    location: "Belfast, Northern Ireland, United Kingdom (Remote)",
    start: "Jan 2026",
    end: "Present",
    current: true,
    track: "full-time",
    bullets: [
      "Co-founded Tasklet. We build production AI systems for small and mid-size teams in legal, hospitality, and operations.",
      "I take projects from the first client call through handover. Delivery has to meet UK GDPR.",
      "I build knowledge assistants over client documents, and automation for guest and operations workflows.",
    ],
  },
  {
    company: "The COOL Company",
    role: "AI/ML Engineer",
    location: "New York, United States (Remote)",
    start: "May 2025",
    end: "Nov 2025",
    track: "full-time",
    stack: ["LightGBM", "Feature Engineering", "Python"],
    bullets: [
      "Built and deployed a LightGBM model that sets DSP floor prices for ad requests, to raise revenue per impression.",
      "Built a revenue forecast from domain data, Google PageSpeed, and past performance.",
      "Built feature pipelines from web scraping through to inputs the model can train on.",
    ],
  },
  {
    company: "Adludio",
    role: "Machine Learning Engineer",
    location: "London, United Kingdom (Remote)",
    start: "May 2024",
    end: "May 2025",
    track: "full-time",
    stack: ["DCN", "LLMs", "Vector Databases"],
    bullets: [
      "Built machine learning systems for Adludio's ad campaigns, for bid optimization and budget pacing.",
      "Built an inventory scoring system with Deep and Cross Networks (DCN) to improve campaign KPIs.",
      "Built automated campaign pacing to balance spend and improve ROI.",
      "Built a creative scoring system that uses past performance and LLMs to pick high-engagement ads.",
    ],
  },
  {
    company: "Eskalate",
    role: "AI Software Engineer",
    location: "Addis Ababa, Ethiopia (On-site)",
    start: "Feb 2023",
    end: "Apr 2024",
    track: "full-time",
    stack: ["C#", "ASP.NET", "Entity Framework", "REST APIs", "React"],
    bullets: [
      "Built the backend for HakimHub, an LLM symptom-triage platform in Ethiopia.",
      "Built REST APIs in ASP.NET and Entity Framework for the React frontend.",
      "Added generative AI for symptom follow-ups and for recommending specialists and hospitals.",
      "Led the project team and shipped the platform on a short timeline.",
    ],
  },
];

export type SkillGroup = {
  title: string;
  primary?: boolean;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "AI / ML Engineering",
    primary: true,
    items: [
      "LLMs (OpenAI, Claude, Gemini)",
      "RAG & Agentic RAG (LangChain)",
      "AI Agents & Function Calling",
      "Fine-tuning (Llama 2, BERT)",
      "Structured outputs (Pydantic / JSON schema)",
      "Eval harnesses · LLM-as-judge · regression tests",
      "Prompt Engineering",
      "LightGBM · PyTorch · scikit-learn",
      "AI-native dev (Cursor, Claude Code)",
    ],
  },
  {
    title: "Backend",
    primary: true,
    items: [
      "Python 3.12",
      "FastAPI",
      "SQLAlchemy 2 (async)",
      "PostgreSQL + pgvector",
      "Alembic migrations",
      "Event-driven systems (Pub/Sub)",
      "REST · OAuth · JWT",
    ],
  },
  {
    title: "Cloud · DevOps",
    primary: true,
    items: [
      "Google Cloud Run",
      "GCP Pub/Sub · Cloud Storage · Secret Manager",
      "AWS Lambda · SageMaker",
      "Docker · Docker Compose",
      "GitHub Actions · Cloud Build CI/CD",
      "OpenTelemetry · Sentry",
    ],
  },
  {
    title: "Frontend / Full-Stack",
    primary: true,
    items: [
      "Next.js 15 (App Router)",
      "React 19",
      "TypeScript 5",
      "Tailwind CSS",
      "Ant Design · Zustand",
    ],
  },
  {
    title: "Automation · Integrations",
    items: [
      "n8n self-hosted workflows",
      "Vapi (voice AI) + Twilio",
      "WhatsApp Business Cloud API",
      "Telegram Bot API",
    ],
  },
];

export type Service = {
  title: string;
  description: string;
  deliverables: string[];
  timeline: string;
};

export const services: Service[] = [
  {
    title: "AI Backend Engineering",
    description:
      "FastAPI and Python backends for AI products: async database access, auth, logs, and a Cloud Run or Docker deploy.",
    deliverables: [
      "FastAPI service with async SQLAlchemy + PostgreSQL",
      "Auth (JWT / OAuth / OTP), RBAC, encryption",
      "Cloud Run / Docker deploy + CI/CD",
      "OpenTelemetry / Sentry / structured logs",
    ],
    timeline: "2-6 weeks",
  },
  {
    title: "RAG · LLM Product Build",
    description:
      "LLM features from the prompt through retrieval with pgvector, routing across model providers, structured outputs, and a check on the answers.",
    deliverables: [
      "pgvector / Pinecone retrieval with proper similarity floors",
      "Multi-provider LLM gateway (OpenAI / Claude / Gemini)",
      "Structured outputs (Pydantic / JSON schema) + retries",
      "Eval harness + human-in-the-loop pattern",
    ],
    timeline: "3-8 weeks",
  },
  {
    title: "Automation · Agents (n8n, voice, chat)",
    description:
      "Self-hosted n8n pipelines, voice agents, and WhatsApp or Messenger bots, connected to the systems you already run.",
    deliverables: [
      "n8n workflows (self-hosted Docker stack)",
      "Vapi + Twilio voice agents",
      "WhatsApp Cloud API / Messenger bot with signed webhooks",
      "Eval framework with regression tests",
    ],
    timeline: "1-4 weeks",
  },
];

export type Achievement = {
  title: string;
  detail?: string;
  year?: string;
  link?: string;
};

export const achievements: Achievement[] = [
  {
    title: "10 Academy Cohort A, Valedictorian (with Distinction)",
    detail:
      "Finished first in a 6-month program in machine learning, generative AI, data engineering, and Web3. Fewer than 4% of applicants completed it.",
    year: "2024",
  },
  {
    title: "2nd Place, A2SV Champions League",
    detail: "500+ students entered. 32 reached the final.",
    year: "2023",
    link: "https://www.linkedin.com/feed/update/urn:li:activity:7131236120503177216/",
  },
  {
    title: "3rd Place, Collegiate Programming Contest (EtCPC)",
    detail: "More than 80 university teams from across Ethiopia. We solved eight problems.",
    year: "2023",
    link: "https://www.linkedin.com/feed/update/urn:li:activity:7112032415274926080/",
  },
  {
    title: "3rd Place, A2SV Internship Finals ($1,250)",
    detail: "Awarded by Eskalate for HakimHub, a health recommendation system.",
    year: "2023",
  },
  {
    title: "Top Problem Solver, A2SV G4 Camp II",
    detail: "Solved every coding challenge in the camp.",
    year: "2023",
  },
  {
    title: "Winner, DevFest 2022 Hackathon",
    detail: "Hosted by Google Developers Group Addis Ababa.",
    year: "2022",
  },
];

export type Education = {
  institution: string;
  degree: string;
  location?: string;
  start: string;
  end: string;
  detail?: string;
};

export const education: Education[] = [
  {
    institution: "Addis Ababa University",
    degree: "BSc in Software Engineering (AI Stream)",
    start: "Oct 2019",
    end: "Jun 2024",
    detail: "OOP, Databases, Software Development, Machine Learning, NLP, Reinforcement Learning.",
  },
  {
    institution: "10 Academy",
    degree: "Data Science · ML · Generative AI · Web3 (Distinction, Valedictorian)",
    location: "Santa Clara, USA (Remote)",
    start: "Dec 2023",
    end: "May 2024",
  },
  {
    institution: "A2SV (Africa to Silicon Valley)",
    degree: "Software Engineering Program (backed by Google)",
    location: "Palo Alto, USA (Remote)",
    start: "Sep 2022",
    end: "Sep 2023",
    detail: "Solved 1,000+ algorithm problems (850+ LeetCode, 200+ Codeforces).",
  },
];

export type Article = {
  title: string;
  excerpt: string;
  date: string;
  url: string;
  tags?: string[];
};

export const articles: Article[] = [
  {
    title: "Contract Advisor RAG: building a high-precision legal expert LLM app",
    excerpt:
      "A contract Q&A system I took to 87% relevance with semantic chunking, hybrid retrieval, and a labelled evaluation set.",
    date: "2024-02-01",
    url: "https://medium.com/@birehanzewdie4/contract-advisor-rag-towards-building-a-high-precision-legal-expert-llm-app-560c4776370c",
    tags: ["RAG", "LLMs", "Evaluation"],
  },
  {
    title: "Fine-tuning Llama 2 for Amharic embeddings and text generation",
    excerpt:
      "Fine-tuned Llama 2 for Amharic embeddings and generation, then used the model in a RAG ad-copy builder.",
    date: "2024-05-01",
    url: "https://medium.com/@birehanzewdie4/llm-finetuning-enabling-quality-embedding-and-text-generation-for-amharic-language-643d55c90d33",
    tags: ["Fine-tuning", "LLMs", "Amharic"],
  },
  {
    title: "Automated storyboard synthesis for digital advertising",
    excerpt:
      "EDA on creative assets, YOLO object detection, and image generation cut storyboard production from about a week to a few hours.",
    date: "2024-02-15",
    url: "https://medium.com/@birehanzewdie4/automated-storyboard-synthesis-for-digital-advertising-78828a34d085",
    tags: ["Computer Vision", "Generative AI", "Ad-Tech"],
  },
  {
    title: "Revolutionizing data analysis with a Redash chatbot add-on",
    excerpt:
      "An add-on that turns a plain-language question into SQL against existing Redash dashboards.",
    date: "2024-01-01",
    url: "https://medium.com/@birehanzewdie4/revolutionizing-data-analysis-with-redash-chatbot-add-on-5f0e63187343",
    tags: ["Agentic RAG", "LLMs", "Analytics"],
  },
];
