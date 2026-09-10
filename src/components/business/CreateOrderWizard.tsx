import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { SkillType, JobOrder } from '../../types';
import { 
  Scissors, 
  Sparkles, 
  Flame, 
  Package, 
  Gift, 
  Layers, 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle2, 
  Clock, 
  Coins, 
  Truck, 
  Sliders, 
  Info,
  Calendar
} from 'lucide-react';

interface CreateOrderWizardProps {
  onOrderCreated: (createdOrder: JobOrder) => void;
}

export const CreateOrderWizard: React.FC<CreateOrderWizardProps> = ({ onOrderCreated }) => {
  const { createNewOrder } = useApp();

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    title: '500 Hand-embroidered Festive Motif Patches',
    skillRequired: 'Embroidery' as SkillType,
    totalQuantity: 500,
    deadlineDays: 10,
    pricePerPiece: 25,
    instructions: 'Fine Chikankari floral needlework on silk tussar fabric swatches. Clean borders and steam pressed.',
    qualityRequirements: [
      'Gold zari thread border with consistent 1.5mm tension',
      'No loose thread ends longer than 2mm',
      'Exact color matching with sample #M-42 swatch'
    ],
    materialStatus: 'Delivered to Worker' as const
  });

  const availableSkills: { id: SkillType; label: string; icon: any; typicalRate: number }[] = [
    { id: 'Embroidery', label: 'Chikankari & Zardozi Embroidery', icon: Sparkles, typicalRate: 25 },
    { id: 'Tailoring', label: 'Small-Batch Tailoring & Hemming', icon: Scissors, typicalRate: 22 },
    { id: 'Handicrafts', label: 'Festive & Handcrafted Goods', icon: Gift, typicalRate: 20 },
    { id: 'Candle & Scent Craft', label: 'Artisanal Candles & Scents', icon: Flame, typicalRate: 40 },
    { id: 'Packaging & Box Assembly', label: 'Luxury Festive Box Packaging', icon: Package, typicalRate: 15 },
    { id: 'Macrame & Weaving', label: 'Macrame & Thread Weaving', icon: Layers, typicalRate: 35 },
  ];

  const totalBudget = formData.totalQuantity * formData.pricePerPiece;

  const handleFinish = () => {
    const newOrder = createNewOrder({
      title: formData.title,
      skillRequired: formData.skillRequired,
      totalQuantity: Number(formData.totalQuantity),
      pricePerPiece: Number(formData.pricePerPiece),
      totalBudget,
      deadlineDays: Number(formData.deadlineDays),
      deadlineDate: `${formData.deadlineDays} Days (${new Date(Date.now() + formData.deadlineDays * 86400000).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })})`,
      qualityRequirements: formData.qualityRequirements,
      instructions: formData.instructions,
      materialStatus: formData.materialStatus
    });

    onOrderCreated(newOrder);
  };

  return (
    <div className="bg-white rounded-3xl border border-[#E8DFD3] shadow-md overflow-hidden max-w-4xl mx-auto">
      
      {/* Header & Step Indicator */}
      <div className="bg-[#88241D] text-white p-6 sm:p-7">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#F6EAE4]/80">
              Decentralized B2B Allocation Engine
            </span>
            <h2 className="text-2xl font-bold font-display text-white mt-0.5">
              Create Small-Batch Order
            </h2>
            <p className="text-xs text-[#F6EAE4]/80 mt-1">
              Specify your production batch to match with qualified home craft cohorts.
            </p>
          </div>

          <div className="bg-white/10 px-4 py-2 rounded-xl text-xs font-mono font-bold text-white border border-white/20 self-start sm:self-auto">
            Step {step} of 5
          </div>
        </div>

        {/* Step Tabs Bar */}
        <div className="grid grid-cols-5 gap-2 mt-6 pt-4 border-t border-white/20 text-xs">
          {[
            { n: 1, label: 'Skill' },
            { n: 2, label: 'Quantity' },
            { n: 3, label: 'Timeline' },
            { n: 4, label: 'Budget' },
            { n: 5, label: 'Specs' }
          ].map((s) => (
            <div 
              key={s.n}
              onClick={() => step > s.n && setStep(s.n)}
              className={`flex items-center gap-1.5 pb-1 border-b-2 transition-all cursor-pointer ${
                step === s.n 
                  ? 'border-white text-white font-bold' 
                  : step > s.n 
                  ? 'border-[#3B6B4C] text-[#FAF7F2]/90' 
                  : 'border-white/20 text-white/50'
              }`}
            >
              <span className={`w-4 h-4 rounded-full text-[10px] flex items-center justify-center font-bold ${
                step > s.n ? 'bg-[#3B6B4C] text-white' : step === s.n ? 'bg-white text-[#88241D]' : 'bg-white/20 text-white'
              }`}>
                {step > s.n ? '✓' : s.n}
              </span>
              <span className="hidden sm:inline text-[11px] truncate">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Step Content Body */}
      <div className="p-6 sm:p-8 space-y-6">
        
        {/* STEP 1: Skill Selection */}
        {step === 1 && (
          <div className="space-y-5">
            <div>
              <h3 className="text-xl font-bold font-display text-[#251D1A]">
                Step 1: What work do you need?
              </h3>
              <p className="text-xs text-[#6B5E57] mt-1">
                Select the primary craft mastery required for this production run.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {availableSkills.map((skill) => {
                const IconComp = skill.icon;
                const isSelected = formData.skillRequired === skill.id;
                return (
                  <button
                    key={skill.id}
                    type="button"
                    onClick={() => {
                      setFormData({
                        ...formData,
                        skillRequired: skill.id,
                        pricePerPiece: skill.typicalRate
                      });
                    }}
                    className={`p-4 rounded-2xl border text-left transition-all flex flex-col justify-between ${
                      isSelected
                        ? 'border-[#88241D] bg-[#F6EAE4] ring-2 ring-[#88241D]/20 shadow-xs'
                        : 'border-[#E8DFD3] bg-white hover:bg-[#FAF7F2]'
                    }`}
                  >
                    <div>
                      <div className="w-9 h-9 rounded-xl bg-white border border-[#E8DFD3] flex items-center justify-center text-[#88241D] mb-3">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <p className="font-bold text-sm text-[#251D1A]">{skill.label}</p>
                    </div>
                    <span className="text-[11px] text-[#88241D] font-semibold mt-3">
                      Avg. ₹{skill.typicalRate} / piece
                    </span>
                  </button>
                );
              })}
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#251D1A] mb-1.5">
                Order Title / Collection Name:
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-[#E8DFD3] bg-[#FAF7F2] text-xs font-medium focus:bg-white focus:outline-[#88241D]"
                placeholder="e.g. 500 Embroidered Motif Patches for Festive Kurta Line"
              />
            </div>
          </div>
        )}

        {/* STEP 2: Quantity */}
        {step === 2 && (
          <div className="space-y-5">
            <div>
              <h3 className="text-xl font-bold font-display text-[#251D1A]">
                Step 2: Total Batch Quantity
              </h3>
              <p className="text-xs text-[#6B5E57] mt-1">
                Small-batch runs (20 to 1,000 pieces) distributed across qualified home makers.
              </p>
            </div>

            {/* Presets */}
            <div className="grid grid-cols-4 gap-3">
              {[100, 250, 500, 1000].map((qty) => (
                <button
                  key={qty}
                  type="button"
                  onClick={() => setFormData({ ...formData, totalQuantity: qty })}
                  className={`py-3 rounded-xl border text-center font-bold text-sm transition-all ${
                    formData.totalQuantity === qty
                      ? 'bg-[#88241D] text-white border-[#88241D] shadow-xs'
                      : 'bg-white text-[#251D1A] border-[#E8DFD3] hover:bg-[#FAF7F2]'
                  }`}
                >
                  {qty} pieces
                </button>
              ))}
            </div>

            {/* Custom Input */}
            <div className="p-4 bg-[#FAF7F2] rounded-2xl border border-[#E8DFD3] space-y-2">
              <label className="block text-xs font-bold text-[#251D1A]">
                Or enter custom quantity:
              </label>
              <div className="flex items-center gap-3">
                <input
                  type="number"
                  min="20"
                  max="10000"
                  value={formData.totalQuantity}
                  onChange={(e) => setFormData({ ...formData, totalQuantity: parseInt(e.target.value) || 0 })}
                  className="w-40 px-4 py-2 rounded-xl border border-[#E8DFD3] bg-white font-bold text-base text-[#88241D] focus:outline-[#88241D]"
                />
                <span className="text-xs text-[#6B5E57]">
                  Will be partitioned across ~{Math.ceil(formData.totalQuantity / 40)} verified home artisans.
                </span>
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: Timeline & Deadline */}
        {step === 3 && (
          <div className="space-y-5">
            <div>
              <h3 className="text-xl font-bold font-display text-[#251D1A]">
                Step 3: Timeline & Delivery Deadline
              </h3>
              <p className="text-xs text-[#6B5E57] mt-1">
                Allow sufficient turnaround for doorstep kit delivery, home crafting, and micro-hub QC.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {[
                { days: 7, label: 'Fast Track (7 Days)' },
                { days: 10, label: 'Standard (10 Days)' },
                { days: 15, label: 'Relaxed (15 Days)' }
              ].map((item) => (
                <button
                  key={item.days}
                  type="button"
                  onClick={() => setFormData({ ...formData, deadlineDays: item.days })}
                  className={`p-4 rounded-2xl border text-center transition-all ${
                    formData.deadlineDays === item.days
                      ? 'bg-[#88241D] text-white border-[#88241D] shadow-xs'
                      : 'bg-white text-[#251D1A] border-[#E8DFD3] hover:bg-[#FAF7F2]'
                  }`}
                >
                  <p className="font-bold text-base">{item.days} Days</p>
                  <p className={`text-[11px] mt-0.5 ${formData.deadlineDays === item.days ? 'text-[#FAF7F2]' : 'text-[#6B5E57]'}`}>
                    {item.label}
                  </p>
                </button>
              ))}
            </div>

            <div className="p-4 bg-[#EBF3ED] rounded-2xl border border-[#C5DEC9] flex items-center gap-3 text-xs text-[#251D1A]">
              <Calendar className="w-5 h-5 text-[#3B6B4C] shrink-0" />
              <div>
                <p className="font-bold">Target Completion Date:</p>
                <p className="text-[#3B6B4C] font-semibold">
                  {new Date(Date.now() + formData.deadlineDays * 86400000).toLocaleDateString('en-GB', { 
                    weekday: 'long', 
                    day: 'numeric', 
                    month: 'long', 
                    year: 'numeric' 
                  })}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* STEP 4: Budget & Pricing */}
        {step === 4 && (
          <div className="space-y-5">
            <div>
              <h3 className="text-xl font-bold font-display text-[#251D1A]">
                Step 4: Fair Unit Budget Per Piece
              </h3>
              <p className="text-xs text-[#6B5E57] mt-1">
                Transparent piece pricing directly incentivizes craftsman quality and reliability.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 bg-[#FAF7F2] rounded-2xl border border-[#E8DFD3] space-y-3">
                <label className="block text-xs font-bold text-[#251D1A]">
                  Piece Rate Offered:
                </label>
                <div className="flex items-center gap-2">
                  <span className="text-xl font-bold text-[#88241D]">₹</span>
                  <input
                    type="number"
                    value={formData.pricePerPiece}
                    onChange={(e) => setFormData({ ...formData, pricePerPiece: parseInt(e.target.value) || 0 })}
                    className="w-32 px-3 py-2 rounded-xl border border-[#E8DFD3] bg-white font-bold text-lg text-[#88241D] focus:outline-[#88241D]"
                  />
                  <span className="text-xs text-[#6B5E57]">/ piece</span>
                </div>
                <p className="text-[11px] text-[#3B6B4C] font-semibold">
                  ✓ Recommended benchmark for {formData.skillRequired}: ₹20–₹35/pc
                </p>
              </div>

              {/* Live Escrow Calculation Box */}
              <div className="p-5 bg-[#F6EAE4] rounded-2xl border border-[#EACEC1] space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#88241D]">
                  Escrow Budget Breakdown
                </span>
                <p className="text-3xl font-bold font-display text-[#88241D]">
                  ₹{totalBudget.toLocaleString('en-IN')}
                </p>
                <div className="text-xs text-[#251D1A] space-y-1 pt-2 border-t border-[#EACEC1]">
                  <div className="flex justify-between">
                    <span className="text-[#6B5E57]">80% Direct to Makers:</span>
                    <span className="font-bold text-[#3B6B4C]">₹{(totalBudget * 0.8).toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6B5E57]">20% QA, Logistics & Tech:</span>
                    <span className="font-bold text-[#88241D]">₹{(totalBudget * 0.2).toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STEP 5: Quality Specs & Instructions */}
        {step === 5 && (
          <div className="space-y-5">
            <div>
              <h3 className="text-xl font-bold font-display text-[#251D1A]">
                Step 5: Quality Guidelines & Material Logistics
              </h3>
              <p className="text-xs text-[#6B5E57] mt-1">
                Provide precise craftsman instructions to guarantee uniform output across home makers.
              </p>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-[#251D1A] mb-1">
                  Craftsman Instructions:
                </label>
                <textarea
                  rows={3}
                  value={formData.instructions}
                  onChange={(e) => setFormData({ ...formData, instructions: e.target.value })}
                  className="w-full p-3 rounded-xl border border-[#E8DFD3] bg-[#FAF7F2] text-xs leading-relaxed focus:bg-white focus:outline-[#88241D]"
                />
              </div>

              <div>
                <label className="block font-bold text-[#251D1A] mb-1">
                  Quality Requirements (Shown on Worker Checklist):
                </label>
                <div className="space-y-1.5">
                  {formData.qualityRequirements.map((req, idx) => (
                    <div key={idx} className="flex items-center gap-2 p-2 bg-[#FAF7F2] rounded-lg border border-[#E8DFD3]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#3B6B4C] shrink-0" />
                      <span className="text-xs text-[#251D1A]">{req}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-bold text-[#251D1A] mb-1">
                  Raw Material Delivery Mode:
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {['Delivered to Worker', 'Dispatched via Hub'].map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setFormData({ ...formData, materialStatus: mode as any })}
                      className={`p-2.5 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 ${
                        formData.materialStatus === mode
                          ? 'bg-[#88241D] text-white border-[#88241D]'
                          : 'bg-white text-[#251D1A] border-[#E8DFD3]'
                      }`}
                    >
                      <Truck className="w-3.5 h-3.5" />
                      <span>{mode}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* Footer Navigation */}
      <div className="bg-[#F3EDE2] p-5 sm:p-6 border-t border-[#E8DFD3] flex items-center justify-between">
        <button
          type="button"
          onClick={() => setStep(Math.max(1, step - 1))}
          disabled={step === 1}
          className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 ${
            step === 1 ? 'opacity-40 cursor-not-allowed text-[#6B5E57]' : 'text-[#251D1A] hover:bg-[#FAF7F2]'
          }`}
        >
          <ArrowLeft className="w-4 h-4" /> Previous
        </button>

        {step < 5 ? (
          <button
            type="button"
            onClick={() => setStep(step + 1)}
            className="btn-primary px-6 py-2.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 shadow-sm"
          >
            <span>Continue</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={handleFinish}
            className="btn-terracotta px-7 py-3 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 shadow-md hover:scale-[1.02] transition-transform"
          >
            <Sparkles className="w-4 h-4" />
            <span>FIND WORKERS (Smart Match)</span>
          </button>
        )}
      </div>

    </div>
  );
};
