import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  JobOrder, 
  SkillType 
} from '../../types';
import { 
  Sparkles, 
  Clock, 
  Coins, 
  Layers, 
  ShieldCheck, 
  Truck, 
  CheckCircle2, 
  ArrowRight, 
  X, 
  Info,
  Calendar,
  Building2,
  Check
} from 'lucide-react';

export const WorkerMarketplace: React.FC = () => {
  const { 
    jobOrders, 
    activeWorker, 
    acceptAssignment, 
    setActiveWorkerTab,
    assignWorkersToOrder
  } = useApp();

  const [selectedJob, setSelectedJob] = useState<JobOrder | null>(null);
  const [selectedSkillFilter, setSelectedSkillFilter] = useState<string>('All');
  const [justAcceptedId, setJustAcceptedId] = useState<string | null>(null);

  const skillsList = ['All', 'Embroidery', 'Tailoring', 'Handicrafts', 'Candle & Scent Craft', 'Rakhi & Festive Goods'];

  const filteredJobs = jobOrders.filter(job => {
    if (selectedSkillFilter === 'All') return true;
    return job.skillRequired === selectedSkillFilter;
  });

  const handleAcceptJob = (job: JobOrder) => {
    // Check if worker is already assigned
    const hasAssignment = job.assignments.some(a => a.workerId === activeWorker.id);
    
    if (!hasAssignment) {
      // Create assignment of 50 pieces for this worker
      assignWorkersToOrder(job.id, [{ workerId: activeWorker.id, quantity: 50 }]);
    }
    
    acceptAssignment(job.id, activeWorker.id);
    setJustAcceptedId(job.id);

    setTimeout(() => {
      setSelectedJob(null);
      setJustAcceptedId(null);
      setActiveWorkerTab('active_work');
    }, 1200);
  };

  return (
    <div className="space-y-6">
      
      {/* Header & Filter Bar */}
      <div className="bg-white rounded-3xl p-6 border border-[#E8DFD3] shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#88241D] bg-[#F6EAE4] px-2.5 py-0.5 rounded-md border border-[#EACEC1]">
              Verified B2B Job Pool
            </span>
            <h2 className="text-2xl font-bold font-display text-[#251D1A] mt-1">
              Available Work Batches
            </h2>
            <p className="text-xs text-[#6B5E57]">
              Jobs curated specifically for your home workspace & verified skills.
            </p>
          </div>

          <div className="text-xs text-[#3B6B4C] font-semibold flex items-center gap-1.5 bg-[#EBF3ED] px-3 py-1.5 rounded-xl border border-[#C5DEC9]">
            <CheckCircle2 className="w-4 h-4" />
            <span>Escrow Payment Guaranteed</span>
          </div>
        </div>

        {/* Skill Filter Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pt-2 pb-1 scrollbar-none">
          {skillsList.map(skill => (
            <button
              key={skill}
              onClick={() => setSelectedSkillFilter(skill)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all border ${
                selectedSkillFilter === skill
                  ? 'bg-[#88241D] text-white border-[#88241D] shadow-xs'
                  : 'bg-[#FAF7F2] text-[#251D1A] border-[#E8DFD3] hover:bg-[#F3EDE2]'
              }`}
            >
              {skill}
            </button>
          ))}
        </div>
      </div>

      {/* Jobs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredJobs.map(job => {
          // Calculate match score
          const isSkillMatch = activeWorker.primarySkills.includes(job.skillRequired);
          const matchScore = isSkillMatch ? 94 : 85;

          // Check assignment status for active worker
          const assignment = job.assignments.find(a => a.workerId === activeWorker.id);
          const isAssigned = !!assignment;
          const isAccepted = assignment?.status === 'accepted' || assignment?.status === 'in_progress';
          const isCompleted = assignment?.status === 'completed';

          const myPieces = assignment ? assignment.quantityAssigned : 50;
          const myEarnings = myPieces * job.pricePerPiece;

          return (
            <div 
              key={job.id}
              className="bg-white rounded-3xl p-6 border border-[#E8DFD3] shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div className="space-y-4">
                
                {/* Top Row */}
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider bg-[#F3EDE2] text-[#88241D] px-2 py-0.5 rounded border border-[#E4D9C8]">
                        {job.skillRequired} Order
                      </span>
                      <span className="text-xs text-[#6B5E57]">
                        {job.orderNumber}
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-lg text-[#251D1A] mt-1.5 line-clamp-2">
                      {job.title}
                    </h3>

                    <p className="text-xs text-[#6B5E57] flex items-center gap-1.5 mt-1">
                      <Building2 className="w-3.5 h-3.5 text-[#C85A32]" />
                      <span>{job.businessName} • {job.businessLocation}</span>
                    </p>
                  </div>

                  {/* Match Score Badge */}
                  <div className="bg-[#EBF3ED] text-[#3B6B4C] border border-[#C5DEC9] px-2.5 py-1.5 rounded-xl text-center shrink-0">
                    <span className="text-[10px] uppercase font-bold block">Match</span>
                    <span className="text-sm font-extrabold">{matchScore}%</span>
                  </div>
                </div>

                {/* Metrics Pill Grid */}
                <div className="grid grid-cols-3 gap-2.5 bg-[#FAF7F2] p-3 rounded-2xl border border-[#E8DFD3] text-xs">
                  <div>
                    <span className="text-[10px] text-[#6B5E57] block">Total Batch</span>
                    <span className="font-bold text-[#251D1A]">{job.totalQuantity} pcs</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-[#6B5E57] block">Piece Rate</span>
                    <span className="font-bold text-[#88241D]">₹{job.pricePerPiece} / pc</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-[#6B5E57] block">Deadline</span>
                    <span className="font-bold text-[#C85A32] flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {job.deadlineDays} days
                    </span>
                  </div>
                </div>

                {/* Sample Assignment Allocation */}
                <div className="p-3 bg-[#F6EAE4] rounded-xl border border-[#EACEC1] flex items-center justify-between text-xs">
                  <div>
                    <span className="text-[10px] text-[#88241D] font-semibold uppercase">Your Suggested Allocation</span>
                    <p className="font-bold text-[#251D1A]">{myPieces} pieces (Home Crafted)</p>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-[#6B5E57] block">Est. Earning</span>
                    <span className="font-bold text-sm text-[#88241D]">₹{myEarnings.toLocaleString('en-IN')}</span>
                  </div>
                </div>

              </div>

              {/* Action Button */}
              <div className="mt-5 pt-3 border-t border-[#F3EDE2] flex items-center justify-between">
                <div className="text-[11px] text-[#6B5E57] flex items-center gap-1">
                  <Truck className="w-3.5 h-3.5 text-[#3B6B4C]" />
                  <span>{job.materialStatus}</span>
                </div>

                {isAccepted ? (
                  <button
                    onClick={() => setActiveWorkerTab('active_work')}
                    className="bg-[#3B6B4C] text-white px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-xs"
                  >
                    <Check className="w-4 h-4" /> In Progress
                  </button>
                ) : (
                  <button
                    onClick={() => setSelectedJob(job)}
                    className="btn-primary px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-sm"
                  >
                    <span>View Job</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

            </div>
          );
        })}
      </div>

      {/* JOB DETAILS MODAL */}
      {selectedJob && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-[#251D1A]/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#FAF7F2] w-full max-w-2xl rounded-3xl shadow-2xl border border-[#E8DFD3] overflow-hidden flex flex-col max-h-[90vh]">
            
            {/* Header */}
            <div className="bg-[#88241D] text-white p-5 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#F6EAE4]/80">
                  {selectedJob.orderNumber} • B2B Batch Allocation
                </span>
                <h3 className="font-display font-bold text-lg sm:text-xl text-white mt-0.5">
                  {selectedJob.title}
                </h3>
              </div>

              <button
                onClick={() => setSelectedJob(null)}
                className="text-white/80 hover:text-white p-1 rounded-md"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-5 text-xs text-[#251D1A]">
              
              {/* Business & Earnings Summary */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 bg-white rounded-2xl border border-[#E8DFD3] space-y-1.5">
                  <span className="text-[10px] font-bold uppercase text-[#6B5E57]">Client Business</span>
                  <p className="font-display font-bold text-base text-[#251D1A]">{selectedJob.businessName}</p>
                  <p className="text-[11px] text-[#6B5E57]">{selectedJob.businessLocation}</p>
                  <div className="pt-2 border-t border-[#F3EDE2] text-[11px] text-[#3B6B4C] flex items-center gap-1 font-semibold">
                    <ShieldCheck className="w-3.5 h-3.5" /> Verified Enterprise Partner
                  </div>
                </div>

                <div className="p-4 bg-[#F6EAE4] rounded-2xl border border-[#EACEC1] space-y-1.5">
                  <span className="text-[10px] font-bold uppercase text-[#88241D]">Your Home Assignment</span>
                  <p className="font-display font-bold text-xl text-[#88241D]">
                    50 pieces @ ₹{selectedJob.pricePerPiece} / pc
                  </p>
                  <p className="text-sm font-bold text-[#251D1A]">
                    Estimated Payout: ₹{(50 * selectedJob.pricePerPiece).toLocaleString('en-IN')}
                  </p>
                  <div className="pt-1 text-[10px] text-[#6B5E57]">
                    Escrow secured. Direct bank transfer on milestone completion.
                  </div>
                </div>
              </div>

              {/* Instructions & Guidelines */}
              <div className="p-4 bg-white rounded-2xl border border-[#E8DFD3] space-y-2">
                <h4 className="font-bold font-display text-sm text-[#251D1A]">
                  Instructions & Crafting Notes
                </h4>
                <p className="text-xs text-[#6B5E57] leading-relaxed">
                  {selectedJob.instructions}
                </p>
              </div>

              {/* Quality Requirements Checklist */}
              <div className="p-4 bg-white rounded-2xl border border-[#E8DFD3] space-y-2">
                <h4 className="font-bold font-display text-sm text-[#251D1A]">
                  Quality Standards & QC Benchmark
                </h4>
                <ul className="space-y-1.5">
                  {selectedJob.qualityRequirements.map((req, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-[#3A2E2A]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#3B6B4C] shrink-0 mt-0.5" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Logistics & Material Delivery Info */}
              <div className="p-3.5 bg-[#FAF7F2] rounded-xl border border-[#E8DFD3] flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-[#C85A32]" />
                  <div>
                    <span className="font-bold text-[#251D1A]">Doorstep Kit Status: </span>
                    <span className="text-[#6B5E57]">{selectedJob.materialStatus}</span>
                  </div>
                </div>
                <span className="font-mono text-[#88241D] font-bold">
                  Due: {selectedJob.deadlineDate}
                </span>
              </div>

            </div>

            {/* Modal Footer */}
            <div className="bg-[#F3EDE2] p-4 sm:p-5 border-t border-[#E8DFD3] flex items-center justify-between">
              <button
                onClick={() => setSelectedJob(null)}
                className="px-4 py-2 text-xs font-semibold text-[#6B5E57] hover:text-[#251D1A]"
              >
                Cancel
              </button>

              <button
                onClick={() => handleAcceptJob(selectedJob)}
                disabled={justAcceptedId === selectedJob.id}
                className={`px-6 py-2.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 shadow-md transition-all ${
                  justAcceptedId === selectedJob.id
                    ? 'bg-[#3B6B4C] text-white scale-105'
                    : 'btn-primary'
                }`}
              >
                {justAcceptedId === selectedJob.id ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>ACCEPTED! Loading Tracker...</span>
                  </>
                ) : (
                  <>
                    <span>Accept Work (50 pcs)</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
