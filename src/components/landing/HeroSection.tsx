import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  ArrowRight, 
  Home, 
  Sparkles, 
  CheckCircle2, 
  ShieldCheck, 
  Coins, 
  Layers,
  Heart,
  Users
} from 'lucide-react';
import { APNI_KALA_LOGO_URL } from '../../constants/assets';

export const HeroSection: React.FC = () => {
  const { setCurrentRole, setIsPresentationMode } = useApp();

  return (
    <section className="relative overflow-hidden pt-8 pb-16 lg:pt-14 lg:pb-24 bg-weave-pattern border-b border-[#E8DFD3]">
      {/* Subtle brand glow and motif background */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-[#C85A32]/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 rounded-full bg-[#88241D]/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Dignity & Tagline Pill */}
        <div className="flex flex-wrap items-center gap-2 mb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F6EAE4] border border-[#EACEC1] text-[#88241D] text-xs font-semibold tracking-wide">
            <span className="w-2 h-2 rounded-full bg-[#88241D] animate-pulse" />
            <span>Inclusive Decentralized Work Infrastructure</span>
          </div>
          <span className="text-xs text-[#6B5E57] hidden sm:inline">
            Connecting Indian craft dexterity with modern B2B demand
          </span>
        </div>

        {/* Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Vision & Copy */}
          <div className="lg:col-span-7 space-y-6">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-display text-[#251D1A] tracking-tight leading-[1.15]">
              Work That <br />
              <span className="text-[#88241D] underline decoration-[#C85A32]/40 decoration-wavy decoration-2">
                Comes Home.
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-[#6B5E57] font-normal leading-relaxed max-w-2xl">
              Connecting skilled homemakers, people with mobility barriers, and home-based artisans with businesses needing small-batch, customized production.
            </p>

            {/* Core Positioning Quotes in Card */}
            <div className="p-4 sm:p-5 rounded-2xl bg-[#F3EDE2] border border-[#E4D9C8] space-y-2.5">
              <p className="font-serif-brand italic text-base sm:text-lg text-[#251D1A] leading-snug">
                “We don't measure people by where they can go. <br className="hidden sm:inline" />
                We connect them with what they can do.”
              </p>
              <div className="flex items-center justify-between text-xs text-[#88241D] font-semibold pt-1 border-t border-[#E8DFD3]">
                <span>Social Foundation: <em>“We don't create skills. We unlock them.”</em></span>
                <span className="hidden sm:inline bg-[#FAF7F2] px-2 py-0.5 rounded border border-[#E4D9C8]">Non-Charity B2B Model</span>
              </div>
            </div>

            {/* Dual CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
              <button
                onClick={() => setCurrentRole('worker')}
                className="btn-primary px-6 py-3.5 rounded-xl font-semibold text-sm sm:text-base flex items-center justify-center gap-2 shadow-md"
              >
                <span>Find Work (I'm a Worker)</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => setCurrentRole('business')}
                className="btn-secondary px-6 py-3.5 rounded-xl font-semibold text-sm sm:text-base flex items-center justify-center gap-2"
              >
                <span>Hire Skilled Workers (I'm a Business)</span>
              </button>
            </div>

            {/* Micro stats / Trust badges */}
            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-[#E8DFD3]/80">
              <div>
                <p className="text-xl sm:text-2xl font-bold font-display text-[#88241D]">100%</p>
                <p className="text-xs text-[#6B5E57]">Home-based Dignified Work</p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-bold font-display text-[#C85A32]">20–500 pcs</p>
                <p className="text-xs text-[#6B5E57]">Agile Small Batches</p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-bold font-display text-[#3B6B4C]">Direct UPI</p>
                <p className="text-xs text-[#6B5E57]">Guaranteed Escrow Payouts</p>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Journey Connection */}
          <div className="lg:col-span-5">
            <div className="relative bg-white rounded-3xl p-6 sm:p-7 shadow-xl border border-[#E8DFD3]">
              
              <div className="flex items-center justify-between pb-4 border-b border-[#F3EDE2]">
                <div className="flex items-center gap-2.5">
                  <img 
                    src={APNI_KALA_LOGO_URL} 
                    alt="Apni Kala" 
                    referrerPolicy="no-referrer"
                    className="w-9 h-9 object-contain rounded-lg bg-[#FAF7F2] p-0.5 border border-[#E8DFD3]"
                  />
                  <div>
                    <h2 className="font-bold text-sm text-[#251D1A]">The Value Pipeline</h2>
                    <p className="text-[11px] text-[#6B5E57]">From home workstation to brand delivery</p>
                  </div>
                </div>
                <span className="text-[10px] font-bold text-[#3B6B4C] bg-[#EBF3ED] px-2 py-0.5 rounded-full">
                  Live Network
                </span>
              </div>

              {/* 4 Connected Nodes */}
              <div className="mt-5 space-y-3.5 relative">
                {/* Connecting Line */}
                <div className="absolute left-4 top-4 bottom-4 w-0.5 bg-[#E8DFD3]" />

                {/* Node 1: HOME */}
                <div className="relative flex items-center gap-3.5 bg-[#FAF7F2] p-3 rounded-xl border border-[#E8DFD3]">
                  <div className="w-8 h-8 rounded-full bg-[#88241D] text-white flex items-center justify-center font-bold text-xs shrink-0 z-10">
                    <Home className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-[#251D1A]">1. HOME</p>
                    <p className="text-[11px] text-[#6B5E57] truncate">Safe, accessible workspace without travel barriers</p>
                  </div>
                </div>

                {/* Node 2: SKILL */}
                <div className="relative flex items-center gap-3.5 bg-[#FAF7F2] p-3 rounded-xl border border-[#E8DFD3]">
                  <div className="w-8 h-8 rounded-full bg-[#C85A32] text-white flex items-center justify-center font-bold text-xs shrink-0 z-10">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-[#251D1A]">2. VERIFIED SKILL</p>
                    <p className="text-[11px] text-[#6B5E57] truncate">Chikankari, Zardozi, Tailoring, Rakhi & Candle craft</p>
                  </div>
                </div>

                {/* Node 3: WORK */}
                <div className="relative flex items-center gap-3.5 bg-[#FAF7F2] p-3 rounded-xl border border-[#E8DFD3]">
                  <div className="w-8 h-8 rounded-full bg-[#3B6B4C] text-white flex items-center justify-center font-bold text-xs shrink-0 z-10">
                    <Layers className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-[#251D1A]">3. B2B WORK BATCHES</p>
                    <p className="text-[11px] text-[#6B5E57] truncate">50-500 piece orders from verified boutiques & D2C</p>
                  </div>
                </div>

                {/* Node 4: INCOME */}
                <div className="relative flex items-center gap-3.5 bg-[#F6EAE4] p-3 rounded-xl border border-[#EACEC1]">
                  <div className="w-8 h-8 rounded-full bg-[#88241D] text-white flex items-center justify-center font-bold text-xs shrink-0 z-10">
                    <Coins className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-[#88241D]">4. DIRECT INDEPENDENT INCOME</p>
                    <p className="text-[11px] text-[#251D1A] font-semibold">₹4,000 – ₹8,000/month supplementary home earnings</p>
                  </div>
                </div>
              </div>

              {/* Bottom Quick Trigger */}
              <div className="mt-5 pt-3 border-t border-[#F3EDE2] flex items-center justify-between text-xs">
                <span className="text-[#6B5E57]">Live interactive demonstration:</span>
                <button
                  onClick={() => setIsPresentationMode(true)}
                  className="font-bold text-[#88241D] hover:underline flex items-center gap-1"
                >
                  View Platform Tour <ArrowRight className="w-3 h-3" />
                </button>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
