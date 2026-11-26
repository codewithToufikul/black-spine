import React from 'react';
import { Header } from '../../components/common/Header';
import { Footer } from '../../components/common/Footer';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Layers, GitBranch, Target } from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#080808] text-[#F5F5F5] flex flex-col">
      <Header />

      <main className="flex-1 pt-32 pb-24 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="border-b border-[#202020] pb-16 mb-20">
            <span className="font-mono text-xs tracking-widest text-[#888888] uppercase block mb-4">
              ABOUT BLACK SPINE
            </span>
            <h1 className="editorial-title text-4xl sm:text-6xl md:text-7xl font-black uppercase text-[#F5F5F5] max-w-4xl mb-8">
              The Corporate Engine Behind Modern Digital Ventures.
            </h1>
            <p className="text-lg md:text-xl text-[#AAAAAA] max-w-3xl leading-relaxed">
              Black Spine operates as a centralized parent corporation and incubation headquarters. We architect, launch, and govern independent businesses operating across emerging sectors.
            </p>
          </div>

          {/* Operating Architecture */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 border-b border-[#202020] pb-20 mb-20">
            <div className="md:col-span-4">
              <span className="font-mono text-xs tracking-widest text-[#666666] uppercase block mb-3">
                HOLDING & OPERATING MODEL
              </span>
              <h2 className="text-2xl md:text-3xl font-bold text-[#F5F5F5]">
                How Black Spine operates.
              </h2>
            </div>
            <div className="md:col-span-8 space-y-6 text-[#999999] leading-relaxed text-sm">
              <p>
                Modeled after modern multi-entity technology holdings, Black Spine provides centralized governance, unified engineering standards, legal infrastructure, and capital strategy, while allowing each venture to maintain domain-specific focus and operational agility.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6">
                <div className="p-6 bg-[#0E0E0E] border border-[#202020]">
                  <Layers size={20} className="text-[#CCCCCC] mb-3" />
                  <h4 className="text-sm font-bold text-[#F5F5F5] mb-2">Centralized Architecture</h4>
                  <p className="text-xs text-[#777777] leading-relaxed">
                    Reusable authentication frameworks, payment gateways, and data streaming microservices shared across group entities.
                  </p>
                </div>
                <div className="p-6 bg-[#0E0E0E] border border-[#202020]">
                  <GitBranch size={20} className="text-[#CCCCCC] mb-3" />
                  <h4 className="text-sm font-bold text-[#F5F5F5] mb-2">Autonomous Domain Execution</h4>
                  <p className="text-xs text-[#777777] leading-relaxed">
                    Dedicated product teams with domain specialization across aviation, healthcare, education, and finance.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Guiding Principles */}
          <div className="border-b border-[#202020] pb-20 mb-20">
            <span className="font-mono text-xs tracking-widest text-[#666666] uppercase block mb-8">
              CORPORATE VALUES & CODE
            </span>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#242424] border border-[#242424]">
              <div className="bg-[#0B0B0B] p-8">
                <span className="font-mono text-xs text-[#555555] block mb-4">01</span>
                <h3 className="text-lg font-bold text-[#F5F5F5] mb-3">Engineering Without Noise</h3>
                <p className="text-xs text-[#888888] leading-relaxed">
                  We build systems designed to perform under high load with predictable latency, clean codebases, and zero decorative excess.
                </p>
              </div>
              <div className="bg-[#0B0B0B] p-8">
                <span className="font-mono text-xs text-[#555555] block mb-4">02</span>
                <h3 className="text-lg font-bold text-[#F5F5F5] mb-3">Living Knowledge Infrastructure</h3>
                <p className="text-xs text-[#888888] leading-relaxed">
                  No undocumented systems. Our internal workspace serves as a single source of truth for every API endpoint, schema, and policy.
                </p>
              </div>
              <div className="bg-[#0B0B0B] p-8">
                <span className="font-mono text-xs text-[#555555] block mb-4">03</span>
                <h3 className="text-lg font-bold text-[#F5F5F5] mb-3">Resilient Unit Economics</h3>
                <p className="text-xs text-[#888888] leading-relaxed">
                  We measure ventures by genuine utility, recurring cashflow, and scalable unit margins rather than inflated vanity metrics.
                </p>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 p-10 bg-[#0E0E0E] border border-[#222222]">
            <div>
              <h3 className="text-xl font-bold text-[#F5F5F5] mb-2">Explore the Ecosystem Directory</h3>
              <p className="text-xs text-[#888888]">View profiles and documentation for all active and developing ventures.</p>
            </div>
            <Link
              to="/ventures"
              className="px-6 py-3.5 bg-[#FFFFFF] text-[#080808] font-bold text-xs tracking-wider flex items-center gap-2 hover:bg-[#EAEAEA] transition-colors"
            >
              <span>VENTURES INDEX</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};
