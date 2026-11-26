import React, { useState } from 'react';
import { useWorkspaceStore } from '../../store/useWorkspaceStore';
import { VENTURES } from '../../data/venturesData';
import { EcosystemResource, ResourceType } from '../../types';
import { 
  FolderArchive, 
  Search, 
  Download, 
  Upload, 
  FileText, 
  ShieldCheck, 
  Eye, 
  X,
  FileCode,
  FileSpreadsheet,
  CheckCircle2
} from 'lucide-react';

export const WorkspaceResourcesPage: React.FC = () => {
  const { resources, addResource, currentUser } = useWorkspaceStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState<string>('ALL');
  const [selectedVenture, setSelectedVenture] = useState<string>('ALL');

  // Preview Drawer State
  const [previewResource, setPreviewResource] = useState<EcosystemResource | null>(null);

  // Upload Modal State
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newVentureSlug, setNewVentureSlug] = useState('flybook');
  const [newType, setNewType] = useState<ResourceType>('PDF');
  const [newFormat, setNewFormat] = useState('PDF');
  const [newDescription, setNewDescription] = useState('');

  const filteredResources = resources.filter((res) => {
    const matchType = selectedType === 'ALL' || res.type === selectedType;
    const matchVenture = selectedVenture === 'ALL' || res.ventureSlug === selectedVenture;
    const matchSearch =
      res.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      res.ventureName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      res.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchType && matchVenture && matchSearch;
  });

  const handleCreateResource = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle) return;

    const matchedVenture = VENTURES.find((v) => v.slug === newVentureSlug);

    addResource({
      title: newTitle,
      ventureSlug: newVentureSlug,
      ventureName: matchedVenture?.name || 'BLACK SPINE',
      type: newType,
      fileFormat: newFormat,
      fileSize: '3.4 MB',
      author: currentUser.name,
      description: newDescription || 'Technical document uploaded via workspace console.',
      status: 'Verified'
    });

    setIsUploadModalOpen(false);
    setNewTitle('');
    setNewDescription('');
  };

  const getFormatBadge = (type: ResourceType) => {
    switch (type) {
      case 'PDF':
        return 'border-[#EF4444]/40 text-[#EF4444] bg-[#EF4444]/10';
      case 'TECHNICAL':
        return 'border-[#3B82F6]/40 text-[#60A5FA] bg-[#3B82F6]/10';
      case 'BRAND':
        return 'border-[#A855F7]/40 text-[#C084FC] bg-[#A855F7]/10';
      case 'LEGAL':
        return 'border-[#F59E0B]/40 text-[#FBBF24] bg-[#F59E0B]/10';
      default:
        return 'border-[#555555] text-[#AAAAAA] bg-[#141414]';
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-[#202020] pb-6 gap-4">
        <div>
          <span className="font-mono text-xs tracking-widest text-[#666666] uppercase block mb-1">
            DIGITAL ASSET VAULT
          </span>
          <h1 className="editorial-title text-3xl font-black uppercase text-[#F5F5F5]">
            Resource & File Library.
          </h1>
          <p className="text-xs text-[#888888] mt-1">
            Central repository for architectural blueprints, vector kits, API guides, and compliance policies.
          </p>
        </div>

        <button
          onClick={() => setIsUploadModalOpen(true)}
          className="px-4 py-2.5 bg-[#FFFFFF] hover:bg-[#EAEAEA] text-[#080808] font-bold text-xs font-mono tracking-wider flex items-center gap-2 transition-colors self-start sm:self-auto"
        >
          <Upload size={14} />
          <span>UPLOAD RESOURCE</span>
        </button>
      </div>

      {/* Control Strip */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 p-4 bg-[#0E0E0E] border border-[#202020]">
        <div className="md:col-span-6 flex items-center gap-2 px-3 py-2 bg-[#141414] border border-[#2B2B2B]">
          <Search size={14} className="text-[#666666]" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search specifications, file names, descriptions..."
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

        <div className="md:col-span-3">
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="w-full px-3 py-2 bg-[#141414] border border-[#2B2B2B] text-xs font-mono text-[#CCCCCC] focus:outline-none cursor-pointer"
          >
            <option value="ALL">All File Types</option>
            <option value="PDF">PDF Documents</option>
            <option value="TECHNICAL">Technical Specs</option>
            <option value="BRAND">Brand Assets</option>
            <option value="LEGAL">Legal Frameworks</option>
          </select>
        </div>
      </div>

      {/* Resources Table / Grid */}
      <div className="border border-[#202020] bg-[#090909] overflow-x-auto">
        <table className="w-full text-left text-xs font-mono">
          <thead className="bg-[#121212] border-b border-[#202020] text-[#777777] uppercase text-[11px] tracking-wider">
            <tr>
              <th className="p-4 font-semibold">Asset Title</th>
              <th className="p-4 font-semibold">Entity</th>
              <th className="p-4 font-semibold">Format</th>
              <th className="p-4 font-semibold">File Size</th>
              <th className="p-4 font-semibold">Verified Date</th>
              <th className="p-4 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#1A1A1A]">
            {filteredResources.map((res) => (
              <tr key={res.id} className="hover:bg-[#111111] transition-colors">
                <td className="p-4 max-w-sm">
                  <div
                    onClick={() => setPreviewResource(res)}
                    className="font-bold text-[#F5F5F5] hover:underline cursor-pointer block truncate"
                  >
                    {res.title}
                  </div>
                  <span className="text-[10px] text-[#666666] block mt-0.5 truncate">
                    {res.description}
                  </span>
                </td>

                <td className="p-4 whitespace-nowrap text-[#AAAAAA]">
                  {res.ventureName}
                </td>

                <td className="p-4 whitespace-nowrap">
                  <span className={`px-2 py-0.5 border text-[10px] font-bold ${getFormatBadge(res.type)}`}>
                    {res.fileFormat}
                  </span>
                </td>

                <td className="p-4 whitespace-nowrap text-[#777777]">
                  {res.fileSize}
                </td>

                <td className="p-4 whitespace-nowrap text-[#777777]">
                  {res.uploadedAt}
                </td>

                <td className="p-4 whitespace-nowrap text-right space-x-3">
                  <button
                    onClick={() => setPreviewResource(res)}
                    className="text-[#888888] hover:text-[#FFFFFF] transition-colors"
                    title="Inspect Asset"
                  >
                    <Eye size={14} />
                  </button>
                  <button
                    onClick={() => alert(`Simulated Download: ${res.title} (${res.fileSize})`)}
                    className="text-[#888888] hover:text-[#FFFFFF] transition-colors"
                    title="Download File"
                  >
                    <Download size={14} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Asset Preview Drawer */}
      {previewResource && (
        <div className="fixed inset-0 z-50 bg-[#000000]/70 flex items-center justify-center p-4">
          <div className="bg-[#0D0D0D] border border-[#2E2E2E] max-w-lg w-full p-8 space-y-6 shadow-2xl animate-in zoom-in-95 duration-100">
            <div className="flex items-center justify-between border-b border-[#202020] pb-4">
              <span className="font-mono text-xs text-[#888888]">ASSET INSPECTOR</span>
              <button
                onClick={() => setPreviewResource(null)}
                className="text-[#666666] hover:text-[#FFFFFF]"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className={`px-2 py-0.5 border text-[10px] font-bold font-mono ${getFormatBadge(previewResource.type)}`}>
                  {previewResource.fileFormat}
                </span>
                <span className="text-xs font-mono text-[#888888]">{previewResource.ventureName}</span>
              </div>

              <h3 className="text-xl font-bold text-[#F5F5F5]">{previewResource.title}</h3>
              <p className="text-xs text-[#AAAAAA] leading-relaxed">{previewResource.description}</p>

              <div className="p-4 bg-[#121212] border border-[#222222] space-y-2 text-xs font-mono text-[#888888]">
                <div className="flex justify-between">
                  <span>File Weight:</span>
                  <span className="text-[#F5F5F5]">{previewResource.fileSize}</span>
                </div>
                <div className="flex justify-between">
                  <span>Verification:</span>
                  <span className="text-[#22C55E]">Cryptographically Verified</span>
                </div>
                <div className="flex justify-between">
                  <span>Uploaded By:</span>
                  <span className="text-[#F5F5F5]">{previewResource.author}</span>
                </div>
                <div className="flex justify-between">
                  <span>Timestamp:</span>
                  <span className="text-[#F5F5F5]">{previewResource.uploadedAt}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#202020]">
              <button
                onClick={() => setPreviewResource(null)}
                className="px-4 py-2 bg-[#141414] border border-[#262626] text-xs font-mono text-[#888888]"
              >
                CLOSE
              </button>
              <button
                onClick={() => {
                  alert(`Downloading: ${previewResource.title}`);
                  setPreviewResource(null);
                }}
                className="px-5 py-2 bg-[#FFFFFF] text-[#080808] font-bold text-xs font-mono flex items-center gap-1.5"
              >
                <Download size={13} />
                <span>DOWNLOAD ASSET</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Upload Modal */}
      {isUploadModalOpen && (
        <div className="fixed inset-0 z-50 bg-[#000000]/70 flex items-center justify-center p-4">
          <div className="bg-[#0D0D0D] border border-[#2E2E2E] max-w-lg w-full p-8 space-y-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#202020] pb-4">
              <span className="font-mono text-xs text-[#888888]">UPLOAD REPOSITORY ASSET</span>
              <button onClick={() => setIsUploadModalOpen(false)} className="text-[#666666] hover:text-[#FFFFFF]">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleCreateResource} className="space-y-4 font-mono text-xs">
              <div className="space-y-1">
                <label className="text-[#888888] uppercase block">Asset Title *</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. FlyConnect RTC Signaling Whitepaper"
                  className="w-full px-3 py-2 bg-[#121212] border border-[#262626] text-[#F5F5F5] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[#888888] uppercase block">Entity *</label>
                  <select
                    value={newVentureSlug}
                    onChange={(e) => setNewVentureSlug(e.target.value)}
                    className="w-full px-3 py-2 bg-[#121212] border border-[#262626] text-[#F5F5F5] focus:outline-none"
                  >
                    {VENTURES.map((v) => (
                      <option key={v.id} value={v.slug}>
                        {v.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[#888888] uppercase block">Type *</label>
                  <select
                    value={newType}
                    onChange={(e) => {
                      const t = e.target.value as ResourceType;
                      setNewType(t);
                      setNewFormat(t === 'PDF' ? 'PDF' : t === 'BRAND' ? 'SVG/AI' : 'SPEC');
                    }}
                    className="w-full px-3 py-2 bg-[#121212] border border-[#262626] text-[#F5F5F5] focus:outline-none"
                  >
                    <option value="PDF">PDF</option>
                    <option value="TECHNICAL">TECHNICAL SPEC</option>
                    <option value="BRAND">BRAND ASSET</option>
                    <option value="LEGAL">LEGAL</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[#888888] uppercase block">Description</label>
                <textarea
                  rows={3}
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  placeholder="Summary of document contents and intended platform application..."
                  className="w-full px-3 py-2 bg-[#121212] border border-[#262626] text-[#F5F5F5] focus:outline-none resize-none"
                />
              </div>

              <div className="p-4 border border-dashed border-[#333333] text-center text-[#666666] bg-[#0A0A0A]">
                <span>DRAG & DROP FILE OR SELECT (MOCK ATTACHMENT)</span>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#202020]">
                <button
                  type="button"
                  onClick={() => setIsUploadModalOpen(false)}
                  className="px-4 py-2 bg-[#141414] border border-[#262626] text-[#888888]"
                >
                  CANCEL
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#FFFFFF] text-[#080808] font-bold"
                >
                  COMMIT TO VAULT
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
