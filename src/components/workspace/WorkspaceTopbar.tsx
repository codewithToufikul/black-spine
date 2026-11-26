import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useWorkspaceStore } from '../../store/useWorkspaceStore';
import { RoleName } from '../../types';
import { Search, Menu, Plus, UserCheck, Shield } from 'lucide-react';

export const WorkspaceTopbar: React.FC = () => {
  const location = useLocation();
  const { toggleSidebar, setIsSearchModalOpen, currentUser, setCurrentUserRole } = useWorkspaceStore();

  const getBreadcrumbs = () => {
    const segments = location.pathname.split('/').filter(Boolean);
    return segments.map((seg, i) => {
      const path = '/' + segments.slice(0, i + 1).join('/');
      const label = seg.replace(/-/g, ' ').toUpperCase();
      return { label, path, isLast: i === segments.length - 1 };
    });
  };

  const breadcrumbs = getBreadcrumbs();

  const roles: RoleName[] = [
    'Super Admin',
    'Organization Admin',
    'Venture Manager',
    'Developer',
    'Documentation Editor',
    'Viewer'
  ];

  return (
    <header className="h-16 bg-[#080808] border-b border-[#202020] px-6 flex items-center justify-between sticky top-0 z-30">
      {/* Left: Mobile Toggle & Breadcrumbs */}
      <div className="flex items-center gap-4">
        <button
          onClick={toggleSidebar}
          className="lg:hidden p-2 text-[#888888] hover:text-[#FFFFFF] border border-[#222222]"
          aria-label="Toggle navigation menu"
        >
          <Menu size={16} />
        </button>

        <nav className="hidden sm:flex items-center gap-2 text-xs font-mono text-[#666666]">
          <Link to="/workspace" className="hover:text-[#FFFFFF] transition-colors">
            WORKSPACE
          </Link>
          {breadcrumbs.slice(1).map((b, idx) => (
            <React.Fragment key={idx}>
              <span>/</span>
              {b.isLast ? (
                <span className="text-[#F5F5F5] font-semibold truncate max-w-xs">{b.label}</span>
              ) : (
                <Link to={b.path} className="hover:text-[#FFFFFF] transition-colors truncate max-w-xs">
                  {b.label}
                </Link>
              )}
            </React.Fragment>
          ))}
        </nav>
      </div>

      {/* Right Controls: Global Search, Role Switcher, Quick Create */}
      <div className="flex items-center gap-3">
        {/* Global Search Bar Button */}
        <button
          onClick={() => setIsSearchModalOpen(true)}
          className="flex items-center gap-2.5 px-3.5 py-1.5 bg-[#121212] hover:bg-[#1A1A1A] border border-[#262626] text-xs text-[#888888] transition-colors font-mono"
        >
          <Search size={13} className="text-[#666666]" />
          <span className="hidden md:inline">Quick Search Documentation...</span>
          <span className="md:hidden">Search</span>
          <kbd className="hidden sm:inline-block px-1.5 py-0.5 bg-[#1E1E1E] text-[10px] text-[#A0A0A0] border border-[#333333]">
            ⌘K
          </kbd>
        </button>

        {/* Role Switcher (Simulates real enterprise role testing) */}
        <div className="hidden xl:flex items-center gap-1.5 px-2.5 py-1 bg-[#101010] border border-[#222222]">
          <Shield size={12} className="text-[#666666]" />
          <span className="text-[10px] font-mono text-[#666666] uppercase">Role:</span>
          <select
            value={currentUser.role}
            onChange={(e) => setCurrentUserRole(e.target.value as RoleName)}
            className="bg-transparent text-[11px] font-mono text-[#CCCCCC] focus:outline-none cursor-pointer"
          >
            {roles.map((r) => (
              <option key={r} value={r} className="bg-[#121212] text-[#F5F5F5]">
                {r}
              </option>
            ))}
          </select>
        </div>

        {/* Create Document Quick Button */}
        <Link
          to="/workspace/documents/new"
          className="flex items-center gap-1.5 px-3 py-1.5 bg-[#FFFFFF] hover:bg-[#EAEAEA] text-[#080808] font-bold text-xs tracking-wider transition-colors"
        >
          <Plus size={14} />
          <span className="hidden sm:inline">NEW DOCUMENT</span>
          <span className="sm:hidden">NEW</span>
        </Link>
      </div>
    </header>
  );
};
