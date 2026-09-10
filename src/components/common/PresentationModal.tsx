import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  X, 
  Sparkles, 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle2, 
  Briefcase, 
  HeartHandshake, 
  Users, 
  ShieldCheck, 
  TrendingUp, 
  Layers, 
  Zap,
  PlayCircle
} from 'lucide-react';
import { APNI_KALA_LOGO_URL } from '../../constants/assets';

export const PresentationModal: React.FC = () => {
  const { 
    isPresentationMode, 
    setIsPresentationMode, 
    setCurrentRole, 
    setActiveBusinessTab, 
    setActiveWorkerTab,
    updateWorkerProgress
  } = useApp();

  const [step, setStep] = useState(1);

  if (!isPresentationMode) return null;

  const steps = [
    {
      number: 1,
      title: "1. The Opportunity & Who Has The Problem",
      subtitle: "Homemakers, persons with disabilities & home-bound skilled artisans",
      icon: Users,
      badge: "TARGET DEMOGRAPHIC",
      content: (
        <div className="space-y-3.5 text-sm">
          <blockquote className="p-3 bg-[#FAF7F2] border-l-4 border-[#88241D] rounded-r-lg font-serif-brand italic text-[#251D1A]">
            "We don't measure people by where they can go. We connect them with what they can do."
          </blockquote>
          <p className="text-[#3A2E2A] leading-relaxed">
            Over <strong>140 million women and millions of people with mobility barriers</strong> in India possess high-dexterity craft skills (tailoring, zardozi embroidery, handicraft assembly, candle making).
          </p>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="p-2.5 bg-white border border-[#E8DFD3] rounded-lg">
              <span className="font-bold text-[#88241D] block">❌ The Barrier</span>
              Cannot travel 2-3 hours daily to city factories or industrial SEZs due to family care or mobility.
            </div>
            <div className="p-2.5 bg-white border border-[#E8DFD3] rounded-lg">
              <span className="font-bold text-[#3B6B4C] block">✓ Apni Kala Model</span>
              Bring verified B2B work batches directly to their home workstation with guaranteed rates.
            </div>
          </div>
        </div>
      )
    },
    {
      number: 2,
      title: "2. The B2B Enterprise Problem",
      subtitle: "Apparel boutiques, gifting brands & sustainable D2C labels",
      icon: Briefcase,
      badge: "ENTERPRISE PAIN POINT",
      content: (
        <div className="space-y-3 text-sm">
          <p className="text-[#3A2E2A] leading-relaxed">
            Brands like <em>Aarohi Boutique</em> or <em>Madhubani Gifts</em> need <strong>100–500 piece batches</strong> with fine hand-craftsmanship. Large garment factories reject orders below 10,000 pcs, while unorganized local middlemen are opaque and unreliable.
          </p>
          <div className="p-3 bg-[#FAF7F2] border border-[#E8DFD3] rounded-xl space-y-1.5 text-xs text-[#251D1A]">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C85A32]" />
              <span><strong>Fragmented Quality:</strong> Inconsistent tension and sizing without tech-enabled guidelines.</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C85A32]" />
              <span><strong>Zero Visibility:</strong> No live tracking of production milestones across home workers.</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C85A32]" />
              <span><strong>Middleman Exploitation:</strong> Intermediaries pocket 60-70% of the price.</span>
            </div>
          </div>
        </div>
      )
    },
    {
      number: 3,
      title: "3. How Apni Kala Works (The Digital Bridge)",
      subtitle: "Technology-enabled B2B work allocation & quality infrastructure",
      icon: Layers,
      badge: "CORE ENGINE",
      content: (
        <div className="space-y-3 text-xs">
          <div className="grid grid-cols-4 gap-2 text-center">
            <div className="p-2 bg-white rounded-lg border border-[#E8DFD3]">
              <div className="w-6 h-6 mx-auto rounded-full bg-[#88241D] text-white flex items-center justify-center font-bold text-[11px] mb-1">1</div>
              <p className="font-semibold text-[#251D1A]">Batch Post</p>
              <p className="text-[10px] text-[#6B5E57]">Business specifies units & specs</p>
            </div>
            <div className="p-2 bg-white rounded-lg border border-[#E8DFD3]">
              <div className="w-6 h-6 mx-auto rounded-full bg-[#C85A32] text-white flex items-center justify-center font-bold text-[11px] mb-1">2</div>
              <p className="font-semibold text-[#251D1A]">Smart Match</p>
              <p className="text-[10px] text-[#6B5E57]">Algorithm allocates to verified makers</p>
            </div>
            <div className="p-2 bg-white rounded-lg border border-[#E8DFD3]">
              <div className="w-6 h-6 mx-auto rounded-full bg-[#3B6B4C] text-white flex items-center justify-center font-bold text-[11px] mb-1">3</div>
              <p className="font-semibold text-[#251D1A]">Home Craft</p>
              <p className="text-[10px] text-[#6B5E57]">Doorstep kits & milestone updates</p>
            </div>
            <div className="p-2 bg-white rounded-lg border border-[#E8DFD3]">
              <div className="w-6 h-6 mx-auto rounded-full bg-[#88241D] text-white flex items-center justify-center font-bold text-[11px] mb-1">4</div>
              <p className="font-semibold text-[#251D1A]">Instant Pay</p>
              <p className="text-[10px] text-[#6B5E57]">QC verified & direct UPI transfer</p>
            </div>
          </div>
          <div className="p-2.5 bg-[#EBF3ED] border border-[#3B6B4C]/30 rounded-lg text-[#251D1A]">
            <strong>Social Dignity:</strong> "We don't create skills. We unlock them." Apni Kala operates as a technology platform with dignity and financial autonomy.
          </div>
        </div>
      )
    },
    {
      number: 4,
      title: "4. Live Action: Business & Worker Interactive Sync",
      subtitle: "Experience the real reactive connection right now",
      icon: Zap,
      badge: "LIVE DEMO INTERACTION",
      content: (
        <div className="space-y-3 text-xs">
          <p className="text-[#3A2E2A]">
            Try jumping into either side to see live state changes:
          </p>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              onClick={() => {
                setIsPresentationMode(false);
                setCurrentRole('business');
                setActiveBusinessTab('create_order');
              }}
              className="p-3 bg-white hover:bg-[#FAF7F2] border-2 border-[#88241D] rounded-xl text-left transition-all group"
            >
              <span className="font-bold text-sm text-[#88241D] block flex items-center gap-1">
                <Briefcase className="w-4 h-4" /> Create B2B Order →
              </span>
              <span className="text-[11px] text-[#6B5E57] mt-1 block">
                Walk through the 5-step wizard and see Smart Worker Match in action.
              </span>
            </button>

            <button
              onClick={() => {
                setIsPresentationMode(false);
                setCurrentRole('worker');
                setActiveWorkerTab('active_work');
              }}
              className="p-3 bg-white hover:bg-[#FAF7F2] border-2 border-[#C85A32] rounded-xl text-left transition-all group"
            >
              <span className="font-bold text-sm text-[#C85A32] block flex items-center gap-1">
                <Users className="w-4 h-4" /> Worker Craft Counter →
              </span>
              <span className="text-[11px] text-[#6B5E57] mt-1 block">
                Increment Priya's completed pieces from 32 to 50 & watch live earnings credit!
              </span>
            </button>
          </div>
        </div>
      )
    },
    {
      number: 5,
      title: "5. Unit Economics & Monetization",
      subtitle: "Predictable, fair and sustainable 20% platform take rate",
      icon: TrendingUp,
      badge: "BUSINESS MODEL",
      content: (
        <div className="space-y-3 text-xs">
          <div className="p-3.5 bg-white border border-[#E8DFD3] rounded-xl">
            <div className="flex items-center justify-between font-bold text-sm text-[#251D1A] pb-2 border-b border-[#F3EDE2]">
              <span>Sample Order Batch Value</span>
              <span className="text-[#88241D] text-base">₹1,000</span>
            </div>
            
            <div className="mt-2.5 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#3B6B4C]" />
                  <span className="font-semibold text-[#251D1A]">Home Worker Earnings (80%)</span>
                </div>
                <span className="font-bold text-[#3B6B4C]">₹800</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#C85A32]" />
                  <span className="font-semibold text-[#251D1A]">Apni Kala Platform & QA Fee (20%)</span>
                </div>
                <span className="font-bold text-[#C85A32]">₹200</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center text-[11px]">
            <div className="p-2 bg-[#FAF7F2] rounded-lg border border-[#E8DFD3]">
              <span className="font-bold block text-[#88241D]">Asset Light</span>
              Zero factory capex
            </div>
            <div className="p-2 bg-[#FAF7F2] rounded-lg border border-[#E8DFD3]">
              <span className="font-bold block text-[#C85A32]">High Retention</span>
              96% repeat worker engagement
            </div>
            <div className="p-2 bg-[#FAF7F2] rounded-lg border border-[#E8DFD3]">
              <span className="font-bold block text-[#3B6B4C]">Escrow Trust</span>
              Guaranteed payment lock
            </div>
          </div>
        </div>
      )
    },
    {
      number: 6,
      title: "6. Why Apni Kala Scales Across India",
      subtitle: "Decentralized micro-production cloud for Bharat",
      icon: ShieldCheck,
      badge: "SCALABILITY MOAT",
      content: (
        <div className="space-y-3 text-xs text-[#3A2E2A]">
          <div className="p-3 bg-white border border-[#E8DFD3] rounded-xl space-y-2">
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#3B6B4C] shrink-0 mt-0.5" />
              <div>
                <strong>Hyperlocal Skill Clusters:</strong> Lucknow (Chikankari), Varanasi (Zari), Jaipur (Block Print/Candles), Kolkata (Jute/Embroidery).
              </div>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#3B6B4C] shrink-0 mt-0.5" />
              <div>
                <strong>Proprietary Skill Verification:</strong> Video test kit + standard benchmark sample evaluation before graduation.
              </div>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#3B6B4C] shrink-0 mt-0.5" />
              <div>
                <strong>Complements D2C Marketplaces:</strong> "Others help artisans sell finished products (uncertain demand). Apni Kala provides pre-paid production jobs (guaranteed income)."
              </div>
            </div>
          </div>
        </div>
      )
    }
  ];

  const currentStepData = steps[step - 1];
  const IconComponent = currentStepData.icon;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#251D1A]/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#FAF7F2] w-full max-w-2xl rounded-2xl shadow-2xl border border-[#E8DFD3] overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="bg-[#88241D] text-white p-4 sm:p-5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <img 
              src={APNI_KALA_LOGO_URL} 
              alt="Apni Kala" 
              referrerPolicy="no-referrer"
              className="w-9 h-9 object-contain rounded-lg bg-[#FAF7F2] p-0.5 border border-white/20"
            />
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#F6EAE4]/80">
                Apni Kala Platform Overview
              </span>
              <h2 className="font-display font-bold text-lg text-white">
                Apni Kala — How The Ecosystem Works
              </h2>
            </div>
          </div>

          <button
            onClick={() => setIsPresentationMode(false)}
            className="text-white/80 hover:text-white p-1 rounded-md"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Progress Tracker */}
        <div className="bg-[#F3EDE2] px-4 sm:px-6 py-2.5 border-b border-[#E8DFD3] flex items-center justify-between text-xs">
          <div className="flex items-center gap-1.5 overflow-x-auto">
            {steps.map((s, idx) => (
              <button
                key={s.number}
                onClick={() => setStep(s.number)}
                className={`w-6 h-6 rounded-full text-[11px] font-bold transition-all flex items-center justify-center ${
                  step === s.number
                    ? 'bg-[#88241D] text-white scale-110'
                    : step > s.number
                    ? 'bg-[#3B6B4C] text-white'
                    : 'bg-[#E4D9C8] text-[#6B5E57]'
                }`}
              >
                {step > s.number ? '✓' : s.number}
              </button>
            ))}
          </div>
          <span className="font-mono text-[#88241D] font-bold shrink-0 ml-2">
            Step {step} of {steps.length}
          </span>
        </div>

        {/* Step Content */}
        <div className="p-5 sm:p-6 overflow-y-auto flex-1 space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded bg-[#F6EAE4] text-[#88241D] border border-[#EACEC1]">
                {currentStepData.badge}
              </span>
              <h3 className="font-display font-bold text-lg text-[#251D1A] mt-1.5">
                {currentStepData.title}
              </h3>
              <p className="text-xs text-[#6B5E57]">{currentStepData.subtitle}</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-[#F3EDE2] text-[#88241D] flex items-center justify-center shrink-0 border border-[#E8DFD3]">
              <IconComponent className="w-5 h-5" />
            </div>
          </div>

          <div className="pt-2">
            {currentStepData.content}
          </div>
        </div>

        {/* Footer Navigation */}
        <div className="bg-[#F3EDE2] p-4 border-t border-[#E8DFD3] flex items-center justify-between">
          <button
            onClick={() => setStep(Math.max(1, step - 1))}
            disabled={step === 1}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg flex items-center gap-1 ${
              step === 1 ? 'opacity-40 cursor-not-allowed text-[#6B5E57]' : 'text-[#251D1A] hover:bg-[#FAF7F2]'
            }`}
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Previous
          </button>

          {step < steps.length ? (
            <button
              onClick={() => setStep(Math.min(steps.length, step + 1))}
              className="btn-primary px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-sm"
            >
              Next Step <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              onClick={() => {
                setIsPresentationMode(false);
                setCurrentRole('landing');
              }}
              className="btn-terracotta px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-sm"
            >
              Explore Full App <CheckCircle2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

      </div>
    </div>
  );
};
