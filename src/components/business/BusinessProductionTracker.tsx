import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Layers, 
  CheckCircle2, 
  Clock, 
  ShieldCheck, 
  Truck, 
  Eye, 
  Sparkles, 
  ArrowRight, 
  Calendar,
  Building2,
  Check,
  RotateCcw
} from 'lucide-react';

export const BusinessProductionTracker: React.FC = () => {
  const { 
    jobOrders, 
    activeBusiness, 
    setCurrentRole, 
    setSelectedWorkerId, 
    setActiveWorkerTab,
    updateWorkerProgress
  } = useApp();

  const [selectedOrderId, setSelectedOrderId] = useState<string>(() => {
    const bOrder = jobOrders.find(o => o.businessId === activeBusiness.id);
    return bOrder ? bOrder.id : jobOrders[0]?.id || '';
  });

  const currentOrder = jobOrders.find(o => o.id === selectedOrderId) || jobOrders[0];

  if (!currentOrder) {
    return <div className="p-8 text-center text-[#6B5E57]">No orders found.</div>;
  }

  // Calculate live aggregate totals
  const totalAssignedPieces = currentOrder.assignments.reduce((sum, a) => sum + a.quantityAssigned, 0);
  const totalCompletedPieces = currentOrder.assignments.reduce((sum, a) => sum + a.quantityCompleted, 0);
  const overallProgressPct = currentOrder.totalQuantity > 0 
    ? Math.round((totalCompletedPieces / currentOrder.totalQuantity) * 100) 
    : 0;

  return (
    <div className="space-y-6">
      
      {/* Top Banner & Order Selector */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E8DFD3] shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-[#88241D] bg-[#F6EAE4] px-2.5 py-0.5 rounded">
                Order #{currentOrder.orderNumber}
              </span>
              <span className="text-xs font-bold text-[#3B6B4C] bg-[#EBF3ED] px-2 py-0.5 rounded uppercase">
                {currentOrder.status.toUpperCase()}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold font-display text-[#251D1A] mt-1">
              Production & Quality Tracker
            </h2>
            <p className="text-xs sm:text-sm text-[#6B5E57] mt-0.5">
              Live decentralized monitoring across your assigned home craftsman cohort.
            </p>
          </div>

          {/* Quick Order Switcher dropdown if multiple orders exist */}
          <div className="flex items-center gap-2 bg-[#FAF7F2] p-2.5 rounded-2xl border border-[#E8DFD3] text-xs">
            <span className="text-[#6B5E57]">Select Order:</span>
            <select
              value={currentOrder.id}
              onChange={(e) => setSelectedOrderId(e.target.value)}
              className="bg-transparent font-bold text-[#88241D] focus:outline-none cursor-pointer"
            >
              {jobOrders.filter(o => o.businessId === activeBusiness.id).map(ord => (
                <option key={ord.id} value={ord.id}>{ord.title.slice(0, 35)}...</option>
              ))}
            </select>
          </div>
        </div>

        {/* Master Consolidated Progress Bar */}
        <div className="bg-[#FAF7F2] p-6 rounded-2xl border border-[#E8DFD3] space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
            <div>
              <h3 className="font-display font-bold text-lg text-[#251D1A]">
                {currentOrder.title}
              </h3>
              <p className="text-xs text-[#6B5E57] mt-0.5">
                Total Batch Target: <strong className="text-[#251D1A]">{currentOrder.totalQuantity} pieces</strong> • Required: <strong>{currentOrder.skillRequired}</strong>
              </p>
            </div>

            <div className="text-left sm:text-right">
              <span className="text-3xl font-bold font-display text-[#88241D]">
                {overallProgressPct}%
              </span>
              <p className="text-xs font-semibold text-[#3B6B4C]">
                {totalCompletedPieces} of {currentOrder.totalQuantity} units completed
              </p>
            </div>
          </div>

          <div className="w-full h-4 bg-[#E8DFD3] rounded-full overflow-hidden p-0.5">
            <div 
              className="h-full bg-[#88241D] rounded-full transition-all duration-700"
              style={{ width: `${overallProgressPct}%` }}
            />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 text-xs border-t border-[#E8DFD3]">
            <div>
              <span className="text-[#6B5E57] block">Home Artisans</span>
              <span className="font-bold text-[#251D1A]">{currentOrder.assignments.length} Makers</span>
            </div>
            <div>
              <span className="text-[#6B5E57] block">Piece Rate</span>
              <span className="font-bold text-[#88241D]">₹{currentOrder.pricePerPiece} / pc</span>
            </div>
            <div>
              <span className="text-[#6B5E57] block">Total Escrow</span>
              <span className="font-bold text-[#251D1A]">₹{currentOrder.totalBudget.toLocaleString('en-IN')}</span>
            </div>
            <div>
              <span className="text-[#6B5E57] block">Delivery SLA</span>
              <span className="font-bold text-[#C85A32]">{currentOrder.deadlineDate}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Live Per-Worker Production Table / Cards */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E8DFD3] shadow-sm space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-display font-bold text-lg text-[#251D1A]">
              Live Home Artisan Progress Ledger
            </h3>
            <p className="text-xs text-[#6B5E57]">Real-time synchronization with maker piece counters</p>
          </div>

          <span className="text-xs font-semibold text-[#3B6B4C] bg-[#EBF3ED] px-3 py-1 rounded-full flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-[#3B6B4C] animate-pulse" />
            <span>Reactive State Live</span>
          </span>
        </div>

        {currentOrder.assignments.length === 0 ? (
          <div className="p-8 text-center text-xs text-[#6B5E57] bg-[#FAF7F2] rounded-2xl border border-[#E8DFD3]">
            No workers assigned to this order yet. Use Smart Worker Matching to allocate pieces.
          </div>
        ) : (
          <div className="space-y-3.5">
            {currentOrder.assignments.map(assign => {
              const isPriya = assign.workerId === 'w-priya';
              const isCompleted = assign.status === 'completed';
              const workerPct = Math.round((assign.quantityCompleted / assign.quantityAssigned) * 100);

              return (
                <div 
                  key={assign.workerId}
                  className={`p-4 sm:p-5 rounded-2xl border transition-all ${
                    isCompleted 
                      ? 'bg-[#EBF3ED]/40 border-[#C5DEC9]' 
                      : isPriya 
                      ? 'bg-[#F6EAE4]/60 border-[#EACEC1] ring-1 ring-[#88241D]/20' 
                      : 'bg-[#FAF7F2] border-[#E8DFD3]'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    
                    {/* Worker Info */}
                    <div className="flex items-center gap-3.5">
                      <img 
                        src={assign.workerAvatar} 
                        alt={assign.workerName} 
                        className="w-12 h-12 rounded-2xl object-cover border-2 border-[#88241D]/40"
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-display font-bold text-base text-[#251D1A]">
                            {assign.workerName}
                          </span>
                          {isPriya && (
                            <span className="text-[10px] font-bold bg-[#88241D] text-white px-2 py-0.2 rounded-full">
                              DEMO SYNC
                            </span>
                          )}
                          <span className={`text-[10px] font-bold uppercase px-2 py-0.2 rounded ${
                            isCompleted ? 'bg-[#3B6B4C] text-white' : 'bg-white text-[#88241D] border border-[#E8DFD3]'
                          }`}>
                            {isCompleted ? '✓ 100% Completed' : 'In Production'}
                          </span>
                        </div>

                        <p className="text-xs text-[#6B5E57] mt-0.5">
                          Assigned: <strong>{assign.quantityAssigned} pcs</strong> • Rate: ₹{assign.ratePerPiece}/pc • Payout: ₹{assign.totalEarnings}
                        </p>
                      </div>
                    </div>

                    {/* Progress Bar & Piece Counter */}
                    <div className="flex flex-col sm:items-end min-w-[200px] space-y-1">
                      <div className="flex items-baseline gap-2">
                        <span className="text-lg font-bold font-display text-[#88241D]">
                          {assign.quantityCompleted} / {assign.quantityAssigned}
                        </span>
                        <span className="text-xs text-[#6B5E57]">pieces</span>
                        <span className="text-xs font-bold text-[#3B6B4C]">({workerPct}%)</span>
                      </div>

                      <div className="w-full h-2.5 bg-[#E8DFD3] rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full transition-all duration-500 ${
                            isCompleted ? 'bg-[#3B6B4C]' : 'bg-[#88241D]'
                          }`}
                          style={{ width: `${workerPct}%` }}
                        />
                      </div>
                    </div>

                  </div>

                  {/* Micro Actions Bar */}
                  <div className="mt-3 pt-2.5 border-t border-[#E8DFD3]/80 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="text-[11px] text-[#6B5E57]">
                      Last update: {assign.lastProgressUpdate || 'Today, Active'}
                    </span>

                    <div className="flex items-center gap-2">
                      {/* Jump to worker perspective */}
                      <button
                        onClick={() => {
                          setSelectedWorkerId(assign.workerId);
                          setCurrentRole('worker');
                          setActiveWorkerTab('active_work');
                        }}
                        className="font-bold text-[#88241D] hover:underline flex items-center gap-1"
                      >
                        <span>Open {assign.workerName.split(' ')[0]}'s Piece Counter</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        )}

      </div>

    </div>
  );
};
