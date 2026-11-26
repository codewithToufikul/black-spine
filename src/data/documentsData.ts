import { VentureDocument } from '../types';

export const DOCUMENTS: VentureDocument[] = [
  // ==========================================
  // FLYBOOK DOCUMENTS
  // ==========================================
  {
    id: 'doc-fb-overview',
    slug: 'platform-overview',
    ventureSlug: 'flybook',
    ventureName: 'FLYBOOK',
    title: 'Platform Overview & Ecosystem Architecture',
    category: 'Overview & Vision',
    status: 'Published',
    version: '2.1.0',
    author: 'Principal Architect',
    lastUpdated: '2026-11-20',
    readTime: '6 min read',
    summary: 'Executive overview of FlyBook as an integrated social learning, physical book exchange, and digital commerce platform.',
    tags: ['Ecosystem', 'Overview', 'Mission', 'Core Architecture'],
    relatedDocSlugs: ['technical-architecture', 'ecommerce-marketplace', 'lms-learning-management'],
    sections: [
      {
        id: 'fb-ov-1',
        title: '1. Executive Summary',
        content: 'FlyBook is an all-in-one social learning and utility ecosystem designed to connect learners, educators, book enthusiasts, and merchants. The platform bridges physical and digital spaces by allowing users to list, discover, and exchange physical books via radius-based geolocation, access a rich cloud PDF and audiobook library, engage in structured video/audio courses with automated MCQ exams, and shop in a multi-vendor marketplace using earned FlyWallet coins.'
      },
      {
        id: 'fb-ov-2',
        title: '2. Core Platform Pillars',
        content: 'The platform operates around four foundational pillars that feed each other through gamified user participation:',
        table: {
          headers: ['Pillar', 'Primary Technology', 'Core Function'],
          rows: [
            ['Physical & Digital Library', 'Geolocation & S3 Stream', 'Geospatial radius book exchange, PDF reader, and cloud audiobook player'],
            ['E-Learning Management (LMS)', 'Video & Exam Engine', 'Course chapters, video lectures, automated MCQ testing, and certificate generation'],
            ['Social & Community Feed', 'Socket.io & Feed Graph', 'Post reactions, comment threads, interest communities, and direct messaging'],
            ['Marketplace & FlyWallet', 'EPS Gateway & Points', 'Multi-vendor catalog with coin-to-cash discount mechanics and advance delivery verification']
          ]
        }
      },
      {
        id: 'fb-ov-3',
        title: '3. Architectural Topology',
        content: 'The system is deployed across two primary client targets (React Native for iOS and Android, and a React + Vite web client) communicating with a central Node.js Express REST and WebSocket server. Media assets, including audio chapters and scanned book covers, are distributed across AWS S3 presigned storage and Cloudinary CDN.',
        callout: {
          type: 'note',
          text: 'Verified Architecture Note: Both the mobile app and web client share unified JWT token authorization and WebSocket room signaling to synchronize real-time updates and notification streams.'
        }
      }
    ]
  },
  {
    id: 'doc-fb-social',
    slug: 'social-platform',
    ventureSlug: 'flybook',
    ventureName: 'FLYBOOK',
    title: 'Social Platform & Community Engine',
    category: 'Features & Modules',
    status: 'Published',
    version: '1.8.4',
    author: 'Lead Mobile Engineer',
    lastUpdated: '2026-11-18',
    readTime: '5 min read',
    summary: 'Detailed specification of FlyBook social feeds, public opinions, role-based community hubs, and interaction mechanics.',
    tags: ['Social', 'Feed', 'Communities', 'Interactions'],
    relatedDocSlugs: ['communication-chat', 'platform-overview'],
    sections: [
      {
        id: 'fb-soc-1',
        title: '1. Feed Architecture & Post Types',
        content: 'FlyBook users can publish diverse post types across the global public feed or within dedicated community groups. Content types include standard text updates, multi-image carousels, book recommendation cards, course promotion attachments, and poll opinions. Every post supports bidirectional engagement including reactions, nested comments, and sharing.'
      },
      {
        id: 'fb-soc-2',
        title: '2. Topic-Based Communities',
        content: 'Communities are self-governing groups focused around specific genres, educational disciplines, or geographic reading circles. Community governance supports granular permissions:',
        table: {
          headers: ['Role', 'Permissions Matrix', 'Scope'],
          rows: [
            ['Main Admin', 'Full control: delete community, appoint admins, edit metadata', 'Global Community Scope'],
            ['Admin', 'Approve membership requests, pin posts, manage announcements', 'Operational Moderation'],
            ['Editor', 'Curate community courses, review shared study materials', 'Content Management'],
            ['Member', 'Publish discussion posts, interact, participate in polls', 'Standard Participation']
          ]
        }
      },
      {
        id: 'fb-soc-3',
        title: '3. Geospatial Discovery (Nearby Friends & Journey Map)',
        content: 'Integrating device coordinates with MongoDB 2dsphere indexes, FlyBook enables readers to discover fellow book lovers and shared physical books within configurable distance radii (1 km to 50 km). Privacy is strictly maintained: exact home coordinates are masked, and only relative distance brackets are exposed.'
      }
    ]
  },
  {
    id: 'doc-fb-comm',
    slug: 'communication-chat',
    ventureSlug: 'flybook',
    ventureName: 'FLYBOOK',
    title: 'Real-Time Communication & Notification Architecture',
    category: 'Features & Modules',
    status: 'Published',
    version: '2.0.1',
    author: 'Principal Architect',
    lastUpdated: '2026-11-22',
    readTime: '7 min read',
    summary: 'Socket.io messaging architecture, group channels, push notifications via Firebase FCM, and background wakefulness.',
    tags: ['Chat', 'Socket.io', 'Notifications', 'FCM'],
    relatedDocSlugs: ['social-platform', 'technical-architecture'],
    sections: [
      {
        id: 'fb-com-1',
        title: '1. Real-Time Signaling Pipeline',
        content: 'Private 1-on-1 conversations and multi-user discussion channels communicate over bidirectional WebSocket channels handled by Socket.io. Server-side connection pooling maintains socket-to-user maps, supporting typing indicators, real-time message read receipts, and online status beacons.'
      },
      {
        id: 'fb-com-2',
        title: '2. Socket Event Catalog',
        content: 'Key signaling events exchanged between FlyBook mobile client and fly-book-server:',
        codeSnippet: {
          language: 'typescript',
          code: `// Client joins private room\nsocket.emit("joinChannel", channelId);\n\n// Message dispatch\nsocket.emit("sendMessage", {\n  channelId: string,\n  senderId: string,\n  text: string,\n  attachments?: string[]\n});\n\n// Server broadcasts delivery\nsocket.to(\`channel_\${channelId}\`).emit("newMessage", messagePayload);\n\n// Typing indicator beacon\nsocket.emit("userTyping", { channelId, isTyping: true });`
        }
      },
      {
        id: 'fb-com-3',
        title: '3. Push Notification Fallback (FCM & Notifee)',
        content: 'When an intended recipient is offline or the mobile application is backgrounded, the server dispatches a high-priority Firebase Cloud Messaging (FCM) payload. The mobile client receives the payload via @notifee/react-native and renders an actionable local notification with direct in-app routing to the active conversation thread.'
      }
    ]
  },
  {
    id: 'doc-fb-lms',
    slug: 'lms-learning-management',
    ventureSlug: 'flybook',
    ventureName: 'FLYBOOK',
    title: 'Learning Management System (LMS) & Examination Engine',
    category: 'Product Documentation',
    status: 'Published',
    version: '1.5.0',
    author: 'Lead LMS Engineer',
    lastUpdated: '2026-11-15',
    readTime: '6 min read',
    summary: 'Comprehensive specification of FlyBook course chapters, video lectures, automated MCQ testing, manual grading, and PDF certificates.',
    tags: ['LMS', 'Courses', 'Exams', 'Certificates'],
    relatedDocSlugs: ['platform-overview', 'technical-architecture'],
    sections: [
      {
        id: 'fb-lms-1',
        title: '1. Curriculum Hierarchy',
        content: 'Courses in FlyBook follow a structured three-tier content model: Course ➔ Chapters ➔ Lessons. Lessons accommodate diverse media formats including streaming MP4 videos (hosted with Cloudinary HLS or S3), audio lectures, long-form reading guides, and downloadable PDF companion notes.'
      },
      {
        id: 'fb-lms-2',
        title: '2. Examination Engine & Auto-Grading',
        content: 'Instructors can embed exams within chapters or at the conclusion of a course module. The testing engine supports three distinct question formats:',
        table: {
          headers: ['Exam Type', 'Grading Mechanism', 'Validation Logic'],
          rows: [
            ['Multiple Choice (MCQ)', 'Instant Automated Evaluation', 'Matches submitted option array against encrypted answer key hash'],
            ['Written Essay', 'Manual Instructor Dashboard Review', 'Student uploads text/answersheet; instructor assigns marks and qualitative feedback'],
            ['Listening Comprehension', 'Audio-Timed Question Prompts', 'Synchronized audio playback with timed response window']
          ]
        }
      },
      {
        id: 'fb-lms-3',
        title: '3. Certificate Generation',
        content: 'Upon 100% course progression and achieving passing thresholds across all required exams, the server automatically executes a PDFKit generation pipeline. The student receives a verifiable PDF completion certificate stamped with a cryptographic credential hash and instructor signature.'
      }
    ]
  },
  {
    id: 'doc-fb-ecom',
    slug: 'ecommerce-marketplace',
    ventureSlug: 'flybook',
    ventureName: 'FLYBOOK',
    title: 'Multi-Vendor Marketplace & Advance Delivery Gateway',
    category: 'Features & Modules',
    status: 'Published',
    version: '2.2.0',
    author: 'Senior Systems Architect',
    lastUpdated: '2026-11-26',
    readTime: '8 min read',
    summary: 'Full documentation of the multi-vendor marketplace, FlyWallet coin gamification, and EPS payment gateway integration for mandatory advance delivery fees.',
    tags: ['E-commerce', 'FlyWallet', 'EPS Payment', 'Marketplace'],
    relatedDocSlugs: ['technical-architecture', 'platform-overview'],
    sections: [
      {
        id: 'fb-ec-1',
        title: '1. Multi-Vendor Model & Architecture',
        content: 'The FlyBook Marketplace operates as an integrated multi-vendor commercial ecosystem. Normal users can submit a vendor application (including trade license, bank info, and mobile payment numbers) to unlock the in-app SellerDashboard. Approved vendors manage product catalogs, inventory stocks, and order fulfillment status (Pending ➔ Processing ➔ Ready-to-Ship ➔ Shipped ➔ Delivered).'
      },
      {
        id: 'fb-ec-2',
        title: '2. FlyWallet Coin Redemption & Gamification',
        content: 'Coins earned through active reading, community contributions, and platform engagement can be redeemed as direct currency towards marketplace purchases at a fixed parity rate of 1 Coin = 1 BDT. Each product can define a maximum coin discount allowance (typically 20% to 30%).',
        callout: {
          type: 'warning',
          text: 'Verified Business Rule: When an order utilizes FlyWallet coins (coinsUsed > 0), standard Cash on Delivery (COD) is strictly prohibited. The customer MUST pay the delivery charge in advance via the online EPS gateway (bKash, Nagad, Cards) to mitigate fraudulent order cancellations and courier return losses.'
        }
      },
      {
        id: 'fb-ec-3',
        title: '3. EPS Payment Gateway Integration Workflow',
        content: 'Online transactions are executed through the Easy Payment System (EPS) payment gateway. The server computes an HMAC-SHA512 cryptographic x-hash header before initializing the session:',
        codeSnippet: {
          language: 'javascript',
          code: `// Server-side EPS Hash Calculation\nconst crypto = require("crypto");\nfunction generateXHash(dataToHash, hashKey) {\n  return crypto\n    .createHmac("sha512", Buffer.from(hashKey, "utf8"))\n    .update(String(dataToHash), "utf8")\n    .digest("base64");\n}\n\n// Initiating payment with EPS\nconst initRes = await epsService.initializePayment({\n  merchantTransactionId: "FB" + Date.now(),\n  totalAmount: deliveryCharges,\n  productName: "FlyBook Advance Delivery Charge",\n  successUrl: callbackUrl,\n  failUrl: callbackUrl + "&failed=true"\n});`
        }
      }
    ]
  },
  {
    id: 'doc-fb-job',
    slug: 'job-board',
    ventureSlug: 'flybook',
    ventureName: 'FLYBOOK',
    title: 'Job Board & Freelance Opportunity Marketplace',
    category: 'Product Documentation',
    status: 'Published',
    version: '1.2.0',
    author: 'Product Team',
    lastUpdated: '2026-11-10',
    readTime: '4 min read',
    summary: 'Overview of the FlyBook job portal connecting regional employers with skilled students and freelancers.',
    tags: ['Jobs', 'Freelancing', 'Recruitment', 'Career'],
    relatedDocSlugs: ['platform-overview'],
    sections: [
      {
        id: 'fb-jb-1',
        title: '1. Job Marketplace Purpose',
        content: 'The Job Board integrates education with economic opportunity. Students completing certified courses within the FlyBook LMS can directly showcase verified credential badges on their professional profile, increasing their visibility to recruiting organizations.'
      },
      {
        id: 'fb-jb-2',
        title: '2. Posting & Application Flow',
        content: 'Verified corporate accounts and community leaders can post full-time openings, internships, and freelance micro-tasks. Candidates apply using their FlyBook digital profile, including verified course certificates and community contributions.'
      }
    ]
  },
  {
    id: 'doc-fb-lib',
    slug: 'digital-library',
    ventureSlug: 'flybook',
    ventureName: 'FLYBOOK',
    title: 'Digital & Physical Book Exchange Engine',
    category: 'Product Documentation',
    status: 'Published',
    version: '1.9.0',
    author: 'Lead Mobile Architect',
    lastUpdated: '2026-11-21',
    readTime: '5 min read',
    summary: 'Documentation of the core book sharing mechanics, PDF streaming reader, and audiobook chapters.',
    tags: ['Library', 'Physical Exchange', 'PDF Reader', 'Audiobook'],
    relatedDocSlugs: ['platform-overview', 'technical-architecture'],
    sections: [
      {
        id: 'fb-dl-1',
        title: '1. Physical Book Sharing & Lending Lifecycle',
        content: 'Users list physical books on their virtual bookshelf with location metadata. Interested readers in the vicinity can request borrowing. The system tracks the complete exchange lifecycle, lending duration, and returns with history logging.'
      },
      {
        id: 'fb-dl-2',
        title: '2. Cloud PDF Reader & Streaming Audiobooks',
        content: 'PDFs are loaded with virtualized page renderers to guarantee smooth performance on low-end devices. Audiobooks are partitioned into chapters with streaming playback powered by AWS S3 presigned URLs, retaining playback checkpoints across sessions.'
      }
    ]
  },
  {
    id: 'doc-fb-tech',
    slug: 'technical-architecture',
    ventureSlug: 'flybook',
    ventureName: 'FLYBOOK',
    title: 'Technical Infrastructure & Engineering Specifications',
    category: 'Technical Architecture',
    status: 'Published',
    version: '2.4.0',
    author: 'Principal Architect',
    lastUpdated: '2026-11-26',
    readTime: '9 min read',
    summary: 'Detailed technical documentation of the repository structure, server endpoints, MongoDB data models, and deployment topology.',
    tags: ['Architecture', 'MongoDB', 'Node.js', 'React Native'],
    relatedDocSlugs: ['platform-overview', 'ecommerce-marketplace'],
    sections: [
      {
        id: 'fb-tech-1',
        title: '1. Ecosystem Repository Structure',
        content: 'The FlyBook ecosystem is organized as coordinated services within the Black Spine organization:',
        codeSnippet: {
          language: 'plaintext',
          code: `/Users/toufikxmac/project/\n├── FlyBook-App/                 # React Native mobile client (Android & iOS)\n├── fly-book-client/             # React 18 + Vite web client\n├── fly-book-server/             # Node.js Express REST API & WebSocket server\n├── flybook-hospital-portal/     # React 19 + TypeScript clinical OPD portal\n├── flyconnect-app/              # React Native VoIP audio/video calling client\n└── flyconnect-server/           # TypeScript Agora RTC token & signaling server`
        }
      },
      {
        id: 'fb-tech-2',
        title: '2. Core Database Collections (MongoDB Atlas)',
        content: 'Primary collections powering the backend application state:',
        table: {
          headers: ['Collection Name', 'Primary Purpose', 'Index Keys'],
          rows: [
            ['usersCollection', 'User credentials, profile, flyWallet balance', 'number (unique), email'],
            ['productsCollection', 'Marketplace catalog, prices, stocks, discount', 'category, stock, isFeatured'],
            ['ordersCollection', 'Order items, shipping, payment status, delivery', 'userId, orderStatus, createdAt'],
            ['coursesCollection', 'LMS course metadata, chapters, instructor', 'instructorId, category'],
            ['epsTransactionsCollection', 'Online payment sessions and gateway verifications', 'merchantTransactionId (unique)']
          ]
        }
      },
      {
        id: 'fb-tech-3',
        title: '3. Security & Token Verification',
        content: 'All state-mutating endpoints enforce verifyTokenEarly middleware validating standard RS256 / HS256 JWT tokens issued during SMS OTP phone or Firebase authentication. Transactions affecting the user’s coin wallet are executed within atomic MongoDB multi-document sessions.'
      }
    ]
  },

  // ==========================================
  // OTHER VENTURES DOCUMENTS
  // ==========================================
  {
    id: 'doc-fa-overview',
    slug: 'aviation-operations',
    ventureSlug: 'fly-aeronot',
    ventureName: 'FLY AERONOT',
    title: 'Aviation Dispatch & Flight Operations Platform',
    category: 'Overview & Vision',
    status: 'In Review',
    version: '0.9.1',
    author: 'Aeronautical Specialist',
    lastUpdated: '2026-11-12',
    readTime: '5 min read',
    summary: 'Conceptual documentation for regional flight coordination, dispatch logging, and aircraft scheduling.',
    tags: ['Aviation', 'Flight Operations', 'Dispatch'],
    relatedDocSlugs: [],
    sections: [
      {
        id: 'fa-1',
        title: '1. Operational Scope',
        content: 'Fly Aeronot models flight schedule management, airport coordination metrics, and regional charter logistics. It serves as an exploratory platform for digitalizing flight manifest workflows across South Asian regional corridors.'
      },
      {
        id: 'fa-2',
        title: '2. Technical Modules in Development',
        content: 'Core modules currently in active architectural planning include Aircraft Roster Tracking, Crew Duty Hour Compliance Logging, and METAR/TAF weather integration pipelines.'
      }
    ]
  },
  {
    id: 'doc-dt-overview',
    slug: 'enterprise-engineering',
    ventureSlug: 'dopain-tech',
    ventureName: 'DOPAIN TECH SOLUTION',
    title: 'Enterprise Architecture & Cloud Engineering Playbook',
    category: 'Technical Architecture',
    status: 'Published',
    version: '1.4.0',
    author: 'Head of Engineering',
    lastUpdated: '2026-11-19',
    readTime: '6 min read',
    summary: 'Engineering standards, cloud topologies, and microservice guidelines governing all Black Spine software ventures.',
    tags: ['Engineering', 'Cloud', 'Microservices', 'Standards'],
    relatedDocSlugs: [],
    sections: [
      {
        id: 'dt-1',
        title: '1. Group Engineering Philosophy',
        content: 'Dopain Tech establishes the technical standards followed across all Black Spine ventures: strict type safety, zero unnecessary dependencies, deterministic state management, and clear separation between presentation layers and backend signaling.'
      },
      {
        id: 'dt-2',
        title: '2. Infrastructure Blueprint',
        content: 'Services are packaged in lightweight OCI-compliant containers, hosted across AWS AP-Southeast clusters with Cloudflare edge caching for static assets and MongoDB Atlas replicas for high availability.'
      }
    ]
  },
  {
    id: 'doc-hc-overview',
    slug: 'clinical-portal',
    ventureSlug: 'hospital-circle',
    ventureName: 'HOSPITAL CIRCLE',
    title: 'Clinical Workflow & OPD Serial Queue Management',
    category: 'Product Documentation',
    status: 'Published',
    version: '1.1.0',
    author: 'Healthcare Solutions Lead',
    lastUpdated: '2026-11-22',
    readTime: '5 min read',
    summary: 'Operational guide for hospital administrators, receptionists, and doctors using the Hospital Circle portal.',
    tags: ['Healthcare', 'OPD Tickets', 'QR Verification', 'Queues'],
    relatedDocSlugs: [],
    sections: [
      {
        id: 'hc-1',
        title: '1. Clinical Reception Workflow',
        content: 'Patients booking doctor appointments via FlyBook receive an automated OPD ticket PDF containing a unique QR verification code. When the patient arrives at the clinic, the receptionist scans the code using the web portal (html5-qrcode), instantly checking in the patient.'
      },
      {
        id: 'hc-2',
        title: '2. Live Queue Calling & Audio Chimes',
        content: 'The portal maintains real-time WebSocket state with the doctor consultation room. When a doctor presses "Call Next Patient", an audio chime rings at the reception desk, and the patient’s serial status advances to "Serving" across connected mobile devices.'
      }
    ]
  },
  {
    id: 'doc-fc-overview',
    slug: 'voip-webrtc-architecture',
    ventureSlug: 'fly-connect',
    ventureName: 'FLY CONNECT',
    title: 'VoIP Signaling, CallKit Integration & Agora RTC',
    category: 'Technical Architecture',
    status: 'Published',
    version: '1.6.0',
    author: 'VoIP Systems Lead',
    lastUpdated: '2026-11-24',
    readTime: '7 min read',
    summary: 'Technical specification of FlyConnect native call waking, CallKeep, Agora dynamic security tokens, and low-latency audio/video media pipelines.',
    tags: ['VoIP', 'Agora', 'CallKit', 'WebRTC'],
    relatedDocSlugs: [],
    sections: [
      {
        id: 'fc-1',
        title: '1. Native Call Interaction (CallKit & ConnectionService)',
        content: 'FlyConnect utilizes @react-native-callkeep/callkeep to display the native iOS incoming call screen and Android TelecomManager connection service, allowing users to answer incoming calls directly from the lock screen.'
      },
      {
        id: 'fc-2',
        title: '2. Background Device Waking via APN VoIP',
        content: 'Apple requires high-priority VoIP push notifications to wake apps in background states. FlyConnect-server dispatches dedicated VoIP payloads via Apple Push Notification service (APN) using AuthKey .p8 credentials, ensuring 100% ring reliability.'
      }
    ]
  },
  {
    id: 'doc-bt-overview',
    slug: 'merchant-ledger-compliance',
    ventureSlug: 'b-trade-port',
    ventureName: 'B. TRADE PORT',
    title: 'Merchant Reconciliation & Commercial Ledger Guidelines',
    category: 'Operations & Policies',
    status: 'In Review',
    version: '0.8.0',
    author: 'Finance & Compliance Officer',
    lastUpdated: '2026-11-17',
    readTime: '6 min read',
    summary: 'Accounting procedures, payout settlement thresholds, and tax compliance records for marketplace merchant ecosystems.',
    tags: ['Finance', 'Ledger', 'Reconciliation', 'Compliance'],
    relatedDocSlugs: [],
    sections: [
      {
        id: 'bt-1',
        title: '1. Merchant Settlement Lifecycle',
        content: 'Vendor transactions are reconciled weekly. Delivery confirmation signals emitted by logistics providers trigger escrow release into vendor settlement balances, less commission and platform fees.'
      },
      {
        id: 'bt-2',
        title: '2. Audit Trail & Cryptographic Verification',
        content: 'Every transaction is timestamped and signed with SHA-256 verification hashes to ensure immutability and complete compliance with regional commercial finance mandates.'
      }
    ]
  }
];
