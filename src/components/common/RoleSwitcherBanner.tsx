import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Sparkles, 
  ArrowRightLeft, 
  CheckCircle2, 
  Building2, 
  UserCheck, 
  HelpCircle,
  TrendingUp,
  Flame,
  ChevronUp,
  ChevronDown
} from 'lucide-react';

export const RoleSwitcherBanner: React.FC = () => {
  const { 
    currentRole, 
    setCurrentRole, 
    activeWorker, 
    activeBusiness, 
    setIsPresentationMode,
    jobOrders,
    setActiveWorkerTab,
    setActiveBusinessTab
  } = useApp();

  const [isMinimized, setIsMinimized] = useState(false);

  // Find active assignment for Priya
  const priyaOrder = jobOrders.find(o => o.assignments.some(a => a.workerId === activeWorker.id));
  const priyaAssignment = priyaOrder?.assignments.find(a => a.workerId === activeWorker.id);

  return (
    <aside 
      aria-label="Interactive role switcher and platform tour"
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[95%] max-w-4xl transition-all duration-300"
    >
      <div className="bg-[#251D1A] text-[#FAF7F2] rounded-2xl p-3 sm:p-3.5 shadow-2xl border border-[#3E312C] backdrop-blur-md">
        
        {/* Top Header Bar */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C85A32] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#C85A32]"></span>
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-[#C85A32] font-mono">
              Live Connected Prototype
            </span>
            <span className="hidden md:inline-block text-xs text-[#A8988F]">
              | Instant state sync across Business & Worker roles
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsPresentationMode(true)}
              className="bg-[#88241D] hover:bg-[#A3332B] text-white text-xs font-semibold px-3 py-1 rounded-lg flex items-center gap-1.5 transition-all shadow-xs border border-[#C85A32]/40"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#F3EDE2]" />
              <span className="hidden sm:inline">Platform</span> Tour
            </button>

            <button
              onClick={() => setIsMinimized(!isMinimized)}
              className="text-[#A8988F] hover:text-white p-1 rounded-md"
              title={isMinimized ? "Expand role controls" : "Collapse"}
            >
              {isMinimized ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Expandable Controls */}
        {!isMinimized && (
          <div className="mt-3 pt-2.5 border-t border-[#3E312C] grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
            
            {/* Landing / Story Mode */}
            <button
              onClick={() => setCurrentRole('landing')}
              className={`p-2.5 rounded-xl border flex items-center justify-between text-left transition-all ${
                currentRole === 'landing'
                  ? 'bg-[#88241D]/40 border-[#C85A32] text-white ring-1 ring-[#C85A32]'
                  : 'bg-[#322723] border-[#44352F] text-[#D8CDC5] hover:bg-[#3D2F2A]'
              }`}
            >
              <div>
                <p className="font-semibold text-white">1. Platform Story</p>
                <p className="text-[11px] text-[#A8988F]">Vision, Impact & Model</p>
              </div>
              {currentRole === 'landing' && <span className="text-[10px] font-bold bg-[#C85A32] text-white px-2 py-0.5 rounded">ACTIVE</span>}
            </button>

            {/* Business Portal Mode */}
            <button
              onClick={() => {
                setCurrentRole('business');
                setActiveBusinessTab('dashboard');
              }}
              className={`p-2.5 rounded-xl border flex items-center justify-between text-left transition-all ${
                currentRole === 'business'
                  ? 'bg-[#88241D]/40 border-[#C85A32] text-white ring-1 ring-[#C85A32]'
                  : 'bg-[#322723] border-[#44352F] text-[#D8CDC5] hover:bg-[#3D2F2A]'
              }`}
            >
              <div>
                <div className="flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5 text-[#C85A32]" />
                  <p className="font-semibold text-white">2. Business Portal</p>
                </div>
                <p className="text-[11px] text-[#A8988F] truncate">
                  {activeBusiness.name} (Create & Track)
                </p>
              </div>
              {currentRole === 'business' && <span className="text-[10px] font-bold bg-[#C85A32] text-white px-2 py-0.5 rounded">ACTIVE</span>}
            </button>

            {/* Worker Portal Mode */}
            <button
              onClick={() => {
                setCurrentRole('worker');
                setActiveWorkerTab('active_work');
              }}
              className={`p-2.5 rounded-xl border flex items-center justify-between text-left transition-all ${
                currentRole === 'worker'
                  ? 'bg-[#88241D]/40 border-[#C85A32] text-white ring-1 ring-[#C85A32]'
                  : 'bg-[#322723] border-[#44352F] text-[#D8CDC5] hover:bg-[#3D2F2A]'
              }`}
            >
              <div>
                <div className="flex items-center gap-1.5">
                  <UserCheck className="w-3.5 h-3.5 text-[#3B6B4C]" />
                  <p className="font-semibold text-white">3. Worker Portal</p>
                </div>
                <p className="text-[11px] text-[#A8988F] truncate">
                  {activeWorker.name} ({priyaAssignment ? `${priyaAssignment.quantityCompleted}/${priyaAssignment.quantityAssigned} pcs` : 'View Jobs'})
                </p>
              </div>
              {currentRole === 'worker' && <span className="text-[10px] font-bold bg-[#C85A32] text-white px-2 py-0.5 rounded">ACTIVE</span>}
            </button>

          </div>
        )}
      </div>
    </aside>
  );
};
