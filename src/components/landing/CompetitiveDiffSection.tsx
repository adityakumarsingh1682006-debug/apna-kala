import React from 'react';
import { Check, X, Sparkles, ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const CompetitiveDiffSection: React.FC = () => {
  const { setCurrentRole, setActiveBusinessTab } = useApp();

  const comparisonRows = [
    {
      feature: 'Work Model',
      traditional: 'Factory commuting (9-6 shifts)',
      middlemen: 'Informal daily wages',
      marketplaces: 'List & wait for retail buyers',
      apniKala: 'Guaranteed B2B Work Batches',
      highlight: true
    },
    {
      feature: 'Accessibility & Commute',
      traditional: '2–3 hours travel required',
      middlemen: 'Manual physical pickup',
      marketplaces: 'Independent courier shipping',
      apniKala: '100% Home-based + Doorstep Kits',
      highlight: true
    },
    {
      feature: 'Maker Responsibilities',
      traditional: 'Fixed assembly line work',
      middlemen: 'Unrecorded piecework',
      marketplaces: 'Marketing, photos, sales, customer support',
      apniKala: 'Pure Craft Execution Only',
      highlight: true
    },
    {
      feature: 'Payment Reliability',
      traditional: 'Monthly salary (rigid)',
      middlemen: 'Delayed 30-90 days or unpaid',
      marketplaces: 'Uncertain sales (may sell 0 units)',
      apniKala: 'Instant Escrow UPI on QC Approval',
      highlight: true
    },
    {
      feature: 'Business Batch Visibility',
      traditional: 'High MOQ (10,000+ pcs)',
      middlemen: 'Zero progress visibility',
      marketplaces: 'Single consumer units only',
      apniKala: 'Real-time Piece Counter (20–500 pcs)',
      highlight: true
    }
  ];

  return (
    <section className="py-16 sm:py-20 bg-[#F3EDE2] border-b border-[#E8DFD3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#88241D] bg-[#F6EAE4] px-3 py-1 rounded-full border border-[#EACEC1]">
            Strategic Positioning
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-display text-[#251D1A] mt-3 tracking-tight">
            How Apni Kala Differs
          </h2>
          
          <div className="mt-4 p-3 bg-white rounded-xl border border-[#E8DFD3] inline-block shadow-xs">
            <p className="font-serif-brand italic font-semibold text-[#88241D] text-base sm:text-lg">
              “Others help people sell. Apni Kala helps people get work.”
            </p>
          </div>
        </div>

        {/* Comparison Table */}
        <div className="bg-white rounded-3xl border border-[#E8DFD3] shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-[#FAF7F2] border-b border-[#E8DFD3]">
                  <th className="p-4 sm:p-5 font-bold text-[#251D1A] w-1/4">Capability / Factor</th>
                  <th className="p-4 sm:p-5 text-[#6B5E57] font-semibold w-1/5">Traditional Factory</th>
                  <th className="p-4 sm:p-5 text-[#6B5E57] font-semibold w-1/5">Local Contractors</th>
                  <th className="p-4 sm:p-5 text-[#6B5E57] font-semibold w-1/5">Direct Selling / Etsy</th>
                  <th className="p-4 sm:p-5 bg-[#F6EAE4] font-bold text-[#88241D] border-l border-[#EACEC1] w-1/4">
                    Apni Kala
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8DFD3]">
                {comparisonRows.map((row, idx) => (
                  <tr key={row.feature} className="hover:bg-[#FAF7F2]/50 transition-colors">
                    <td className="p-4 sm:p-5 font-bold text-[#251D1A]">
                      {row.feature}
                    </td>
                    <td className="p-4 sm:p-5 text-[#6B5E57]">
                      {row.traditional}
                    </td>
                    <td className="p-4 sm:p-5 text-[#6B5E57]">
                      {row.middlemen}
                    </td>
                    <td className="p-4 sm:p-5 text-[#6B5E57]">
                      {row.marketplaces}
                    </td>
                    <td className="p-4 sm:p-5 bg-[#F6EAE4]/60 font-bold text-[#88241D] border-l border-[#EACEC1]">
                      <div className="flex items-center gap-1.5">
                        <Check className="w-4 h-4 text-[#3B6B4C] shrink-0" />
                        <span>{row.apniKala}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Bottom summary note */}
        <div className="mt-8 text-center text-xs text-[#6B5E57]">
          Apni Kala integrates distributed labor supply with verified B2B enterprise procurement standards.
        </div>

      </div>
    </section>
  );
};
