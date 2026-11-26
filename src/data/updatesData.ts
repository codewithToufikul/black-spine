import { EcosystemUpdate } from '../types';

export const UPDATES: EcosystemUpdate[] = [
  {
    id: 'upd-1',
    title: 'FlyBook Advance Delivery Charge & EPS Payment Gateway Implemented',
    ventureSlug: 'flybook',
    ventureName: 'FLYBOOK',
    date: '2026-11-26',
    category: 'Release',
    version: 'v2.2.0',
    summary: 'Successfully integrated EPS (Easy Payment System) payment gateway to mandate online payment of delivery fees whenever users redeem FlyWallet coins.',
    highlights: [
      'Implemented HMAC-SHA512 x-hash calculation and token caching in fly-book-server',
      'Developed native EPSPayment WebView screen for seamless in-app bKash, Nagad, and Card checkout',
      'Enforced server-side policy preventing zero-advance Cash on Delivery when using coins'
    ]
  },
  {
    id: 'upd-2',
    title: 'Hospital Circle QR Verification & Live Queue Chime Released',
    ventureSlug: 'hospital-circle',
    ventureName: 'HOSPITAL CIRCLE',
    date: '2026-11-22',
    category: 'Milestone',
    version: 'v1.1.0',
    summary: 'Deployed the complete receptionist web portal featuring html5-qrcode camera scanning and automated sound alerts for doctor serial calls.',
    highlights: [
      'Zero-latency WebSocket notifications between doctor consultation desks and reception counters',
      'Dynamic PDF ticket generation with verifiable cryptographic QR barcodes',
      'Daily patient attendance and department revenue analytics dashboard'
    ]
  },
  {
    id: 'upd-3',
    title: 'FlyConnect APN VoIP Waking Engine Validated on iOS 18+',
    ventureSlug: 'fly-connect',
    ventureName: 'FLY CONNECT',
    date: '2026-11-24',
    category: 'Architecture',
    version: 'v1.6.0',
    summary: 'Resolved background app termination issues by migrating to APN VoIP push notifications, ensuring native lock-screen CallKit display.',
    highlights: [
      'Native CallKeep integration supporting full-screen iOS and Android incoming call UI',
      'Dynamic Agora RTC token issuance microservice running in TypeScript Node.js',
      'Ultra-low audio latency verified on 3G, 4G, and Wi-Fi networks'
    ]
  },
  {
    id: 'upd-4',
    title: 'Black Spine Corporate Ecosystem Platform Phase 1 Formalized',
    ventureSlug: 'dopain-tech',
    ventureName: 'DOPAIN TECH SOLUTION',
    date: '2026-11-26',
    category: 'Corporate',
    version: 'v1.0.0',
    summary: 'Initiated the central group knowledge platform to unify documentation, venture governance, and architecture standards.',
    highlights: [
      'Strict editorial monochromatic design system with zero decorative gradients',
      'Dual portal architecture: Public Corporate HQ and Central Workspace Documentation',
      'Interactive document authoring, resource management, and role-based permissions matrix'
    ]
  }
];
