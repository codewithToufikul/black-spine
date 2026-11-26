import React, { useState } from 'react';
import { Header } from '../../components/common/Header';
import { Footer } from '../../components/common/Footer';
import { VentureCard } from '../../components/corporate/VentureCard';
import { VENTURES } from '../../data/venturesData';
import { VentureStatus } from '../../types';

export const VenturesListPage: React.FC = () => {
  const [statusFilter, setStatusFilter] = useState<string>('ALL');

  const filteredVentures = statusFilter === 'ALL'
    ? VENTURES
    : VENTURES.filter(v => v.status === statusFilter);

  return (
    <div className="min-h-screen bg-[#080808] text-[#F5F5F5] flex flex-col">
      <Header />

      <main className="flex-1 pt-32 pb-24 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Page Heading */}
          <div className="border-b border-[#202020] pb-12 mb-12">
            <span className="font-mono text-xs tracking-widest text-[#888888] uppercase block mb-3">
              ECOSYSTEM DIRECTORY
            </span>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <h1 className="editorial-title text-4xl sm:text-6xl font-black uppercase text-[#F5F5F5]">
                  Our Portfolio Ventures.
                </h1>
                <p className="text-base text-[#888888] max-w-xl mt-4">
                  Explore individual entity profiles, operational mandates, engineering stacks, and centralized technical documentation.
                </p>
              </div>

              {/* Status Filter Tabs */}
              <div className="flex flex-wrap gap-2 font-mono text-xs self-start md:self-auto">
                {['ALL', 'Active', 'In Development'].map((status) => (
                  <button
                    key={status}
                    onClick={() => setStatusFilter(status)}
                    className={`px-3 py-2 border transition-all ${
                      statusFilter === status
                        ? 'bg-[#FFFFFF] text-[#080808] border-[#FFFFFF] font-bold'
                        : 'bg-[#121212] text-[#888888] border-[#252525] hover:text-[#FFFFFF]'
                    }`}
                  >
                    {status.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Ventures Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#242424] border border-[#242424]">
            {filteredVentures.map((venture, idx) => (
              <VentureCard key={venture.id} venture={venture} index={idx} />
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};
