import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Logo } from '../common/Logo';
import { useWorkspaceStore } from '../../store/useWorkspaceStore';
import { VENTURES } from '../../data/venturesData';
import { 
  LayoutDashboard, 
  BookOpen, 
  FileText, 
  FolderArchive, 
  Bell, 
  Settings, 
  PlusCircle, 
  ChevronRight, 
  Layers,
  ArrowLeft,
  X
} from 'lucide-react';

export const WorkspaceSidebar: React.FC = () => {
  const location = useLocation();
  const { 
    isSidebarOpen, 
    toggleSidebar, 
    selectedVentureSlug, 
    setSelectedVentureSlug,
    currentUser 
  } = useWorkspaceStore();

  const isCurrent = (path: string) => location.pathname === path;

  return (
    <>
      {/* Mobile Backdrop */}
      {isSidebarOpen && (
        <div
          onClick={toggleSidebar}
          className="fixed inset-0 bg-[#000000]/70 z-40 lg:hidden"
        />
      )}

      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 w-72 bg-[#0A0A0A] border-r border-[#202020] flex flex-col transition-transform duration-200 lg:translate-x-0 ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Workspace Brand Header */}
        <div className="h-16 px-6 border-b border-[#202020] flex items-center justify-between">
          <Logo size="sm" showSubtitle={false} />
          <button
            onClick={toggleSidebar}
            className="lg:hidden p-1.5 text-[#666666] hover:text-[#FFFFFF]"
          >
            <X size={18} />
          </button>
        </div>

        {/* Global Navigation Link back to Corporate */}
        <div className="p-4 border-b border-[#1A1A1A]">
          <Link
            to="/"
            className="flex items-center gap-2 px-3 py-2 text-xs font-mono text-[#888888] hover:text-[#F5F5F5] hover:bg-[#141414] transition-colors"
          >
            <ArrowLeft size={13} />
            <span>EXIT TO CORPORATE SITE</span>
          </Link>
        </div>

        {/* Sidebar Navigation Body */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-6">
          {/* Main Core Links */}
          <div className="space-y-1">
            <span className="px-3 text-[10px] font-mono tracking-widest text-[#555555] uppercase block mb-1">
              PORTAL DASHBOARD
            </span>

            <Link
              to="/workspace"
              className={`flex items-center gap-2.5 px-3 py-2 text-xs font-medium rounded-none transition-colors ${
                isCurrent('/workspace')
                  ? 'bg-[#1C1C1C] text-[#FFFFFF] font-semibold border-l-2 border-[#FFFFFF]'
                  : 'text-[#999999] hover:text-[#FFFFFF] hover:bg-[#121212]'
              }`}
            >
              <LayoutDashboard size={15} className="text-[#777777]" />
              <span>Workspace Overview</span>
            </Link>

            <Link
              to="/workspace/documents"
              className={`flex items-center gap-2.5 px-3 py-2 text-xs font-medium transition-colors ${
                isCurrent('/workspace/documents')
                  ? 'bg-[#1C1C1C] text-[#FFFFFF] font-semibold border-l-2 border-[#FFFFFF]'
                  : 'text-[#999999] hover:text-[#FFFFFF] hover:bg-[#121212]'
              }`}
            >
              <FileText size={15} className="text-[#777777]" />
              <span>All Documents</span>
            </Link>

            <Link
              to="/workspace/resources"
              className={`flex items-center gap-2.5 px-3 py-2 text-xs font-medium transition-colors ${
                isCurrent('/workspace/resources')
                  ? 'bg-[#1C1C1C] text-[#FFFFFF] font-semibold border-l-2 border-[#FFFFFF]'
                  : 'text-[#999999] hover:text-[#FFFFFF] hover:bg-[#121212]'
              }`}
            >
              <FolderArchive size={15} className="text-[#777777]" />
              <span>Resource & File Library</span>
            </Link>

            <Link
              to="/workspace/updates"
              className={`flex items-center gap-2.5 px-3 py-2 text-xs font-medium transition-colors ${
                isCurrent('/workspace/updates')
                  ? 'bg-[#1C1C1C] text-[#FFFFFF] font-semibold border-l-2 border-[#FFFFFF]'
                  : 'text-[#999999] hover:text-[#FFFFFF] hover:bg-[#121212]'
              }`}
            >
              <Bell size={15} className="text-[#777777]" />
              <span>Ecosystem Updates</span>
            </Link>
          </div>

          {/* Ventures Tree */}
          <div className="space-y-1">
            <div className="flex items-center justify-between px-3 mb-1">
              <span className="text-[10px] font-mono tracking-widest text-[#555555] uppercase">
                VENTURE DOCS
              </span>
              <span className="text-[10px] font-mono text-[#444444]">06 ENTITIES</span>
            </div>

            <div className="space-y-0.5">
              {VENTURES.map((v) => {
                const isSelected = selectedVentureSlug === v.slug;
                const isVentureDocPath = location.pathname.includes(`/workspace/ventures/${v.slug}`);

                return (
                  <Link
                    key={v.id}
                    to={`/workspace/ventures/${v.slug}/docs`}
                    onClick={() => setSelectedVentureSlug(v.slug)}
                    className={`flex items-center justify-between px-3 py-2 text-xs transition-colors ${
                      isSelected || isVentureDocPath
                        ? 'bg-[#181818] text-[#FFFFFF] font-semibold'
                        : 'text-[#888888] hover:text-[#FFFFFF] hover:bg-[#121212]'
                    }`}
                  >
                    <div className="flex items-center gap-2 truncate">
                      <span className="w-1.5 h-1.5 bg-[#444444] rounded-full" />
                      <span className="truncate">{v.name}</span>
                    </div>
                    <span className="text-[10px] font-mono text-[#555555] px-1.5 py-0.5 bg-[#121212] border border-[#222222]">
                      {v.docCount}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* System & Governance */}
          <div className="space-y-1 pt-2 border-t border-[#161616]">
            <span className="px-3 text-[10px] font-mono tracking-widest text-[#555555] uppercase block mb-1">
              GOVERNANCE & ROLES
            </span>

            <Link
              to="/workspace/settings"
              className={`flex items-center gap-2.5 px-3 py-2 text-xs font-medium transition-colors ${
                isCurrent('/workspace/settings')
                  ? 'bg-[#1C1C1C] text-[#FFFFFF] font-semibold border-l-2 border-[#FFFFFF]'
                  : 'text-[#999999] hover:text-[#FFFFFF] hover:bg-[#121212]'
              }`}
            >
              <Settings size={15} className="text-[#777777]" />
              <span>Roles & Access Control</span>
            </Link>
          </div>
        </div>

        {/* User Card in Footer */}
        <div className="p-4 border-t border-[#202020] bg-[#080808]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-[#181818] border border-[#2D2D2D] flex items-center justify-center font-mono font-bold text-xs text-[#F5F5F5]">
              {currentUser.avatar}
            </div>
            <div className="flex-1 truncate">
              <span className="block text-xs font-bold text-[#F5F5F5] truncate">
                {currentUser.name}
              </span>
              <span className="block text-[10px] font-mono text-[#777777] uppercase truncate">
                {currentUser.role}
              </span>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};
