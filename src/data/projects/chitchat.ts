import { Project } from '../../types';

export const chitchatProject: Project = {
  id: 'chitchat',
  number: '02',
  title: 'ChitChat',
  description: 'ChitChat is a full-featured, real-time messaging and video call application designed for instant communication. It enables smooth 1-on-1 private messaging, multi-user group chat rooms, high-quality audio and video calls, smart AI reply suggestions, and rich media sharing. Built with a responsive multi-theme interface, ChitChat delivers zero-lag messaging, automated spam protection, and instant connectivity across all devices.',
  tags: ['React 19', 'Express 5', 'Socket.io 4', 'WebRTC P2P', 'MongoDB', 'Groq AI', 'Docker & CI/CD', 'AWS EC2 (Custom Domain)'],
  bulletPoints: [
    'Instant 1-on-1 & Group Messaging: Real-time private chat threads and workspace group rooms with instant typing indicators and delivery receipts.',
    'High-Quality Audio & Video Calls: Peer-to-peer WebRTC video and audio calling with custom ringtones, microphone mute, camera toggle, and screen sharing.',
    'Groq AI Smart Reply Suggestions: Automatically suggests 3 context-aware reply chips above the chat composer for rapid one-tap messaging.',
    'Docker & AWS EC2 Deployment: Production containerization using Docker & Docker Compose with CI/CD deployment pipelines on an AWS EC2 instance (chitchatt.tech).',
    'Anti-Spam & Multi-Theme Engine: Features automated spam flood protection and 4 customizable themes (Light, Dark, Cyberpunk, and System).'
  ],
  linkText: 'Live Demo',
  linkUrl: 'https://chitchatt.tech',
  problemSolved: [
    {
      problem: 'High-Frequency Messaging & Anti-Spam Safeguards: Processing incoming socket events across active connections without triggering server freezes or message floods.',
      solution: 'Constructed an in-memory Sliding-Window Anti-Spam Engine enforcing an 800ms cooldown, 25 msgs/10s flood cap, and automatic 60-second temporary mute.'
    },
    {
      problem: 'WebRTC P2P Video/Audio Calling Signaling: Managing peer-to-peer connections and audio/video calls reliably over WebRTC without third-party fees.',
      solution: 'Built a WebRTC signaling coordinator over Socket.io to exchange SDP offers/answers and ICE candidate payloads with Web Audio API synthesizer ringtone fallback.'
    },
    {
      problem: 'Groq AI Smart Assistance Integration: Delivering contextual AI responses without cluttering or disrupting primary user messaging threads.',
      solution: 'Integrated Groq Llama 3.3 model maintaining a rolling 6-message context window for 3 smart reply suggestion chips and dedicated AI bot interactions.'
    },
    {
      problem: 'Optimistic UI Updates & Network Resilience: Network delays cause chat UI lag perception during active messaging sessions.',
      solution: 'Implemented zero-latency optimistic UI updates (sending ⏳ ➔ sent ✓ ➔ delivered ✓✓ ➔ read 🔵) with automatic state rollback on network failures.'
    }
  ],
  features: [
    {
      title: 'Real-Time Messaging & Group Workspace Rooms',
      description: 'Authenticated Socket.io handshakes supporting private 1-on-1 messaging and workspace group rooms (group:${groupId}) with voice notes, image previews, reply quotes, and message deletion.'
    },
    {
      title: 'WebRTC Peer-to-Peer Calling Subsystem',
      description: 'P2P audio & video calls configured with STUN/TURN ICE servers, ringtone synthesizer, busy signals, call logs, audio mute, and camera toggle.'
    },
    {
      title: 'Groq AI Assistant & Smart Reply Chips',
      description: 'Dedicated system AI user (isBot: true) and automated generation of 3 context-aware response chips above the composer for instant messaging.'
    },
    {
      title: 'Docker Containerization & AWS EC2 CI/CD',
      description: 'Full-stack Docker containerization (Docker Compose) deployed on an AWS EC2 instance configured with Nginx reverse proxy, CI/CD automated workflows, and custom domain governance (chitchatt.tech).'
    },
    {
      title: 'Dynamic Multi-Theme Engine & UI',
      description: 'Seamlessly switches between Light, Dark, Cyberpunk, and System themes across Tailwind CSS and Mantine UI with a glassmorphic navbar.'
    }
  ],
  links: [
    { label: 'Live Demo', url: 'https://chitchatt.tech', type: 'live' },
    { label: 'Backend Repository', url: 'https://github.com/raj-krr/chitchat/tree/main/backend', type: 'backend' },
    { label: 'Frontend Repository', url: 'https://github.com/raj-krr/chitchat/tree/main/frontend', type: 'frontend' }
  ],
  architecture: {
    overview: 'ChitChat is a production-grade real-time messaging and peer-to-peer communication engine built with React 19, Express 5, Socket.io 4, and MongoDB, containerized with Docker & Docker Compose and deployed on an AWS EC2 instance behind Nginx with CI/CD automation and custom domain SSL routing (chitchatt.tech). The system enforces strict anti-spam limits via an in-memory sliding-window algorithm, manages WebRTC audio/video call signaling with Web Audio API synthesizer fallback, generates contextual smart reply chips using Groq Llama 3.3, and streams media via Cloudinary CDN.',
    diagram: `┌────────────────────────────────────────────────────────────────────────────────────────┐
│                             ChitChat Frontend (React 19 + Vite)                        │
│ ┌──────────────────────┐  ┌──────────────────────┐  ┌────────────────────────────────┐ │
│ │   Chat Canvas & UI   │  │    Context Layer     │  │      WebRTC Call Overlay       │ │
│ │(Optimistic Updates)  │  │(Auth, Call, Presence)│  │    (P2P Audio/Video Media)     │ │
│ └──────────┬───────────┘  └──────────┬───────────┘  └───────────────┬────────────────┘ │
└────────────┼─────────────────────────┼──────────────────────────────┼──────────────────┘
             │                         │                              │
             │ REST API (Axios)        │ Socket.io & WebRTC           │ Media & AI
             ▼                         ▼                              ▼
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                        ChitChat Backend (Express 5 + Socket.io 4)                      │
│ ┌──────────────────────┐  ┌──────────────────────┐  ┌────────────────────────────────┐ │
│ │   REST Controllers   │  │ Socket.io Handlers   │  │      WebRTC Signaling Engine   │ │
│ │(Auth, User, Message) │  │ (Presence, Anti-Spam)│  │     (ICE Candidate Relay)      │ │
│ └──────────┬───────────┘  └──────────┬───────────┘  └───────────────┬────────────────┘ │
└────────────┼─────────────────────────┼──────────────────────────────┼──────────────────┘
             │                         │                              │
             ▼                         ▼                              ▼
 ┌───────────────────────┐   ┌───────────────────────┐   ┌───────────────────────────┐
 │ MongoDB Atlas Database│   │ Cloudinary Media CDN  │   │   Groq Llama 3.3 AI Engine│
 └───────────────────────┘   └───────────────────────┘   └───────────────────────────┘`,
    techStack: {
      Frontend: 'React 19, Vite 7, Tailwind CSS, Mantine UI, DaisyUI, Socket.io Client',
      Backend: 'Node.js, Express 5, TypeScript 5.9, Socket.io 4',
      Database: 'MongoDB Atlas (Mongoose ODM, Compound Indexing)',
      'Media & AI': 'Cloudinary CDN, Groq (Llama 3.3 70B), Web Audio API Synthesizer',
      'Deployment & DevOps': 'AWS EC2, Docker & Docker Compose, CI/CD Pipelines, Nginx, Custom Domain (chitchatt.tech)',
      Security: 'Dual JWT Tokens (HttpOnly Cookie), Nodemailer 6-digit OTP, Zod validation'
    },
    databaseSchema: [
      'User { id: ObjectId, email: String, passwordHash: String, isVerified: Boolean, isBot: Boolean, avatarUrl: String }',
      'Message { id: ObjectId, senderId: ObjectId, receiverId: ObjectId, content: String, mediaUrl: String, status: Enum(sent|delivered|read), deletedFor: List[ObjectId] }',
      'Group { id: ObjectId, name: String, admin: ObjectId, members: List[ObjectId], inviteCode: String }',
      'FriendRequest { id: ObjectId, sender: ObjectId, receiver: ObjectId, status: Enum(pending|accepted|rejected) }',
      'Notification { id: ObjectId, user: ObjectId, type: String, content: String, isRead: Boolean }'
    ],
    dataFlow: [
      'Handshake & Dual-Token Auth: User logs in via Express REST controller, receiving dual HTTP-Only access & refresh JWT cookies for authenticated socket connection.',
      'Anti-Spam & Real-time Messaging: Socket message events pass sliding-window rate limit checks before persisting to MongoDB Atlas and broadcasting to room sockets.',
      'WebRTC Call Signaling: Initiator emits call-user; backend relays SDP offer, answer, and ICE candidate payloads across Socket.io for direct P2P video/audio streaming.',
      'Contextual Smart Replies: Chat history (last 6 messages) is dispatched to Groq Llama 3.3 to render 3 instant response suggestion chips above composer.'
    ],
    detailedArchitecture: [
      'Real-Time Socket Room & Handshake Layer: Socket connection handshakes validate HTTP-Only JWT access tokens. Sockets auto-join private 1-on-1 rooms (user:${id}) and workspace group channels (group:${id}) with heartbeat presence tracking.',
      'In-Memory Sliding-Window Anti-Spam Guard: Message dispatches pass through a zero-latency memory guard enforcing an 800ms per-message cooldown and a 25 msgs / 10 sec flood limit, automatically triggering a 60-second client mute upon violation.',
      'WebRTC Peer-to-Peer Signaling & Ringtone Synthesizer: Audio/video calls exchange SDP offer/answer objects and ICE candidate payloads via Socket.io. Fallback ringtones are generated client-side using JavaScript Web Audio API oscillators without external network file dependencies.',
      'Groq Llama 3.3 Contextual Smart Replies: A rolling 6-message window is formatted and submitted to Groq\'s llama-3.3-70b-versatile model to generate 3 instant response suggestion chips above the message composer.',
      'Dual-Token JWT Security & HttpOnly Cookie Persistence: Access and refresh tokens are stored in HttpOnly, SameSite cookies to mitigate XSS attacks, backed by Nodemailer OTP verification for registration and account recovery.'
    ]
  }
};
