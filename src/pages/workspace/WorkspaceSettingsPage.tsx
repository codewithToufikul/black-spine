import React, { useState } from 'react';
import { useWorkspaceStore } from '../../store/useWorkspaceStore';
import { RoleName, WorkspaceUser } from '../../types';
import { Shield, Users, Clock, Check, Minus, Plus, Lock, Key, Server, FileText } from 'lucide-react';
import { VENTURES } from '../../data/venturesData';

interface PermissionRow {
  permission: string;
  category: string;
  roles: Record<RoleName, boolean>;
}

const PERMISSION_MATRIX: PermissionRow[] = [
  {
    permission: 'Create New Documents',
    category: 'Documentation',
    roles: {
      'Super Admin': true,
      'Organization Admin': true,
      'Venture Manager': true,
      'Developer': true,
      'Documentation Editor': true,
      'Viewer': false
    }
  },
  {
    permission: 'Edit / Publish Active Documents',
    category: 'Documentation',
    roles: {
      'Super Admin': true,
      'Organization Admin': true,
      'Venture Manager': true,
      'Developer': true,
      'Documentation Editor': true,
      'Viewer': false
    }
  },
  {
    permission: 'Delete / Archive Documents',
    category: 'Documentation',
    roles: {
      'Super Admin': true,
      'Organization Admin': true,
      'Venture Manager': true,
      'Developer': false,
      'Documentation Editor': false,
      'Viewer': false
    }
  },
  {
    permission: 'Upload & Manage Ecosystem Resources',
    category: 'Assets & Media',
    roles: {
      'Super Admin': true,
      'Organization Admin': true,
      'Venture Manager': true,
      'Developer': true,
      'Documentation Editor': false,
      'Viewer': false
    }
  },
  {
    permission: 'View Internal Architecture & Schemas',
    category: 'Technical Specs',
    roles: {
      'Super Admin': true,
      'Organization Admin': true,
      'Venture Manager': true,
      'Developer': true,
      'Documentation Editor': true,
      'Viewer': true
    }
  },
  {
    permission: 'Manage User Roles & Access Control',
    category: 'Governance',
    roles: {
      'Super Admin': true,
      'Organization Admin': true,
      'Venture Manager': false,
      'Developer': false,
      'Documentation Editor': false,
      'Viewer': false
    }
  },
  {
    permission: 'Publish Release Updates & Changelog',
    category: 'Governance',
    roles: {
      'Super Admin': true,
      'Organization Admin': true,
      'Venture Manager': true,
      'Developer': false,
      'Documentation Editor': false,
      'Viewer': false
    }
  }
];

export const WorkspaceSettingsPage: React.FC = () => {
  const { users, currentUser, setCurrentUserRole, activityLogs } = useWorkspaceStore();
  const [activeTab, setActiveTab] = useState<'matrix' | 'users' | 'audit' | 'policies'>('matrix');
  const [userList, setUserList] = useState<WorkspaceUser[]>(users);
  const [showInviteModal, setShowInviteModal] = useState(false);

  // Invite Form State
  const [inviteName, setInviteName] = useState('');
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState<RoleName>('Developer');
  const [inviteVenture, setInviteVenture] = useState<string>('ALL');

  const handleInviteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteName.trim() || !inviteEmail.trim()) return;

    const initials = inviteName
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);

    const newUser: WorkspaceUser = {
      id: `usr-${Date.now()}`,
      name: inviteName.trim(),
      email: inviteEmail.trim(),
      role: inviteRole,
      assignedVentures: inviteVenture === 'ALL' ? ['ALL'] : [inviteVenture],
      avatar: initials || 'BP',
      status: 'Active',
      lastActive: 'Just now'
    };

    setUserList([newUser, ...userList]);
    setInviteName('');
    setInviteEmail('');
    setShowInviteModal(false);
  };

  const rolesList: RoleName[] = [
    'Super Admin',
    'Organization Admin',
    'Venture Manager',
    'Developer',
    'Documentation Editor',
    'Viewer'
  ];

  return (
    <div className="space-y-8 max-w-6xl">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#202020]">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 bg-white inline-block"></span>
            <span className="text-[11px] font-mono tracking-widest uppercase text-[#A0A0A0]">
              CORPORATE GOVERNANCE & ACCESS
            </span>
          </div>
          <h1 className="text-2xl md:text-3xl font-light tracking-tight text-[#F5F5F5]">
            Workspace Settings & Roles
          </h1>
          <p className="text-xs text-[#A0A0A0] mt-1 max-w-xl">
            Configure permission matrices, inspect enterprise audit logs, and simulate organizational role access.
          </p>
        </div>

        {/* Current Active Role Indicator */}
        <div className="flex items-center gap-3 p-3 bg-[#101010] border border-[#252525]">
          <div className="w-8 h-8 bg-[#181818] border border-[#303030] flex items-center justify-center font-mono text-xs text-white">
            {currentUser.avatar}
          </div>
          <div>
            <div className="text-[10px] font-mono text-[#666] uppercase">Simulated Role</div>
            <div className="text-xs font-mono text-white font-medium">{currentUser.role}</div>
          </div>
          <div className="pl-2 border-l border-[#252525]">
            <select
              value={currentUser.role}
              onChange={(e) => setCurrentUserRole(e.target.value as RoleName)}
              className="bg-[#181818] border border-[#303030] text-[11px] font-mono text-white px-2 py-1 focus:outline-none"
            >
              {rolesList.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-[#202020] gap-6">
        <button
          onClick={() => setActiveTab('matrix')}
          className={`pb-3 text-xs font-mono uppercase tracking-wider flex items-center gap-2 border-b-2 transition-colors ${
            activeTab === 'matrix'
              ? 'border-white text-white font-medium'
              : 'border-transparent text-[#777] hover:text-[#BBB]'
          }`}
        >
          <Shield className="w-3.5 h-3.5" />
          Permissions Matrix
        </button>

        <button
          onClick={() => setActiveTab('users')}
          className={`pb-3 text-xs font-mono uppercase tracking-wider flex items-center gap-2 border-b-2 transition-colors ${
            activeTab === 'users'
              ? 'border-white text-white font-medium'
              : 'border-transparent text-[#777] hover:text-[#BBB]'
          }`}
        >
          <Users className="w-3.5 h-3.5" />
          Team Roster ({userList.length})
        </button>

        <button
          onClick={() => setActiveTab('audit')}
          className={`pb-3 text-xs font-mono uppercase tracking-wider flex items-center gap-2 border-b-2 transition-colors ${
            activeTab === 'audit'
              ? 'border-white text-white font-medium'
              : 'border-transparent text-[#777] hover:text-[#BBB]'
          }`}
        >
          <Clock className="w-3.5 h-3.5" />
          Audit Logs ({activityLogs.length})
        </button>

        <button
          onClick={() => setActiveTab('policies')}
          className={`pb-3 text-xs font-mono uppercase tracking-wider flex items-center gap-2 border-b-2 transition-colors ${
            activeTab === 'policies'
              ? 'border-white text-white font-medium'
              : 'border-transparent text-[#777] hover:text-[#BBB]'
          }`}
        >
          <Server className="w-3.5 h-3.5" />
          Workspace Configuration
        </button>
      </div>

      {/* TAB 1: PERMISSIONS MATRIX */}
      {activeTab === 'matrix' && (
        <div className="space-y-6">
          <div className="p-4 bg-[#101010] border border-[#202020] flex items-center justify-between text-xs">
            <p className="text-[#A0A0A0]">
              Role-Based Access Control (RBAC) governance enforced across all venture repositories.
            </p>
            <span className="text-[10px] font-mono text-[#666] uppercase">
              Standard: ISO/IEC 27001 MONOCHROME RBAC
            </span>
          </div>

          <div className="border border-[#202020] overflow-x-auto bg-[#101010]">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-[#202020] bg-[#141414] text-[10px] font-mono uppercase tracking-wider text-[#888888]">
                  <th className="p-4">Capability & Action</th>
                  <th className="p-4">Category</th>
                  {rolesList.map((r) => (
                    <th key={r} className="p-4 text-center whitespace-nowrap">
                      {r.replace(' ', '\n')}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1C1C1C] font-mono text-xs">
                {PERMISSION_MATRIX.map((row, idx) => (
                  <tr key={idx} className="hover:bg-[#141414]/50 transition-colors">
                    <td className="p-4 font-sans text-[#E5E5E5] font-normal">
                      {row.permission}
                    </td>
                    <td className="p-4 text-[10px] text-[#777] uppercase">
                      {row.category}
                    </td>
                    {rolesList.map((role) => {
                      const hasPerm = row.roles[role];
                      return (
                        <td key={role} className="p-4 text-center">
                          {hasPerm ? (
                            <span className="inline-flex items-center justify-center w-5 h-5 bg-[#181818] border border-[#333] text-white">
                              <Check className="w-3 h-3 text-white" />
                            </span>
                          ) : (
                            <span className="inline-flex items-center justify-center w-5 h-5 text-[#444]">
                              <Minus className="w-3 h-3" />
                            </span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: USER MANAGEMENT */}
      {activeTab === 'users' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between pb-2">
            <div>
              <h2 className="text-sm font-mono uppercase tracking-wider text-[#F5F5F5]">
                Active Workspace Users
              </h2>
              <p className="text-xs text-[#888888]">
                Team members with access credentials to BLACK SPINE central documentation.
              </p>
            </div>
            {['Super Admin', 'Organization Admin'].includes(currentUser.role) && (
              <button
                onClick={() => setShowInviteModal(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white text-black text-xs font-mono uppercase tracking-wider font-medium hover:bg-[#E5E5E5]"
              >
                <Plus className="w-3.5 h-3.5" />
                Invite Member
              </button>
            )}
          </div>

          <div className="border border-[#202020] overflow-x-auto bg-[#101010]">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-[#202020] bg-[#141414] text-[10px] font-mono uppercase tracking-wider text-[#888888]">
                  <th className="p-4">User</th>
                  <th className="p-4">Role</th>
                  <th className="p-4">Assigned Ventures</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Last Active</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1C1C1C]">
                {userList.map((user) => (
                  <tr key={user.id} className="hover:bg-[#141414]/50 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-7 h-7 bg-[#1C1C1C] border border-[#2D2D2D] flex items-center justify-center font-mono text-[11px] text-white">
                          {user.avatar}
                        </div>
                        <div>
                          <div className="text-xs font-medium text-white">{user.name}</div>
                          <div className="text-[11px] font-mono text-[#777]">{user.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 font-mono text-[11px] text-[#CCC]">
                      <span className="px-2 py-0.5 bg-[#161616] border border-[#292929]">
                        {user.role}
                      </span>
                    </td>
                    <td className="p-4 font-mono text-[11px] text-[#999]">
                      {user.assignedVentures.join(', ')}
                    </td>
                    <td className="p-4">
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-white">
                        <span className="w-1.5 h-1.5 bg-white"></span>
                        {user.status}
                      </span>
                    </td>
                    <td className="p-4 font-mono text-[11px] text-[#777]">
                      {user.lastActive}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: AUDIT ACTIVITY LOGS */}
      {activeTab === 'audit' && (
        <div className="space-y-6">
          <div className="pb-2">
            <h2 className="text-sm font-mono uppercase tracking-wider text-[#F5F5F5]">
              Cryptographic Audit Stream
            </h2>
            <p className="text-xs text-[#888888]">
              Immutable record of every document modification, resource upload, and policy change.
            </p>
          </div>

          <div className="space-y-2">
            {activityLogs.map((log) => (
              <div
                key={log.id}
                className="p-4 bg-[#101010] border border-[#202020] hover:border-[#303030] transition-colors flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs"
              >
                <div className="flex items-start gap-3">
                  <div className="p-1.5 bg-[#161616] border border-[#252525] mt-0.5">
                    <FileText className="w-3.5 h-3.5 text-[#AAA]" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-mono text-[11px] text-white font-medium">{log.userName}</span>
                      <span className="text-[10px] font-mono text-[#666] uppercase px-1.5 py-0.2 bg-[#161616] border border-[#252525]">
                        {log.userRole}
                      </span>
                    </div>
                    <div className="text-xs text-[#CCC]">
                      <span className="text-white font-mono">{log.action}: </span>
                      <span className="text-[#888] font-sans">"{log.target}"</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 font-mono text-[11px] text-[#666]">
                  <span className="px-2 py-0.5 bg-[#141414] border border-[#222] text-[#AAA] text-[10px] uppercase">
                    {log.ventureSlug}
                  </span>
                  <span>{log.timestamp}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: WORKSPACE POLICIES & CONFIG */}
      {activeTab === 'policies' && (
        <div className="space-y-6 max-w-3xl">
          <div className="p-6 bg-[#101010] border border-[#202020] space-y-4">
            <h3 className="text-sm font-mono uppercase tracking-wider text-white">
              Enterprise Governance Parameters
            </h3>
            
            <div className="space-y-4 pt-2">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-mono text-[#777] uppercase tracking-wider mb-1">
                    Organization Entity
                  </label>
                  <input
                    type="text"
                    disabled
                    value="BLACK SPINE HOLDINGS & VENTURES LTD."
                    className="w-full bg-[#161616] border border-[#252525] px-3 py-2 text-xs font-mono text-[#CCC]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono text-[#777] uppercase tracking-wider mb-1">
                    Central Domain
                  </label>
                  <input
                    type="text"
                    disabled
                    value="blackspine.internal / blackspine.io"
                    className="w-full bg-[#161616] border border-[#252525] px-3 py-2 text-xs font-mono text-[#CCC]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono text-[#777] uppercase tracking-wider mb-1">
                  Default Document Classification
                </label>
                <select
                  disabled
                  className="w-full bg-[#161616] border border-[#252525] px-3 py-2 text-xs font-mono text-[#CCC]"
                >
                  <option>CONFIDENTIAL — INTERNAL HOLDING ACCESS ONLY</option>
                  <option>RESTRICTED — VENTURE SPECIFIC</option>
                  <option>PUBLIC ARCHITECTURE</option>
                </select>
              </div>

              <div className="pt-2 text-xs text-[#888] leading-relaxed">
                All changes to core corporate governance require unanimous cryptographic signing from the executive board (Super Admin tier).
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Invite Member Modal */}
      {showInviteModal && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <div className="bg-[#121212] border border-[#2C2C2C] max-w-md w-full p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#202020]">
              <h2 className="text-sm font-mono uppercase tracking-wider text-white">
                Invite Workspace Member
              </h2>
              <button
                onClick={() => setShowInviteModal(false)}
                className="text-[#888] hover:text-white font-mono text-xs"
              >
                [ESC]
              </button>
            </div>

            <form onSubmit={handleInviteSubmit} className="space-y-4">
              <div>
                <label className="block text-[10px] font-mono text-[#888] uppercase tracking-wider mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={inviteName}
                  onChange={(e) => setInviteName(e.target.value)}
                  placeholder="e.g. Mahfuz Anam"
                  className="w-full bg-[#161616] border border-[#292929] px-3 py-2 text-xs text-white focus:outline-none focus:border-white font-sans"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono text-[#888] uppercase tracking-wider mb-1">
                  Corporate Email
                </label>
                <input
                  type="email"
                  required
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  placeholder="name@blackspine.com"
                  className="w-full bg-[#161616] border border-[#292929] px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-mono text-[#888] uppercase tracking-wider mb-1">
                    System Role
                  </label>
                  <select
                    value={inviteRole}
                    onChange={(e) => setInviteRole(e.target.value as RoleName)}
                    className="w-full bg-[#161616] border border-[#292929] px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-white"
                  >
                    {rolesList.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-mono text-[#888] uppercase tracking-wider mb-1">
                    Assigned Scope
                  </label>
                  <select
                    value={inviteVenture}
                    onChange={(e) => setInviteVenture(e.target.value)}
                    className="w-full bg-[#161616] border border-[#292929] px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-white"
                  >
                    <option value="ALL">ALL VENTURES</option>
                    {VENTURES.map((v) => (
                      <option key={v.slug} value={v.slug}>
                        {v.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-[#202020]">
                <button
                  type="button"
                  onClick={() => setShowInviteModal(false)}
                  className="px-4 py-2 border border-[#303030] text-xs font-mono text-[#888] hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-white text-black text-xs font-mono uppercase tracking-wider font-medium hover:bg-[#E5E5E5]"
                >
                  Issue Invitation
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
