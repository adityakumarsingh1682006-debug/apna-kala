import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { JobOrder, Worker } from '../../types';
import { 
  Sparkles, 
  ShieldCheck, 
  Star, 
  CheckCircle2, 
  Check, 
  ArrowRight, 
  Sliders, 
  Layers, 
  Coins, 
  Clock, 
  UserCheck,
  Building2
} from 'lucide-react';

interface SmartWorkerMatchingProps {
  order: JobOrder;
  onAssignedComplete?: () => void;
}

export const SmartWorkerMatching: React.FC<SmartWorkerMatchingProps> = ({ order, onAssignedComplete }) => {
  const { 
    workers, 
    assignWorkersToOrder, 
    setCurrentRole, 
    setActiveWorkerTab, 
    setSelectedWorkerId,
    setActiveBusinessTab
  } = useApp();

  // State to hold allocated quantities per worker
  const [allocations, setAllocations] = useState<Record<string, number>>(() => {
    const initial: Record<string, number> = {};
    workers.forEach((w, idx) => {
      // Default initial allocations
      if (w.id === 'w-priya') initial[w.id] = 50;
      else if (w.id === 'w-anita') initial[w.id] = 50;
      else if (w.id === 'w-sushma') initial[w.id] = 40;
      else initial[w.id] = 30;
    });
    return initial;
  });

  const [assignedStatus, setAssignedStatus] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    order.assignments.forEach(a => {
      initial[a.workerId] = true;
    });
    return initial;
  });

  const [justAssignedId, setJustAssignedId] = useState<string | null>(null);

  const calculateWorkerMatch = (worker: Worker) => {
    const hasSkill = worker.primarySkills.includes(order.skillRequired);
    const skillScore = hasSkill ? 96 : 82;
    const capacityScore = worker.dailyCapacityPieces >= 20 ? 95 : 88;
    const availabilityScore = 98;
    const qualityScore = Math.round(worker.completionRate * 0.98);

    const overallScore = Math.round(
      (skillScore * 0.4) + (capacityScore * 0.25) + (availabilityScore * 0.15) + (qualityScore * 0.2)
    );

    return {
      overallScore,
      skillScore,
      capacityScore,
      availabilityScore,
      qualityScore
    };
  };

  const handleAssignSingle = (worker: Worker) => {
    const qty = allocations[worker.id] || 50;
    assignWorkersToOrder(order.id, [{ workerId: worker.id, quantity: qty }]);
    
    setAssignedStatus(prev => ({ ...prev, [worker.id]: true }));
    setJustAssignedId(worker.id);

    setTimeout(() => {
      setJustAssignedId(null);
    }, 1500);
  };

  const handleAssignAllSuitable = () => {
    const assignmentsToMake = workers.slice(0, 4).map(w => ({
      workerId: w.id,
      quantity: allocations[w.id] || 40
    }));

    assignWorkersToOrder(order.id, assignmentsToMake);
    
    const newStatus: Record<string, boolean> = {};
    assignmentsToMake.forEach(a => {
      newStatus[a.workerId] = true;
    });
    setAssignedStatus(newStatus);
    setJustAssignedId('all');

    setTimeout(() => {
      setJustAssignedId(null);
      if (onAssignedComplete) {
        onAssignedComplete();
      } else {
        setActiveBusinessTab('tracking');
      }
    }, 1200);
  };

  const totalAssignedPieces = Object.entries(assignedStatus).reduce((sum, [wId, isAssigned]) => {
    if (isAssigned) {
      return sum + (allocations[wId] || 40);
    }
    return sum;
  }, 0);

  return (
    <div className="space-y-6">
      
      {/* Top Banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E8DFD3] shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-[#88241D] bg-[#F6EAE4] px-2.5 py-0.5 rounded">
                Order: {order.orderNumber}
              </span>
              <span className="text-xs font-bold text-[#3B6B4C] uppercase tracking-wider bg-[#EBF3ED] px-2 py-0.5 rounded">
                {order.skillRequired}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold font-display text-[#251D1A] mt-1">
              Smart Worker Matching
            </h2>
            <p className="text-xs sm:text-sm text-[#6B5E57] mt-0.5">
              12 suitable home craftswomen verified and available for your {order.totalQuantity}-piece batch.
            </p>
          </div>

          {/* Allocation Progress Bar */}
          <div className="bg-[#FAF7F2] p-4 rounded-2xl border border-[#E8DFD3] min-w-[240px] space-y-1.5">
            <div className="flex justify-between text-xs font-bold">
              <span className="text-[#6B5E57]">Allocated Capacity:</span>
              <span className="text-[#88241D]">{totalAssignedPieces} / {order.totalQuantity} pcs</span>
            </div>
            <div className="w-full h-2.5 bg-[#E8DFD3] rounded-full overflow-hidden">
              <div 
                className="h-full bg-[#88241D] rounded-full transition-all duration-500"
                style={{ width: `${Math.min(100, (totalAssignedPieces / order.totalQuantity) * 100)}%` }}
              />
            </div>
            <p className="text-[10px] text-[#3B6B4C] text-right font-semibold">
              {Math.round((totalAssignedPieces / order.totalQuantity) * 100)}% of batch assigned
            </p>
          </div>
        </div>

        {/* Smart Matching Formula Visualizer */}
        <div className="bg-[#F3EDE2] p-4 rounded-2xl border border-[#E4D9C8] flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#88241D]" />
            <span className="font-bold text-[#251D1A]">Smart Match Engine:</span>
          </div>

          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[#251D1A]">
            <span className="bg-white px-2 py-1 rounded border border-[#E8DFD3]">SKILL (40%)</span>
            <span>+</span>
            <span className="bg-white px-2 py-1 rounded border border-[#E8DFD3]">CAPACITY (25%)</span>
            <span>+</span>
            <span className="bg-white px-2 py-1 rounded border border-[#E8DFD3]">AVAILABILITY (15%)</span>
            <span>+</span>
            <span className="bg-white px-2 py-1 rounded border border-[#E8DFD3]">QUALITY (20%)</span>
            <span className="font-bold text-[#88241D]">= MATCH SCORE</span>
          </div>

          <button
            onClick={handleAssignAllSuitable}
            className="btn-primary px-3.5 py-1.5 rounded-lg text-xs font-bold shadow-xs whitespace-nowrap"
          >
            Assign All Top 4 Cohort
          </button>
        </div>
      </div>

      {/* Matched Worker Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {workers.map(worker => {
          const match = calculateWorkerMatch(worker);
          const isAssigned = assignedStatus[worker.id];
          const qty = allocations[worker.id] || 50;
          const earning = qty * order.pricePerPiece;
          const isJustAssigned = justAssignedId === worker.id || justAssignedId === 'all';

          return (
            <div 
              key={worker.id}
              className={`bg-white rounded-3xl p-6 border transition-all flex flex-col justify-between ${
                isAssigned
                  ? 'border-[#3B6B4C] bg-linear-to-b from-white to-[#EBF3ED]/30 ring-1 ring-[#3B6B4C]/20 shadow-xs'
                  : 'border-[#E8DFD3] shadow-sm hover:shadow-md'
              }`}
            >
              <div className="space-y-4">
                
                {/* Worker Profile Header */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <img 
                      src={worker.avatar} 
                      alt={worker.name} 
                      className="w-14 h-14 rounded-2xl object-cover border-2 border-[#88241D] shadow-xs"
                    />
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-display font-bold text-base text-[#251D1A]">
                          {worker.name.toUpperCase()}
                        </span>
                        <span className="text-[10px] font-bold text-[#3B6B4C] bg-[#EBF3ED] px-1.5 py-0.5 rounded flex items-center gap-0.5">
                          ✓ Verified
                        </span>
                      </div>
                      <p className="text-xs text-[#6B5E57] mt-0.5">
                        {worker.location} • {worker.experienceYears} yrs exp.
                      </p>
                      <p className="text-[11px] text-[#3B6B4C] font-semibold flex items-center gap-1 mt-0.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#3B6B4C]" />
                        <span>Available now ({worker.dailyCapacityPieces} pcs/day capacity)</span>
                      </p>
                    </div>
                  </div>

                  {/* Match Pill */}
                  <div className="text-center bg-[#F6EAE4] border border-[#EACEC1] px-3 py-1.5 rounded-2xl shrink-0">
                    <span className="text-[10px] font-bold uppercase text-[#88241D] block">Match</span>
                    <span className="text-base font-extrabold text-[#88241D]">{match.overallScore}%</span>
                  </div>
                </div>

                {/* Match Criteria Micro breakdown */}
                <div className="grid grid-cols-4 gap-1.5 text-center text-[10px] bg-[#FAF7F2] p-2.5 rounded-xl border border-[#E8DFD3]">
                  <div>
                    <span className="text-[#6B5E57] block">Skill Match</span>
                    <span className="font-bold text-[#251D1A]">{match.skillScore}%</span>
                  </div>
                  <div>
                    <span className="text-[#6B5E57] block">Capacity</span>
                    <span className="font-bold text-[#251D1A]">{worker.dailyCapacityPieces} pcs/d</span>
                  </div>
                  <div>
                    <span className="text-[#6B5E57] block">Reliability</span>
                    <span className="font-bold text-[#251D1A]">{worker.reliabilityScore}%</span>
                  </div>
                  <div>
                    <span className="text-[#6B5E57] block">Completion</span>
                    <span className="font-bold text-[#3B6B4C]">{worker.completionRate}%</span>
                  </div>
                </div>

                {/* Allocation Slider / Pieces Input */}
                <div className="p-3.5 bg-[#FAF7F2] rounded-xl border border-[#E8DFD3] space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-[#251D1A]">Allocation Size:</span>
                    <span className="font-bold text-[#88241D] text-sm">{qty} pieces</span>
                  </div>

                  <input 
                    type="range"
                    min="20"
                    max="100"
                    step="5"
                    value={qty}
                    disabled={isAssigned}
                    onChange={(e) => setAllocations({ ...allocations, [worker.id]: parseInt(e.target.value) })}
                    className="w-full accent-[#88241D] cursor-pointer"
                  />

                  <div className="flex justify-between text-[11px] text-[#6B5E57]">
                    <span>Payout: <strong>₹{earning.toLocaleString('en-IN')}</strong></span>
                    <span>Est. Turnaround: <strong>{Math.ceil(qty / worker.dailyCapacityPieces)} days</strong></span>
                  </div>
                </div>

              </div>

              {/* Action Button */}
              <div className="mt-5 pt-3 border-t border-[#F3EDE2] flex items-center justify-between">
                {isAssigned ? (
                  <div className="w-full flex items-center justify-between">
                    <span className="text-xs font-bold text-[#3B6B4C] flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>✓ WORK ASSIGNED ({qty} pcs)</span>
                    </span>

                    {/* Direct quick switch to worker perspective */}
                    <button
                      onClick={() => {
                        setSelectedWorkerId(worker.id);
                        setCurrentRole('worker');
                        setActiveWorkerTab('active_work');
                      }}
                      className="text-[11px] font-semibold text-[#88241D] hover:underline"
                    >
                      View in {worker.name.split(' ')[0]}'s Portal →
                    </button>
                  </div>
                ) : (
                  <div className="w-full flex items-center justify-between">
                    <span className="text-[11px] text-[#6B5E57]">
                      Direct home kit delivery
                    </span>

                    <button
                      onClick={() => handleAssignSingle(worker)}
                      className={`btn-primary px-5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all ${
                        isJustAssigned ? 'scale-105 bg-[#3B6B4C]' : ''
                      }`}
                    >
                      {isJustAssigned ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>ASSIGNED!</span>
                        </>
                      ) : (
                        <>
                          <span>ASSIGN {qty} PCS</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
};
