import { Venture } from '../types';

export const VENTURES: Venture[] = [
  {
    id: 'v-flybook',
    slug: 'flybook',
    name: 'FLYBOOK',
    code: 'FB-01',
    industry: 'Social & Digital Knowledge Platform',
    tagline: 'A comprehensive social learning ecosystem uniting book sharing, e-learning, and community commerce.',
    description: 'FlyBook is an integrated social knowledge platform combining physical book exchange, digital PDF reading, audiobook streaming, e-learning management with proctored examinations, multi-vendor marketplace, and localized community networking.',
    overview: 'FlyBook serves as a multi-faceted digital platform connecting learners, educators, book enthusiasts, independent vendors, and community members. Built with a unified mobile application (React Native) and web client, it facilitates peer-to-peer physical book sharing with geospatial radius discovery alongside an advanced LMS with auto-grading capabilities.',
    purpose: 'To democratize access to reading materials, education, and micro-commerce across emerging markets through sustainable peer-to-peer networks and community-driven knowledge sharing.',
    coreCapabilities: [
      'Peer-to-Peer Physical Book Exchange & Tracking',
      'Digital PDF Library & Cloud Audiobook Streaming',
      'Comprehensive LMS with Video/Audio Lectures & Auto-grading Exams',
      'Multi-Vendor E-Commerce Marketplace with Coin Gamification',
      'Social Community Feeds, Discussion Channels & Real-Time Messaging',
      'Healthcare Serial Booking (MyHospital OPD Ticket Generation)'
    ],
    techStack: [
      'React Native (iOS & Android)',
      'React (Vite)',
      'Node.js & Express',
      'MongoDB Atlas',
      'Socket.io (WebSockets)',
      'Firebase (Auth & Cloud Messaging)',
      'AWS S3 & Cloudinary'
    ],
    architectureOverview: 'Client-server architecture featuring dual client interfaces (React Native mobile and React web) interfacing with a central Node.js REST API and WebSocket signaling service. Data persistence is backed by MongoDB with binary asset storage distributed across AWS S3 and Cloudinary CDN.',
    status: 'Active',
    headquarters: 'Dhaka, Bangladesh',
    founded: '2024',
    docCount: 8,
    resourceCount: 6,
    officialUrlPlaceholder: 'https://flybook.com.bd'
  },
  {
    id: 'v-fly-aeronot',
    slug: 'fly-aeronot',
    name: 'FLY AERONOT',
    code: 'FA-02',
    industry: 'Aviation & Aerospace Technologies',
    tagline: 'Next-generation aviation services, aeronautical intelligence, and flight operations infrastructure.',
    description: 'Fly Aeronot is an aviation-focused venture exploring aeronautical management systems, regional aviation connectivity, flight operations software, and air logistics coordination.',
    overview: 'Fly Aeronot is strategically positioned to modernize regional flight operations and aeronautical logistics through custom data systems, route optimization algorithms, and charter operational software tailored for emerging aviation corridors.',
    purpose: 'To enhance aerial logistics efficiency and accessibility by integrating intelligent flight coordination tools with verified regional air operators.',
    coreCapabilities: [
      'Flight Operations Management Workflow',
      'Air Charter Logistics & Route Dispatch Modeling',
      'Aeronautical Data Integration & Weather Tracking',
      'Fleet Maintenance Schedule Logging',
      'Crew Certification & Compliance Verification'
    ],
    techStack: [
      'React & TypeScript',
      'Go / Node.js Microservices',
      'PostgreSQL & PostGIS',
      'WebSocket Telemetry Feeds',
      'Leaflet / Mapbox Geospatial'
    ],
    architectureOverview: 'Distributed microservices architecture utilizing geospatial databases for coordinate tracking, high-availability telemetry intake workers, and role-based dispatcher consoles.',
    status: 'In Development',
    headquarters: 'Dhaka, Bangladesh',
    founded: '2025',
    docCount: 4,
    resourceCount: 3,
    officialUrlPlaceholder: 'https://flyaeronot.com [Placeholder]'
  },
  {
    id: 'v-dopain-tech',
    slug: 'dopain-tech',
    name: 'DOPAIN TECH SOLUTION',
    code: 'DT-03',
    industry: 'Technology & Enterprise Solutions',
    tagline: 'High-performance engineering, enterprise cloud solutions, and digital transformation architecture.',
    description: 'Dopain Tech Solution is the primary engineering and technology services powerhouse within the Black Spine group, providing foundational systems architecture, custom software development, and technical consulting.',
    overview: 'Dopain Tech functions as both an internal technology incubator for Black Spine ventures and an external enterprise engineering partner, developing resilient distributed backends, real-time communications infrastructure, and specialized web/mobile products.',
    purpose: 'To deliver mission-critical software engineering, scalable cloud topologies, and secure technical architectures that power group ventures and institutional partners.',
    coreCapabilities: [
      'Full-Stack Distributed Systems Engineering',
      'Real-Time VoIP & WebRTC Communications Infrastructure',
      'Cloud Architecture & DevOps Container Orchestration',
      'Enterprise API Integration & Middleware Development',
      'Security Auditing & Code Vulnerability Remediation'
    ],
    techStack: [
      'Node.js & TypeScript',
      'Python & Go',
      'Docker & Kubernetes',
      'MongoDB, PostgreSQL, Redis',
      'AWS & Google Cloud Platform'
    ],
    architectureOverview: 'Standardized containerized services pipeline with CI/CD automated test suites, centralized telemetry logging, and robust API gateway reverse-proxies.',
    status: 'Active',
    headquarters: 'Dhaka, Bangladesh',
    founded: '2024',
    docCount: 5,
    resourceCount: 4,
    officialUrlPlaceholder: 'https://dopaintech.com [Placeholder]'
  },
  {
    id: 'v-hospital-circle',
    slug: 'hospital-circle',
    name: 'HOSPITAL CIRCLE',
    code: 'HC-04',
    industry: 'Healthcare & Clinical Management',
    tagline: 'Digital clinical workflow, outpatient queue management, and patient-doctor connectivity.',
    description: 'Hospital Circle is a healthcare-focused management system and portal enabling hospitals and clinics to manage doctor schedules, outpatient tickets, live queues, and patient verifications via digital QR codes.',
    overview: 'Hospital Circle bridges patient access and clinic operations through a dual interface: mobile app integration for patient booking and a dedicated web management portal for hospital receptionists and consulting doctors. It features audio notifications for queue shifts and instant QR verification.',
    purpose: 'To reduce hospital congestion, streamline OPD consultation serials, and enhance transparency in medical service delivery.',
    coreCapabilities: [
      'Hospital & Doctor Profile Configuration',
      'Automated OPD Ticket PDF Generation with QR Code Verification',
      'Real-Time Patient Queue Calling & Status Updating via WebSockets',
      'Hospital Receptionist Web Scanner Interface (HTML5-QRCode)',
      'Clinical Consultation Volume & Financial Reporting'
    ],
    techStack: [
      'React 19 & TypeScript (Vite)',
      'Node.js & Express API',
      'Socket.io Real-time Signals',
      'HTML5-QRCode Camera Scanner',
      'PDFKit Document Generator'
    ],
    architectureOverview: 'Responsive hospital desk portal connecting through authenticated WebSocket rooms for instantaneous ticket notifications, alongside secure REST endpoints for doctor roster management.',
    status: 'Active',
    headquarters: 'Dhaka, Bangladesh',
    founded: '2025',
    docCount: 5,
    resourceCount: 3,
    officialUrlPlaceholder: 'https://hospitalcircle.com [Placeholder]'
  },
  {
    id: 'v-fly-connect',
    slug: 'fly-connect',
    name: 'FLY CONNECT',
    code: 'FC-05',
    industry: 'Telecommunications & VoIP',
    tagline: 'High-definition voice, video calling, and instant communication with native OS CallKit integration.',
    description: 'Fly Connect is a dedicated mobile communications application delivering ultra-low-latency 1-on-1 and group voice/video calls, accompanied by instant messaging and native device call-waking mechanisms.',
    overview: 'Fly Connect is engineered for seamless call completion under varying network bandwidths. Utilizing the Agora RTC engine alongside Apple APN VoIP push and Android ConnectionService (via CallKeep), it delivers standard phone-call behavior even when apps are terminated.',
    purpose: 'To provide reliable, high-clarity voice and video connectivity without telecom airtime barriers, integrated directly with platform identity.',
    coreCapabilities: [
      'Low-Latency 1-on-1 & Group Audio/Video Calls (Agora RTC)',
      'Native Incoming Call Screen (iOS CallKit & Android CallKeep)',
      'Background Call Waking via APN VoIP & FCM High-Priority Push',
      'Real-Time Text Messaging with Socket.io WebSockets',
      'Call History Logging & Signaling State Machine'
    ],
    techStack: [
      'React Native (Android & iOS)',
      'TypeScript Node.js Express',
      'Agora RTC SDK',
      'React Native CallKeep & InCall Manager',
      'Apple Push Notification (APN) & Firebase FCM'
    ],
    architectureOverview: 'Decoupled signaling microservice managing Agora dynamic security tokens, WebRTC media relays, and bidirectional push notifications for locked device wakefulness.',
    status: 'Active',
    headquarters: 'Dhaka, Bangladesh',
    founded: '2025',
    docCount: 6,
    resourceCount: 4,
    officialUrlPlaceholder: 'https://flyconnect.com [Placeholder]'
  },
  {
    id: 'v-b-trade-port',
    slug: 'b-trade-port',
    name: 'B. TRADE PORT',
    code: 'BT-06',
    industry: 'Financial Management & Trade Services',
    tagline: 'Modern commercial bookkeeping, merchant transaction processing, and business asset management.',
    description: 'B. Trade Port is a financial management venture structured to handle corporate treasury operations, merchant reconciliation, cross-border commercial transactions, and business ledger management.',
    overview: 'B. Trade Port focuses on providing transparency and financial discipline across enterprise transactions, merchant settlement flows, and digital asset tracking within the group ecosystem and associated trade partners.',
    purpose: 'To ensure transparent corporate fiscal oversight, streamlined merchant pay-outs, and resilient financial ledger tracking for multi-entity ventures.',
    coreCapabilities: [
      'Multi-Entity Ledger & Account Reconciliation',
      'Merchant Settlement Verification & Payout Automation',
      'Transaction Status Ingestion & Multi-Gateway Auditing',
      'Financial Compliance & Tax Record Generation',
      'Corporate Cashflow Tracking & Executive Analytics'
    ],
    techStack: [
      'React & TypeScript Dashboard',
      'Secure Node.js Financial API',
      'PostgreSQL (ACID-compliant Ledger)',
      'Redis Distributed Locking',
      'HMAC-SHA512 Bank Gateway Connectors'
    ],
    architectureOverview: 'Strictly audited ledger architecture utilizing double-entry bookkeeping schemas, cryptographic HMAC checksum validation for external webhooks, and granular audit trail logs.',
    status: 'In Development',
    headquarters: 'Dhaka, Bangladesh',
    founded: '2025',
    docCount: 4,
    resourceCount: 3,
    officialUrlPlaceholder: 'https://btradeport.com [Placeholder]'
  }
];
