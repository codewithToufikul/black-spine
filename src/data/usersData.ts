import { WorkspaceUser, ActivityLog } from '../types';

export const USERS: WorkspaceUser[] = [
  {
    id: 'usr-1',
    name: 'Toufikur Rahman',
    email: 'toufik@blackspine.com',
    role: 'Super Admin',
    assignedVentures: ['ALL'],
    avatar: 'TR',
    status: 'Active',
    lastActive: 'Just now'
  },
  {
    id: 'usr-2',
    name: 'S. K. Fahad',
    email: 'fahad@blackspine.com',
    role: 'Organization Admin',
    assignedVentures: ['ALL'],
    avatar: 'SF',
    status: 'Active',
    lastActive: '12 mins ago'
  },
  {
    id: 'usr-3',
    name: 'Arif Hasan',
    email: 'arif.h@flybook.com.bd',
    role: 'Venture Manager',
    assignedVentures: ['flybook'],
    avatar: 'AH',
    status: 'Active',
    lastActive: '1 hour ago'
  },
  {
    id: 'usr-4',
    name: 'Nadia Islam',
    email: 'nadia@hospitalcircle.com',
    role: 'Documentation Editor',
    assignedVentures: ['hospital-circle'],
    avatar: 'NI',
    status: 'Active',
    lastActive: '3 hours ago'
  },
  {
    id: 'usr-5',
    name: 'Tanvir Ahmed',
    email: 'tanvir@flyconnect.com',
    role: 'Developer',
    assignedVentures: ['fly-connect', 'dopain-tech'],
    avatar: 'TA',
    status: 'Active',
    lastActive: 'Yesterday'
  }
];

export const ACTIVITY_LOGS: ActivityLog[] = [
  {
    id: 'act-1',
    userName: 'Toufikur Rahman',
    userRole: 'Super Admin',
    action: 'Published Document',
    target: 'Multi-Vendor Marketplace & Advance Delivery Gateway (v2.2.0)',
    timestamp: '2026-11-26 12:45',
    ventureSlug: 'flybook'
  },
  {
    id: 'act-2',
    userName: 'Arif Hasan',
    userRole: 'Venture Manager',
    action: 'Updated Resource',
    target: 'EPS Payment Gateway Integration Guide (V5)',
    timestamp: '2026-11-26 11:30',
    ventureSlug: 'flybook'
  },
  {
    id: 'act-3',
    userName: 'Nadia Islam',
    userRole: 'Documentation Editor',
    action: 'Created Document',
    target: 'Clinical Workflow & OPD Serial Queue Management',
    timestamp: '2026-11-22 17:15',
    ventureSlug: 'hospital-circle'
  },
  {
    id: 'act-4',
    userName: 'Tanvir Ahmed',
    userRole: 'Developer',
    action: 'Updated Document',
    target: 'VoIP Signaling, CallKit Integration & Agora RTC (v1.6.0)',
    timestamp: '2026-11-24 14:02',
    ventureSlug: 'fly-connect'
  }
];
