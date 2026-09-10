import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  PackageCheck, 
  Cpu, 
  Truck, 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle2,
  Sparkles,
  Layers,
  Clock,
  Coins
} from 'lucide-react';

export const HowItWorksSection: React.FC = () => {
  const { setCurrentRole, setActiveBusinessTab, setActiveWorkerTab } = useApp();
  const [activeTab, setActiveTab] = useState<'business' | 'worker'>('business');

  const businessSteps = [
    {
      step: '01',
      title: 'Post Small-Batch Order',
      description: 'Define exact quantity (e.g. 500 pcs), craft skill required (Embroidery, Tailoring, Candle craft), unit budget (₹25/pc), and upload design guidelines.',
      icon: PackageCheck,
      badge: 'Step 1: Specification'
    },
    {
      step: '02',
      title: 'Smart Worker Allocation',
      description: 'Our matching algorithm analyzes craft verification, daily capacity, past completion rates, and availability to curate the ideal cohort of makers.',
      icon: Cpu,
      badge: 'Step 2: Smart Match'
    },
    {
      step: '03',
      title: 'Doorstep Kit Dispatch & Real-Time Tracking',
      description: 'Pre-cut fabric or raw materials are delivered to workers homes. Track batch progress (e.g. 32/50 pcs) per artisan with photo milestones on your dashboard.',
      icon: Truck,
      badge: 'Step 3: Home Production'
    },
    {
      step: '04',
      title: 'Quality Check & Delivery',
      description: 'Finished pieces undergo centralized sampling QC at our local micro-hub before final consolidated dispatch to your warehouse.',
      icon: ShieldCheck,
      badge: 'Step 4: Fulfillment'
    }
  ];

  const workerSteps = [
    {
      step: '01',
      title: 'Skill Assessment & Verification',
      description: 'Complete a brief home sample piece to earn your Verified Craftsperson badge. Set your preferred work hours (e.g. 4-5 hrs/day) and batch sizes.',
      icon: CheckCircle2,
      badge: 'Step 1: Skill Profile'
    },
    {
      step: '02',
      title: 'Receive Matched Work Orders',
      description: 'Get notified of verified B2B orders matching your specific craft expertise and capacity. Accept work with transparent upfront piece rates.',
      icon: Layers,
      badge: 'Step 2: Transparent Work'
    },
    {
      step: '03',
      title: 'Craft at Home at Your Own Pace',
      description: 'Raw materials arrive at your doorstep. Work comfortably around household responsibilities or mobility needs, logging finished units as you go.',
      icon: Clock,
      badge: 'Step 3: Flexible Hours'
    },
    {
      step: '04',
      title: 'Instant Escrow UPI Payout',
      description: 'Completed batches are picked up and instant payment is credited directly to your bank account or UPI wallet without delays or middlemen fees.',
      icon: Coins,
      badge: 'Step 4: Guaranteed Pay'
    }
  ];

  const currentSteps = activeTab === 'business' ? businessSteps : workerSteps;

  return (
    <section className="py-16 sm:py-20 bg-[#FAF7F2] border-b border-[#E8DFD3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#C85A32] bg-[#F6EAE4] px-3 py-1 rounded-full border border-[#EACEC1]">
            Operating Infrastructure
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-display text-[#251D1A] mt-3 tracking-tight">
            How Apni Kala Operates
          </h2>
          <p className="text-base text-[#6B5E57] mt-3">
            A reliable, transparent two-sided operating system built for flexible home craft production.
          </p>

          {/* Toggle Tab */}
          <div className="inline-flex p-1 bg-[#F3EDE2] rounded-xl border border-[#E4D9C8] mt-6">
            <button
              onClick={() => setActiveTab('business')}
              className={`px-5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                activeTab === 'business'
                  ? 'bg-[#88241D] text-white shadow-sm'
                  : 'text-[#6B5E57] hover:text-[#251D1A]'
              }`}
            >
              For Businesses & Brands
            </button>
            <button
              onClick={() => setActiveTab('worker')}
              className={`px-5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                activeTab === 'worker'
                  ? 'bg-[#88241D] text-white shadow-sm'
                  : 'text-[#6B5E57] hover:text-[#251D1A]'
              }`}
            >
              For Home Workers & Artisans
            </button>
          </div>
        </div>

        {/* 4 Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {currentSteps.map((s, idx) => {
            const IconComp = s.icon;
            return (
              <div 
                key={s.step} 
                className="bg-white rounded-2xl p-6 border border-[#E8DFD3] shadow-sm hover:shadow-md transition-shadow relative flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-mono font-bold text-[#88241D] bg-[#F6EAE4] px-2.5 py-1 rounded-md">
                      {s.step}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-[#FAF7F2] border border-[#E8DFD3] flex items-center justify-center text-[#C85A32]">
                      <IconComp className="w-5 h-5" />
                    </div>
                  </div>

                  <span className="text-[10px] font-bold text-[#C85A32] uppercase tracking-wider block mb-1">
                    {s.badge}
                  </span>
                  
                  <h3 className="text-lg font-bold font-display text-[#251D1A] mb-2">
                    {s.title}
                  </h3>

                  <p className="text-xs text-[#6B5E57] leading-relaxed">
                    {s.description}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-[#F3EDE2] flex items-center justify-between text-[11px] text-[#3B6B4C] font-semibold">
                  <span className="flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Verified Milestone
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Interactive CTA Banner */}
        <div className="mt-12 p-6 rounded-2xl bg-[#F3EDE2] border border-[#E4D9C8] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h4 className="font-bold font-display text-base text-[#251D1A]">
              {activeTab === 'business' ? 'Ready to post your first small-batch order?' : 'Ready to start earning from your craft at home?'}
            </h4>
            <p className="text-xs text-[#6B5E57] mt-0.5">
              {activeTab === 'business' 
                ? 'Try creating an order in our interactive prototype with zero setup.' 
                : 'Explore available jobs and update live piece progress.'}
            </p>
          </div>

          <button
            onClick={() => {
              if (activeTab === 'business') {
                setCurrentRole('business');
                setActiveBusinessTab('create_order');
              } else {
                setCurrentRole('worker');
                setActiveWorkerTab('active_work');
              }
            }}
            className="btn-primary px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 shrink-0 shadow-sm"
          >
            <span>{activeTab === 'business' ? 'Try Order Creator' : 'Open Worker Dashboard'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
