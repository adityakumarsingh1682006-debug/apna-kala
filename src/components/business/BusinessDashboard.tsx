import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Building2, 
  Layers, 
  Users, 
  CheckCircle2, 
  Plus, 
  ArrowRight, 
  Clock, 
  TrendingUp, 
  ShieldCheck,
  Sparkles,
  BarChart3
} from 'lucide-react';

export const BusinessDashboard: React.FC = () => {
  const { 
    activeBusiness, 
    jobOrders, 
    setActiveBusinessTab,
    setCurrentRole,
    setActiveWorkerTab
  } = useApp();

  const businessOrders = jobOrders.filter(o => o.businessId === activeBusiness.id);
  const activeOrders = businessOrders.filter(o => o.status !== 'completed' && o.status !== 'delivered');
  const completedOrders = businessOrders.filter(o => o.status === 'completed' || o.status === 'delivered');

  // Count total distinct workers assigned
  const allAssignments = businessOrders.flatMap(o => o.assignments);
  const distinctWorkerIds = new Set(allAssignments.map(a => a.workerId));
  const activeWorkersCount = distinctWorkerIds.size || 12;

  // Primary active order (e.g. 500 Embroidered Pieces)
  const primaryOrder = businessOrders[0];
  const primaryTotalAssigned = primaryOrder ? primaryOrder.assignments.reduce((sum, a) => sum + a.quantityAssigned, 0) : 0;
  const primaryTotalDone = primaryOrder ? primaryOrder.assignments.reduce((sum, a) => sum + a.quantityCompleted, 0) : 0;
  const overallPct = primaryOrder && primaryOrder.totalQuantity > 0 
    ? Math.round((primaryTotalDone / primaryOrder.totalQuantity) * 100) 
    : 64;

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E8DFD3] shadow-sm relative overflow-hidden">
        <div className="absolute right-0 top-0 w-80 h-full bg-linear-to-l from-[#F6EAE4] to-transparent pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#88241D] bg-[#F6EAE4] px-2.5 py-0.5 rounded-md border border-[#EACEC1] flex items-center gap-1">
                <Building2 className="w-3.5 h-3.5" />
                {activeBusiness.industry}
              </span>
              <span className="text-xs text-[#3B6B4C] font-semibold flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" /> Verified Enterprise Partner
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold font-display text-[#251D1A]">
              Good morning, {activeBusiness.name}
            </h1>

            <p className="text-xs sm:text-sm text-[#6B5E57]">
              Decentralized production control • {activeBusiness.location}
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setActiveBusinessTab('create_order')}
              className="btn-primary px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 shadow-md"
            >
              <Plus className="w-4 h-4" />
              <span>Create New Batch Order</span>
            </button>
          </div>
        </div>
      </div>

      {/* 4 Key Business Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Metric 1: Active Orders */}
        <div 
          onClick={() => setActiveBusinessTab('tracking')}
          className="bg-white p-5 rounded-2xl border border-[#E8DFD3] shadow-xs hover:border-[#88241D]/40 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-[#6B5E57]">
            <span className="text-xs font-semibold">Active Batches</span>
            <div className="w-8 h-8 rounded-lg bg-[#F6EAE4] text-[#88241D] flex items-center justify-center group-hover:scale-105 transition-transform">
              <Layers className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl sm:text-3xl font-bold font-display text-[#88241D] mt-2">
            {activeOrders.length || 3}
          </p>
          <p className="text-[11px] text-[#6B5E57] mt-1">
            In live home production
          </p>
        </div>

        {/* Metric 2: Home Workers */}
        <div 
          onClick={() => setActiveBusinessTab('workers')}
          className="bg-white p-5 rounded-2xl border border-[#E8DFD3] shadow-xs hover:border-[#C85A32]/40 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-[#6B5E57]">
            <span className="text-xs font-semibold">Active Home Workers</span>
            <div className="w-8 h-8 rounded-lg bg-[#FAF7F2] text-[#C85A32] flex items-center justify-center group-hover:scale-105 transition-transform">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl sm:text-3xl font-bold font-display text-[#251D1A] mt-2">
            {activeWorkersCount}
          </p>
          <p className="text-[11px] text-[#3B6B4C] font-semibold mt-1">
            100% Verified Craftswomen
          </p>
        </div>

        {/* Metric 3: Completed Orders */}
        <div 
          onClick={() => setActiveBusinessTab('tracking')}
          className="bg-white p-5 rounded-2xl border border-[#E8DFD3] shadow-xs hover:border-[#3B6B4C]/40 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-[#6B5E57]">
            <span className="text-xs font-semibold">Completed Orders</span>
            <div className="w-8 h-8 rounded-lg bg-[#EBF3ED] text-[#3B6B4C] flex items-center justify-center group-hover:scale-105 transition-transform">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl sm:text-3xl font-bold font-display text-[#3B6B4C] mt-2">
            {activeBusiness.completedOrdersCount}
          </p>
          <p className="text-[11px] text-[#6B5E57] mt-1">
            Fulfilled with 0 defect SLA
          </p>
        </div>

        {/* Metric 4: Total Production Units */}
        <div className="bg-white p-5 rounded-2xl border border-[#E8DFD3] shadow-xs space-y-1">
          <div className="flex items-center justify-between text-[#6B5E57]">
            <span className="text-xs font-semibold">Total Handcrafted Pieces</span>
            <div className="w-8 h-8 rounded-lg bg-[#F3EDE2] text-[#88241D] flex items-center justify-center">
              <BarChart3 className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl sm:text-3xl font-bold font-display text-[#251D1A] mt-2">
            {activeBusiness.totalPiecesProduced.toLocaleString('en-IN')}
          </p>
          <p className="text-[11px] text-[#6B5E57] mt-1">
            Units delivered to date
          </p>
        </div>

      </div>

      {/* Primary Production In Progress Spotlight */}
      {primaryOrder && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E8DFD3] shadow-sm space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold text-[#88241D] bg-[#F6EAE4] px-2.5 py-0.5 rounded">
                  {primaryOrder.orderNumber}
                </span>
                <span className="text-xs font-bold text-[#C85A32] uppercase tracking-wider">
                  Live Production Tracking
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold font-display text-[#251D1A] mt-1">
                {primaryOrder.title}
              </h3>
            </div>

            <button
              onClick={() => setActiveBusinessTab('tracking')}
              className="btn-secondary px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 shrink-0"
            >
              <span>Full Batch Tracker</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Overall Progress Bar */}
          <div className="bg-[#FAF7F2] p-5 rounded-2xl border border-[#E8DFD3] space-y-3">
            <div className="flex items-baseline justify-between">
              <div>
                <span className="text-xs text-[#6B5E57]">Consolidated Output:</span>
                <span className="text-lg font-bold text-[#251D1A] ml-2">
                  {primaryTotalDone} / {primaryOrder.totalQuantity} pieces
                </span>
              </div>
              <span className="text-base font-bold font-display text-[#88241D]">
                {overallPct}% overall progress
              </span>
            </div>

            <div className="w-full h-3.5 bg-[#E8DFD3] rounded-full overflow-hidden">
              <div 
                className="h-full bg-[#88241D] rounded-full transition-all duration-700"
                style={{ width: `${overallPct}%` }}
              />
            </div>

            <div className="flex flex-wrap items-center justify-between text-xs text-[#6B5E57] pt-1">
              <span>{primaryOrder.assignments.length} home craftswomen crafting concurrently</span>
              <span>Deadline: <strong>{primaryOrder.deadlineDate}</strong></span>
            </div>
          </div>

          {/* Live Worker Micro Status Cards */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-[#251D1A]">
              <span>Real-Time Artisan Breakdown:</span>
              <span className="text-[#3B6B4C] flex items-center gap-1 font-semibold">
                <CheckCircle2 className="w-3.5 h-3.5" /> Synchronized with Worker Portals
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {primaryOrder.assignments.map(assign => {
                const isPriya = assign.workerId === 'w-priya';
                return (
                  <div 
                    key={assign.workerId}
                    className={`p-3.5 rounded-xl border flex items-center justify-between text-xs ${
                      isPriya ? 'bg-[#F6EAE4] border-[#EACEC1]' : 'bg-white border-[#E8DFD3]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <img src={assign.workerAvatar} alt={assign.workerName} className="w-8 h-8 rounded-full object-cover border border-[#E8DFD3]" />
                      <div>
                        <p className="font-bold text-[#251D1A] flex items-center gap-1">
                          {assign.workerName}
                          {isPriya && <span className="text-[9px] bg-[#88241D] text-white px-1 rounded font-normal">DEMO SYNC</span>}
                        </p>
                        <p className="text-[10px] text-[#6B5E57]">{assign.status.toUpperCase()}</p>
                      </div>
                    </div>

                    <div className="text-right">
                      <p className="font-bold text-[#88241D]">{assign.quantityCompleted} / {assign.quantityAssigned} pcs</p>
                      <p className="text-[10px] text-[#3B6B4C]">₹{assign.totalEarnings}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Interactive Demo Bridge Action */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs bg-[#F3EDE2] p-3.5 rounded-2xl border border-[#E4D9C8]">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#C85A32]" />
              <span className="text-[#251D1A]">
                Want to test the worker piece logger? Jump into Priya Sharma's dashboard:
              </span>
            </div>

            <button
              onClick={() => {
                setCurrentRole('worker');
                setActiveWorkerTab('active_work');
              }}
              className="btn-primary px-3.5 py-1.5 rounded-lg font-semibold shrink-0"
            >
              Open Priya's Counter →
            </button>
          </div>

        </div>
      )}

    </div>
  );
};
