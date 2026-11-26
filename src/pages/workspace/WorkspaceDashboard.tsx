import React from 'react';
import { Link } from 'react-router-dom';
import { useWorkspaceStore } from '../../store/useWorkspaceStore';
import { VENTURES } from '../../data/venturesData';
import { 
  FileText, 
  FolderArchive, 
  Layers, 
  Plus, 
  ArrowRight, 
  Activity, 
  BookOpen, 
  Clock,
  ShieldAlert
} from 'lucide-react';

export const WorkspaceDashboard: React.FC = () => {
  const { documents, resources, activityLogs, currentUser } = useWorkspaceStore();

  const publishedDocs = documents.filter((d) => d.status === 'Published');
  const reviewDocs = documents.filter((d) => d.status === 'In Review');

  return (
    <div className="space-y-12">
      {/* Workspace Welcome & Quick Stats */}
      <div className="border-b border-[#202020] pb-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2 font-mono text-xs text-[#666666]">
              <span>CENTRAL KNOWLEDGE BASE</span>
              <span>·</span>
              <span className="text-[#0D9488] font-bold">ORGANIZATION OPERATIONAL</span>
            </div>
            <h1 className="editorial-title text-3xl sm:text-5xl font-black uppercase text-[#F5F5F5]">
              Ecosystem Workspace.
            </h1>
            <p className="text-sm text-[#888888] mt-2 max-w-xl">
              Welcome back, <strong className="text-[#CCCCCC]">{currentUser.name}</strong> ({currentUser.role}). Explore technical specifications, venture operations, and cross-platform architecture.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/workspace/documents/new"
              className="px-4 py-2.5 bg-[#FFFFFF] hover:bg-[#EAEAEA] text-[#080808] font-bold text-xs font-mono tracking-wider flex items-center gap-2 transition-colors"
            >
              <Plus size={14} />
              <span>CREATE DOCUMENT</span>
            </Link>
          </div>
        </div>

        {/* 4 Metrics Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
          <div className="p-5 bg-[#0E0E0E] border border-[#202020]">
            <span className="font-mono text-[10px] tracking-widest text-[#666666] uppercase block">
              TOTAL DOCUMENTS
            </span>
            <div className="text-2xl font-bold font-mono text-[#F5F5F5] mt-1">
              {documents.length}
            </div>
            <span className="text-[11px] font-mono text-[#888888] mt-1 block">
              {publishedDocs.length} Published · {reviewDocs.length} In Review
            </span>
          </div>

          <div className="p-5 bg-[#0E0E0E] border border-[#202020]">
            <span className="font-mono text-[10px] tracking-widest text-[#666666] uppercase block">
              ACTIVE VENTURES
            </span>
            <div className="text-2xl font-bold font-mono text-[#F5F5F5] mt-1">
              {VENTURES.length}
            </div>
            <span className="text-[11px] font-mono text-[#888888] mt-1 block">
              Across 5 Industry Verticals
            </span>
          </div>

          <div className="p-5 bg-[#0E0E0E] border border-[#202020]">
            <span className="font-mono text-[10px] tracking-widest text-[#666666] uppercase block">
              TECHNICAL BLUEPRINTS
            </span>
            <div className="text-2xl font-bold font-mono text-[#F5F5F5] mt-1">
              {resources.length}
            </div>
            <span className="text-[11px] font-mono text-[#888888] mt-1 block">
              PDFs, Specs & Identity Kits
            </span>
          </div>

          <div className="p-5 bg-[#0E0E0E] border border-[#202020]">
            <span className="font-mono text-[10px] tracking-widest text-[#666666] uppercase block">
              SYSTEM SECURITY
            </span>
            <div className="text-2xl font-bold font-mono text-[#22C55E] mt-1">
              ENFORCED
            </div>
            <span className="text-[11px] font-mono text-[#888888] mt-1 block">
              Zero Unauthenticated Access
            </span>
          </div>
        </div>
      </div>

      {/* Venture Portals Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-[#F5F5F5]">Venture Knowledge Hubs</h3>
            <p className="text-xs text-[#888888]">Direct access to technical documentation by platform entity</p>
          </div>
          <Link
            to="/workspace/documents"
            className="text-xs font-mono text-[#888888] hover:text-[#FFFFFF] flex items-center gap-1"
          >
            <span>VIEW ALL DOCS</span>
            <ArrowRight size={13} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#242424] border border-[#242424]">
          {VENTURES.map((v) => (
            <Link
              key={v.id}
              to={`/workspace/ventures/${v.slug}/docs`}
              className="bg-[#0B0B0B] hover:bg-[#121212] p-6 transition-all group block"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono text-[#777777] group-hover:text-[#AAAAAA]">
                  {v.code}
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 border border-[#222222] text-[#888888]">
                  {v.docCount} DOCS
                </span>
              </div>
              <h4 className="text-lg font-bold text-[#F5F5F5] group-hover:text-[#FFFFFF] mb-2">
                {v.name}
              </h4>
              <p className="text-xs text-[#888888] line-clamp-2 leading-relaxed mb-4">
                {v.tagline}
              </p>
              <span className="text-[11px] font-mono text-[#AAAAAA] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                <span>Browse Docs</span>
                <ArrowRight size={12} />
              </span>
            </Link>
          ))}
        </div>
      </div>

      {/* Two Column Layout: Recent Documents & Activity Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4">
        {/* Left: Recently Updated Documents */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-[#202020]">
            <h3 className="text-sm font-bold font-mono tracking-wider uppercase text-[#F5F5F5]">
              Recently Updated Documents
            </h3>
            <Link to="/workspace/documents" className="text-xs font-mono text-[#888888] hover:text-[#FFFFFF]">
              Directory →
            </Link>
          </div>

          <div className="space-y-2">
            {documents.slice(0, 5).map((doc) => (
              <Link
                key={doc.id}
                to={`/workspace/ventures/${doc.ventureSlug}/docs/${doc.slug}`}
                className="p-4 bg-[#0E0E0E] hover:bg-[#151515] border border-[#1E1E1E] flex items-center justify-between transition-colors block"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-[#F5F5F5]">{doc.ventureName}</span>
                    <span className="text-[10px] font-mono text-[#666666]">/ {doc.category}</span>
                  </div>
                  <h4 className="text-sm font-semibold text-[#CCCCCC]">{doc.title}</h4>
                </div>
                <div className="text-right font-mono text-xs text-[#777777]">
                  <span>{doc.lastUpdated}</span>
                  <span className="block text-[10px] text-[#555555]">v{doc.version}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Right: Real-time Activity Logs */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-[#202020]">
            <h3 className="text-sm font-bold font-mono tracking-wider uppercase text-[#F5F5F5]">
              Workspace Activity Log
            </h3>
            <span className="text-xs font-mono text-[#555555]">LIVE FEED</span>
          </div>

          <div className="p-4 bg-[#0A0A0A] border border-[#1C1C1C] divide-y divide-[#181818]">
            {activityLogs.map((log) => (
              <div key={log.id} className="py-3 first:pt-0 last:pb-0 space-y-1 font-mono text-xs">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-[#AAAAAA] font-semibold">{log.userName}</span>
                  <span className="text-[#555555]">{log.timestamp}</span>
                </div>
                <div className="text-xs text-[#888888]">
                  <span className="text-[#F5F5F5] font-medium">{log.action}: </span>
                  <span className="text-[#999999]">{log.target}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
