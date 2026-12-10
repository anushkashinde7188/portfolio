import type { ProjectItem } from "@/types/portfolio";

export const projectsData: ProjectItem[] = [
  {
    slug: "production-grade-rag-chatbot",
    title: "Production-Grade RAG Chatbot",
    category: "Generative AI · Retrieval-Augmented Generation",
    summary:
      "Intelligent PDF document question-answering application using semantic search, vector embeddings and contextual LLM responses.",
    description:
      "An intelligent PDF document question-answering application combining PyPDF ingestion, LangChain orchestration, BAAI/bge-m3 Hugging Face vector embeddings, ChromaDB semantic retrieval, and DeepSeek API responses inside a Streamlit interface.",
    technologies: [
      "Python",
      "LangChain",
      "DeepSeek API",
      "Hugging Face",
      "BAAI/bge-m3",
      "ChromaDB",
      "Streamlit",
      "PyPDF",
    ],
    surface: "lavender",
    size: "large",
    imagePath: "/images/projects/project-rag.svg",
    imageAlt:
      "Architecture diagram for Production-Grade RAG Chatbot showing PyPDF, BAAI/bge-m3 embeddings, ChromaDB, and DeepSeek API",
    githubUrl: null,
    liveUrl: null,
    isPlaceholder: false,
    details: {
      overview:
        "Production-Grade RAG Chatbot enables users to upload PDF documents and ask natural-language questions grounded directly in document content using Retrieval-Augmented Generation.",
      problemStatement:
        "Standard language models cannot reliably query private or lengthy PDF documents without hallucinating beyond the source material.",
      solution:
        "Extract and chunk PDF text with PyPDF and LangChain, generate dense embeddings via Hugging Face (BAAI/bge-m3), index vectors in ChromaDB for semantic search, and synthesize contextual answers through the DeepSeek API inside Streamlit.",
      features: [
        "Automated PDF parsing and text chunking with PyPDF and LangChain",
        "Multilingual dense embeddings powered by Hugging Face BAAI/bge-m3",
        "Persistent ChromaDB vector store for semantic similarity retrieval",
        "Contextual LLM response generation via DeepSeek API in a Streamlit app",
      ],
      architectureSummary:
        "PDF Upload (PyPDF) → Text Chunking (LangChain) → Vector Embeddings (BAAI/bge-m3) → Semantic Search (ChromaDB) → Contextual Response (DeepSeek API) → Streamlit UI.",
      challengesAndLearnings: [
        "Balancing chunk sizes and semantic retrieval top-k thresholds so retrieved passages remain focused and contextually complete.",
        "Integrating Hugging Face embedding models cleanly with ChromaDB and DeepSeek prompting inside an interactive Streamlit workflow.",
      ],
    },
  },
  {
    slug: "ai-multi-agent-research-system",
    title: "AI Multi-Agent Research System",
    category: "Generative AI · Multi-Agent Systems",
    summary:
      "Automated deep web research platform using collaborative AI agents, real-time web search, structured report generation and source citations.",
    description:
      "An automated deep web research platform orchestrated with LangGraph and LangChain, combining collaborative AI agents, real-time Tavily web search, OpenRouter API models, Pydantic schemas, FastAPI + AsyncIO execution, and Streamlit presentation.",
    technologies: [
      "Python",
      "FastAPI",
      "LangGraph",
      "LangChain",
      "Streamlit",
      "OpenRouter API",
      "Tavily API",
      "Pydantic",
      "AsyncIO",
    ],
    surface: "blush",
    size: "medium",
    imagePath: "/images/projects/project-multi-agent.svg",
    imageAlt:
      "Architecture diagram for AI Multi-Agent Research System with LangGraph, Tavily API, FastAPI, and OpenRouter API",
    githubUrl: null,
    liveUrl: null,
    isPlaceholder: false,
    details: {
      overview:
        "AI Multi-Agent Research System automates multi-step web investigation by coordinating specialized AI agents to search live sources, synthesize findings, and produce structured reports with citations.",
      problemStatement:
        "Deep topic research across live web sources is time-consuming when performed manually and prone to shallow summaries when handled by a single-turn prompt.",
      solution:
        "Coordinate collaborative research agents with LangGraph and LangChain, execute real-time web queries through Tavily API, validate structured outputs using Pydantic, and serve asynchronous workflows via FastAPI and AsyncIO.",
      features: [
        "Stateful multi-agent orchestration using LangGraph and LangChain",
        "Real-time web search and source gathering via Tavily API",
        "Structured, citation-backed report generation validated with Pydantic",
        "Asynchronous FastAPI backend paired with OpenRouter API and Streamlit frontend",
      ],
      architectureSummary:
        "Streamlit Client → FastAPI + AsyncIO API → LangGraph Agent Graph (Planner, Researcher via Tavily, Synthesizer via OpenRouter) → Pydantic-Validated Cited Report.",
      challengesAndLearnings: [
        "Designing clean state transitions across collaborative LangGraph nodes while preserving traceable source citations.",
        "Leveraging AsyncIO and Pydantic schemas to keep concurrent agent calls fast, predictable, and well-typed.",
      ],
    },
  },
  {
    slug: "rupeego-digital-wallet-payment-system",
    title: "RupeeGo — Digital Wallet & Payment System",
    category: "Full-Stack & FinTech Backend",
    summary:
      "Simulated FinTech backend featuring JWT authentication, MPIN verification, UPI ID generation, peer-to-peer transfers, wallet top-ups, bill payments and transaction history.",
    description:
      "A simulated FinTech digital wallet and payment backend built with Node.js, Express.js, and MongoDB, implementing JWT authentication, BcryptJS-hashed MPIN verification, UPI ID generation, P2P transfers, wallet top-ups, bill payments, transaction logs, and Swagger/Postman API testing.",
    technologies: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "BcryptJS",
      "Swagger",
      "Postman",
    ],
    surface: "blue",
    size: "wide",
    imagePath: "/images/projects/project-fullstack.svg",
    imageAlt:
      "Architecture diagram for RupeeGo Digital Wallet and Payment System with Node.js, Express.js, MongoDB, JWT, and Swagger",
    githubUrl: null,
    liveUrl: null,
    isPlaceholder: false,
    details: {
      overview:
        "RupeeGo is a simulated FinTech digital wallet and payment system backend engineered for secure account onboarding, authenticated transfers, and clear transaction tracking.",
      problemStatement:
        "Digital payment workflows require strict authentication, PIN verification, atomic balance updates, and well-documented API contracts across every financial operation.",
      solution:
        "Build a modular REST API with Node.js, Express.js, and MongoDB featuring JWT session security, BcryptJS-protected MPIN verification, unique UPI ID generation, peer-to-peer wallet transfers, top-ups, bill payments, and interactive Swagger documentation.",
      features: [
        "User authentication with JWT tokens and BcryptJS-hashed MPIN verification",
        "Automated UPI ID generation and peer-to-peer wallet transfers",
        "Wallet top-ups, bill payments, and persistent transaction history",
        "Interactive API documentation with Swagger and endpoint verification in Postman",
      ],
      architectureSummary:
        "Client / Swagger UI → Express.js REST API (JWT & MPIN Middleware) → Payment & Wallet Controllers → MongoDB Collections (Users, Wallets, Transactions).",
      challengesAndLearnings: [
        "Structuring multi-step wallet transfers and transaction history records consistently in MongoDB.",
        "Documenting and validating authentication and payment edge cases thoroughly using Swagger and Postman.",
      ],
    },
  },
];
