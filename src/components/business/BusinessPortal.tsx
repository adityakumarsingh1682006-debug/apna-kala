import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { BusinessDashboard } from './BusinessDashboard';
import { CreateOrderWizard } from './CreateOrderWizard';
import { SmartWorkerMatching } from './SmartWorkerMatching';
import { BusinessProductionTracker } from './BusinessProductionTracker';
import { WorkerDirectory } from './WorkerDirectory';
import { JobOrder } from '../../types';
import { 
  LayoutDashboard, 
  PlusCircle, 
  Sparkles, 
  Activity, 
  Users, 
  Building2 
} from 'lucide-react';

export const BusinessPortal: React.FC = () => {
  const { 
    activeBusinessTab, 
    setActiveBusinessTab, 
    jobOrders, 
    activeBusiness 
  } = useApp();

  const [activeMatchingOrder, setActiveMatchingOrder] = useState<JobOrder | null>(() => {
    return jobOrders.find(o => o.businessId === activeBusiness.id) || jobOrders[0] || null;
  });

  const handleOrderCreated = (newOrder: JobOrder) => {
    setActiveMatchingOrder(newOrder);
    setActiveBusinessTab('matching');
  };

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'create_order', label: 'Create Order', icon: PlusCircle },
    { id: 'matching', label: 'Smart Matching', icon: Sparkles },
    { id: 'tracking', label: 'Production Tracker', icon: Activity },
    { id: 'workers', label: 'Artisan Directory', icon: Users },
  ];

  return (
    <div className="min-h-screen bg-[#FAF7F2] pb-24">
      {/* Subnav Tab Header */}
      <div className="bg-[#FAF7F2] border-b border-[#E8DFD3] sticky top-16 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-1 sm:gap-2 overflow-x-auto py-2.5 scrollbar-none">
            {tabs.map((tab) => {
              const IconComp = tab.icon;
              const isActive = activeBusinessTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveBusinessTab(tab.id)}
                  className={`px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap flex items-center gap-2 border shrink-0 ${
                    isActive
                      ? 'bg-[#88241D] text-white border-[#88241D] shadow-sm'
                      : 'bg-white text-[#6B5E57] border-[#E8DFD3] hover:text-[#251D1A] hover:bg-[#F3EDE2]'
                  }`}
                >
                  <IconComp className={`w-4 h-4 ${isActive ? 'text-[#FAF7F2]' : 'text-[#88241D]'}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Tab Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
        {activeBusinessTab === 'dashboard' && <BusinessDashboard />}
        {activeBusinessTab === 'create_order' && (
          <CreateOrderWizard onOrderCreated={handleOrderCreated} />
        )}
        {activeBusinessTab === 'matching' && (
          <SmartWorkerMatching 
            order={activeMatchingOrder || jobOrders[0]} 
            onAssignedComplete={() => setActiveBusinessTab('tracking')}
          />
        )}
        {activeBusinessTab === 'tracking' && <BusinessProductionTracker />}
        {activeBusinessTab === 'workers' && <WorkerDirectory />}
      </main>
    </div>
  );
};
