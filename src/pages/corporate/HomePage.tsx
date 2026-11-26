import React from 'react';
import { Link } from 'react-router-dom';
import { Header } from '../../components/common/Header';
import { Footer } from '../../components/common/Footer';
import { VentureCard } from '../../components/corporate/VentureCard';
import { VENTURES } from '../../data/venturesData';
import { ArrowUpRight, ArrowRight, ShieldCheck, Cpu, Terminal, Compass, Users, FileText } from 'lucide-react';

export const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#080808] text-[#F5F5F5] flex flex-col">
      <Header />

      <main className="flex-1">
        {/* ========================================================
            HERO SECTION (Strictly Editorial & Monochromatic)
        ======================================================== */}
        <section className="pt-36 pb-24 md:pt-44 md:pb-32 px-6 border-b border-[#202020] relative">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <span className="w-2 h-2 bg-[#F5F5F5]" />
              <span className="font-mono text-xs tracking-kicker text-[#888888] uppercase">
                Parent Company · Multi-Industry Venture Group
              </span>
            </div>

            <h1 className="editorial-title text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black uppercase text-[#F5F5F5] mb-8">
              The Force<br />Behind Every<br />Venture.
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end pt-4">
              <div className="md:col-span-8">
                <p className="text-lg md:text-xl text-[#AAAAAA] leading-relaxed max-w-2xl font-normal">
                  One central vision. Multiple independent ventures. Building and scaling digital products across social learning, aviation, enterprise engineering, healthcare, and telecommunications.
                </p>
              </div>

              <div className="md:col-span-4 flex flex-col sm:flex-row md:flex-col gap-3">
                <Link
                  to="/workspace"
                  className="px-6 py-4 bg-[#F5F5F5] hover:bg-[#FFFFFF] text-[#080808] font-bold text-xs tracking-widest text-center flex items-center justify-center gap-2 transition-all border border-[#F5F5F5]"
                >
                  <Terminal size={14} />
                  <span>CENTRAL WORKSPACE</span>
                  <ArrowRight size={14} />
                </Link>

                <a
                  href="#ventures"
                  className="px-6 py-4 bg-[#111111] hover:bg-[#181818] text-[#E0E0E0] border border-[#2E2E2E] font-semibold text-xs tracking-widest text-center transition-all"
                >
                  EXPLORE OUR VENTURES
                </a>
              </div>
            </div>

            {/* Quick Metrics Ticker */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-20 pt-8 border-t border-[#1C1C1C] font-mono text-xs text-[#777777]">
              <div>
                <span className="block text-[#444444] text-[10px] uppercase">Corporate Structure</span>
                <span className="text-sm font-bold text-[#CCCCCC] mt-0.5 block">Holding & Incubator</span>
              </div>
              <div>
                <span className="block text-[#444444] text-[10px] uppercase">Portfolio Entities</span>
                <span className="text-sm font-bold text-[#CCCCCC] mt-0.5 block">06 Active Ventures</span>
              </div>
              <div>
                <span className="block text-[#444444] text-[10px] uppercase">Engineering Core</span>
                <span className="text-sm font-bold text-[#CCCCCC] mt-0.5 block">Dopain Tech Solution</span>
              </div>
              <div>
                <span className="block text-[#444444] text-[10px] uppercase">Central Knowledge</span>
                <span className="text-sm font-bold text-[#CCCCCC] mt-0.5 block">24+ Technical Specs</span>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================
            01 — ABOUT & OPERATING MODEL
        ======================================================== */}
        <section id="about" className="py-24 px-6 border-b border-[#202020]">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
              <div className="md:col-span-4">
                <span className="font-mono text-xs tracking-widest text-[#666666] uppercase block mb-3">
                  01 — WHO WE ARE
                </span>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-[#F5F5F5] leading-snug">
                  The backbone behind the ventures.
                </h2>
              </div>

              <div className="md:col-span-8 space-y-6">
                <p className="text-xl md:text-2xl text-[#CCCCCC] leading-relaxed font-light">
                  Black Spine is the parent company behind a growing portfolio of digital businesses and technology platforms. We bring together vision, high-performance engineering, shared infrastructure, and corporate governance to build ventures designed for long-term compound value.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-[#1C1C1C]">
                  <div>
                    <h4 className="text-sm font-bold text-[#F5F5F5] mb-2">Centralized Vision</h4>
                    <p className="text-xs text-[#888888] leading-relaxed">
                      Unified strategy and resource allocation ensuring every platform addresses genuine market voids.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#F5F5F5] mb-2">Shared Technology Core</h4>
                    <p className="text-xs text-[#888888] leading-relaxed">
                      Reusing battle-tested microservices, authentication, real-time WebSockets, and payment gateways.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#F5F5F5] mb-2">Living Documentation</h4>
                    <p className="text-xs text-[#888888] leading-relaxed">
                      Central knowledge portal documenting technical architecture, API contracts, and operational playbooks.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================
            02 — OUR ECOSYSTEM (Venture Grid)
        ======================================================== */}
        <section id="ventures" className="py-24 px-6 border-b border-[#202020]">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
              <div>
                <span className="font-mono text-xs tracking-widest text-[#666666] uppercase block mb-3">
                  02 — OUR ECOSYSTEM
                </span>
                <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-[#F5F5F5]">
                  Built to move different industries.
                </h2>
              </div>
              <Link
                to="/ventures"
                className="text-xs font-mono font-bold tracking-widest text-[#AAAAAA] hover:text-[#FFFFFF] flex items-center gap-2 transition-colors self-start md:self-auto"
              >
                <span>VIEW COMPLETE DIRECTORY</span>
                <ArrowRight size={14} />
              </Link>
            </div>

            {/* 2-Column High-Density Grid as in preview-4 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#242424] border border-[#242424]">
              {VENTURES.map((venture, idx) => (
                <VentureCard key={venture.id} venture={venture} index={idx} />
              ))}
            </div>
          </div>
        </section>

        {/* ========================================================
            03 — CORPORATE PHILOSOPHY & VALUES
        ======================================================== */}
        <section className="py-28 px-6 border-b border-[#202020] bg-[#0A0A0A]">
          <div className="max-w-7xl mx-auto">
            <span className="font-mono text-xs tracking-widest text-[#666666] uppercase block mb-6">
              03 — OUR APPROACH
            </span>
            <blockquote className="text-4xl sm:text-5xl md:text-6xl font-light tracking-tight text-[#EAEAEA] leading-tight max-w-4xl mb-12">
              "Think beyond. Build boldly. Create what comes next."
            </blockquote>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-10 border-t border-[#1C1C1C]">
              <div>
                <div className="w-8 h-8 border border-[#333333] flex items-center justify-center font-mono text-xs text-[#888888] mb-4">
                  01
                </div>
                <h4 className="text-base font-bold text-[#F5F5F5] mb-2">Architectural Discipline</h4>
                <p className="text-xs text-[#888888] leading-relaxed">
                  We reject superficial trends in favor of durable software engineering, strict type safety, and resilient distributed data backbones.
                </p>
              </div>

              <div>
                <div className="w-8 h-8 border border-[#333333] flex items-center justify-center font-mono text-xs text-[#888888] mb-4">
                  02
                </div>
                <h4 className="text-base font-bold text-[#F5F5F5] mb-2">Radical Documentation</h4>
                <p className="text-xs text-[#888888] leading-relaxed">
                  Every product capability, database relation, and technical flow is documented centrally to maintain zero knowledge silos across teams.
                </p>
              </div>

              <div>
                <div className="w-8 h-8 border border-[#333333] flex items-center justify-center font-mono text-xs text-[#888888] mb-4">
                  03
                </div>
                <h4 className="text-base font-bold text-[#F5F5F5] mb-2">Sustainable Unit Economics</h4>
                <p className="text-xs text-[#888888] leading-relaxed">
                  Every venture is engineered with disciplined unit economics, real revenue mechanisms, and long-term customer utility.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================
            04 — EXECUTIVE LEADERSHIP
        ======================================================== */}
        <section className="py-24 px-6 border-b border-[#202020]">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
              <div>
                <span className="font-mono text-xs tracking-widest text-[#666666] uppercase block mb-3">
                  04 — LEADERSHIP & GOVERNANCE
                </span>
                <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-[#F5F5F5]">
                  Steering the enterprise.
                </h2>
              </div>
              <Link
                to="/leadership"
                className="text-xs font-mono font-bold tracking-widest text-[#AAAAAA] hover:text-[#FFFFFF] flex items-center gap-2 transition-colors self-start md:self-auto"
              >
                <span>FULL LEADERSHIP ROSTER</span>
                <ArrowRight size={14} />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#242424] border border-[#242424]">
              <div className="bg-[#0B0B0B] p-8 border border-transparent hover:border-[#333333] transition-colors">
                <div className="w-12 h-12 bg-[#161616] border border-[#2B2B2B] flex items-center justify-center font-mono font-bold text-sm text-[#F5F5F5] mb-6">
                  TR
                </div>
                <h4 className="text-lg font-bold text-[#F5F5F5]">Toufikur Rahman</h4>
                <span className="text-xs font-mono text-[#888888] block mt-1 mb-4">Founder & Chief Executive Officer</span>
                <p className="text-xs text-[#777777] leading-relaxed">
                  Leads overarching group strategy, capital allocation, and product architecture across all digital ventures.
                </p>
              </div>

              <div className="bg-[#0B0B0B] p-8 border border-transparent hover:border-[#333333] transition-colors">
                <div className="w-12 h-12 bg-[#161616] border border-[#2B2B2B] flex items-center justify-center font-mono font-bold text-sm text-[#F5F5F5] mb-6">
                  SF
                </div>
                <h4 className="text-lg font-bold text-[#F5F5F5]">S. K. Fahad</h4>
                <span className="text-xs font-mono text-[#888888] block mt-1 mb-4">Chief Technology Officer</span>
                <p className="text-xs text-[#777777] leading-relaxed">
                  Oversees group-wide infrastructure, cloud architecture, security standards, and engineering execution.
                </p>
              </div>

              <div className="bg-[#0B0B0B] p-8 border border-transparent hover:border-[#333333] transition-colors">
                <div className="w-12 h-12 bg-[#161616] border border-[#2B2B2B] flex items-center justify-center font-mono font-bold text-sm text-[#F5F5F5] mb-6">
                  AH
                </div>
                <h4 className="text-lg font-bold text-[#F5F5F5]">Arif Hasan</h4>
                <span className="text-xs font-mono text-[#888888] block mt-1 mb-4">Head of Product Operations</span>
                <p className="text-xs text-[#777777] leading-relaxed">
                  Directs platform scaling, community partnerships, and operational governance for FlyBook and consumer hubs.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================
            05 — CONNECT & PARTNERSHIP
        ======================================================== */}
        <section id="contact" className="py-24 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-end">
              <div className="md:col-span-8">
                <span className="font-mono text-xs tracking-widest text-[#666666] uppercase block mb-3">
                  05 — CONNECT WITH US
                </span>
                <h2 className="editorial-title text-4xl sm:text-6xl md:text-7xl font-black uppercase text-[#F5F5F5] mb-6">
                  Let’s build<br />what’s next.
                </h2>
                <p className="text-[#888888] text-base max-w-xl leading-relaxed">
                  For strategic partnerships, institutional collaboration, enterprise technology integration, and venture opportunities, connect with Black Spine group headquarters.
                </p>
              </div>

              <div className="md:col-span-4 flex flex-col gap-3">
                <Link
                  to="/contact"
                  className="px-8 py-5 bg-[#F5F5F5] hover:bg-[#FFFFFF] text-[#080808] font-bold text-xs tracking-widest text-center transition-all flex items-center justify-center gap-2"
                >
                  <span>GET IN TOUCH</span>
                  <ArrowUpRight size={15} />
                </Link>
                <span className="font-mono text-[11px] text-[#555555] text-center md:text-left pt-2">
                  DIRECT: CORPORATE@BLACKSPINE.COM
                </span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};
