import { create } from 'zustand';
import { VentureDocument, EcosystemResource, WorkspaceUser, ActivityLog, RoleName } from '../types';
import { DOCUMENTS } from '../data/documentsData';
import { RESOURCES } from '../data/resourcesData';
import { USERS, ACTIVITY_LOGS } from '../data/usersData';

interface WorkspaceState {
  documents: VentureDocument[];
  resources: EcosystemResource[];
  users: WorkspaceUser[];
  activityLogs: ActivityLog[];
  
  // Navigation & Search State
  selectedVentureSlug: string | 'all';
  searchQuery: string;
  isSearchModalOpen: boolean;
  isSidebarOpen: boolean;
  currentUser: WorkspaceUser;

  // Actions
  setSelectedVentureSlug: (slug: string | 'all') => void;
  setSearchQuery: (query: string) => void;
  setIsSearchModalOpen: (open: boolean) => void;
  toggleSidebar: () => void;
  setCurrentUserRole: (role: RoleName) => void;
  
  // Document Operations
  addDocument: (doc: Omit<VentureDocument, 'id' | 'lastUpdated'>) => string;
  updateDocument: (id: string, updates: Partial<VentureDocument>) => void;
  deleteDocument: (id: string) => void;

  // Resource Operations
  addResource: (res: Omit<EcosystemResource, 'id' | 'uploadedAt'>) => void;
}

export const useWorkspaceStore = create<WorkspaceState>((set, get) => ({
  documents: DOCUMENTS,
  resources: RESOURCES,
  users: USERS,
  activityLogs: ACTIVITY_LOGS,
  
  selectedVentureSlug: 'all',
  searchQuery: '',
  isSearchModalOpen: false,
  isSidebarOpen: true,
  currentUser: USERS[0], // Default Super Admin

  setSelectedVentureSlug: (slug) => set({ selectedVentureSlug: slug }),
  setSearchQuery: (query) => set({ searchQuery: query }),
  setIsSearchModalOpen: (open) => set({ isSearchModalOpen: open }),
  toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
  
  setCurrentUserRole: (role) => {
    const matched = get().users.find((u) => u.role === role) || {
      ...get().currentUser,
      role
    };
    set({ currentUser: matched });
  },

  addDocument: (docData) => {
    const id = `doc-custom-${Date.now()}`;
    const newDoc: VentureDocument = {
      ...docData,
      id,
      lastUpdated: new Date().toISOString().split('T')[0],
    };

    const newLog: ActivityLog = {
      id: `act-${Date.now()}`,
      userName: get().currentUser.name,
      userRole: get().currentUser.role,
      action: 'Created Document',
      target: newDoc.title,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
      ventureSlug: newDoc.ventureSlug
    };

    set((state) => ({
      documents: [newDoc, ...state.documents],
      activityLogs: [newLog, ...state.activityLogs]
    }));

    return id;
  },

  updateDocument: (id, updates) => {
    set((state) => {
      const updatedDocs = state.documents.map((doc) => {
        if (doc.id === id) {
          return {
            ...doc,
            ...updates,
            lastUpdated: new Date().toISOString().split('T')[0]
          };
        }
        return doc;
      });

      const targetDoc = state.documents.find((d) => d.id === id);
      const newLog: ActivityLog = {
        id: `act-${Date.now()}`,
        userName: state.currentUser.name,
        userRole: state.currentUser.role,
        action: 'Modified Document',
        target: targetDoc?.title || id,
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
        ventureSlug: targetDoc?.ventureSlug || 'global'
      };

      return {
        documents: updatedDocs,
        activityLogs: [newLog, ...state.activityLogs]
      };
    });
  },

  deleteDocument: (id) => {
    set((state) => {
      const targetDoc = state.documents.find((d) => d.id === id);
      return {
        documents: state.documents.filter((d) => d.id !== id),
        activityLogs: [
          {
            id: `act-${Date.now()}`,
            userName: state.currentUser.name,
            userRole: state.currentUser.role,
            action: 'Archived Document',
            target: targetDoc?.title || id,
            timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
            ventureSlug: targetDoc?.ventureSlug || 'global'
          },
          ...state.activityLogs
        ]
      };
    });
  },

  addResource: (resData) => {
    const newRes: EcosystemResource = {
      ...resData,
      id: `res-${Date.now()}`,
      uploadedAt: new Date().toISOString().split('T')[0]
    };
    set((state) => ({
      resources: [newRes, ...state.resources]
    }));
  }
}));
