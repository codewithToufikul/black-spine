import React from 'react';
import { Link } from 'react-router-dom';
import { Logo } from './Logo';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#080808] border-t border-[#202020] pt-16 pb-12 text-[#888888] text-xs">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="space-y-4 md:col-span-1">
            <Logo size="lg" showSubtitle={true} />
            <p className="text-[#666666] leading-relaxed text-xs max-w-sm mt-4">
              Central corporate headquarters and knowledge management infrastructure for multi-industry digital and technological ventures.
            </p>
          </div>

          <div>
            <h4 className="text-[11px] font-mono tracking-widest text-[#F5F5F5] uppercase mb-4">
              Ecosystem
            </h4>
            <ul className="space-y-2.5">
              <li><Link to="/ventures/flybook" className="hover:text-[#FFFFFF] transition-colors">FlyBook (Social & LMS)</Link></li>
              <li><Link to="/ventures/fly-aeronot" className="hover:text-[#FFFFFF] transition-colors">Fly Aeronot (Aviation)</Link></li>
              <li><Link to="/ventures/dopain-tech" className="hover:text-[#FFFFFF] transition-colors">Dopain Tech (Engineering)</Link></li>
              <li><Link to="/ventures/hospital-circle" className="hover:text-[#FFFFFF] transition-colors">Hospital Circle (Clinical)</Link></li>
              <li><Link to="/ventures/fly-connect" className="hover:text-[#FFFFFF] transition-colors">Fly Connect (VoIP)</Link></li>
              <li><Link to="/ventures/b-trade-port" className="hover:text-[#FFFFFF] transition-colors">B. Trade Port (Finance)</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] font-mono tracking-widest text-[#F5F5F5] uppercase mb-4">
              Organization
            </h4>
            <ul className="space-y-2.5">
              <li><Link to="/about" className="hover:text-[#FFFFFF] transition-colors">About Black Spine</Link></li>
              <li><Link to="/ventures" className="hover:text-[#FFFFFF] transition-colors">Ventures Index</Link></li>
              <li><Link to="/leadership" className="hover:text-[#FFFFFF] transition-colors">Leadership & Governance</Link></li>
              <li><Link to="/contact" className="hover:text-[#FFFFFF] transition-colors">Partnership & Inquiries</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] font-mono tracking-widest text-[#F5F5F5] uppercase mb-4">
              Workspace & Portal
            </h4>
            <ul className="space-y-2.5">
              <li><Link to="/workspace" className="hover:text-[#FFFFFF] transition-colors">Workspace Overview</Link></li>
              <li><Link to="/workspace/documents" className="hover:text-[#FFFFFF] transition-colors">Documentation Central</Link></li>
              <li><Link to="/workspace/resources" className="hover:text-[#FFFFFF] transition-colors">Resource Library</Link></li>
              <li><Link to="/workspace/updates" className="hover:text-[#FFFFFF] transition-colors">Ecosystem Updates</Link></li>
              <li><Link to="/workspace/settings" className="hover:text-[#FFFFFF] transition-colors">Access & Governance</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-[#1C1C1C] flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-[11px] text-[#555555]">
          <div>
            © {new Date().getFullYear()} BLACK SPINE GROUP. ALL RIGHTS RESERVED.
          </div>
          <div className="flex gap-6">
            <span className="hover:text-[#888888] cursor-pointer">CORPORATE GOVERNANCE</span>
            <span>·</span>
            <span className="hover:text-[#888888] cursor-pointer">INTERNAL POLICY</span>
            <span>·</span>
            <span className="hover:text-[#888888] cursor-pointer">DISPATCH PROTOCOL</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
