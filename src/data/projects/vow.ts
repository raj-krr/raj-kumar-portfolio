import { Project } from '../../types';

export const vowProject: Project = {
  id: 'vow',
  number: '03',
  title: 'VOW (Virtual Organized World)',
  description: 'VOW (Virtual Organized World) is an interactive 2D virtual office designed for distributed remote teams. Instead of static Zoom links or endless text channels, team members navigate custom avatars across a live virtual office map, initiate spontaneous 1-on-1 conversations upon avatar collision, gather in video/audio huddles, and ask an integrated Google Gemini AI workspace assistant for instant team insights.',
  tags: ['React 19', 'Express 5', 'TypeScript 5.9', 'Socket.io 4.8', 'Redux Toolkit', 'MongoDB', 'WebRTC SFU', 'Gemini AI', 'Cloudinary', 'Tailwind CSS'],
  bulletPoints: [
    '2D Spatial Virtual Office Map: Move custom avatars across a live office grid using WASD or mouse clicks with high-frequency spatial position synchronization.',
    'Spontaneous Proximity Collision Chats: Walking up to a teammate\'s avatar automatically triggers a direct 1-on-1 message window for natural watercooler conversations.',
    'WebRTC SFU Video & Audio Huddles: Instant multi-party video conferencing and audio huddles with microphone mute, camera toggle, and screen sharing.',
    'Google Gemini AI Workspace Copilot: Integrated AI assistant that answers workspace questions, summarizes team channels, and assists daily team tasks.',
    'Workspace Roles & Multi-Tenant Governance: Customized action panels and permission controls for Managers, Supervisors, and Team Members.'
  ],
  linkText: 'Live Demo',
  linkUrl: 'https://vow-org.me',
  problemSolved: [
    {
      problem: 'Disconnected Remote Work & Manual Overhead: In conventional remote setups, team members operate in static browser tabs requiring manual Zoom links, Slack searching, or calendar invites.',
      solution: 'Built Visual Co-Presence on a live 2D virtual office grid map with ~16Hz spatial avatar movement and spontaneous proximity collision DM triggers.'
    },
    {
      problem: 'High-Frequency Spatial Position Bottlenecks: Relaying 2D avatar coordinates for dozens of users at ~16Hz will crash traditional database-backed REST APIs.',
      solution: 'Engineered a Zero-DB Socket.io spatial broadcasting engine relaying coordinates across normalized workspace rooms (workspace:${workspaceId}) without DB write latency.'
    },
    {
      problem: 'Proximity-Based Event Coordination: Detecting when two users avatars touch on the 2D map and opening direct communications automatically.',
      solution: 'Built server-side proximity avatar collision handling (avatar-collide) triggering automatic direct 1-on-1 DM window creation on connected React clients.'
    },
    {
      problem: 'Multi-Tenant Data Isolation & Security: Supporting separate workspace environments with granular team role privileges.',
      solution: 'Engineered dual-layer JWT authorization (Master Auth Token + Workspace Session Token) with granular RBAC for Managers, Supervisors, and Team Members.'
    },
    {
      problem: 'Resilient Media & Storage Pipeline: External cloud key misconfigurations causing file upload failures in production.',
      solution: 'Built a Data-URI fallback system automatically converting uploaded assets to inline Data-URI buffers if Cloudinary keys are missing or unconfigured.'
    }
  ],
  features: [
    {
      title: '2D Spatial Office & Avatar Collision Engine',
      description: 'Smooth WASD / Arrow Key / Click-to-move spatial avatar controls synchronized at ~16Hz via WebSockets, with automatic proximity collision detection (avatar-collide) triggering direct message (DM) window opening.'
    },
    {
      title: 'Real-Time Unified Chat System & Unread Badges',
      description: 'Seamless tab switching between persistent team channels and private 1-on-1 DMs, with instant socket-driven unread badges (unread_count_update), Cloudinary file attachments, lightboxes, and emoji reactions.'
    },
    {
      title: 'WebRTC SFU Video/Audio Huddles',
      description: 'Multi-party conference huddles powered by low-latency SFU WebRTC signaling (sfuSignaling.js, useSfuVideoCall.js) with microphone mute, camera toggle, and screen sharing controls.'
    },
    {
      title: 'Integrated Gemini AI Workspace Copilot',
      description: 'Interactive AI workspace chat drawer (geminichat.jsx, geminiservice.js) leveraging Google Gemini API (@google/genai) to answer workspace questions, summarize team channels, and assist workflows.'
    },
    {
      title: 'Multi-Tenant Workspace & Role Governance',
      description: 'Dual-layer JWT authorization with customized responsive action panels for Manager, Supervisor, and Team Member roles, invite code generation, and automated daily background user cleanup crons.'
    }
  ],
  links: [
    { label: 'Live Demo', url: 'https://vow-org.me', type: 'live' },
    { label: 'Frontend Repository', url: 'https://github.com/raj-krr/VOW', type: 'frontend' },
    { label: 'Backend Repository', url: 'https://github.com/raj-krr/VOW_backend', type: 'backend' }
  ],
  architecture: {
    overview: 'VOW (Virtual Organized World) is built as a full-stack real-time spatial web application pairing a React 19 + Vite frontend with an Express 5 + TypeScript + Socket.io backend. The frontend handles 2D spatial canvas rendering, Redux state persistence, WebRTC video calls, and Gemini AI copilot interactions. The backend manages zero-DB 16Hz spatial position broadcasting, proximity avatar collision dispatch, real-time channels & 1-on-1 DMs, SFU WebRTC signaling, Cloudinary media processing with Data-URI fallbacks, dual-token JWT access control, and MongoDB persistence.',
    diagram: `┌────────────────────────────────────────────────────────────────────────────────────────┐
│                              VOW Frontend (React 19 + Vite)                            │
│ ┌──────────────────────┐  ┌──────────────────────┐  ┌────────────────────────────────┐ │
│ │   2D Office Canvas   │  │    Redux Toolkit     │  │       Chat & Media Panel       │ │
│ │  (Spatial Navigation)│  │ (State & Persistence)│  │ (ChatLayout / VideoConference) │ │
│ └──────────┬───────────┘  └──────────┬───────────┘  └───────────────┬────────────────┘ │
└────────────┼─────────────────────────┼──────────────────────────────┼──────────────────┘
             │                         │                              │
             │ REST API (Axios)        │ Socket.io & WebRTC           │ Cloudinary / AI
             ▼                         ▼                              ▼
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                         VOW Backend Server (Express 5 + TypeScript)                    │
│ ┌──────────────────────┐  ┌──────────────────────┐  ┌────────────────────────────────┐ │
│ │   REST Controllers   │  │ Socket.io Handlers   │  │      WebRTC SFU Signaling      │ │
│ │ (Auth, Workspace, DM)│  │(Presence, Spatial 16Hz)│ │     (Video / Audio Huddles)    │ │
│ └──────────┬───────────┘  └──────────┬───────────┘  └───────────────┬────────────────┘ │
└────────────┼─────────────────────────┼──────────────────────────────┼──────────────────┘
             │                         │                              │
             ▼                         ▼                              ▼
 ┌───────────────────────┐   ┌───────────────────────┐   ┌───────────────────────────┐
 │ MongoDB Atlas Database│   │ Cloudinary Media CDN  │   │  Google Gemini AI Service │
 └───────────────────────┘   └───────────────────────┘   └───────────────────────────┘`,
    techStack: {
      Frontend: 'React 19, Vite, Redux Toolkit, Socket.io Client, Tailwind CSS',
      Backend: 'Node.js, Express 5, TypeScript 5.9, Socket.io 4.8',
      Database: 'MongoDB Atlas (Mongoose ODM - 10 Data Schemas)',
      'Media & AI': 'WebRTC SFU, Cloudinary CDN (Data-URI fallback), Google Gemini AI',
      Security: 'Dual-Layer JWT (Master Auth + Workspace Session), RBAC'
    },
    databaseSchema: [
      'User { id: ObjectId, email: String, passwordHash: String, globalRole: String, isVerified: Boolean, avatarUrl: String }',
      'Workspace { id: ObjectId, name: String, owner: ObjectId, inviteCode: String, settings: Object }',
      'Team { id: ObjectId, workspaceId: ObjectId, supervisor: ObjectId, members: List[ObjectId] }',
      'Channel { id: ObjectId, workspaceId: ObjectId, name: String, isPrivate: Boolean }',
      'Message { id: ObjectId, channelId: ObjectId, sender: ObjectId, content: String, mediaUrl: String }',
      'DirectMessage { id: ObjectId, sender: ObjectId, receiver: ObjectId, content: String, isRead: Boolean }',
      'Map { id: ObjectId, tileData: Array, spawnCoords: Object, collisionBoundaries: Array }',
      'Room { id: ObjectId, name: String, workspaceId: ObjectId, maxParticipants: Number }',
      'Meeting { id: ObjectId, room: String, participants: List[ObjectId], startedAt: DateTime }',
      'File { id: ObjectId, originalName: String, url: String, dataUriFallback: String, uploader: ObjectId }'
    ],
    dataFlow: [
      'Zero-DB Spatial Broadcast: Frontend emits spatial_move coordinate updates (~16Hz); server broadcasts position payload across workspace:${id} room instantly without DB write overhead.',
      'Proximity Avatar Collision: Frontend triggers avatar-collide when avatar bounds intersect; server validates positions and auto-opens direct 1-on-1 DM window on both clients.',
      'Multi-Tenant Authorization: Handshake validates dual JWT tokens (Master user auth + Workspace session token) and verifies role permissions (Manager, Supervisor, Team Member).',
      'Fail-Safe File Pipeline: Uploads process through Cloudinary SDK; if keys are unconfigured or fail, backend converts assets to inline Data-URI buffers automatically.'
    ],
    detailedArchitecture: [
      'Frontend Redux State Management: Organized into userSlice (auth & profile), workspaceSlice (active workspace & members), presenceSlice (16Hz avatar coordinates & spatial events), and teamSlice (channels, message logs & unread counters).',
      'Zero-DB High-Frequency Spatial Position Relaying: Spatial avatar movement events are emitted at ~16Hz over Socket.io to room workspace:${workspaceId}, bypassing database writes to eliminate latency and thread locking.',
      'Proximity Collision & Automatic DM Dispatch: Bounding-box intersection triggers avatar-collide socket events, causing the backend to dispatch an initiate_proximity_dm signal that opens a direct chat window on both clients.',
      'WebRTC SFU Video/Audio Huddles & Media CDN: Low-latency conference calls operate over SFU signaling (sfuSignaling.js), while Cloudinary handles image uploads with fail-safe Data-URI fallback processing.',
      'Integrated Gemini AI Copilot & RBAC Security: Google Gemini API (@google/genai) powers in-chat workspace assistance, secured by dual-token JWT middleware and granular RBAC for Managers, Supervisors, and Members.'
    ]
  }
};
