import React from 'react';
import { useApp } from '../../context/AppContext';
import { Heart, Sparkles, Shield, ArrowUpRight } from 'lucide-react';
import { APNI_KALA_LOGO_URL } from '../../constants/assets';

export const Footer: React.FC = () => {
  const { setCurrentRole, setIsPresentationMode, resetToDefaultData } = useApp();

  return (
    <footer className="bg-[#251D1A] text-[#FAF7F2] border-t border-[#3A2E2A] pt-14 pb-28 sm:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#3A2E2A]">
          
          {/* Brand Col */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <img 
                src={APNI_KALA_LOGO_URL} 
                alt="Apni Kala" 
                referrerPolicy="no-referrer"
                className="h-12 w-auto object-contain rounded-lg bg-[#FAF7F2] p-1 shadow-sm"
              />
              <div>
                <span className="text-xl font-bold font-display tracking-tight text-[#FAF7F2]">
                  Apni Kala
                </span>
                <p className="text-[11px] text-[#C85A32] font-semibold">Work That Comes Home</p>
              </div>
            </div>

            <p className="text-sm text-[#A8988F] leading-relaxed max-w-sm">
              Work That Comes Home. An inclusive B2B work-distribution platform connecting skilled homemakers, people with disabilities, and home artisans with growing businesses.
            </p>

            <div className="p-3 bg-[#322723] rounded-xl border border-[#44352F] text-xs text-[#D8CDC5] space-y-1">
              <p className="font-serif-brand italic text-white">
                “We don't measure people by where they can go. We connect them with what they can do.”
              </p>
              <p className="text-[10px] text-[#A8988F]">Social Impact + Sustainable B2B Economics</p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3 text-xs">
            <p className="font-bold uppercase tracking-wider text-[#C85A32]">Platform Navigation</p>
            <ul className="space-y-2 text-[#A8988F]">
              <li>
                <button 
                  onClick={() => setCurrentRole('landing')}
                  className="hover:text-white transition-colors"
                >
                  Platform Story & Vision
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setCurrentRole('worker')}
                  className="hover:text-white transition-colors"
                >
                  Worker Experience & Dashboard
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setCurrentRole('business')}
                  className="hover:text-white transition-colors"
                >
                  Business Portal & Order Creator
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setIsPresentationMode(true)}
                  className="text-[#C85A32] font-semibold hover:underline flex items-center gap-1"
                >
                  Interactive Platform Guide <ArrowUpRight className="w-3 h-3" />
                </button>
              </li>
            </ul>
          </div>

          {/* Skills & Hubs */}
          <div className="md:col-span-4 space-y-3 text-xs">
            <p className="font-bold uppercase tracking-wider text-[#C85A32]">Craft Clusters</p>
            <div className="flex flex-wrap gap-1.5 text-[#D8CDC5]">
              <span className="bg-[#322723] px-2.5 py-1 rounded border border-[#44352F]">Lucknow Chikankari</span>
              <span className="bg-[#322723] px-2.5 py-1 rounded border border-[#44352F]">Varanasi Zari</span>
              <span className="bg-[#322723] px-2.5 py-1 rounded border border-[#44352F]">Jaipur Candle Craft</span>
              <span className="bg-[#322723] px-2.5 py-1 rounded border border-[#44352F]">Kolkata Jute & Rakhis</span>
              <span className="bg-[#322723] px-2.5 py-1 rounded border border-[#44352F]">Bespoke Packaging</span>
            </div>
            
            <div className="pt-2 text-[11px] text-[#A8988F]">
              <span>Prototype state reset: </span>
              <button 
                onClick={resetToDefaultData}
                className="text-[#C85A32] underline hover:text-white ml-1"
              >
                Reset Demo Data
              </button>
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-[#A8988F] gap-2">
          <p>© 2026 Apni Kala Technologies. All rights reserved.</p>
          <p className="text-[11px]">
            Designed with Apple-level cleanliness + Indian craftsmanship dignity.
          </p>
        </div>

      </div>
    </footer>
  );
};
