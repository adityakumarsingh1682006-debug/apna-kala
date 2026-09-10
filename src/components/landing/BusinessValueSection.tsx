import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  ShieldCheck, 
  Layers, 
  Sparkles, 
  Eye, 
  CheckCircle2, 
  ArrowRight,
  Truck,
  TrendingDown,
  Building2
} from 'lucide-react';

export const BusinessValueSection: React.FC = () => {
  const { setCurrentRole, setActiveBusinessTab } = useApp();

  const valueProps = [
    {
      icon: ShieldCheck,
      title: '100% Skill-Verified Makers',
      description: 'Every artisan is tested on benchmark swatches before taking production orders. Zero risk of inconsistent hand-finishing.'
    },
    {
      icon: Layers,
      title: 'Small-Batch Agility (20–500 pcs)',
      description: 'No massive minimum order quantities (MOQs). Test new festive collections, custom corporate gifts, or limited drops with zero inventory risk.'
    },
    {
      icon: Eye,
      title: 'Real-Time Production Tracking',
      description: 'View batch completion milestones (e.g. 32/50 pcs) across decentralized home makers live on your dashboard with photo proof checkpoints.'
    },
    {
      icon: Sparkles,
      title: 'Bespoke Customization',
      description: 'Directly upload design specs, stitch guides, thread swatches, and technical instructions directly to your matched worker cohort.'
    },
    {
      icon: Truck,
      title: 'Turnkey Logistics & Micro-Hub QC',
      description: 'We handle raw kit delivery to workers and consolidated quality inspection before final dispatch to your warehouse.'
    },
    {
      icon: TrendingDown,
      title: 'Fair, Predictable Unit Economics',
      description: 'Transparent per-piece pricing. Eliminate opaque middleman markups while ensuring fair ethical compensation to makers.'
    }
  ];

  return (
    <section className="py-16 sm:py-20 bg-[#F3EDE2] border-b border-[#E8DFD3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#88241D] bg-[#F6EAE4] px-3 py-1 rounded-full border border-[#EACEC1]">
            Why Modern Brands Choose Us
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-display text-[#251D1A] mt-3 tracking-tight">
            Decentralized Craft Production with Enterprise Quality Control
          </h2>
          <p className="text-sm sm:text-base text-[#6B5E57] mt-2">
            Built for boutique fashion labels, artisanal gifting studios, sustainable home brands, and luxury retail houses.
          </p>
        </div>

        {/* 6 Value Prop Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {valueProps.map((prop) => {
            const IconComp = prop.icon;
            return (
              <div 
                key={prop.title}
                className="bg-white rounded-2xl p-6 border border-[#E8DFD3] shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#FAF7F2] border border-[#E8DFD3] text-[#88241D] flex items-center justify-center mb-4">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-base sm:text-lg text-[#251D1A] mb-2">
                    {prop.title}
                  </h3>
                  <p className="text-xs text-[#6B5E57] leading-relaxed">
                    {prop.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#F3EDE2] flex items-center gap-1.5 text-[11px] text-[#3B6B4C] font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Guaranteed SLA
                </div>
              </div>
            );
          })}
        </div>

        {/* Brand Callout */}
        <div className="mt-12 bg-white rounded-3xl p-6 sm:p-8 border border-[#E8DFD3] shadow-md flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#88241D]">
              <Building2 className="w-4 h-4 text-[#C85A32]" />
              <span>Trusted by 45+ Growing Indian Labels</span>
            </div>
            <h4 className="text-xl sm:text-2xl font-bold font-display text-[#251D1A]">
              Experience the Business Hub & Order Creator
            </h4>
            <p className="text-xs sm:text-sm text-[#6B5E57]">
              Post an order for 100 or 500 pieces, watch our smart matching algorithm allocate workers, and track production.
            </p>
          </div>

          <button
            onClick={() => {
              setCurrentRole('business');
              setActiveBusinessTab('create_order');
            }}
            className="btn-primary px-6 py-3 rounded-xl text-sm font-semibold flex items-center gap-2 shrink-0 shadow-sm"
          >
            <span>Launch Business Demo</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
