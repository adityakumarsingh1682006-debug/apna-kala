import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  ShieldCheck, 
  Sparkles, 
  MapPin, 
  Clock, 
  Layers, 
  Star, 
  Search, 
  Plus, 
  ArrowRight,
  CheckCircle2
} from 'lucide-react';
import { SkillType } from '../../types';

export const WorkerDirectory: React.FC = () => {
  const { workers, setActiveBusinessTab } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSkill, setSelectedSkill] = useState<string>('All');

  const skillsList = ['All', 'Embroidery', 'Tailoring', 'Handicrafts', 'Candle & Scent Craft', 'Packaging & Box Assembly', 'Macrame & Weaving'];

  const filteredWorkers = workers.filter(w => {
    const matchesSearch = w.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      w.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSkill = selectedSkill === 'All' || w.primarySkills.includes(selectedSkill as SkillType);
    return matchesSearch && matchesSkill;
  });

  return (
    <div className="space-y-6">
      
      {/* Top Banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E8DFD3] shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#88241D] bg-[#F6EAE4] px-2.5 py-0.5 rounded-md border border-[#EACEC1]">
              Verified Talent Network
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-display text-[#251D1A] mt-1">
              Home Artisan Directory
            </h2>
            <p className="text-xs sm:text-sm text-[#6B5E57] mt-0.5">
              Browse certified craftswomen, homemakers, and home-based artisans ready for small-batch allocation.
            </p>
          </div>

          <div className="text-xs text-[#3B6B4C] font-semibold bg-[#EBF3ED] px-3 py-1.5 rounded-xl border border-[#C5DEC9] flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4" />
            <span>1,900+ Verified Network Across India</span>
          </div>
        </div>

        {/* Search & Filter Bar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#6B5E57] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by artisan name, city, or specialty..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E8DFD3] bg-[#FAF7F2] text-xs font-medium focus:bg-white focus:outline-[#88241D]"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            {skillsList.slice(0, 5).map(skill => (
              <button
                key={skill}
                onClick={() => setSelectedSkill(skill)}
                className={`px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all border ${
                  selectedSkill === skill
                    ? 'bg-[#88241D] text-white border-[#88241D]'
                    : 'bg-[#FAF7F2] text-[#251D1A] border-[#E8DFD3] hover:bg-[#F3EDE2]'
                }`}
              >
                {skill}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Workers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredWorkers.map(worker => (
          <div 
            key={worker.id}
            className="bg-white rounded-3xl p-6 border border-[#E8DFD3] shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div className="space-y-4">
              
              {/* Profile Top */}
              <div className="flex items-start gap-3.5">
                <img 
                  src={worker.avatar} 
                  alt={worker.name} 
                  className="w-16 h-16 rounded-2xl object-cover border-2 border-[#88241D]/30 shadow-xs"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1">
                    <span className="font-display font-bold text-base text-[#251D1A] truncate">
                      {worker.name}
                    </span>
                  </div>

                  <p className="text-xs text-[#6B5E57] flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3.5 h-3.5 text-[#C85A32]" />
                    <span className="truncate">{worker.location}</span>
                  </p>

                  <div className="flex items-center gap-1 text-[#88241D] mt-1 text-xs">
                    <Star className="w-3.5 h-3.5 fill-current text-[#C85A32]" />
                    <span className="font-bold">{worker.rating}</span>
                    <span className="text-[#6B5E57]">({worker.completedOrdersCount} orders)</span>
                  </div>
                </div>
              </div>

              {/* Tagline */}
              <p className="text-xs text-[#3A2E2A] italic line-clamp-2 leading-relaxed">
                "{worker.tagline}"
              </p>

              {/* Skills Tags */}
              <div className="flex flex-wrap gap-1.5">
                {worker.primarySkills.map(skill => (
                  <span 
                    key={skill}
                    className="text-[10px] font-bold bg-[#F6EAE4] text-[#88241D] px-2.5 py-0.5 rounded-md border border-[#EACEC1]"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* Metrics */}
              <div className="grid grid-cols-2 gap-2 text-xs bg-[#FAF7F2] p-3 rounded-xl border border-[#E8DFD3]">
                <div>
                  <span className="text-[10px] text-[#6B5E57] block">Daily Capacity</span>
                  <span className="font-bold text-[#251D1A]">{worker.dailyCapacityPieces} pcs/day</span>
                </div>
                <div>
                  <span className="text-[10px] text-[#6B5E57] block">Reliability</span>
                  <span className="font-bold text-[#3B6B4C]">{worker.reliabilityScore}% On-time</span>
                </div>
              </div>

            </div>

            {/* Action */}
            <div className="mt-5 pt-3 border-t border-[#F3EDE2] flex items-center justify-between">
              <span className="text-[11px] text-[#3B6B4C] font-semibold flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" /> Skill Verified
              </span>

              <button
                onClick={() => setActiveBusinessTab('create_order')}
                className="btn-primary px-3.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1"
              >
                <span>Allocate Work</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};
