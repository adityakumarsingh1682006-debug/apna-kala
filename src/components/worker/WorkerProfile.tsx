import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  ShieldCheck, 
  Sparkles, 
  MapPin, 
  Clock, 
  Layers, 
  Award, 
  CheckCircle2, 
  Star, 
  HeartHandshake,
  Sliders,
  Home,
  Check
} from 'lucide-react';

export const WorkerProfile: React.FC = () => {
  const { activeWorker } = useApp();

  return (
    <div className="space-y-6">
      
      {/* Profile Header Banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E8DFD3] shadow-sm relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          
          <div className="flex flex-col sm:flex-row sm:items-center gap-5">
            <img 
              src={activeWorker.avatar} 
              alt={activeWorker.name} 
              className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl object-cover border-4 border-[#F3EDE2] shadow-md"
            />
            
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider bg-[#EBF3ED] text-[#3B6B4C] px-3 py-1 rounded-full border border-[#C5DEC9] flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  {activeWorker.verificationStatus}
                </span>
                <span className="text-xs font-semibold text-[#88241D] bg-[#F6EAE4] px-2.5 py-0.5 rounded-full">
                  Level 3 Master Artisan
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold font-display text-[#251D1A]">
                {activeWorker.name}
              </h2>

              <p className="text-xs sm:text-sm text-[#6B5E57] flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#C85A32]" />
                <span>{activeWorker.location}</span>
                <span>• {activeWorker.experienceYears} Years Craft Experience</span>
              </p>

              <p className="text-xs text-[#3A2E2A] italic max-w-xl pt-1">
                "{activeWorker.bio}"
              </p>
            </div>
          </div>

          <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-2 bg-[#FAF7F2] p-4 rounded-2xl border border-[#E8DFD3]">
            <div className="flex items-center gap-1 text-[#88241D]">
              <Star className="w-5 h-5 fill-current text-[#C85A32]" />
              <span className="text-xl font-bold font-display">{activeWorker.rating}</span>
              <span className="text-xs text-[#6B5E57]">/ 5.0</span>
            </div>
            <span className="text-[11px] text-[#6B5E57]">
              Based on {activeWorker.completedOrdersCount} verified deliveries
            </span>
          </div>

        </div>
      </div>

      {/* Main Specs & Verification Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Skills & Verifications (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Verified Skills */}
          <div className="bg-white rounded-3xl p-6 sm:p-7 border border-[#E8DFD3] shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-bold text-lg text-[#251D1A]">
                Verified Skills & Craft Masteries
              </h3>
              <span className="text-xs text-[#3B6B4C] font-semibold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Tested by Lab
              </span>
            </div>

            <div className="space-y-3">
              <div>
                <span className="text-xs text-[#6B5E57] font-semibold block mb-2">Primary Masteries:</span>
                <div className="flex flex-wrap gap-2">
                  {activeWorker.primarySkills.map(skill => (
                    <span 
                      key={skill}
                      className="px-3.5 py-1.5 bg-[#F6EAE4] text-[#88241D] font-bold text-xs rounded-xl border border-[#EACEC1] flex items-center gap-1.5"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-[#C85A32]" />
                      <span>{skill}</span>
                    </span>
                  ))}
                </div>
              </div>

              {activeWorker.secondarySkills && (
                <div className="pt-2">
                  <span className="text-xs text-[#6B5E57] font-semibold block mb-2">Secondary Specialties:</span>
                  <div className="flex flex-wrap gap-2">
                    {activeWorker.secondarySkills.map(skill => (
                      <span 
                        key={skill}
                        className="px-3 py-1 bg-[#FAF7F2] text-[#251D1A] font-medium text-xs rounded-lg border border-[#E8DFD3]"
                      >
                        ✓ {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Quality Benchmarks Passed */}
            <div className="pt-4 border-t border-[#F3EDE2] space-y-2">
              <span className="text-xs font-bold text-[#251D1A] block">Benchmark Quality Certifications:</span>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-2.5 bg-[#FAF7F2] rounded-xl border border-[#E8DFD3] flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#3B6B4C]" />
                  <span>Chikankari Tension Standard</span>
                </div>
                <div className="p-2.5 bg-[#FAF7F2] rounded-xl border border-[#E8DFD3] flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#3B6B4C]" />
                  <span>Zari Border Precision QC</span>
                </div>
              </div>
            </div>
          </div>

          {/* Sample Work Gallery */}
          {activeWorker.sampleWorkImages && (
            <div className="bg-white rounded-3xl p-6 sm:p-7 border border-[#E8DFD3] shadow-sm space-y-4">
              <h3 className="font-display font-bold text-lg text-[#251D1A]">
                Portfolio Benchmark Swatches
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {activeWorker.sampleWorkImages.map((img, idx) => (
                  <div key={idx} className="rounded-2xl overflow-hidden aspect-4/3 border border-[#E8DFD3] bg-[#FAF7F2]">
                    <img src={img} alt="Sample work" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Right Column: Preferences & Capacity (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Capacity & Working Hours Card */}
          <div className="bg-white rounded-3xl p-6 sm:p-7 border border-[#E8DFD3] shadow-sm space-y-4">
            <h3 className="font-display font-bold text-lg text-[#251D1A]">
              Capacity & Availability
            </h3>

            <div className="space-y-3 text-xs">
              <div className="p-3 bg-[#FAF7F2] rounded-xl border border-[#E8DFD3] flex items-center justify-between">
                <span className="text-[#6B5E57]">Daily Output Capacity</span>
                <span className="font-bold text-[#88241D] text-sm">{activeWorker.dailyCapacityPieces} pieces/day</span>
              </div>

              <div className="p-3 bg-[#FAF7F2] rounded-xl border border-[#E8DFD3] flex items-center justify-between">
                <span className="text-[#6B5E57]">Working Schedule</span>
                <span className="font-bold text-[#251D1A]">{activeWorker.preferences.workingHours}</span>
              </div>

              <div className="p-3 bg-[#FAF7F2] rounded-xl border border-[#E8DFD3] flex items-center justify-between">
                <span className="text-[#6B5E57]">Reliability Rating</span>
                <span className="font-bold text-[#3B6B4C] text-sm">{activeWorker.reliabilityScore}% on-time</span>
              </div>
            </div>
          </div>

          {/* Dignified Accessibility & Workspace Preferences */}
          <div className="bg-[#F6EAE4]/60 rounded-3xl p-6 sm:p-7 border border-[#EACEC1] space-y-3">
            <div className="flex items-center gap-2">
              <Home className="w-4 h-4 text-[#88241D]" />
              <h3 className="font-display font-bold text-base text-[#88241D]">
                Workspace & Workload Preferences
              </h3>
            </div>

            <p className="text-xs text-[#6B5E57] leading-relaxed">
              Designed for individual independence and dignity without intrusive categorization.
            </p>

            <div className="space-y-2 text-xs pt-1">
              <div className="bg-white p-3 rounded-xl border border-[#EACEC1] space-y-1">
                <span className="font-bold text-[#251D1A] block">Work Mode:</span>
                <p className="text-[#6B5E57]">{activeWorker.preferences.workType}</p>
              </div>

              <div className="bg-white p-3 rounded-xl border border-[#EACEC1] space-y-1">
                <span className="font-bold text-[#251D1A] block">Batch Size Preference:</span>
                <p className="text-[#6B5E57]">{activeWorker.preferences.batchPreference}</p>
              </div>

              {activeWorker.preferences.accessibilitySupport && (
                <div className="bg-white p-3 rounded-xl border border-[#EACEC1] space-y-1">
                  <span className="font-bold text-[#3B6B4C] block">Workstation Notes:</span>
                  <p className="text-[#6B5E57]">{activeWorker.preferences.accessibilitySupport}</p>
                </div>
              )}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
