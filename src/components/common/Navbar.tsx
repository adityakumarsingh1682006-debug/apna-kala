import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Sparkles, 
  Bell, 
  Briefcase, 
  UserCheck, 
  HelpCircle, 
  RotateCcw,
  Sliders,
  ChevronDown
} from 'lucide-react';
import { NotificationsDrawer } from './NotificationsDrawer';
import { APNI_KALA_LOGO_URL } from '../../constants/assets';

export const Navbar: React.FC = () => {
  const { 
    currentRole, 
    setCurrentRole, 
    notifications, 
    isPresentationMode, 
    setIsPresentationMode,
    resetToDefaultData,
    selectedWorkerId,
    setSelectedWorkerId,
    workers,
    selectedBusinessId,
    setSelectedBusinessId,
    businesses
  } = useApp();

  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#E8DFD3] transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          
          {/* ZONE 1: BRAND LOGO */}
          <div className="flex items-center gap-3 shrink-0">
            <button 
              onClick={() => setCurrentRole('landing')}
              className="flex items-center gap-2.5 text-left group focus:outline-none"
            >
              <img 
                src={APNI_KALA_LOGO_URL} 
                alt="Apni Kala" 
                referrerPolicy="no-referrer"
                className="h-10 w-auto object-contain rounded-lg shadow-xs group-hover:scale-105 transition-transform"
              />
              <span className="hidden sm:inline-block text-[11px] font-semibold tracking-wider uppercase text-[#C85A32] bg-[#F6EAE4] px-2.5 py-1 rounded-full border border-[#EACEC1]">
                Work That Comes Home
              </span>
            </button>
          </div>

          {/* ZONE 2: NAVIGATION LINKS (Single-line, 4-5 items) */}
          <nav className="hidden lg:flex items-center gap-1.5 xl:gap-2">
            <button
              onClick={() => setCurrentRole('landing')}
              className={`px-3.5 py-1.5 text-sm font-medium rounded-lg transition-colors whitespace-nowrap ${
                currentRole === 'landing'
                  ? 'text-[#88241D] bg-[#F3EDE2] font-semibold'
                  : 'text-[#6B5E57] hover:text-[#251D1A] hover:bg-[#F3EDE2]/60'
              }`}
            >
              Overview
            </button>

            <button
              onClick={() => setCurrentRole('worker')}
              className={`px-3.5 py-1.5 text-sm font-medium rounded-lg transition-colors whitespace-nowrap flex items-center gap-1.5 ${
                currentRole === 'worker'
                  ? 'text-[#88241D] bg-[#F3EDE2] font-semibold shadow-xs'
                  : 'text-[#6B5E57] hover:text-[#251D1A] hover:bg-[#F3EDE2]/60'
              }`}
            >
              <UserCheck className="w-4 h-4 text-[#C85A32]" />
              Worker Portal
            </button>

            <button
              onClick={() => setCurrentRole('business')}
              className={`px-3.5 py-1.5 text-sm font-medium rounded-lg transition-colors whitespace-nowrap flex items-center gap-1.5 ${
                currentRole === 'business'
                  ? 'text-[#88241D] bg-[#F3EDE2] font-semibold shadow-xs'
                  : 'text-[#6B5E57] hover:text-[#251D1A] hover:bg-[#F3EDE2]/60'
              }`}
            >
              <Briefcase className="w-4 h-4 text-[#88241D]" />
              Business Hub
            </button>

            <button
              onClick={() => setIsPresentationMode(true)}
              className="px-3.5 py-1.5 text-sm font-medium text-[#88241D] bg-[#F6EAE4] hover:bg-[#EEDCD3] border border-[#E5CEC2] rounded-lg transition-all whitespace-nowrap flex items-center gap-1.5 shadow-xs"
              title="Interactive 2-minute platform walkthrough"
            >
              <Sparkles className="w-4 h-4 text-[#C85A32] animate-pulse" />
              <span>Platform Tour</span>
            </button>
          </nav>

          {/* ZONE 3: ACTIONS & ROLE SWITCHER */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Quick Profile Selector when in Worker or Business mode */}
            {currentRole === 'worker' && (
              <div className="hidden sm:flex items-center gap-1.5 bg-[#F3EDE2] px-2.5 py-1 rounded-lg border border-[#E4D9C8] text-xs">
                <span className="text-[#6B5E57]">Worker:</span>
                <select 
                  value={selectedWorkerId}
                  onChange={(e) => setSelectedWorkerId(e.target.value)}
                  className="bg-transparent font-semibold text-[#88241D] focus:outline-none cursor-pointer"
                >
                  {workers.map(w => (
                    <option key={w.id} value={w.id}>{w.name}</option>
                  ))}
                </select>
              </div>
            )}

            {currentRole === 'business' && (
              <div className="hidden sm:flex items-center gap-1.5 bg-[#F3EDE2] px-2.5 py-1 rounded-lg border border-[#E4D9C8] text-xs">
                <span className="text-[#6B5E57]">Brand:</span>
                <select 
                  value={selectedBusinessId}
                  onChange={(e) => setSelectedBusinessId(e.target.value)}
                  className="bg-transparent font-semibold text-[#88241D] focus:outline-none cursor-pointer"
                >
                  {businesses.map(b => (
                    <option key={b.id} value={b.id}>{b.name}</option>
                  ))}
                </select>
              </div>
            )}

            {/* Notification Bell */}
            <button
              onClick={() => setIsNotifOpen(!isNotifOpen)}
              className="relative p-2 rounded-lg text-[#6B5E57] hover:text-[#251D1A] hover:bg-[#F3EDE2] transition-colors focus:outline-none"
              aria-label="View notifications"
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-[#88241D] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Reset Demo State Button */}
            <button
              onClick={resetToDefaultData}
              className="hidden md:flex p-2 rounded-lg text-[#6B5E57] hover:text-[#88241D] hover:bg-[#F3EDE2] transition-colors"
              title="Reset sample data"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            {/* Primary Action Button based on context */}
            {currentRole === 'landing' ? (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCurrentRole('worker')}
                  className="btn-secondary px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap"
                >
                  I'm a Worker
                </button>
                <button
                  onClick={() => setCurrentRole('business')}
                  className="btn-primary px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap shadow-sm"
                >
                  I'm a Business
                </button>
              </div>
            ) : currentRole === 'worker' ? (
              <button
                onClick={() => setCurrentRole('business')}
                className="btn-secondary px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap flex items-center gap-1.5"
              >
                <span>Switch to Business</span>
              </button>
            ) : (
              <button
                onClick={() => setCurrentRole('worker')}
                className="btn-terracotta px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap flex items-center gap-1.5"
              >
                <span>Switch to Worker</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Notifications Drawer */}
      <NotificationsDrawer isOpen={isNotifOpen} onClose={() => setIsNotifOpen(false)} />
    </>
  );
};
