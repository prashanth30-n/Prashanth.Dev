export interface Project {
  id: string;
  title: string;
  subtitle: string;
  status: 'Completed' | 'Under active development' | 'Hackathon Finalist' | 'IARE Hacktoberfest';
  tags: string[];
  description: string;
  bullets: string[];
  githubUrl: string;
  liveUrl?: string;
  screenshots?: string[];
  bannerImage?: string;
  architectureDiagram?: string;
}

export interface StackCategory {
  number: string;
  category: string;
  items: string[];
}

export const PERSONAL_INFO = {
  name: "Prashanth Nakirekanti",
  displayName: "PRASHANTH NAKIREKANTI",
  handle: "@prashanth_n369",
  title: "Philomath · Fullstack Developer",
  email: "prashanthnakerikanti@gmail.com",
  phone: "+91-8919725027",
  location: "Hyderabad, India",
  timezone: "Asia/Kolkata",
  avatarUrl: "https://avatars.githubusercontent.com/u/201189542?v=4",
  resumePath: "/assets/aistudio/Prashanth_updated_resume_4d074c63.pdf",
  resumeDirectAsset: "/assets/aistudio/Prashanth_updated_resume_4d074c63.pdf",
  links: {
    github: "https://github.com/prashanth30-n",
    linkedin: "https://www.linkedin.com/in/nakirekanti-prashanth30/",
    twitter: "https://x.com/prashanth_n369",
    email: "mailto:prashanthnakerikanti@gmail.com",
    leetcode: "https://leetcode.com/u/prashanth30-n/"
  },
  bio: "Philomath & Fullstack developer who mostly writes Go. I love exploring and building things.",
  availability: "Available for full-time roles, contracts, and internships."
};

export const EDUCATION = {
  institution: "Gokaraju Rangaraju Institute of Engineering and Technology",
  shortName: "GRIET, Hyderabad",
  degree: "Bachelor of Technology in Computer Science and Engineering",
  cgpa: "8.79",
  location: "Hyderabad, India"
};

export const ACHIEVEMENTS = [
  {
    title: "IARE Hacktoberfest — 2nd Prize",
    description: "Won second prize in the Hacktoberfest held at IARE, recognized for Lore Agent and verified Agent Skills."
  },
  {
    title: "Data Structures and Algorithms: 400+ Problems",
    description: "Solved 400+ problems on LeetCode using Java."
  },
  {
    title: "Building in Public",
    description: "Regularly documents engineering projects and technical learnings on X."
  }
];

export const STACK_CATEGORIES: StackCategory[] = [
  {
    number: "01",
    category: "Languages",
    items: ["Go", "Python", "Java", "JavaScript", "SQL"]
  },
  {
    number: "02",
    category: "Backend",
    items: ["Node.js", "Express.js", "Echo (Go)", "REST APIs", "JWT Authentication"]
  },
  {
    number: "03",
    category: "AI / Agents",
    items: [
      "AWS Strands SDK",
      "AWS Bedrock",
      "Gemini API",
      "Ollama",
      "LLM Integration",
      "Tool-Using Agents",
      "Multi-Agent Orchestration",
      "Agent Harness Engineering",
      "Prompt Engineering"
    ]
  },
  {
    number: "04",
    category: "Databases",
    items: ["PostgreSQL", "MongoDB", "SQLite"]
  },
  {
    number: "05",
    category: "Cloud & DevOps",
    items: ["AWS S3", "Azure Blob Storage", "Docker", "GitHub Actions", "Render", "Cloudinary", "Git", "Linux", "Postman"]
  },
  {
    number: "06",
    category: "Frontend & Mobile",
    items: ["React.js", "React Native (Expo)", "Flutter"]
  }
];

export const PROJECTS: Project[] = [
  {
    id: "go-agent-harness",
    title: "Go Agent Harness",
    subtitle: "Agentic AI Runtime",
    status: "Completed",
    tags: ["Go 1.25", "Echo", "Gemini API", "REST APIs", "Tool Registry", "Unit Tests"],
    description: "Architected and built a model-independent agent harness from scratch in Go, implementing a bounded execution loop, allowlisted tool registry, tool-round limits, per-tool timeouts, context propagation, and pre-execution input validation.",
    bullets: [
      "Engineered a Gemini REST adapter for generateContent, preserving thoughtSignature metadata across multi-turn tool interactions; implemented HTTP 503 retries, exponential backoff, Retry-After, a 3-minute deadline, and 1 MiB response-size limits.",
      "Exposed POST /chat and GET /health through Echo with request validation, error handling, built-in clock and calculator tools, and Go unit tests."
    ],
    githubUrl: "https://github.com/prashanth30-n/Agent_Harness_In_Go",
    screenshots: [
      "https://raw.githubusercontent.com/prashanth30-n/Agent_Harness_In_Go/main/Screenshot%202026-12-16%20225925.png"
    ],
    bannerImage: "https://raw.githubusercontent.com/prashanth30-n/Agent_Harness_In_Go/main/Screenshot%202026-12-16%20225925.png",
    architectureDiagram: `Client Request (POST /chat · GET /health)
      │
      ▼
[ internal/httpapi — Echo HTTP Handler ]
      │  (Request validation · context propagation · error mapping)
      ▼
[ internal/agent — Bounded Execution Loop ]
      │  (Tool-round limits · total call cap · per-tool timeouts)
      ├──► [ internal/gemini — Gemini REST Adapter ]
      │       (generateContent · thoughtSignature preservation)
      │       (HTTP 503 retries · Retry-After · 3m deadline · 1 MiB cap)
      │
      └──► [ internal/tools — Allowlisted Tool Registry ]
              (Pre-execution input validation · current_time · calculator)`
  },
  {
    id: "agents-architectures",
    title: "Agents and Architectures",
    subtitle: "Multi-Agent Swarms & DAG Workflows",
    status: "Under active development",
    tags: ["Python", "AWS Strands SDK", "AWS Bedrock", "Ollama"],
    description: "Implemented four agent architectures using AWS Strands SDK, including a Swarm of collaborating specialists sharing memory, graph-based DAG workflows with conditional routing, and sequential chains producing structured decision memos.",
    bullets: [
      "Integrated tool use and persistent session management to restore agent context across restarts.",
      "Ran agents on AWS Bedrock and Ollama models with structured debug logging and S3-backed session storage."
    ],
    githubUrl: "https://github.com/prashanth30-n/Agents_and_Architechtures",
    bannerImage: "/src/assets/images/agentic_cloud_engine_1794203333952.jpg",
    architectureDiagram: `User / Session Input
      │
      ▼
[ Strands Agent Orchestrator ]
      │
      ├── Memory Router [ Shared Vector Store · Session State ]
      ├── Swarm Specialist 1 (Data Miner & Tool Execution)
      ├── Swarm Specialist 2 (DAG Conditional Router)
      └── Swarm Specialist 3 (Bedrock Claude 3.5 / Ollama Synthesizer)
      │
      ▼
[ S3-Backed Persistent Session Storage & Structured Decision Memo ]`
  },
  {
    id: "pubo",
    title: "Pubo",
    subtitle: "Build-in-Public Platform",
    status: "Completed",
    tags: ["Go", "React Native (Expo)", "PostgreSQL", "Echo", "Clerk", "Azure Blob Storage", "Docker"],
    description: "Built a cross-platform mobile application using Go and React Native (Expo), enabling creators to compose and cross-post content to Bluesky and LinkedIn; developed a layered backend following the Handler–Service–Repository pattern for clean separation of concerns.",
    bullets: [
      "Engineered a four-stage Echo middleware pipeline covering CORS, token-bucket rate limiting (100 requests/min), UUID request-ID tracing, and context enrichment, reducing production debugging time by approximately 70% through correlated per-request logs.",
      "Integrated Clerk-based JWT authentication with stateless middleware-level token validation and dependency injection across service components, eliminating per-request database round-trips and improving testability.",
      "Designed an Azure Blob Storage media pipeline with structured Go repository abstractions for scalable image storage, retrieval, and delivery across iOS and Android clients.",
      "Organized the backend into 20+ Go packages using an idiomatic cmd/ and internal/ structure; implemented structured JSON logging and SIGTERM-safe graceful shutdown to drain in-flight requests during redeployments."
    ],
    githubUrl: "https://github.com/prashanth30-n/Pubo",
    screenshots: [
      "https://raw.githubusercontent.com/prashanth30-n/Pubo/master/pubo_1.jpeg",
      "https://raw.githubusercontent.com/prashanth30-n/Pubo/master/pubo_2.jpeg",
      "https://raw.githubusercontent.com/prashanth30-n/Pubo/master/pubo_3.jpeg",
      "https://raw.githubusercontent.com/prashanth30-n/Pubo/master/pubo_4.jpeg"
    ],
    architectureDiagram: `Mobile App (React Native / Expo)
      │
      ▼
[ Echo API Gateway ]
      │
      ├── Middleware Pipeline [ CORS · Token-Bucket Limiter (100 req/m) · UUID Tracer · Clerk JWT ]
      │
      ▼
[ Handlers (Controllers) ]
      │
      ▼
[ Services ] ───► Bluesky API / LinkedIn API / Azure Blob Storage
      │
      ▼
[ Repositories ]
      │
      ▼
[ PostgreSQL Primary Database ]`
  },
  {
    id: "skillsocket",
    title: "SkillSocket",
    subtitle: "Skill-Exchange Platform",
    status: "Completed",
    tags: ["Flutter", "Node.js/Express", "MongoDB", "Gemini", "Cloudinary", "Docker", "Render", "GitHub Actions"],
    description: "Shipped a full-stack skill-exchange platform with a 4-member team across 3 sprints, featuring a Tinder-style swipe matching engine and community rooms.",
    bullets: [
      "Designed a modular Express backend with JWT authentication, bcrypt password hashing, role-based middleware, Mongoose schemas, and 9+ REST endpoints; integrated Gemini 1.5 Flash behind a circuit breaker with cached fallbacks to maintain chat availability during upstream outages.",
      "Built a Cloudinary media pipeline with client-side compression, reducing average payload size by approximately 60%; automated CI/CD using GitHub Actions and Docker on Render, reducing release time from approximately 20 minutes to 3 minutes across 25+ deployments.",
      "Built, packaged, and shipped production-ready Android release v1.0.2."
    ],
    githubUrl: "https://github.com/prashanth30-n/SkillSocket",
    screenshots: [
      "https://raw.githubusercontent.com/prashanth30-n/SkillSocket_AAC/main/assets/home.jpg",
      "https://raw.githubusercontent.com/prashanth30-n/SkillSocket_AAC/main/assets/chats.jpg",
      "https://raw.githubusercontent.com/prashanth30-n/SkillSocket_AAC/main/assets/chatbot.jpg",
      "https://raw.githubusercontent.com/prashanth30-n/SkillSocket_AAC/main/assets/studyroom.jpg",
      "https://raw.githubusercontent.com/prashanth30-n/SkillSocket_AAC/main/assets/community.jpg",
      "https://raw.githubusercontent.com/prashanth30-n/SkillSocket_AAC/main/assets/splashscreen.jpg"
    ]
  },
  {
    id: "lore",
    title: "Lore Agent",
    subtitle: "Repository Knowledge to Verified Agent Skills",
    status: "IARE Hacktoberfest",
    tags: ["TypeScript", "Python", "Ollama", "GitHub GraphQL API", "SKILL.md Standard", "AST Analysis"],
    description: "Every mature open-source repository runs on tribal unwritten rules. Lore mines closed PR review comments, extracts enforced engineering rules via open-weight models (Ollama), validates citations, and formats standard SKILL.md specs.",
    bullets: [
      "Mines closed PR reviews, commit ASTs, and issues across 50+ closed pull requests using GitHub GraphQL and REST APIs.",
      "Invented-citation verification guard ensures zero hallucinated rules by checking that every citation URL exists in mined review logs."
    ],
    githubUrl: "https://github.com/prashanth30-n/Lore",
    bannerImage: "/src/assets/images/lore_agent_neural_1794203333869.jpg"
  },
  {
    id: "ratelimiter",
    title: "Non-Blocking Go Rate Limiter",
    subtitle: "Uber-Inspired Atomic Token Bucket Engine",
    status: "Completed",
    tags: ["Go", "sync/atomic", "Concurrency", "Token Bucket", "Low Latency"],
    description: "Uber-inspired non-blocking token bucket concurrency engine using atomic compare-and-swap (sync/atomic) and nano-timestamp accounting, delivering <150ns decision latency with 0 lock contention.",
    bullets: [
      "Eliminated global mutex contention on the critical path through lock-free atomic CAS loops.",
      "Sub-microsecond per-request latency benchmarked at ~120ns/op under high concurrent Goroutine load."
    ],
    githubUrl: "https://github.com/prashanth30-n/ratelimiter"
  },
  {
    id: "url-shortener",
    title: "Distributed URL Shortener",
    subtitle: "High-Throughput Key-Value Redirect Engine",
    status: "Completed",
    tags: ["Go", "Redis", "Docker", "Base62", "REST APIs"],
    description: "High-throughput Base62 key-value redirect engine built with Go and containerized Redis with sub-millisecond lookups.",
    bullets: [
      "Collision-resistant Base62 short-code generation with O(1) in-memory Redis lookups.",
      "Containerized Docker setup with automated health checks and persistent snapshotting."
    ],
    githubUrl: "https://github.com/prashanth30-n/Url-Shorterner"
  }
];
