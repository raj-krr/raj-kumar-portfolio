import { Project } from '../../types';

export const agentdeskProject: Project = {
  id: 'agentdesk',
  number: '01',
  title: 'AgentDesk',
  description: 'AgentDesk is an intelligent customer support platform built for modern e-commerce teams. It uses specialized AI assistants to instantly resolve customer inquiries—from real-time order tracking and return processing to invoice lookups and instant policy answers. By delegating complex customer support tickets to dedicated AI agents, AgentDesk eliminates long response wait times, prevents costly AI mistakes, and delivers instant 24/7 customer satisfaction.',
  tags: ['Next.js 16', 'Hono.js', 'Groq Llama 3.1 8B', 'TypeScript', 'pgvector', 'Prisma', 'Turborepo', 'Upstash Redis', 'Docker & CI/CD', 'Vercel AI SDK'],
  bulletPoints: [
    'Smart AI Ticket Routing: Automatically analyzes incoming customer messages and connects them to dedicated Order, Billing, or Support AI assistants.',
    'Instant Order & Return Resolution: Allows customers to track shipments, check estimated arrival dates, and initiate order returns directly within the chat window.',
    'On-Device Policy Search: Queries official company shipping, refund, and warranty guidelines instantly without third-party API dependencies or hidden subscription fees.',
    'Interactive Testing Sandbox: Features a 1-click test data generator allowing teams to simulate delayed shipments, refund requests, and expired return scenarios.',
    'Real-Time Streaming Responses: Delivers smooth, instant typing feedback with visual badges showing which specialized AI agent is handling the ticket.'
  ],
  linkText: 'Live Demo',
  linkUrl: 'https://agent-desk-web-six.vercel.app/',
  problemSolved: [
    {
      problem: 'High LLM Latency & Agent Prompt Bloat: Combining order tracking, refund rules, and policy documentation in a single system prompt causes huge context bloat and frequent agent hallucinations.',
      solution: 'Engineered an LLM Intent Router Agent (router.agent.ts) using Groq llama-3.1-8b-instant to classify intent into specialized sub-agents (ORDER, BILLING, SUPPORT) with scoped tools.'
    },
    {
      problem: 'Expensive Embedding API & Cold-Start Delays: External vector embedding API calls add network roundtrip latency and recurring subscription costs.',
      solution: 'Built a Zero-Cost Local HuggingFace Embedding Subsystem (all-MiniLM-L6-v2) producing 384-dimensional vector embeddings on-device, combined with PostgreSQL pgvector cosine similarity search (<=>).'
    },
    {
      problem: 'Strict E-Commerce Business Logic Governance: Standard LLM prompts fail to reliably enforce strict business rules like 7-day return windows or non-cancellable order states.',
      solution: 'Implemented deterministic state machines inside sub-agents to compute exact delivery timestamps and enforce policy compliance before mutating PostgreSQL states via Prisma.'
    },
    {
      problem: 'Real-Time Stream Processing & Testing Friction: Waiting for complete text generation degrades UX, while testing order edge cases requires tedious database seeding.',
      solution: 'Decoded backend ReadableStream chunks in real-time on the Next.js frontend and built an Embedded Interactive Sandbox for 1-click mock data seeding.'
    }
  ],
  features: [
    {
      title: 'Multi-Agent Orchestration & Intent Routing',
      description: 'Evaluates user prompts via Groq Llama 3.1 8B model to dynamically delegate queries to specialized sub-agents: Order Agent (tracking, returns), Billing Agent (disputes, invoices), and Support Agent (RAG policy tools).'
    },
    {
      title: 'Local RAG & PostgreSQL pgvector Subsystem',
      description: 'Produces normalized 384-dim vectors on-device with zero cold-start preloading and executes high-speed vector similarity queries (<=>) with strict distance filtering.'
    },
    {
      title: 'Real-Time Response Streaming & Interactive UI',
      description: 'Consumes backend ReadableStream chunks in real-time with dynamic intent badge pills ([Routed to: ORDER]) and interactive in-chat action widgets.'
    },
    {
      title: 'Embedded E-Commerce Testing Sandbox',
      description: 'Provides 1-click test preset seeding from the frontend (Delayed AirPods Max, Cancelled iPhone 15, Double Charge Dispute, Expired Return Apple Watch) and custom order generation.'
    },
    {
      title: 'Security, RBAC & Monorepo Architecture',
      description: 'Secured with JWT authentication, Upstash Redis caching, and a parallelized build pipeline across apps/backend and apps/web in Turborepo.'
    }
  ],
  links: [
    { label: 'Live Demo', url: 'https://agent-desk-web-six.vercel.app/', type: 'live' },
    { label: 'Monorepo Repository', url: 'https://github.com/raj-krr/agentDesk', type: 'monorepo' },
    { label: 'Backend Service (Hono.js)', url: 'https://github.com/raj-krr/agentDesk/tree/main/apps/backend', type: 'backend' },
    { label: 'Frontend Web App (Next.js 16)', url: 'https://github.com/raj-krr/agentDesk/tree/main/apps/web', type: 'frontend' }
  ],
  architecture: {
    overview: 'AgentDesk is an enterprise-grade multi-agent platform designed to solve context bloat, high embedding latency, and business policy violations in automated e-commerce support. Built as a Turborepo monorepo with Hono.js and Next.js 16, it delegates user queries via an LLM Intent Router Agent (Groq llama-3.1-8b-instant) into specialized sub-agents (ORDER, BILLING, SUPPORT). Policy lookup leverages an on-device HuggingFace 384-dimensional vector embedding subsystem (all-MiniLM-L6-v2) coupled with PostgreSQL pgvector cosine similarity search (<=> operator), bypassing third-party embedding API costs and network latency. Sub-agents enforce deterministic state machine validations before executing database mutations via Prisma ORM.',
    diagram: `┌────────────────────────────────────────────────────────────────────────────────────────┐
│                              AgentDesk Web Client (Next.js 16)                         │
│ ┌──────────────────────┐  ┌──────────────────────┐  ┌────────────────────────────────┐ │
│ │  Chat Interface & UI │  │    Sandbox Panel     │  │  Conversation History Sidebar  │ │
│ │ (Real-Time Streaming)│  │ (1-Click Mock Seed)  │  │   (Session State Management)   │ │
│ └──────────┬───────────┘  └──────────┬───────────┘  └───────────────┬────────────────┘ │
└────────────┼─────────────────────────┼──────────────────────────────┼──────────────────┘
             │                         │                              │
             │ Streaming SSE / Fetch   │ REST API Calls               │ Session Data
             ▼                         ▼                              ▼
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                          AgentDesk Backend Service (Hono.js)                           │
│ ┌────────────────────────────────────────────────────────────────────────────────────┐ │
│ │                     Router Agent (LLM Intent Classifier)                           │ │
│ └──────────────┬──────────────────────────┬──────────────────────────┬───────────────┘ │
│                │                          │                          │                 │
│                ▼                          ▼                          ▼                 │
│    ┌──────────────────────┐   ┌──────────────────────┐   ┌──────────────────────┐      │
│    │     Order Agent      │   │    Billing Agent     │   │    Support Agent     │      │
│    │  (Order State Engine)│   │ (Payment Engine)     │   │  (RAG Vector Tool)   │      │
│    └──────────┬───────────┘   └──────────┬───────────┘   └──────────┬───────────┘      │
└───────────────┼──────────────────────────┼──────────────────────────┼──────────────────┘
                │                          │                          │
                ▼                          ▼                          ▼
 ┌───────────────────────────┐  ┌───────────────────────────┐  ┌────────────────────────┐
 │ PostgreSQL + pgvector DB  │  │   Upstash Redis Cache     │  │ HuggingFace MiniLM-L6  │
 └───────────────────────────┘  └───────────────────────────┘  └────────────────────────┘`,
    techStack: {
      Frontend: 'Next.js 16 (App Router), React 19, Tailwind CSS v4, SSE Stream UI',
      Backend: 'Hono.js, TypeScript 5.9, Vercel AI SDK, Groq (Llama 3.1 8B)',
      'Vector RAG': 'PostgreSQL pgvector, @huggingface/transformers (MiniLM-L6-v2 384-dim), Prisma ORM',
      Infrastructure: 'Upstash Redis, JWT Auth, Turborepo Monorepo'
    },
    databaseSchema: [
      'User { id: String, email: String, passwordHash: String, orders: Order[] }',
      'Conversation { id: String, userId: String, messages: Message[], createdAt: DateTime }',
      'Message { id: String, conversationId: String, role: Enum(user|assistant), content: String }',
      'Order { id: String, trackingId: String, status: Enum(Processing|Delivered|RETURN_INITIATED), deliveryDate: DateTime }',
      'Payment { id: String, amount: Decimal, status: Enum(Succeeded|Failed|Pending), orderId: String }',
      'KnowledgeBase { id: String, title: String, content: String, vector: Vector(384) }'
    ],
    dataFlow: [
      'Intent Classification: User query sent via POST /api/chat; backend LLM Router Agent evaluates prompt and delegates to specialized sub-agent (ORDER, BILLING, or SUPPORT).',
      'Local Embedding & Cosine Search: SUPPORT agent passes query to @huggingface/transformers (all-MiniLM-L6-v2) on-device to produce 384-dim vector and execute pgvector cosine similarity search (<=>).',
      'State Machine Business Logic: ORDER agent verifies timestamps against strict e-commerce governance (e.g. 7-day return eligibility window) before modifying order status in PostgreSQL via Prisma.',
      'Chunked SSE Streaming: AI response is streamed to Next.js client via ReadableStream with active intent badge pills ([Routed to: ORDER]) and inline actionable UI widgets.'
    ],
    detailedArchitecture: [
      'LLM Intent Classification & Sub-Agent Dispatch: Incoming prompt streams hit a high-speed Hono.js router endpoint which invokes Groq\'s llama-3.1-8b-instant to classify semantic intent into ORDER, BILLING, or SUPPORT scopes. This prevents single-prompt system bloat and keeps sub-agent tool definitions isolated.',
      'Zero-Cost On-Device Vector RAG: Embeddings are computed locally using @huggingface/transformers (Xenova/all-MiniLM-L6-v2 ONNX model) producing 384-dimensional vector arrays. Queries execute directly against PostgreSQL vector indexes using the <=> cosine distance operator with strict distance filtering.',
      'Deterministic E-Commerce Policy State Machines: Order cancellation and return workflows execute through backend state machine functions that calculate order delivery timestamps, product category return windows (e.g. 7-day limits), and state preconditions before executing atomic Prisma database transactions.',
      'Chunked SSE Streaming & UI State Hydration: Agent responses stream back to the Next.js App Router client using ReadableStream headers. Active agent intent pills ([Routed to: ORDER]) render dynamically alongside actionable in-chat UI widgets for returns and tracking.',
      'Upstash Redis Caching & Monorepo Scaling: High-frequency policy embeddings and session thread tokens are cached in Upstash Redis with fallback in-memory stores, managed inside a Turborepo monorepo architecture.'
    ]
  }
};
