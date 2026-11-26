import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useWorkspaceStore } from '../../store/useWorkspaceStore';
import { VENTURES } from '../../data/venturesData';
import { DocumentStatus } from '../../types';
import { 
  FileText, 
  Plus, 
  Search, 
  Filter, 
  Trash2, 
  Edit3, 
  Eye, 
  ArrowUpDown,
  CheckCircle,
  Clock,
  AlertCircle
} from 'lucide-react';

export const WorkspaceDocumentsManager: React.FC = () => {
  const { documents, deleteDocument } = useWorkspaceStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedVenture, setSelectedVenture] = useState<string>('ALL');
  const [selectedStatus, setSelectedStatus] = useState<string>('ALL');
  const [sortBy, setSortBy] = useState<'date' | 'title'>('date');

  const filteredDocs = documents
    .filter((doc) => {
      const matchVenture = selectedVenture === 'ALL' || doc.ventureSlug === selectedVenture;
      const matchStatus = selectedStatus === 'ALL' || doc.status === selectedStatus;
      const matchSearch =
        doc.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.summary.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.ventureName.toLowerCase().includes(searchTerm.toLowerCase());
      return matchVenture && matchStatus && matchSearch;
    })
    .sort((a, b) => {
      if (sortBy === 'date') return b.lastUpdated.localeCompare(a.lastUpdated);
      return a.title.localeCompare(b.title);
    });

  const getStatusBadge = (status: DocumentStatus) => {
    switch (status) {
      case 'Published':
        return 'text-[#22C55E] border-[#1D3B27] bg-[#0E1F13]';
      case 'In Review':
        return 'text-[#F59E0B] border-[#422C11] bg-[#1F170B]';
      case 'Draft':
        return 'text-[#94A3B8] border-[#2A3441] bg-[#121820]';
      case 'Archived':
        return 'text-[#666666] border-[#222222] bg-[#101010]';
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-[#202020] pb-6 gap-4">
        <div>
          <span className="font-mono text-xs tracking-widest text-[#666666] uppercase block mb-1">
            REPOSITORY GOVERNANCE
          </span>
          <h1 className="editorial-title text-3xl font-black uppercase text-[#F5F5F5]">
            Document Management.
          </h1>
          <p className="text-xs text-[#888888] mt-1">
            Total {documents.length} technical specifications and operational policies recorded centrally.
          </p>
        </div>

        <Link
          to="/workspace/documents/new"
          className="px-4 py-2.5 bg-[#FFFFFF] hover:bg-[#EAEAEA] text-[#080808] font-bold text-xs font-mono tracking-wider flex items-center gap-2 transition-colors self-start sm:self-auto"
        >
          <Plus size={14} />
          <span>NEW DOCUMENT</span>
        </Link>
      </div>

      {/* Control Strip: Search, Filters & Sorters */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 p-4 bg-[#0E0E0E] border border-[#202020]">
        <div className="md:col-span-5 flex items-center gap-2 px-3 py-2 bg-[#141414] border border-[#2B2B2B]">
          <Search size={14} className="text-[#666666]" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search document titles, tags, summaries..."
            className="w-full bg-transparent text-xs text-[#F5F5F5] placeholder-[#555555] focus:outline-none font-mono"
          />
        </div>

        <div className="md:col-span-3">
          <select
            value={selectedVenture}
            onChange={(e) => setSelectedVenture(e.target.value)}
            className="w-full px-3 py-2 bg-[#141414] border border-[#2B2B2B] text-xs font-mono text-[#CCCCCC] focus:outline-none cursor-pointer"
          >
            <option value="ALL">All Ventures ({VENTURES.length})</option>
            {VENTURES.map((v) => (
              <option key={v.id} value={v.slug}>
                {v.name}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2">
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="w-full px-3 py-2 bg-[#141414] border border-[#2B2B2B] text-xs font-mono text-[#CCCCCC] focus:outline-none cursor-pointer"
          >
            <option value="ALL">All Statuses</option>
            <option value="Published">Published</option>
            <option value="In Review">In Review</option>
            <option value="Draft">Draft</option>
            <option value="Archived">Archived</option>
          </select>
        </div>

        <div className="md:col-span-2">
          <button
            onClick={() => setSortBy(sortBy === 'date' ? 'title' : 'date')}
            className="w-full px-3 py-2 bg-[#141414] border border-[#2B2B2B] text-xs font-mono text-[#AAAAAA] hover:text-[#FFFFFF] flex items-center justify-between"
          >
            <span>SORT: {sortBy.toUpperCase()}</span>
            <ArrowUpDown size={12} />
          </button>
        </div>
      </div>

      {/* Table Listing */}
      <div className="border border-[#202020] overflow-x-auto bg-[#090909]">
        <table className="w-full text-left text-xs font-mono">
          <thead className="bg-[#121212] border-b border-[#202020] text-[#777777] uppercase tracking-wider text-[11px]">
            <tr>
              <th className="p-4 font-semibold">Title & Category</th>
              <th className="p-4 font-semibold">Venture</th>
              <th className="p-4 font-semibold">Status</th>
              <th className="p-4 font-semibold">Version</th>
              <th className="p-4 font-semibold">Last Updated</th>
              <th className="p-4 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#1A1A1A]">
            {filteredDocs.map((doc) => (
              <tr key={doc.id} className="hover:bg-[#111111] transition-colors group">
                <td className="p-4 max-w-sm">
                  <Link
                    to={`/workspace/ventures/${doc.ventureSlug}/docs/${doc.slug}`}
                    className="font-bold text-[#F5F5F5] group-hover:text-[#FFFFFF] hover:underline block truncate"
                  >
                    {doc.title}
                  </Link>
                  <span className="text-[10px] text-[#666666] block mt-0.5">
                    {doc.category}
                  </span>
                </td>

                <td className="p-4 whitespace-nowrap">
                  <span className="text-[#AAAAAA]">{doc.ventureName}</span>
                </td>

                <td className="p-4 whitespace-nowrap">
                  <span className={`px-2 py-0.5 border text-[10px] font-bold ${getStatusBadge(doc.status)}`}>
                    {doc.status.toUpperCase()}
                  </span>
                </td>

                <td className="p-4 whitespace-nowrap text-[#777777]">
                  v{doc.version}
                </td>

                <td className="p-4 whitespace-nowrap text-[#777777]">
                  {doc.lastUpdated}
                </td>

                <td className="p-4 whitespace-nowrap text-right space-x-2">
                  <Link
                    to={`/workspace/ventures/${doc.ventureSlug}/docs/${doc.slug}`}
                    title="View Document"
                    className="inline-block p-1 text-[#777777] hover:text-[#FFFFFF]"
                  >
                    <Eye size={14} />
                  </Link>
                  <Link
                    to={`/workspace/documents/edit/${doc.id}`}
                    title="Edit Document"
                    className="inline-block p-1 text-[#777777] hover:text-[#FFFFFF]"
                  >
                    <Edit3 size={14} />
                  </Link>
                  <button
                    onClick={() => {
                      if (window.confirm(`Are you sure you want to archive "${doc.title}"?`)) {
                        deleteDocument(doc.id);
                      }
                    }}
                    title="Archive / Delete"
                    className="p-1 text-[#777777] hover:text-[#EF4444] transition-colors"
                  >
                    <Trash2 size={14} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
