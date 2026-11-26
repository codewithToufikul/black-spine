import React from 'react';
import { useParams, Link, Navigate, useNavigate } from 'react-router-dom';
import { useWorkspaceStore } from '../../store/useWorkspaceStore';
import { DocViewer } from '../../components/workspace/DocViewer';
import { TableOfContents } from '../../components/workspace/TableOfContents';
import { ArrowLeft, Edit3, ArrowRight, Share2, BookOpen } from 'lucide-react';

export const WorkspaceDocDetailPage: React.FC = () => {
  const { slug, documentSlug } = useParams<{ slug: string; documentSlug: string }>();
  const navigate = useNavigate();
  const { documents } = useWorkspaceStore();

  const doc = documents.find(
    (d) => d.ventureSlug === slug && d.slug === documentSlug
  );

  if (!doc) {
    return <Navigate to={`/workspace/ventures/${slug || 'flybook'}/docs`} replace />;
  }

  // Find related docs
  const relatedDocs = documents.filter((d) => doc.relatedDocSlugs.includes(d.slug));

  // Find sibling documents for next/prev
  const ventureDocs = documents.filter((d) => d.ventureSlug === doc.ventureSlug);
  const currentIndex = ventureDocs.findIndex((d) => d.id === doc.id);
  const prevDoc = currentIndex > 0 ? ventureDocs[currentIndex - 1] : null;
  const nextDoc = currentIndex < ventureDocs.length - 1 ? ventureDocs[currentIndex + 1] : null;

  return (
    <div className="space-y-8">
      {/* Top Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-[#202020] gap-4">
        <Link
          to={`/workspace/ventures/${doc.ventureSlug}/docs`}
          className="text-xs font-mono text-[#888888] hover:text-[#FFFFFF] flex items-center gap-1.5 transition-colors"
        >
          <ArrowLeft size={13} />
          <span>ALL {doc.ventureName.toUpperCase()} DOCUMENTS</span>
        </Link>

        <div className="flex items-center gap-3">
          <Link
            to={`/workspace/documents/edit/${doc.id}`}
            className="px-3.5 py-1.5 bg-[#141414] hover:bg-[#1E1E1E] border border-[#2B2B2B] text-xs font-mono text-[#CCCCCC] hover:text-[#FFFFFF] flex items-center gap-1.5 transition-colors"
          >
            <Edit3 size={13} />
            <span>EDIT SPECIFICATION</span>
          </Link>
        </div>
      </div>

      {/* Main Grid: DocViewer + TableOfContents */}
      <div className="flex items-start justify-between gap-12">
        <div className="flex-1 min-w-0">
          <DocViewer document={doc} />

          {/* Related Documents Grid */}
          {relatedDocs.length > 0 && (
            <div className="pt-10 border-t border-[#202020] space-y-4 mb-12">
              <h3 className="text-sm font-bold font-mono tracking-wider uppercase text-[#888888]">
                Cross-Referenced Specifications
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {relatedDocs.map((r) => (
                  <Link
                    key={r.id}
                    to={`/workspace/ventures/${r.ventureSlug}/docs/${r.slug}`}
                    className="p-4 bg-[#0D0D0D] hover:bg-[#141414] border border-[#222222] transition-colors block"
                  >
                    <span className="text-[10px] font-mono text-[#666666] uppercase block">
                      {r.ventureName} · {r.category}
                    </span>
                    <h4 className="text-xs font-bold text-[#F5F5F5] mt-1">{r.title}</h4>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Sibling Pagination (Prev / Next) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-[#202020]">
            {prevDoc ? (
              <Link
                to={`/workspace/ventures/${prevDoc.ventureSlug}/docs/${prevDoc.slug}`}
                className="p-4 bg-[#0A0A0A] hover:bg-[#111111] border border-[#1E1E1E] transition-colors text-left block"
              >
                <span className="text-[10px] font-mono text-[#555555] uppercase block mb-1">
                  ← PREVIOUS SPEC
                </span>
                <span className="text-xs font-bold text-[#EAEAEA] line-clamp-1">
                  {prevDoc.title}
                </span>
              </Link>
            ) : <div />}

            {nextDoc ? (
              <Link
                to={`/workspace/ventures/${nextDoc.ventureSlug}/docs/${nextDoc.slug}`}
                className="p-4 bg-[#0A0A0A] hover:bg-[#111111] border border-[#1E1E1E] transition-colors text-right block"
              >
                <span className="text-[10px] font-mono text-[#555555] uppercase block mb-1">
                  NEXT SPEC →
                </span>
                <span className="text-xs font-bold text-[#EAEAEA] line-clamp-1">
                  {nextDoc.title}
                </span>
              </Link>
            ) : <div />}
          </div>
        </div>

        {/* Right Sidebar TOC */}
        <TableOfContents sections={doc.sections} />
      </div>
    </div>
  );
};
