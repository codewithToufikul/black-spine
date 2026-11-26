import React from 'react';
import { Header } from '../../components/common/Header';
import { Footer } from '../../components/common/Footer';

export const LeadershipPage: React.FC = () => {
  const leaders = [
    {
      name: 'Toufikur Rahman',
      title: 'Founder & Chief Executive Officer',
      division: 'Executive Board',
      initials: 'TR',
      bio: 'Directs overarching vision, corporate governance, venture capital strategy, and product architecture across the Black Spine ecosystem.'
    },
    {
      name: 'S. K. Fahad',
      title: 'Chief Technology Officer',
      division: 'Executive Board',
      initials: 'SF',
      bio: 'Leads technological standards, cloud infrastructure, WebRTC/VoIP microservices, and security audits across all technology entities.'
    },
    {
      name: 'Arif Hasan',
      title: 'Head of Product Operations',
      division: 'Product Governance',
      initials: 'AH',
      bio: 'Manages consumer platforms, educational partnerships, community operations, and mobile user engagement protocols.'
    },
    {
      name: 'Nadia Islam',
      title: 'Director of Healthcare Systems',
      division: 'Hospital Circle',
      initials: 'NI',
      bio: 'Oversees clinical workflow partnerships, OPD automation standards, and compliance across healthcare provider hubs.'
    },
    {
      name: 'Tanvir Ahmed',
      title: 'Lead Communications Architect',
      division: 'Fly Connect',
      initials: 'TA',
      bio: 'Specializes in real-time signaling, Agora RTC low-latency integration, CallKit waking mechanisms, and telecommunications protocols.'
    },
    {
      name: 'Farhan Kabir',
      title: 'Treasury & Commercial Comptroller',
      division: 'B. Trade Port',
      initials: 'FK',
      bio: 'Directs group financial reconciliation, merchant escrow workflows, multi-gateway audits, and commercial accounting compliance.'
    }
  ];

  return (
    <div className="min-h-screen bg-[#080808] text-[#F5F5F5] flex flex-col">
      <Header />

      <main className="flex-1 pt-32 pb-24 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="border-b border-[#202020] pb-12 mb-16">
            <span className="font-mono text-xs tracking-widest text-[#888888] uppercase block mb-3">
              EXECUTIVE GOVERNANCE
            </span>
            <h1 className="editorial-title text-4xl sm:text-6xl md:text-7xl font-black uppercase text-[#F5F5F5] mb-6">
              Leadership & Corporate Council.
            </h1>
            <p className="text-base text-[#888888] max-w-2xl leading-relaxed">
              The architects, engineers, and division heads responsible for guiding the multi-venture portfolio.
            </p>
          </div>

          {/* Leaders Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#242424] border border-[#242424] mb-20">
            {leaders.map((leader, i) => (
              <div key={i} className="bg-[#0B0B0B] p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-8">
                    <div className="w-12 h-12 bg-[#161616] border border-[#2A2A2A] flex items-center justify-center font-mono font-bold text-sm text-[#F5F5F5]">
                      {leader.initials}
                    </div>
                    <span className="text-[10px] font-mono tracking-widest px-2 py-0.5 border border-[#222222] text-[#777777] uppercase">
                      {leader.division}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-[#F5F5F5] mb-1">
                    {leader.name}
                  </h3>
                  <span className="text-xs font-mono text-[#888888] block mb-4">
                    {leader.title}
                  </span>
                  <p className="text-xs text-[#777777] leading-relaxed">
                    {leader.bio}
                  </p>
                </div>

                <div className="pt-6 border-t border-[#1A1A1A] mt-8 text-[11px] font-mono text-[#555555]">
                  VERIFIED PROFILE · BLACK SPINE HQ
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};
