export type VentureStatus = 'Active' | 'In Development' | 'Beta' | 'Planned';

export interface Venture {
  id: string;
  slug: string;
  name: string;
  code: string;
  industry: string;
  tagline: string;
  description: string;
  overview: string;
  purpose: string;
  coreCapabilities: string[];
  techStack: string[];
  architectureOverview: string;
  status: VentureStatus;
  headquarters: string;
  founded: string;
  docCount: number;
  resourceCount: number;
  officialUrlPlaceholder: string;
}

export type DocumentStatus = 'Published' | 'In Review' | 'Draft' | 'Archived';

export type DocumentCategory = 
  | 'Overview & Vision'
  | 'Product Documentation'
  | 'Features & Modules'
  | 'Technical Architecture'
  | 'API Documentation'
  | 'Database Schema'
  | 'Operations & Policies'
  | 'Development Roadmap';

export interface DocumentSection {
  id: string;
  title: string;
  content: string;
  codeSnippet?: {
    language: string;
    code: string;
  };
  callout?: {
    type: 'note' | 'warning' | 'info';
    text: string;
  };
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface VentureDocument {
  id: string;
  slug: string;
  ventureSlug: string;
  ventureName: string;
  title: string;
  category: DocumentCategory;
  status: DocumentStatus;
  version: string;
  author: string;
  lastUpdated: string;
  summary: string;
  readTime: string;
  sections: DocumentSection[];
  relatedDocSlugs: string[];
  tags: string[];
}

export type ResourceType = 'PDF' | 'BRAND' | 'TECHNICAL' | 'LEGAL' | 'DATA';

export interface EcosystemResource {
  id: string;
  title: string;
  ventureSlug: string;
  ventureName: string;
  type: ResourceType;
  fileFormat: string;
  fileSize: string;
  uploadedAt: string;
  author: string;
  description: string;
  status: 'Verified' | 'Draft' | 'Archived';
}

export interface EcosystemUpdate {
  id: string;
  title: string;
  ventureSlug: string;
  ventureName: string;
  date: string;
  category: 'Milestone' | 'Release' | 'Architecture' | 'Corporate' | 'Security';
  version?: string;
  summary: string;
  highlights: string[];
}

export type RoleName = 
  | 'Super Admin'
  | 'Organization Admin'
  | 'Venture Manager'
  | 'Developer'
  | 'Documentation Editor'
  | 'Viewer';

export interface WorkspaceUser {
  id: string;
  name: string;
  email: string;
  role: RoleName;
  assignedVentures: string[]; // slugs or 'ALL'
  avatar: string;
  status: 'Active' | 'Pending' | 'Suspended';
  lastActive: string;
}

export interface ActivityLog {
  id: string;
  userName: string;
  userRole: string;
  action: string;
  target: string;
  timestamp: string;
  ventureSlug: string;
}
