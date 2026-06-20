import { Project, SkillCategory, EducationItem, AwardItem, ProfileLink, ExperienceItem } from './types';

export const projectsData: Project[] = [
  {
    id: 'chitchat',
    number: '01',
    title: 'ChitChat',
    description: 'A production-grade real-time communication platform featuring instant messaging, media sharing via AWS S3, peer-to-peer audio/video calling via WebRTC, and AI bot integration.',
    tags: ['React', 'Node.js', 'Socket.io', 'WebRTC', 'MongoDB', 'AWS S3'],
    bulletPoints: [
      'Engineered a WebRTC peer-to-peer signaling layer with Socket.io, enabling low-latency HD audio/video calling.',
      'Implemented secure session handling using JWT access/refresh tokens and OTP verification via Nodemailer.',
      'Integrated AWS S3 for media sharing and Google Gemini API for an extensible AI bot service layer.'
    ],
    linkText: 'Live Demo',
    linkUrl: 'https://chitchatt.tech',
    architecture: {
      overview: 'ChitChat follows a client-server architecture with a modular TypeScript backend routing REST APIs for session management, Socket.io for bi-directional signaling & typing indicators, and direct WebRTC peer connections for zero-latency audio/video streaming. Media storage is offloaded to AWS S3, and AI chats route to Gemini API.',
      techStack: {
        Frontend: 'React (Vite), Context API, WebRTC APIs, Socket.io Client',
        Backend: 'Node.js, Express, TypeScript, Socket.io',
        Database: 'MongoDB (Mongoose ODM)',
        Storage: 'AWS S3 (profile photos, voice messages, file attachments)',
        Security: 'JWT (Access & Refresh Tokens), bcrypt, Nodemailer OTP'
      },
      databaseSchema: [
        'User { id: ObjectId, email: String, passwordHash: String, isVerified: Boolean, avatarUrl: String }',
        'Friendship { id: ObjectId, requester: ObjectId, recipient: ObjectId, status: Enum(PENDING|ACCEPTED|BLOCKED) }',
        'Message { id: ObjectId, sender: ObjectId, receiver: ObjectId, content: String, mediaUrl: String, readBy: List[ObjectId], reactions: List[Reaction] }',
        'Notification { id: ObjectId, user: ObjectId, type: String, content: String, isRead: Boolean }'
      ],
      dataFlow: [
        'User registers and receives email verification OTP via Nodemailer.',
        'Express server issues JWT access & refresh tokens on successful authentication.',
        'Client emits message socket event; backend verifies token, persists to Mongo, uploads media to S3, and broadcasts to peers.',
        'Caller emits call-user socket event; server acts as a WebRTC signaling coordinator to relay SDP offers, answers, and ICE candidates for a peer-to-peer stream.'
      ],
      codeSnippet: `// TypeScript WebRTC Signaling & Connection Orchestration handler
import { Socket, Server } from 'socket.io';

export function registerCallHandlers(io: Server, socket: Socket) {
  // Initiate peer call session & dispatch SDP offer
  socket.on('call-user', ({ to, offer }) => {
    io.to(to).emit('incoming-call', {
      from: socket.user.id,
      offer
    });
  });

  // Accept call session and dispatch SDP answer
  socket.on('accept-call', ({ to, answer }) => {
    io.to(to).emit('call-accepted', { answer });
  });

  // Relay ICE Candidates dynamically between peers
  socket.on('ice-candidate', ({ to, candidate }) => {
    io.to(to).emit('ice-candidate', { candidate });
  });

  // Terminate active calling sessions
  socket.on('end-call', ({ to }) => {
    io.to(to).emit('call-ended');
  });
}`
    }
  },
  {
    id: 'gigflow',
    number: '02',
    title: 'GigFlow',
    description: 'A mini freelance marketplace platform featuring search-optimized gig posting, bidding management, and race-condition safe atomic hiring workflows.',
    tags: ['React', 'Node.js', 'Express', 'TypeScript', 'MongoDB', 'Mongoose'],
    bulletPoints: [
      'Designed a role-less user architecture enabling any authenticated account to seamlessly act as either post owner or bidder.',
      'Secured routes using JWT tokens delivered securely via HttpOnly cookies to defend against XSS attacks.',
      'Engineered atomic hiring logic using MongoDB Transactions, preventing race conditions during freelancer selection.'
    ],
    linkText: 'Live Demo',
    linkUrl: 'https://gig-flow-chi-nine.vercel.app',
    architecture: {
      overview: 'GigFlow implements a dual-layer client-server architecture. React and Tailwind form the user portal, communicating with a modular Express backend built in TypeScript. Transactions are routed to MongoDB Atlas via Mongoose sessions to guarantee race-condition free data mutations when assigning gigs.',
      techStack: {
        Frontend: 'React (Vite), Tailwind CSS',
        Backend: 'Node.js, Express.js, TypeScript',
        Database: 'MongoDB Atlas, Mongoose ODM',
        Security: 'JSON Web Tokens (JWT) in HttpOnly cookies, bcrypt hashing'
      },
      databaseSchema: [
        'User { id: ObjectId, email: String, passwordHash: String }',
        'Gig { id: ObjectId, owner: ObjectId, title: String, description: String, status: Enum(open|assigned), assignedTo: ObjectId }',
        'Bid { id: ObjectId, gig: ObjectId, bidder: ObjectId, proposal: String, price: Decimal, status: Enum(pending|hired|rejected) }'
      ],
      dataFlow: [
        'Role-less Handshake: Users register or log in, obtaining JWT keys inside secure cookies, allowing them to post gigs or bid on others.',
        'Hiring Execution: When a gig owner selects a freelancer, Mongoose initiates a native MongoDB transaction session.',
        'Atomic Assignment: The session updates the chosen bid to "hired", changes the gig status to "assigned", automatically marks all other pending bids as "rejected", and commits the transaction safely.'
      ],
      codeSnippet: `// TypeScript Mongoose transaction logic for race-condition safe hiring
import { startSession } from 'mongoose';
import { Bid } from '../models/Bid';
import { Gig } from '../models/Gig';

export async function hireFreelancer(bidId: string, gigId: string, ownerId: string) {
  const session = await startSession();
  session.startTransaction();
  
  try {
    // 1. Fetch open gig and confirm ownership
    const gig = await Gig.findOne({ _id: gigId, owner: ownerId, status: 'open' }).session(session);
    if (!gig) {
      throw new Error("Gig not found, already assigned, or unauthorized");
    }

    // 2. Fetch target bid to hire
    const bidToHire = await Bid.findOne({ _id: bidId, gig: gigId, status: 'pending' }).session(session);
    if (!bidToHire) {
      throw new Error("Target bid must be pending");
    }

    // 3. Mark target bid status as hired
    bidToHire.status = 'hired';
    await bidToHire.save({ session });

    // 4. Assign freelancer and mark gig as assigned
    gig.assignedTo = bidToHire.bidder;
    gig.status = 'assigned';
    await gig.save({ session });

    // 5. Automate rejection of all other bids for this gig
    await Bid.updateMany(
      { gig: gigId, _id: { $ne: bidId }, status: 'pending' },
      { status: 'rejected' }
    ).session(session);

    // 6. Commit database changes atomically
    await session.commitTransaction();
  } catch (error) {
    await session.abortTransaction();
    throw error;
  } finally {
    session.endSession();
  }
}`
    }
  },
  {
    id: 'agentdesk',
    number: '03',
    title: 'AgentDesk',
    description: 'An AI-powered multi-agent customer support backend featuring intent-based query routing, tool-driven database operations, and session conversation memory.',
    tags: ['Hono', 'TypeScript', 'Groq', 'Prisma', 'PostgreSQL', 'AI SDK'],
    bulletPoints: [
      'Engineered an intent classifier routing queries dynamically to specialized Order/Billing/Support sub-agents.',
      'Designed a context-aware chat history system saving conversation threads dynamically into a Supabase database.',
      'Developed modular tool call handlers integrating Hono REST endpoints, the Vercel AI SDK, and the Groq LLM API.'
    ],
    linkText: 'Case Study',
    linkUrl: '#',
    architecture: {
      overview: 'AgentDesk utilizes Hono backend routers and controllers in TypeScript. User query payloads feed into a central Router Agent which determines classification intent and selects a specialized sub-agent. The chosen sub-agent invokes matching tool definitions, queries Supabase PostgreSQL via Prisma, and returns a natural language response.',
      techStack: {
        Backend: 'Hono, TypeScript, TurboRepo, pnpm',
        'AI SDK': 'Vercel AI SDK, Groq API (Llama3 model)',
        Database: 'Supabase PostgreSQL, Prisma ORM',
        Memory: 'Conversation context state logs'
      },
      databaseSchema: [
        'User { id: String, email: String, name: String }',
        'Conversation { id: String, userId: String, createdAt: DateTime }',
        'Message { id: String, conversationId: String, sender: Enum(user|assistant), content: String, agentAssigned: String }',
        'Order { id: String, trackingId: String, status: String, estimatedDelivery: Date }'
      ],
      dataFlow: [
        'Hono REST: User sends a message via POST endpoint; payload is passed to the AI Router Agent.',
        'Intent Routing: The Router Agent invokes the correct sub-agent (Order, Billing, or Support) depending on semantic classification.',
        'Tool Invocation: The sub-agent runs standard function tools (e.g. getOrderStatus) which fetch data via Prisma.',
        'Synthesis & Memory: The database response is mapped to natural text, returned to the user, and appended to session memory logs.'
      ],
      codeSnippet: `// TypeScript Hono endpoint invoking Router Agent with Vercel AI SDK
import { Hono } from 'hono';
import { generateText } from 'ai';
import { groqModel } from '../lib/groq';
import { orderTools } from '../tools/orderTools';

const chatApp = new Hono();

chatApp.post('/messages', async (c) => {
  const { message, conversationId } = await c.req.json();

  // Call Central Router Agent to classify request and execute tools
  const response = await generateText({
    model: groqModel("llama3-70b"),
    system: "You are the Support Router. Classify intent and invoke orderTools if needed.",
    prompt: message,
    tools: {
      ...orderTools,
    },
    maxSteps: 5, // allows multi-step tool calls
  });

  // Log conversation in database and return text response
  await saveChatMessage(conversationId, "user", message);
  await saveChatMessage(conversationId, "assistant", response.text);

  return c.json({ response: response.text });
});`
    }
  }
];

export const skillsData: SkillCategory[] = [
  {
    category: 'Languages',
    skills: ['JavaScript', 'TypeScript', 'Java', 'Python', 'C++']
  },
  {
    category: 'Frontend',
    skills: ['React / Next.js', 'Tailwind CSS', 'Redux', 'WebGL / Three.js']
  },
  {
    category: 'Backend',
    skills: ['Node.js / Express', 'Hono', 'REST & GraphQL', 'PostgreSQL', 'MongoDB']
  },
  {
    category: 'Cloud',
    skills: ['Docker', 'AWS', 'Vercel AI SDK', 'CI/CD Pipelines']
  }
];

export const educationData: EducationItem[] = [
  {
    period: '2021 — PRESENT',
    institution: 'Ajay Kumar Garg Engineering College',
    degree: 'B.Tech in CS & IT',
    details: 'Ajay Kumar Garg Engineering College (AKGEC) is highly regarded for its rigorous technical curriculum. Focusing on software engineering foundations, data structures, algorithms, and distributed systems.'
  },
  {
    period: '2020 — 2022',
    institution: 'H.S. Disha Public School',
    degree: 'Higher Secondary (Class XII)',
    details: 'Completed intermediate education with an aggregate score of 91% in Physics, Chemistry, and Mathematics (PCM).'
  },
  {
    period: '2019 — 2021',
    institution: 'Sanskar Public School',
    degree: 'Higher Secondary (Class XII)',
    details: 'Completed advanced high school coursework in Physics, Chemistry, and Mathematics (PCM).'
  }
];

export const awardsData: AwardItem[] = [
  {
    title: 'Reliance Foundation Scholar',
    description: 'Selected nationwide among thousands of applicants for academic excellence, innovative potential, and leadership credentials.'
  },
  {
    title: 'LeetCode Specialist',
    description: 'Solved over 100+ highly complex algorithmic challenges on LeetCode with elegant space and time complexities, mastering Data Structures and Systems Design.'
  }
];

export const profileLinks: ProfileLink[] = [
  {
    name: 'LeetCode',
    url: 'https://leetcode.com/u/mr_rajkumar3579/',
    label: '100+ Solved',
    iconName: 'leetcode'
  },
  {
    name: 'Codeforces',
    url: 'https://codeforces.com/profile/mr_rajkumar3579',
    label: 'Specialist',
    iconName: 'codeforces'
  },
  {
    name: 'CodeChef',
    url: 'https://www.codechef.com/users/mr_rajkumar',
    label: '4★ Coder',
    iconName: 'codechef'
  },
  {
    name: 'GitHub',
    url: 'https://github.com/mr-rajkumar3579',
    label: 'Source Code',
    iconName: 'github'
  },
  {
    name: 'LinkedIn',
    url: 'https://linkedin.com/in/mr-rajkumar',
    label: 'Professional Network',
    iconName: 'linkedin'
  },
  {
    name: 'GeeksforGeeks',
    url: 'https://www.geeksforgeeks.org/user/mr_rajkumar/',
    label: 'DSA Practice',
    iconName: 'geeksforgeeks'
  }
];

export const experienceData: ExperienceItem[] = [
  {
    period: 'MAY 2026 — PRESENT',
    company: 'Collegepur',
    role: 'Backend Developer Intern',
    details: 'Developing scalable backend systems, database schemas, and data pipelines to support high-throughput services. Optimizing PostgreSQL query performance, handling concurrent requests, and reducing API response latency.'
  },
  {
    period: 'JANUARY 2026 — PRESENT',
    company: 'AWS Cloud Club of AKGEC',
    role: 'Backend Developer',
    details: 'Designing and building backend services, database architectures, and serverless workflows. Collaborating on secure REST API endpoints, user authentication modules, and cloud integrations for student-centric platforms.'
  }
];
