import { EcosystemResource } from '../types';

export const RESOURCES: EcosystemResource[] = [
  {
    id: 'res-fb-brand',
    title: 'FlyBook Brand Identity & Vector Asset Kit',
    ventureSlug: 'flybook',
    ventureName: 'FLYBOOK',
    type: 'BRAND',
    fileFormat: 'ZIP / SVG / AI',
    fileSize: '14.2 MB',
    uploadedAt: '2026-10-15',
    author: 'Design Direction',
    description: 'Master vector logo package, dark/light icon assets, color guidelines, and typography scales for FlyBook.',
    status: 'Verified'
  },
  {
    id: 'res-fb-eps-spec',
    title: 'EPS Payment Gateway Integration Guide (V5)',
    ventureSlug: 'flybook',
    ventureName: 'FLYBOOK',
    type: 'TECHNICAL',
    fileFormat: 'PDF',
    fileSize: '2.8 MB',
    uploadedAt: '2026-11-26',
    author: 'Principal Architect',
    description: 'Official EPS merchant API documentation covering HMAC-SHA512 x-hash generation, token acquisition, and advance delivery fee validation.',
    status: 'Verified'
  },
  {
    id: 'res-hc-opd-spec',
    title: 'Hospital Circle OPD Serial & QR Verification Blueprint',
    ventureSlug: 'hospital-circle',
    ventureName: 'HOSPITAL CIRCLE',
    type: 'TECHNICAL',
    fileFormat: 'PDF',
    fileSize: '3.1 MB',
    uploadedAt: '2026-11-18',
    author: 'Healthcare Lead',
    description: 'Technical schema for QR ticket rendering, receptionist scanner validation, and WebSocket queue chime integration.',
    status: 'Verified'
  },
  {
    id: 'res-fc-callkit',
    title: 'FlyConnect VoIP APN & CallKit Integration Manual',
    ventureSlug: 'fly-connect',
    ventureName: 'FLY CONNECT',
    type: 'TECHNICAL',
    fileFormat: 'PDF',
    fileSize: '4.5 MB',
    uploadedAt: '2026-11-20',
    author: 'VoIP Systems Team',
    description: 'Step-by-step implementation guide for iOS APN VoIP certificates, background waking mechanisms, and Agora token generation.',
    status: 'Verified'
  },
  {
    id: 'res-dt-handbook',
    title: 'Black Spine Engineering Playbook & Code Review Standard',
    ventureSlug: 'dopain-tech',
    ventureName: 'DOPAIN TECH SOLUTION',
    type: 'LEGAL',
    fileFormat: 'PDF',
    fileSize: '1.9 MB',
    uploadedAt: '2026-11-01',
    author: 'VP Engineering',
    description: 'Mandatory software standards: TypeScript rigor, zero gradient UI principles, microservice boundaries, and database indexing.',
    status: 'Verified'
  },
  {
    id: 'res-bt-tax-guide',
    title: 'Multi-Vendor Settlement & Regional Tax Framework',
    ventureSlug: 'b-trade-port',
    ventureName: 'B. TRADE PORT',
    type: 'LEGAL',
    fileFormat: 'PDF',
    fileSize: '2.4 MB',
    uploadedAt: '2026-11-14',
    author: 'Finance Director',
    description: 'Compliance policy for merchant escrow holding, platform commissions, VAT deduction, and ledger transparency.',
    status: 'Verified'
  }
];
