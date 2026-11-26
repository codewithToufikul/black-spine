import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Logo } from './Logo';
import { ArrowUpRight, Menu, X, Terminal } from 'lucide-react';

export const Header: React.FC = () => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'ABOUT', path: '/about' },
    { label: 'VENTURES', path: '/ventures' },
    { label: 'LEADERSHIP', path: '/leadership' },
    { label: 'CONTACT', path: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-[#080808]/90 backdrop-blur-md border-b border-[#202020]">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Logo showSubtitle={true} />

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-xs font-semibold tracking-[0.16em] transition-colors py-2 border-b ${
                isActive(link.path)
                  ? 'text-[#FFFFFF] border-[#FFFFFF]'
                  : 'text-[#888888] border-transparent hover:text-[#FFFFFF]'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Action Button: Enterprise Workspace */}
        <div className="hidden md:flex items-center gap-4">
          <Link
            to="/workspace"
            className="flex items-center gap-2 px-4 py-2.5 bg-[#151515] hover:bg-[#202020] text-[#F5F5F5] border border-[#2E2E2E] text-xs font-semibold tracking-wider transition-all"
          >
            <Terminal size={14} className="text-[#888888]" />
            <span>CENTRAL WORKSPACE</span>
            <ArrowUpRight size={14} className="text-[#888888]" />
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-[#A0A0A0] hover:text-[#FFFFFF] border border-[#242424]"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0A0A0A] border-b border-[#202020] px-6 py-6 space-y-4">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm font-semibold tracking-widest text-[#A0A0A0] hover:text-[#FFFFFF] py-2 border-b border-[#1A1A1A]"
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-2">
            <Link
              to="/workspace"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 w-full py-3 bg-[#FFFFFF] text-[#080808] font-bold text-xs tracking-wider"
            >
              <Terminal size={15} />
              <span>ENTER WORKSPACE PORTAL</span>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};
