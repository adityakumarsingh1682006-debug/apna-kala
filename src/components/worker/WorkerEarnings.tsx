import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Coins, 
  TrendingUp, 
  Clock, 
  CheckCircle2, 
  ArrowDownToLine, 
  ShieldCheck, 
  Calendar, 
  FileText,
  CreditCard
} from 'lucide-react';

export const WorkerEarnings: React.FC = () => {
  const { activeWorker, payouts } = useApp();

  const workerPayouts = payouts.filter(p => p.workerId === activeWorker.id);

  const earningsChartData = [
    { week: 'Week 1', amount: 850, pieces: 34 },
    { week: 'Week 2', amount: 1250, pieces: 50 },
    { week: 'Week 3', amount: 900, pieces: 36 },
    { week: 'Week 4 (Current)', amount: activeWorker.earnings.thisMonth - 3000, pieces: 48 },
  ];

  const maxAmount = 1600;

  return (
    <div className="space-y-6">
      
      {/* Top Banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E8DFD3] shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#88241D] bg-[#F6EAE4] px-2.5 py-0.5 rounded-md border border-[#EACEC1]">
            Direct Income Ledger
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold font-display text-[#251D1A] mt-1">
            Earnings & Payouts
          </h2>
          <p className="text-xs sm:text-sm text-[#6B5E57] mt-0.5">
            Transparent piece-rate payouts credited directly to your bank account via UPI.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-[#FAF7F2] p-3 rounded-2xl border border-[#E8DFD3]">
          <CreditCard className="w-4 h-4 text-[#88241D]" />
          <div className="text-xs">
            <span className="text-[#6B5E57] block">Registered UPI ID</span>
            <span className="font-mono font-bold text-[#251D1A]">sharma.priya@okhdfcbank</span>
          </div>
        </div>
      </div>

      {/* 3 Main Payout Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        
        {/* Total This Month */}
        <div className="bg-white p-6 rounded-3xl border border-[#E8DFD3] shadow-xs space-y-2">
          <div className="flex items-center justify-between text-[#6B5E57]">
            <span className="text-xs font-bold uppercase tracking-wider">This Month</span>
            <div className="w-8 h-8 rounded-lg bg-[#F6EAE4] text-[#88241D] flex items-center justify-center">
              <Coins className="w-4 h-4" />
            </div>
          </div>
          <p className="text-3xl font-bold font-display text-[#88241D]">
            ₹{activeWorker.earnings.thisMonth.toLocaleString('en-IN')}
          </p>
          <p className="text-xs text-[#3B6B4C] font-semibold flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5" /> 100% Guaranteed Escrow Rate
          </p>
        </div>

        {/* Pending Escrow */}
        <div className="bg-white p-6 rounded-3xl border border-[#E8DFD3] shadow-xs space-y-2">
          <div className="flex items-center justify-between text-[#6B5E57]">
            <span className="text-xs font-bold uppercase tracking-wider">Pending Release</span>
            <div className="w-8 h-8 rounded-lg bg-[#FAF7F2] text-[#C85A32] flex items-center justify-center">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <p className="text-3xl font-bold font-display text-[#C85A32]">
            ₹{activeWorker.earnings.pending.toLocaleString('en-IN')}
          </p>
          <p className="text-xs text-[#6B5E57]">
            Locked in Apni Kala Trust Pool
          </p>
        </div>

        {/* Completed Lifetime */}
        <div className="bg-white p-6 rounded-3xl border border-[#E8DFD3] shadow-xs space-y-2">
          <div className="flex items-center justify-between text-[#6B5E57]">
            <span className="text-xs font-bold uppercase tracking-wider">Completed Lifetime</span>
            <div className="w-8 h-8 rounded-lg bg-[#EBF3ED] text-[#3B6B4C] flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <p className="text-3xl font-bold font-display text-[#3B6B4C]">
            ₹{activeWorker.earnings.completedLifetime.toLocaleString('en-IN')}
          </p>
          <p className="text-xs text-[#6B5E57]">
            {activeWorker.completedOrdersCount} verified batch orders
          </p>
        </div>

      </div>

      {/* Clean Minimal Earnings Chart */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E8DFD3] shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="font-display font-bold text-lg text-[#251D1A]">
              Monthly Earnings Trajectory (August 2026)
            </h3>
            <p className="text-xs text-[#6B5E57]">Consistent weekly craft throughput</p>
          </div>

          <div className="flex items-center gap-4 text-xs font-medium">
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm bg-[#88241D]" /> Payout (₹)
            </span>
            <span className="flex items-center gap-1.5 text-[#6B5E57]">
              Avg: ₹1,062 / week
            </span>
          </div>
        </div>

        {/* Bar Visualizer */}
        <div className="grid grid-cols-4 gap-4 sm:gap-6 pt-4 items-end h-48 border-b border-[#E8DFD3] pb-4">
          {earningsChartData.map((item, idx) => {
            const heightPct = Math.max(15, Math.min(100, (Math.max(item.amount, 200) / maxAmount) * 100));
            return (
              <div key={item.week} className="flex flex-col items-center gap-2 h-full justify-end group">
                <div className="text-[11px] font-bold text-[#88241D] opacity-0 group-hover:opacity-100 transition-opacity">
                  ₹{item.amount}
                </div>
                <div className="w-full max-w-[60px] bg-[#F3EDE2] rounded-t-xl overflow-hidden h-full flex items-end p-1">
                  <div 
                    className="w-full bg-[#88241D] rounded-t-lg transition-all duration-700 group-hover:bg-[#C85A32]"
                    style={{ height: `${heightPct}%` }}
                  />
                </div>
                <div className="text-center">
                  <p className="text-xs font-bold text-[#251D1A]">{item.week}</p>
                  <p className="text-[10px] text-[#6B5E57]">{item.pieces} pieces</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-xs text-[#6B5E57] flex items-center justify-between">
          <span>* Payouts trigger automatically every Friday or upon batch QC completion.</span>
          <span className="text-[#3B6B4C] font-semibold">Zero Commission Deductions on Worker End</span>
        </div>
      </div>

      {/* Transaction History Ledger */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E8DFD3] shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-display font-bold text-lg text-[#251D1A]">
              Payout History & Escrow Statements
            </h3>
            <p className="text-xs text-[#6B5E57]">Detailed record of all bank transfers</p>
          </div>

          <span className="text-xs font-semibold text-[#88241D] bg-[#F6EAE4] px-3 py-1 rounded-xl">
            {workerPayouts.length} Transactions
          </span>
        </div>

        <div className="divide-y divide-[#E8DFD3]">
          {workerPayouts.map(payout => (
            <div key={payout.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold text-[#88241D]">
                    {payout.refNumber}
                  </span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                    payout.status === 'transferred' 
                      ? 'bg-[#EBF3ED] text-[#3B6B4C]' 
                      : 'bg-[#F6EAE4] text-[#88241D]'
                  }`}>
                    {payout.status === 'transferred' ? '✓ Credited' : 'Pending QC'}
                  </span>
                </div>
                <p className="font-semibold text-[#251D1A] text-sm">
                  {payout.orderTitle}
                </p>
                <p className="text-[#6B5E57] text-[11px]">
                  Method: {payout.paymentMethod} • Date: {payout.payoutDate}
                </p>
              </div>

              <div className="text-left sm:text-right">
                <span className="text-base font-bold font-display text-[#3B6B4C]">
                  + ₹{payout.amount.toLocaleString('en-IN')}
                </span>
                <p className="text-[11px] text-[#6B5E57]">
                  {payout.piecesCount} pieces
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
