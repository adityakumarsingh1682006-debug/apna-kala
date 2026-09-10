import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  CheckCircle2, 
  Sparkles, 
  Coins, 
  Truck, 
  Clock, 
  Plus, 
  Minus, 
  ChevronRight, 
  Building2,
  Camera,
  Layers,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';

export const WorkerActiveJobs: React.FC = () => {
  const { 
    jobOrders, 
    activeWorker, 
    updateWorkerProgress, 
    setActiveWorkerTab, 
    setCurrentRole,
    setActiveBusinessTab
  } = useApp();

  const [activePhotoUpload, setActivePhotoUpload] = useState<string | null>(null);

  // Find all orders assigned to active worker
  const myAssignedOrders = jobOrders.filter(order => 
    order.assignments.some(a => a.workerId === activeWorker.id)
  );

  return (
    <div className="space-y-6">
      
      {/* Top Banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E8DFD3] shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#88241D] bg-[#F6EAE4] px-2.5 py-0.5 rounded-md border border-[#EACEC1]">
            Home Workstation Live Queue
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold font-display text-[#251D1A] mt-1">
            Active Craft Assignments
          </h2>
          <p className="text-xs sm:text-sm text-[#6B5E57] mt-0.5">
            Log your completed pieces in real time. Reaching 100% triggers instant milestone payout.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveWorkerTab('earnings')}
            className="btn-secondary px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5"
          >
            <Coins className="w-4 h-4 text-[#88241D]" />
            <span>Earnings Ledger</span>
          </button>
        </div>
      </div>

      {/* Orders List */}
      {myAssignedOrders.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-[#E8DFD3] space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-[#F6EAE4] text-[#88241D] mx-auto flex items-center justify-center">
            <Layers className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold font-display text-[#251D1A]">No active assignments yet</h3>
          <p className="text-xs text-[#6B5E57] max-w-sm mx-auto">
            Browse the available work marketplace to accept small-batch craft orders matched to your skills.
          </p>
          <button
            onClick={() => setActiveWorkerTab('marketplace')}
            className="btn-primary px-5 py-2.5 rounded-xl text-xs font-semibold"
          >
            Explore Work Batches
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {myAssignedOrders.map(order => {
            const assignment = order.assignments.find(a => a.workerId === activeWorker.id)!;
            const isCompleted = assignment.status === 'completed';
            const progressPct = Math.round((assignment.quantityCompleted / assignment.quantityAssigned) * 100);

            return (
              <div 
                key={order.id}
                className={`bg-white rounded-3xl p-6 sm:p-8 border transition-all ${
                  isCompleted 
                    ? 'border-[#3B6B4C] bg-linear-to-b from-white to-[#EBF3ED]/40 shadow-sm ring-1 ring-[#3B6B4C]/20'
                    : 'border-[#E8DFD3] shadow-md hover:border-[#88241D]/30'
                }`}
              >
                {/* Status Bar */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-[#F3EDE2]">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-bold text-[#88241D] bg-[#F6EAE4] px-2.5 py-0.5 rounded">
                        {order.orderNumber}
                      </span>
                      <span className="text-xs text-[#6B5E57]">
                        Client: <strong className="text-[#251D1A]">{order.businessName}</strong>
                      </span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold font-display text-[#251D1A]">
                      {order.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2">
                    {isCompleted ? (
                      <div className="bg-[#EBF3ED] border border-[#C5DEC9] text-[#3B6B4C] px-4 py-2 rounded-xl flex items-center gap-2 font-bold text-xs">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>✓ WORK COMPLETED & PAID</span>
                      </div>
                    ) : (
                      <div className="bg-[#F6EAE4] border border-[#EACEC1] text-[#88241D] px-3.5 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-[#88241D] animate-pulse" />
                        <span>IN PRODUCTION</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Main Progress Control Zone */}
                <div className="py-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  
                  {/* Left: Interactive Pieces Progress Card */}
                  <div className="lg:col-span-7 space-y-5">
                    <div className="flex items-baseline justify-between">
                      <div>
                        <span className="text-xs text-[#6B5E57] uppercase font-bold tracking-wider">Your Progress</span>
                        <div className="flex items-baseline gap-2 mt-1">
                          <span className="text-4xl sm:text-5xl font-bold font-display text-[#88241D]">
                            {assignment.quantityCompleted}
                          </span>
                          <span className="text-xl sm:text-2xl font-display text-[#6B5E57]">
                            / {assignment.quantityAssigned} pieces
                          </span>
                        </div>
                      </div>

                      <div className="text-right">
                        <span className="text-xs text-[#6B5E57]">Batch Earning</span>
                        <p className="text-2xl font-bold font-display text-[#3B6B4C]">
                          ₹{(assignment.quantityCompleted * assignment.ratePerPiece).toLocaleString('en-IN')}
                        </p>
                        <p className="text-[10px] text-[#6B5E57]">₹{assignment.ratePerPiece}/pc rate</p>
                      </div>
                    </div>

                    {/* Visual Animated Progress Bar */}
                    <div className="space-y-1.5">
                      <div className="w-full h-4 bg-[#F3EDE2] rounded-full overflow-hidden p-0.5 border border-[#E8DFD3]">
                        <div 
                          className={`h-full rounded-full transition-all duration-700 ${
                            isCompleted ? 'bg-[#3B6B4C]' : 'bg-[#88241D]'
                          }`}
                          style={{ width: `${progressPct}%` }}
                        />
                      </div>
                      <div className="flex justify-between text-[11px] text-[#6B5E57]">
                        <span>0 pieces (0%)</span>
                        <span className="font-bold text-[#88241D]">{progressPct}% completed</span>
                        <span>{assignment.quantityAssigned} pieces (100%)</span>
                      </div>
                    </div>

                    {/* Interactive Step Buttons for Demo (10, 20, 30, 40, 50) */}
                    <div className="p-4 bg-[#FAF7F2] rounded-2xl border border-[#E8DFD3] space-y-3">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-[#251D1A]">Update Pieces Completed:</span>
                        <span className="text-[11px] text-[#6B5E57]">Click any milestone to log</span>
                      </div>

                      {/* Quick Milestone Buttons */}
                      <div className="grid grid-cols-5 gap-2">
                        {[10, 20, 30, 40, 50].map((count) => {
                          const isReached = assignment.quantityCompleted >= count;
                          return (
                            <button
                              key={count}
                              onClick={() => updateWorkerProgress(order.id, activeWorker.id, count)}
                              className={`py-2 px-1 rounded-xl text-xs font-bold transition-all border ${
                                isReached
                                  ? 'bg-[#88241D] text-white border-[#88241D] shadow-xs'
                                  : 'bg-white text-[#251D1A] border-[#E8DFD3] hover:bg-[#F3EDE2]'
                              }`}
                            >
                              {count} pcs
                            </button>
                          );
                        })}
                      </div>

                      {/* Fine-grain Single Increment / Decrement */}
                      <div className="flex items-center justify-between pt-1 text-xs">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => updateWorkerProgress(order.id, activeWorker.id, Math.max(0, assignment.quantityCompleted - 1))}
                            disabled={assignment.quantityCompleted <= 0}
                            className="w-8 h-8 rounded-lg bg-white border border-[#E8DFD3] flex items-center justify-center font-bold hover:bg-[#F3EDE2] disabled:opacity-40"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="font-mono font-bold text-sm px-2">
                            {assignment.quantityCompleted}
                          </span>
                          <button
                            onClick={() => updateWorkerProgress(order.id, activeWorker.id, Math.min(assignment.quantityAssigned, assignment.quantityCompleted + 1))}
                            disabled={assignment.quantityCompleted >= assignment.quantityAssigned}
                            className="w-8 h-8 rounded-lg bg-white border border-[#E8DFD3] flex items-center justify-center font-bold hover:bg-[#F3EDE2] disabled:opacity-40"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                          <span className="text-[11px] text-[#6B5E57] ml-1">Manual piece adjustment</span>
                        </div>

                        {/* Fast Complete Button */}
                        {!isCompleted && (
                          <button
                            onClick={() => updateWorkerProgress(order.id, activeWorker.id, assignment.quantityAssigned)}
                            className="text-xs font-bold text-[#88241D] hover:underline flex items-center gap-1"
                          >
                            Complete All (50 pcs) →
                          </button>
                        )}
                      </div>
                    </div>

                  </div>

                  {/* Right: Technical Specs & Quality Guidelines */}
                  <div className="lg:col-span-5 bg-[#FAF7F2] p-5 rounded-2xl border border-[#E8DFD3] space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#251D1A]">
                        Quality Checklist
                      </span>
                      <span className="text-[10px] text-[#3B6B4C] font-semibold bg-[#EBF3ED] px-2 py-0.5 rounded">
                        Standard Benchmark
                      </span>
                    </div>

                    <ul className="space-y-2 text-xs text-[#3A2E2A]">
                      {order.qualityRequirements.map((req, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#3B6B4C] shrink-0 mt-0.5" />
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Doorstep logistics */}
                    <div className="pt-3 border-t border-[#E8DFD3] flex items-center justify-between text-xs text-[#6B5E57]">
                      <div className="flex items-center gap-1.5">
                        <Truck className="w-4 h-4 text-[#C85A32]" />
                        <span>Kits delivered to home</span>
                      </div>
                      <span className="font-semibold text-[#88241D]">Due: {order.deadlineDate}</span>
                    </div>

                    {/* Business sync cross-link */}
                    <div className="pt-2">
                      <button
                        onClick={() => {
                          setCurrentRole('business');
                          setActiveBusinessTab('tracking');
                        }}
                        className="w-full text-center text-[11px] font-semibold text-[#88241D] hover:underline bg-white p-2 rounded-xl border border-[#E8DFD3] flex items-center justify-center gap-1"
                      >
                        <span>See this updated live on Business Dashboard</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>

                  </div>

                </div>

                {/* Completion Celebration Message */}
                {isCompleted && (
                  <div className="mt-4 p-4 bg-[#EBF3ED] rounded-2xl border border-[#C5DEC9] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-[#3B6B4C] text-white flex items-center justify-center font-bold">
                        ✓
                      </div>
                      <div>
                        <p className="font-bold text-[#251D1A]">Batch Completed Successfully! 🎉</p>
                        <p className="text-[#3B6B4C]">
                          ₹{assignment.totalEarnings.toLocaleString('en-IN')} has been added to your monthly payout balance.
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() => setActiveWorkerTab('earnings')}
                      className="bg-[#3B6B4C] text-white px-4 py-2 rounded-xl font-semibold shrink-0 shadow-xs"
                    >
                      View Payout Details
                    </button>
                  </div>
                )}

              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};
