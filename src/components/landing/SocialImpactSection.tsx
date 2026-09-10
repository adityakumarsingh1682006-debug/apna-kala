import React from 'react';
import { 
  HeartHandshake, 
  Sparkles, 
  Home, 
  Accessibility, 
  Clock, 
  CheckCircle2,
  TrendingUp,
  ShieldCheck
} from 'lucide-react';

export const SocialImpactSection: React.FC = () => {
  return (
    <section className="py-16 sm:py-24 bg-[#FAF7F2] border-b border-[#E8DFD3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-[#88241D] bg-[#F6EAE4] px-3.5 py-1.5 rounded-full border border-[#EACEC1]">
            Dignity & Equal Access
          </span>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-display text-[#251D1A] mt-4 tracking-tight">
            “Opportunity should not depend on where you can work.”
          </h2>
          
          <p className="text-base sm:text-lg text-[#6B5E57] mt-3 font-serif-brand italic">
            “Your circumstances should not decide whether your skills have value.”
          </p>
        </div>

        {/* 3 Impact Pathways Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Pathway 1: Skilled Homemakers */}
          <div className="bg-white rounded-3xl p-7 border border-[#E8DFD3] shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#F6EAE4] border border-[#EACEC1] text-[#88241D] flex items-center justify-center mb-5">
                <Home className="w-6 h-6" />
              </div>

              <span className="text-[11px] font-bold uppercase tracking-wider text-[#88241D]">
                Cohort 01
              </span>
              <h3 className="text-xl font-bold font-display text-[#251D1A] mt-1 mb-3">
                Skilled Homemakers
              </h3>

              <p className="text-xs text-[#6B5E57] leading-relaxed mb-5">
                Millions of women possess generational needlework, zardozi, and tailoring expertise but cannot commit to rigid 9-to-6 factory shifts due to domestic care responsibilities.
              </p>

              {/* Transformation Pipeline */}
              <div className="p-3.5 bg-[#FAF7F2] rounded-xl border border-[#E8DFD3] space-y-2 text-xs">
                <div className="flex items-center justify-between text-[#251D1A] font-semibold">
                  <span>Homemaker</span>
                  <span className="text-[#88241D]">→ Skill</span>
                  <span className="text-[#C85A32]">→ Work</span>
                  <span className="text-[#3B6B4C] font-bold">→ Income</span>
                </div>
                <div className="text-[11px] text-[#6B5E57] pt-1.5 border-t border-[#E8DFD3]">
                  Average supplementary earning: <strong>₹4,500 – ₹7,000/mo</strong> working 4–5 flexible daytime hours.
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#F3EDE2] text-[11px] text-[#3B6B4C] font-semibold flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" /> Real financial independence without leaving home
            </div>
          </div>

          {/* Pathway 2: Persons with Mobility Barriers */}
          <div className="bg-white rounded-3xl p-7 border border-[#E8DFD3] shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#EBF3ED] border border-[#C5DEC9] text-[#3B6B4C] flex items-center justify-center mb-5">
                <Accessibility className="w-6 h-6" />
              </div>

              <span className="text-[11px] font-bold uppercase tracking-wider text-[#3B6B4C]">
                Cohort 02
              </span>
              <h3 className="text-xl font-bold font-display text-[#251D1A] mt-1 mb-3">
                Persons with Disabilities
              </h3>

              <p className="text-xs text-[#6B5E57] leading-relaxed mb-5">
                Physical transportation, inaccessible industrial buildings, and workplace bias prevent highly capable makers from participating in traditional factory employment.
              </p>

              {/* Transformation Pipeline */}
              <div className="p-3.5 bg-[#FAF7F2] rounded-xl border border-[#E8DFD3] space-y-2 text-xs">
                <div className="flex items-center justify-between text-[#251D1A] font-semibold">
                  <span>Person with Disability</span>
                  <span className="text-[#3B6B4C]">→ Skill</span>
                  <span className="text-[#C85A32]">→ Accessible Work</span>
                  <span className="text-[#88241D] font-bold">→ Autonomy</span>
                </div>
                <div className="text-[11px] text-[#6B5E57] pt-1.5 border-t border-[#E8DFD3]">
                  Doorstep kit drop-off & pickup removes <strong>100% of physical transit barriers</strong>.
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#F3EDE2] text-[11px] text-[#3B6B4C] font-semibold flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" /> Evaluated strictly on craftsmanship & output quality
            </div>
          </div>

          {/* Pathway 3: Caregivers & Senior Artisans */}
          <div className="bg-white rounded-3xl p-7 border border-[#E8DFD3] shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#F6EAE4] border border-[#EACEC1] text-[#C85A32] flex items-center justify-center mb-5">
                <Clock className="w-6 h-6" />
              </div>

              <span className="text-[11px] font-bold uppercase tracking-wider text-[#C85A32]">
                Cohort 03
              </span>
              <h3 className="text-xl font-bold font-display text-[#251D1A] mt-1 mb-3">
                Caregivers & Senior Artisans
              </h3>

              <p className="text-xs text-[#6B5E57] leading-relaxed mb-5">
                Master craftspeople who care for elderly parents or infants need variable workloads. They take small batches of 20–50 pieces when schedule permits.
              </p>

              {/* Transformation Pipeline */}
              <div className="p-3.5 bg-[#FAF7F2] rounded-xl border border-[#E8DFD3] space-y-2 text-xs">
                <div className="flex items-center justify-between text-[#251D1A] font-semibold">
                  <span>Caregiver</span>
                  <span className="text-[#C85A32]">→ Mastery</span>
                  <span className="text-[#88241D]">→ Agile Batches</span>
                  <span className="text-[#3B6B4C] font-bold">→ Respect</span>
                </div>
                <div className="text-[11px] text-[#6B5E57] pt-1.5 border-t border-[#E8DFD3]">
                  Zero penalties for taking breaks between seasonal craft assignments.
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#F3EDE2] text-[11px] text-[#3B6B4C] font-semibold flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" /> Preservation of traditional Indian hand-skills
            </div>
          </div>

        </div>

        {/* Non-Charity B2B Manifest Box */}
        <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-[#F3EDE2] border border-[#E4D9C8] flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-[#88241D]">
              Our Core Philosophical Principle
            </span>
            <h4 className="text-xl sm:text-2xl font-bold font-display text-[#251D1A] mt-1">
              Technology-Enabled B2B Work Distribution, Not Charity
            </h4>
            <p className="text-xs sm:text-sm text-[#6B5E57] mt-2 leading-relaxed">
              Apni Kala does not run donation campaigns or ask brands for philanthropy. We build commercial B2B work pipelines where businesses pay for real, high-quality production, and skilled makers earn their rightful market income with dignity.
            </p>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-[#E8DFD3] shrink-0 text-center space-y-1">
            <p className="text-2xl font-bold font-display text-[#88241D]">100%</p>
            <p className="text-xs font-semibold text-[#251D1A]">Market Rate Compensation</p>
            <p className="text-[11px] text-[#6B5E57]">Zero philanthropic subsidy</p>
          </div>
        </div>

      </div>
    </section>
  );
};
