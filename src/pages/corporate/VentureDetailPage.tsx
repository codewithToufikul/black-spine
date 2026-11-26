import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { Header } from '../../components/common/Header';
import { Footer } from '../../components/common/Footer';
import { VENTURES } from '../../data/venturesData';
import { DOCUMENTS } from '../../data/documentsData';
import { RESOURCES } from '../../data/resourcesData';
import { ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, Layers, Terminal, FileText, CheckCircle2, Globe } from 'lucide-react';

export const VentureDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const venture = VENTURES.find((v) => v.slug === slug);

  if (!venture) {
    return <Navigate to="/ventures" replace />;
  }

  const ventureDocs = DOCUMENTS.filter((d) => d.ventureSlug === venture.slug);
  const ventureResources = RESOURCES.filter((r) => r.ventureSlug === venture.slug);

  return (
    <div className="min-h-screen bg-[#080808] text-[#F5F5F5] flex flex-col">
      <Header />

      <main className="flex-1 pt-32 pb-24 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Breadcrumbs & Back */}
          <div className="mb-8 flex items-center justify-between">
            <Link
              to="/ventures"
              className="text-xs font-mono text-[#888888] hover:text-[#FFFFFF] flex items-center gap-1.5 transition-colors"
            >
              <ArrowLeft size={13} />
              <span>BACK TO VENTURES DIRECTORY</span>
            </Link>

            <span className="font-mono text-xs text-[#555555]">
              ENTITY CODE: {venture.code}
            </span>
          </div>

          {/* Hero Banner for Venture */}
          <div className="border-b border-[#202020] pb-12 mb-16">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="font-mono text-xs px-2.5 py-1 bg-[#141414] border border-[#2B2B2B] text-[#AAAAAA] uppercase">
                {venture.industry}
              </span>
              <span className={`text-xs font-mono px-2.5 py-1 border ${
                venture.status === 'Active'
                  ? 'border-[#383838] text-[#FFFFFF] bg-[#1A1A1A]'
                  : 'border-[#262626] text-[#777777] bg-[#101010]'
              }`}>
                STATUS: {venture.status.toUpperCase()}
              </span>
            </div>

            <h1 className="editorial-title text-4xl sm:text-6xl md:text-7xl font-black uppercase text-[#F5F5F5] mb-6">
              {venture.name}
            </h1>

            <p className="text-xl md:text-2xl text-[#CCCCCC] font-light max-w-4xl leading-relaxed mb-8">
              {venture.tagline}
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                to={`/workspace/ventures/${venture.slug}/docs`}
                className="px-6 py-3.5 bg-[#FFFFFF] text-[#080808] hover:bg-[#EAEAEA] font-bold text-xs tracking-wider flex items-center gap-2 transition-all"
              >
                <BookOpen size={14} />
                <span>EXPLORE DOCUMENTATION ({ventureDocs.length})</span>
                <ArrowRight size={14} />
              </Link>

              <div className="px-5 py-3.5 bg-[#121212] border border-[#252525] text-xs font-mono text-[#888888] flex items-center gap-2">
                <Globe size={14} className="text-[#555555]" />
                <span>PORTAL: {venture.officialUrlPlaceholder}</span>
              </div>
            </div>
          </div>

          {/* Main Grid: Overview & Capabilities */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 border-b border-[#202020] pb-20 mb-20">
            <div className="lg:col-span-8 space-y-12">
              <div>
                <span className="font-mono text-xs tracking-widest text-[#666666] uppercase block mb-3">
                  01 — OPERATIONAL OVERVIEW
                </span>
                <h3 className="text-2xl font-bold text-[#F5F5F5] mb-4">What {venture.name} does</h3>
                <p className="text-sm md:text-base text-[#999999] leading-relaxed">
                  {venture.overview}
                </p>
              </div>

              <div>
                <span className="font-mono text-xs tracking-widest text-[#666666] uppercase block mb-3">
                  02 — PURPOSE & MARKET THESIS
                </span>
                <h3 className="text-2xl font-bold text-[#F5F5F5] mb-4">Why it exists</h3>
                <p className="text-sm md:text-base text-[#999999] leading-relaxed">
                  {venture.purpose}
                </p>
              </div>

              <div>
                <span className="font-mono text-xs tracking-widest text-[#666666] uppercase block mb-4">
                  03 — CORE CAPABILITIES
                </span>
                <div className="space-y-3">
                  {venture.coreCapabilities.map((cap, i) => (
                    <div key={i} className="flex items-start gap-3 p-4 bg-[#0E0E0E] border border-[#1E1E1E]">
                      <CheckCircle2 size={16} className="text-[#888888] mt-0.5 shrink-0" />
                      <span className="text-sm text-[#CCCCCC] font-medium">{cap}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Side Column: Technical Architecture & Specs */}
            <div className="lg:col-span-4 space-y-8">
              <div className="p-6 bg-[#0E0E0E] border border-[#222222]">
                <span className="font-mono text-[11px] tracking-widest text-[#666666] uppercase block mb-4">
                  TECHNICAL STACK
                </span>
                <div className="flex flex-wrap gap-2">
                  {venture.techStack.map((tech, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 bg-[#161616] border border-[#2B2B2B] text-xs font-mono text-[#D0D0D0]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-6 bg-[#0E0E0E] border border-[#222222]">
                <span className="font-mono text-[11px] tracking-widest text-[#666666] uppercase block mb-3">
                  SYSTEM ARCHITECTURE
                </span>
                <p className="text-xs text-[#888888] leading-relaxed font-mono">
                  {venture.architectureOverview}
                </p>
              </div>

              <div className="p-6 bg-[#0E0E0E] border border-[#222222]">
                <span className="font-mono text-[11px] tracking-widest text-[#666666] uppercase block mb-3">
                  CORPORATE GOVERNANCE
                </span>
                <div className="space-y-2 text-xs font-mono text-[#888888]">
                  <div className="flex justify-between py-1 border-b border-[#1A1A1A]">
                    <span>Headquarters:</span>
                    <span className="text-[#CCCCCC]">{venture.headquarters}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-[#1A1A1A]">
                    <span>Inception:</span>
                    <span className="text-[#CCCCCC]">{venture.founded}</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span>Governance Tier:</span>
                    <span className="text-[#CCCCCC]">Tier 1 Venture</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Venture Technical Documentation Preview */}
          <div className="mb-20">
            <div className="flex items-center justify-between mb-8">
              <div>
                <span className="font-mono text-xs tracking-widest text-[#666666] uppercase block mb-2">
                  DOCUMENTATION REPOSITORY
                </span>
                <h3 className="text-2xl font-bold text-[#F5F5F5]">Available Technical Articles ({ventureDocs.length})</h3>
              </div>
              <Link
                to={`/workspace/ventures/${venture.slug}/docs`}
                className="text-xs font-mono text-[#AAAAAA] hover:text-[#FFFFFF] flex items-center gap-1.5"
              >
                <span>OPEN IN WORKSPACE</span>
                <ArrowRight size={13} />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#242424] border border-[#242424]">
              {ventureDocs.map((doc) => (
                <Link
                  key={doc.id}
                  to={`/workspace/ventures/${venture.slug}/docs/${doc.slug}`}
                  className="bg-[#0B0B0B] hover:bg-[#111111] p-6 transition-all group block"
                >
                  <div className="flex items-center justify-between text-xs font-mono text-[#666666] mb-3">
                    <span>{doc.category.toUpperCase()}</span>
                    <span>{doc.readTime}</span>
                  </div>
                  <h4 className="text-base font-bold text-[#F5F5F5] group-hover:text-[#FFFFFF] mb-2">
                    {doc.title}
                  </h4>
                  <p className="text-xs text-[#888888] line-clamp-2 leading-relaxed">
                    {doc.summary}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};
