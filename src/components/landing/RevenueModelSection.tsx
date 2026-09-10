import React from 'react';
import { 
  Coins, 
  Layers, 
  ShieldCheck, 
  Truck, 
  TrendingUp, 
  Sparkles,
  CheckCircle2
} from 'lucide-react';

export const RevenueModelSection: React.FC = () => {
  return (
    <section className="py-16 sm:py-20 bg-[#FAF7F2] border-b border-[#E8DFD3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#C85A32] bg-[#F6EAE4] px-3 py-1 rounded-full border border-[#EACEC1]">
            Transparent Unit Economics
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-display text-[#251D1A] mt-3 tracking-tight">
            How The Money Flows
          </h2>
          <p className="text-sm sm:text-base text-[#6B5E57] mt-2">
            A clean, fair, and sustainable service fee model with direct escrow payout.
          </p>
        </div>

        {/* Visual Flow Container */}
        <div className="max-w-4xl mx-auto bg-white rounded-3xl p-6 sm:p-10 border border-[#E8DFD3] shadow-md">
          
          {/* 3 Steps Unit Flow */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            
            {/* 1. Business Payment */}
            <div className="md:col-span-4 bg-[#FAF7F2] rounded-2xl p-6 border border-[#E8DFD3] text-center">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#6B5E57] bg-white px-2.5 py-1 rounded-full border border-[#E8DFD3]">
                Client Payment
              </span>
              <p className="text-3xl font-bold font-display text-[#251D1A] mt-3">
                ₹1,000
              </p>
              <p className="text-xs font-semibold text-[#88241D] mt-1">
                Business Order Value
              </p>
              <p className="text-[11px] text-[#6B5E57] mt-2">
                e.g. 40 embroidered patches @ ₹25/piece
              </p>
            </div>

            {/* Middle Split Indicator */}
            <div className="md:col-span-4 flex flex-col items-center justify-center space-y-2 py-2">
              <div className="w-full flex items-center justify-center gap-2 text-xs font-mono text-[#88241D] font-bold">
                <span>Distributed Via Platform</span>
              </div>
              <div className="w-full flex items-center justify-between px-2">
                <div className="h-0.5 w-1/3 bg-[#3B6B4C]" />
                <span className="text-[10px] bg-[#FAF7F2] px-2 py-0.5 rounded border border-[#E8DFD3] text-[#6B5E57]">Escrow Lock</span>
                <div className="h-0.5 w-1/3 bg-[#C85A32]" />
              </div>
            </div>

            {/* Split Distribution Box */}
            <div className="md:col-span-4 space-y-3">
              
              {/* Worker Payout */}
              <div className="bg-[#EBF3ED] rounded-xl p-4 border border-[#3B6B4C]/30 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-bold uppercase text-[#3B6B4C]">Direct Maker Payout (80%)</span>
                  <p className="text-xl font-bold text-[#3B6B4C]">₹800</p>
                  <p className="text-[10px] text-[#251D1A]">Direct UPI / Bank Transfer</p>
                </div>
                <div className="w-8 h-8 rounded-lg bg-[#3B6B4C] text-white flex items-center justify-center text-xs font-bold">
                  80%
                </div>
              </div>

              {/* Platform Margin */}
              <div className="bg-[#F6EAE4] rounded-xl p-4 border border-[#EACEC1] flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-bold uppercase text-[#88241D]">Platform & QA Margin (20%)</span>
                  <p className="text-xl font-bold text-[#88241D]">₹200</p>
                  <p className="text-[10px] text-[#251D1A]">Tech, Logistics & Micro-QC</p>
                </div>
                <div className="w-8 h-8 rounded-lg bg-[#88241D] text-white flex items-center justify-center text-xs font-bold">
                  20%
                </div>
              </div>

            </div>

          </div>

          {/* Future Revenue expansion tracks */}
          <div className="mt-8 pt-6 border-t border-[#F3EDE2]">
            <p className="text-xs font-bold uppercase tracking-wider text-[#251D1A] mb-3">
              Platform Scalability & Additional Revenue Layers:
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3 bg-[#FAF7F2] rounded-xl border border-[#E8DFD3]">
                <div className="flex items-center gap-1.5 font-bold text-[#88241D] mb-1">
                  <ShieldCheck className="w-3.5 h-3.5" /> Quality Certification
                </div>
                <p className="text-[#6B5E57] text-[11px]">
                  Standardized sampling and batch lab certification for export clients.
                </p>
              </div>

              <div className="p-3 bg-[#FAF7F2] rounded-xl border border-[#E8DFD3]">
                <div className="flex items-center gap-1.5 font-bold text-[#C85A32] mb-1">
                  <Truck className="w-3.5 h-3.5" /> Micro-Hub Logistics
                </div>
                <p className="text-[#6B5E57] text-[11px]">
                  Consolidated raw material delivery and finished batch collection.
                </p>
              </div>

              <div className="p-3 bg-[#FAF7F2] rounded-xl border border-[#E8DFD3]">
                <div className="flex items-center gap-1.5 font-bold text-[#3B6B4C] mb-1">
                  <Layers className="w-3.5 h-3.5" /> Bulk Raw Materials
                </div>
                <p className="text-[#6B5E57] text-[11px]">
                  Group procurement of certified silk thread, organic wax, and cotton base fabric.
                </p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
