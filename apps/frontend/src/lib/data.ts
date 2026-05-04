import { type Course } from "./types";

export const COURSES: Course[] = [
  {
    id: "intro-web3",
    title: "Intro to Web3 & Blockchain",
    description:
      "Understand the foundations of blockchain, wallets, and decentralized apps.",
    instructor: "Prof. Ada Chen",
    price: 120,
    duration: "6 weeks",
    level: "Beginner",
    category: "Blockchain",
    cover: "🌐",
    curriculum: [
      {
        title: "Week 1 — Foundations",
        lessons: [
          "What is a blockchain?",
          "Hashing & blocks",
          "Consensus basics",
        ],
      },
      {
        title: "Week 2 — Wallets & Keys",
        lessons: [
          "Public vs private keys",
          "Custodial vs non-custodial",
          "Seed phrases",
        ],
      },
      {
        title: "Week 3 — Smart Contracts",
        lessons: ["EVM 101", "Solidity intro", "Deploying your first contract"],
      },
      {
        title: "Week 4 — DeFi",
        lessons: ["AMMs", "Lending protocols", "Risks"],
      },
      {
        title: "Week 5 — NFTs",
        lessons: ["ERC-721", "Marketplaces", "Royalties"],
      },
      {
        title: "Week 6 — Capstone",
        lessons: ["Build a dApp", "Audit & deploy", "Showcase"],
      },
    ],
  },
  {
    id: "react-mastery",
    title: "React Mastery",
    description:
      "Build production-grade React apps with hooks, context, and performance patterns.",
    instructor: "Liam Park",
    price: 180,
    duration: "8 weeks",
    level: "Intermediate",
    category: "Frontend",
    cover: "⚛️",
    curriculum: [
      {
        title: "Module 1 — Modern React",
        lessons: ["Hooks deep dive", "Custom hooks", "Suspense"],
      },
      {
        title: "Module 2 — State",
        lessons: ["Context patterns", "Zustand", "Server state"],
      },
      {
        title: "Module 3 — Performance",
        lessons: ["Memoization", "Virtualization", "Profiling"],
      },
      { title: "Module 4 — Capstone", lessons: ["Design", "Build", "Ship"] },
    ],
  },
  {
    id: "design-systems",
    title: "Design Systems for Engineers",
    description:
      "Token-driven design systems that scale across teams and products.",
    instructor: "Mia Hoffman",
    price: 90,
    duration: "4 weeks",
    level: "Beginner",
    category: "Design",
    cover: "🎨",
    curriculum: [
      {
        title: "Foundations",
        lessons: ["Color tokens", "Typography", "Spacing scales"],
      },
      {
        title: "Components",
        lessons: ["Variants", "Composition", "Accessibility"],
      },
      { title: "Theming", lessons: ["Light/dark", "Brands", "Density"] },
      { title: "Adoption", lessons: ["Docs", "Migration", "Governance"] },
    ],
  },
  {
    id: "ai-builders",
    title: "AI App Builders Bootcamp",
    description:
      "Ship LLM-powered apps with retrieval, tools, and agent loops.",
    instructor: "Dr. Noah Patel",
    price: 220,
    duration: "10 weeks",
    level: "Advanced",
    category: "AI",
    cover: "🤖",
    curriculum: [
      {
        title: "Prompts & Models",
        lessons: ["Prompt design", "Model selection", "Evals"],
      },
      {
        title: "Retrieval",
        lessons: ["Embeddings", "Vector DBs", "Re-ranking"],
      },
      { title: "Agents", lessons: ["Tool use", "Planning", "Memory"] },
      { title: "Production", lessons: ["Cost", "Latency", "Safety"] },
    ],
  },
  {
    id: "data-viz",
    title: "Data Visualization with D3",
    description: "Tell stories with data using SVG, scales, and motion.",
    instructor: "Sara Okafor",
    price: 110,
    duration: "5 weeks",
    level: "Intermediate",
    category: "Data",
    cover: "📊",
    curriculum: [
      { title: "Scales & Axes", lessons: ["Linear", "Time", "Ordinal"] },
      { title: "Chart types", lessons: ["Bar", "Line", "Scatter"] },
      { title: "Interactivity", lessons: ["Tooltips", "Brush", "Zoom"] },
      {
        title: "Storytelling",
        lessons: ["Narrative", "Annotation", "Publishing"],
      },
    ],
  },
  {
    id: "product-101",
    title: "Product Thinking 101",
    description:
      "Frameworks to discover, prioritize, and ship the right thing.",
    instructor: "Kenji Mori",
    price: 75,
    duration: "3 weeks",
    level: "Beginner",
    category: "Product",
    cover: "🚀",
    curriculum: [
      {
        title: "Discovery",
        lessons: ["Interviews", "Jobs-to-be-done", "Opportunity trees"],
      },
      { title: "Prioritization", lessons: ["RICE", "Now/Next/Later", "Bets"] },
      { title: "Delivery", lessons: ["Specs", "Reviews", "Launch"] },
    ],
  },
];

export const BACKEND_URL = "http://localhost:3000";
