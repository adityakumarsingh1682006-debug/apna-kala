import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Coins, 
  Layers, 
  CheckCircle2, 
  Award, 
  ArrowRight, 
  Clock, 
  Sparkles, 
  Package, 
  ShieldCheck,
  ChevronRight,
  TrendingUp,
  Sliders
} from 'lucide-react';

export const WorkerDashboard: React.FC = () => {
  const { 
    activeWorker, 
    jobOrders, 
    setActiveWorkerTab, 
    updateWorkerProgress 
  } = useApp();

  // Find worker assignments
  const assignedOrders = jobOrders.filter(order => 
    order.assignments.some(a => a.workerId === activeWorker.id)
  );

  const activeAssignments = assignedOrders.filter(order => {
    const a = order.assignments.find(x => x.workerId === activeWorker.id);
    return a && a.status !== 'completed';
  });

  const completedAssignments = assignedOrders.filter(order => {
    const a = order.assignments.find(x => x.workerId === activeWorker.id);
    return a && a.status === 'completed';
  });

  // Calculate pending earnings from active jobs
  const pendingEarnings = activeAssignments.reduce((sum, order) => {
    const a = order.assignments.find(x => x.workerId === activeWorker.id);
    return sum + (a ? a.totalEarnings : 0);
  }, 0);

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E8DFD3] shadow-sm relative overflow-hidden">
        <div className="absolute right-0 top-0 w-80 h-full bg-linear-to-l from-[#F6EAE4] to-transparent pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start sm:items-center gap-4">
            <img 
              src={activeWorker.avatar} 
              alt={activeWorker.name} 
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-2 border-[#88241D] shadow-sm"
            />
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#88241D] bg-[#F6EAE4] px-2.5 py-0.5 rounded-md border border-[#EACEC1] flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#3B6B4C]" />
                  {activeWorker.verificationStatus}
                </span>
                <span className="text-xs text-[#6B5E57] hidden sm:inline">
                  • {activeWorker.location}
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-bold font-display text-[#251D1A] mt-1">
                Good morning, {activeWorker.name}
              </h1>

              <p className="text-xs sm:text-sm text-[#6B5E57] mt-0.5 line-clamp-1">
                {activeWorker.tagline}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveWorkerTab('marketplace')}
              className="btn-primary px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-1.5 shadow-sm"
            >
              <Sparkles className="w-4 h-4 text-[#F3EDE2]" />
              <span>Explore Available Work</span>
            </button>
          </div>
        </div>
      </div>

      {/* 4 Key Stat Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Metric 1: Monthly Earnings */}
        <div 
          onClick={() => setActiveWorkerTab('earnings')}
          className="bg-white p-5 rounded-2xl border border-[#E8DFD3] shadow-xs hover:border-[#88241D]/40 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-[#6B5E57]">
            <span className="text-xs font-semibold">This Month</span>
            <div className="w-8 h-8 rounded-lg bg-[#F6EAE4] text-[#88241D] flex items-center justify-center group-hover:scale-105 transition-transform">
              <Coins className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl sm:text-3xl font-bold font-display text-[#88241D] mt-2">
            ₹{activeWorker.earnings.thisMonth.toLocaleString('en-IN')}
          </p>
          <p className="text-[11px] text-[#3B6B4C] font-semibold mt-1 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> +₹1,250 pending release
          </p>
        </div>

        {/* Metric 2: Active Jobs */}
        <div 
          onClick={() => setActiveWorkerTab('active_work')}
          className="bg-white p-5 rounded-2xl border border-[#E8DFD3] shadow-xs hover:border-[#C85A32]/40 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-[#6B5E57]">
            <span className="text-xs font-semibold">Active Jobs</span>
            <div className="w-8 h-8 rounded-lg bg-[#FAF7F2] text-[#C85A32] flex items-center justify-center group-hover:scale-105 transition-transform">
              <Layers className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl sm:text-3xl font-bold font-display text-[#251D1A] mt-2">
            {activeAssignments.length || 3}
          </p>
          <p className="text-[11px] text-[#6B5E57] mt-1">
            Batches in home production
          </p>
        </div>

        {/* Metric 3: Completed Jobs */}
        <div 
          onClick={() => setActiveWorkerTab('earnings')}
          className="bg-white p-5 rounded-2xl border border-[#E8DFD3] shadow-xs hover:border-[#3B6B4C]/40 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-[#6B5E57]">
            <span className="text-xs font-semibold">Completed</span>
            <div className="w-8 h-8 rounded-lg bg-[#EBF3ED] text-[#3B6B4C] flex items-center justify-center group-hover:scale-105 transition-transform">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl sm:text-3xl font-bold font-display text-[#3B6B4C] mt-2">
            {activeWorker.completedOrdersCount}
          </p>
          <p className="text-[11px] text-[#6B5E57] mt-1">
            Batches quality verified
          </p>
        </div>

        {/* Metric 4: Reliability Score */}
        <div 
          onClick={() => setActiveWorkerTab('profile')}
          className="bg-white p-5 rounded-2xl border border-[#E8DFD3] shadow-xs hover:border-[#88241D]/40 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-[#6B5E57]">
            <span className="text-xs font-semibold">Reliability</span>
            <div className="w-8 h-8 rounded-lg bg-[#F3EDE2] text-[#88241D] flex items-center justify-center group-hover:scale-105 transition-transform">
              <Award className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl sm:text-3xl font-bold font-display text-[#251D1A] mt-2">
            {activeWorker.reliabilityScore}%
          </p>
          <p className="text-[11px] text-[#3B6B4C] font-semibold mt-1">
            Top 5% craftsman tier
          </p>
        </div>

      </div>

      {/* Current Active Assignment Hero Card */}
      {activeAssignments.length > 0 && (
        <div className="bg-white rounded-3xl p-6 sm:p-7 border-2 border-[#C85A32]/30 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#C85A32] animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-wider text-[#C85A32]">
                Active Production In Progress
              </span>
            </div>
            <button
              onClick={() => setActiveWorkerTab('active_work')}
              className="text-xs font-bold text-[#88241D] hover:underline flex items-center gap-1"
            >
              Open Craft Tracker <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {activeAssignments.map(order => {
            const assignment = order.assignments.find(a => a.workerId === activeWorker.id)!;
            const pct = Math.round((assignment.quantityCompleted / assignment.quantityAssigned) * 100);

            return (
              <div key={order.id} className="p-4 bg-[#FAF7F2] rounded-2xl border border-[#E8DFD3] space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-bold text-[#88241D] bg-[#F6EAE4] px-2 py-0.5 rounded">
                        {order.orderNumber}
                      </span>
                      <span className="text-xs text-[#6B5E57]">by {order.businessName}</span>
                    </div>
                    <h4 className="font-display font-bold text-base text-[#251D1A] mt-1">
                      {order.title}
                    </h4>
                  </div>

                  <div className="text-left sm:text-right">
                    <p className="text-xs text-[#6B5E57]">Your Allocation</p>
                    <p className="text-lg font-bold text-[#88241D]">
                      {assignment.quantityCompleted} / {assignment.quantityAssigned} pcs
                    </p>
                  </div>
                </div>

                {/* Progress Bar */}
                <div>
                  <div className="flex justify-between text-xs font-semibold text-[#6B5E57] mb-1">
                    <span>Progress: {pct}% complete</span>
                    <span>Payout: ₹{assignment.totalEarnings.toLocaleString('en-IN')} (₹{order.pricePerPiece}/pc)</span>
                  </div>
                  <div className="w-full h-3 bg-[#E8DFD3] rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-[#88241D] rounded-full transition-all duration-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>

                {/* Fast interactive step updater right from dashboard */}
                <div className="pt-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="text-[#6B5E57]">Quick update piece count:</span>
                  <div className="flex items-center gap-1.5">
                    {[10, 20, 30, 40, 50].map((stepCount) => (
                      <button
                        key={stepCount}
                        onClick={() => updateWorkerProgress(order.id, activeWorker.id, stepCount)}
                        className={`px-2.5 py-1 rounded-lg font-semibold transition-all ${
                          assignment.quantityCompleted >= stepCount
                            ? 'bg-[#3B6B4C] text-white'
                            : 'bg-white border border-[#E8DFD3] text-[#251D1A] hover:bg-[#F3EDE2]'
                        }`}
                      >
                        {stepCount} pcs
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Suggested Jobs Teaser */}
      <div className="bg-[#F3EDE2] rounded-3xl p-6 sm:p-7 border border-[#E4D9C8] flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#C85A32]" />
            <span className="text-xs font-bold uppercase tracking-wider text-[#88241D]">
              Smart Match Available
            </span>
          </div>
          <h4 className="font-display font-bold text-lg text-[#251D1A]">
            800 Eco-friendly Hand-tied Rakhi Bundles
          </h4>
          <p className="text-xs text-[#6B5E57]">
            by Sutra Crafts • 94% Skill Match • ₹18 / piece • 12 days deadline
          </p>
        </div>

        <button
          onClick={() => setActiveWorkerTab('marketplace')}
          className="btn-primary px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-1.5 shrink-0 shadow-sm"
        >
          <span>View Job Details</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
};
