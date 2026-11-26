import React, { useState } from 'react';
import { Header } from '../../components/common/Header';
import { Footer } from '../../components/common/Footer';
import { Mail, MapPin, CheckCircle2, ArrowRight } from 'lucide-react';

export const ContactPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    inquiryType: 'Venture Partnership',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#080808] text-[#F5F5F5] flex flex-col">
      <Header />

      <main className="flex-1 pt-32 pb-24 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="border-b border-[#202020] pb-12 mb-16">
            <span className="font-mono text-xs tracking-widest text-[#888888] uppercase block mb-3">
              CONNECT & COLLABORATION
            </span>
            <h1 className="editorial-title text-4xl sm:text-6xl md:text-7xl font-black uppercase text-[#F5F5F5] mb-6">
              Corporate Inquiries.
            </h1>
            <p className="text-base text-[#888888] max-w-2xl leading-relaxed">
              For partnership discussions, investment queries, venture licensing, and technical collaboration across the Black Spine group.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
            {/* Contact Info Column */}
            <div className="lg:col-span-5 space-y-8">
              <div className="p-8 bg-[#0B0B0B] border border-[#202020] space-y-6">
                <span className="font-mono text-xs tracking-widest text-[#666666] uppercase block">
                  CORPORATE HEADQUARTERS
                </span>
                <div>
                  <h3 className="text-lg font-bold text-[#F5F5F5] mb-1">Black Spine Group HQ</h3>
                  <p className="text-xs text-[#888888] leading-relaxed">
                    Dhaka, Bangladesh · Operating across regional South Asia corridors.
                  </p>
                </div>

                <div className="pt-6 border-t border-[#1C1C1C] space-y-4 text-xs font-mono">
                  <div className="flex items-center gap-3 text-[#AAAAAA]">
                    <Mail size={15} className="text-[#666666]" />
                    <span>corporate@blackspine.com</span>
                  </div>
                  <div className="flex items-center gap-3 text-[#AAAAAA]">
                    <MapPin size={15} className="text-[#666666]" />
                    <span>Dhaka Metropolitan Area, BD</span>
                  </div>
                </div>
              </div>

              <div className="p-8 bg-[#0B0B0B] border border-[#202020] space-y-4">
                <span className="font-mono text-xs tracking-widest text-[#666666] uppercase block">
                  VENTURE DISPATCH DESKS
                </span>
                <ul className="space-y-2.5 text-xs font-mono text-[#888888]">
                  <li className="flex justify-between py-1 border-b border-[#161616]">
                    <span>FlyBook:</span>
                    <span className="text-[#CCCCCC]">contact@flybook.com.bd</span>
                  </li>
                  <li className="flex justify-between py-1 border-b border-[#161616]">
                    <span>Dopain Tech:</span>
                    <span className="text-[#CCCCCC]">engineering@dopaintech.com</span>
                  </li>
                  <li className="flex justify-between py-1 border-b border-[#161616]">
                    <span>Hospital Circle:</span>
                    <span className="text-[#CCCCCC]">clinical@hospitalcircle.com</span>
                  </li>
                  <li className="flex justify-between py-1">
                    <span>Fly Connect:</span>
                    <span className="text-[#CCCCCC]">voip@flyconnect.com</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Form Column */}
            <div className="lg:col-span-7">
              <div className="p-8 md:p-10 bg-[#0B0B0B] border border-[#202020]">
                {submitted ? (
                  <div className="py-16 text-center space-y-4">
                    <div className="w-14 h-14 bg-[#141414] border border-[#2A2A2A] mx-auto flex items-center justify-center text-[#F5F5F5]">
                      <CheckCircle2 size={24} />
                    </div>
                    <h3 className="text-2xl font-bold text-[#F5F5F5]">Inquiry Received</h3>
                    <p className="text-xs text-[#888888] max-w-md mx-auto leading-relaxed">
                      Thank you for contacting Black Spine Corporate. Your message has been logged in our central communication queue. Our representative will respond within 48 business hours.
                    </p>
                    <button
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({ name: '', email: '', organization: '', inquiryType: 'Venture Partnership', message: '' });
                      }}
                      className="mt-6 px-6 py-2.5 bg-[#181818] border border-[#2E2E2E] text-xs font-mono text-[#CCCCCC] hover:text-[#FFFFFF]"
                    >
                      SEND ANOTHER MESSAGE
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="border-b border-[#1A1A1A] pb-4 mb-6">
                      <span className="font-mono text-xs tracking-widest text-[#666666] uppercase block">
                        TRANSMISSION PROTOCOL
                      </span>
                      <h3 className="text-xl font-bold text-[#F5F5F5] mt-1">Direct Headquarters Form</h3>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="block text-xs font-mono text-[#888888] uppercase">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="e.g. Tariq Mansoor"
                          className="w-full px-4 py-3 bg-[#111111] border border-[#262626] text-xs text-[#F5F5F5] focus:outline-none focus:border-[#FFFFFF] placeholder-[#444444]"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="block text-xs font-mono text-[#888888] uppercase">
                          Official Email *
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="name@company.com"
                          className="w-full px-4 py-3 bg-[#111111] border border-[#262626] text-xs text-[#F5F5F5] focus:outline-none focus:border-[#FFFFFF] placeholder-[#444444]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="block text-xs font-mono text-[#888888] uppercase">
                          Organization / Entity
                        </label>
                        <input
                          type="text"
                          value={formData.organization}
                          onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                          placeholder="e.g. Apex Global Systems"
                          className="w-full px-4 py-3 bg-[#111111] border border-[#262626] text-xs text-[#F5F5F5] focus:outline-none focus:border-[#FFFFFF] placeholder-[#444444]"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="block text-xs font-mono text-[#888888] uppercase">
                          Inquiry Channel
                        </label>
                        <select
                          value={formData.inquiryType}
                          onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                          className="w-full px-4 py-3 bg-[#111111] border border-[#262626] text-xs text-[#F5F5F5] focus:outline-none focus:border-[#FFFFFF]"
                        >
                          <option value="Venture Partnership">Venture Partnership</option>
                          <option value="Technology & API Licensing">Technology & API Licensing</option>
                          <option value="Hospital Circle Healthcare Pilot">Hospital Circle Clinical Pilot</option>
                          <option value="Corporate Investment">Corporate Investment</option>
                          <option value="General Governance Inquiry">General Governance Inquiry</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="block text-xs font-mono text-[#888888] uppercase">
                        Proposal / Message *
                      </label>
                      <textarea
                        required
                        rows={5}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Detail the scope of your inquiry, venture alignment, or technical requirements..."
                        className="w-full px-4 py-3 bg-[#111111] border border-[#262626] text-xs text-[#F5F5F5] focus:outline-none focus:border-[#FFFFFF] placeholder-[#444444] resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-4 bg-[#F5F5F5] hover:bg-[#FFFFFF] text-[#080808] font-bold text-xs tracking-widest text-center transition-all flex items-center justify-center gap-2"
                    >
                      <span>TRANSMIT INQUIRY</span>
                      <ArrowRight size={14} />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};
