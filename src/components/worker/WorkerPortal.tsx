import React from 'react';
import { useApp } from '../../context/AppContext';
import { WorkerDashboard } from './WorkerDashboard';
import { WorkerMarketplace } from './WorkerMarketplace';
import { WorkerActiveJobs } from './WorkerActiveJobs';
import { WorkerEarnings } from './WorkerEarnings';
import { WorkerProfile } from './WorkerProfile';
import { 
  LayoutDashboard, 
  Sparkles, 
  Layers, 
  Coins, 
  UserCheck, 
  UserCircle 
} from 'lucide-react';

export const WorkerPortal: React.FC = () => {
  const { 
    activeWorkerTab, 
    setActiveWorkerTab, 
    activeWorker, 
    jobOrders 
  } = useApp();

  // Active assignment count
  const myAssignedOrders = jobOrders.filter(order => 
    order.assignments.some(a => a.workerId === activeWorker.id && a.status !== 'completed')
  );

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'active_work', label: 'Active Work', icon: Layers, badge: myAssignedOrders.length },
    { id: 'marketplace', label: 'Available Work', icon: Sparkles },
    { id: 'earnings', label: 'Earnings & UPI', icon: Coins },
    { id: 'profile', label: 'Profile & Skills', icon: UserCircle },
  ];

  return (
    <div className="min-h-screen bg-[#FAF7F2] pb-24">
      {/* Subnav Tab Header */}
      <div className="bg-[#FAF7F2] border-b border-[#E8DFD3] sticky top-16 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-1 sm:gap-2 overflow-x-auto py-2.5 scrollbar-none">
            {tabs.map((tab) => {
              const IconComp = tab.icon;
              const isActive = activeWorkerTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveWorkerTab(tab.id)}
                  className={`px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap flex items-center gap-2 border shrink-0 ${
                    isActive
                      ? 'bg-[#88241D] text-white border-[#88241D] shadow-sm'
                      : 'bg-white text-[#6B5E57] border-[#E8DFD3] hover:text-[#251D1A] hover:bg-[#F3EDE2]'
                  }`}
                >
                  <IconComp className={`w-4 h-4 ${isActive ? 'text-[#FAF7F2]' : 'text-[#C85A32]'}`} />
                  <span>{tab.label}</span>
                  {tab.badge !== undefined && tab.badge > 0 && (
                    <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-bold ${
                      isActive ? 'bg-white text-[#88241D]' : 'bg-[#88241D] text-white'
                    }`}>
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Tab Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
        {activeWorkerTab === 'dashboard' && <WorkerDashboard />}
        {activeWorkerTab === 'active_work' && <WorkerActiveJobs />}
        {activeWorkerTab === 'marketplace' && <WorkerMarketplace />}
        {activeWorkerTab === 'earnings' && <WorkerEarnings />}
        {activeWorkerTab === 'profile' && <WorkerProfile />}
      </main>
    </div>
  );
};
