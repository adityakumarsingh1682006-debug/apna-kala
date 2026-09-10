import React from 'react';
import { useApp } from '../../context/AppContext';
import { Bell, CheckCheck, X, ArrowRight, Clock, Sparkles } from 'lucide-react';

interface NotificationsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NotificationsDrawer: React.FC<NotificationsDrawerProps> = ({ isOpen, onClose }) => {
  const { notifications, markNotificationAsRead, clearAllNotifications, setCurrentRole, setActiveBusinessTab, setActiveWorkerTab } = useApp();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-[#251D1A]/30 backdrop-blur-xs transition-opacity" 
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#FAF7F2] border-l border-[#E8DFD3] shadow-2xl flex flex-col">
          
          {/* Header */}
          <div className="p-4 sm:p-5 border-b border-[#E8DFD3] flex items-center justify-between bg-[#F3EDE2]">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-[#88241D]/10 text-[#88241D] flex items-center justify-center">
                <Bell className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-display font-bold text-base text-[#251D1A]">Live Platform Activity</h3>
                <p className="text-xs text-[#6B5E57]">Real-time state & order sync</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              {notifications.length > 0 && (
                <button
                  onClick={clearAllNotifications}
                  className="text-xs text-[#6B5E57] hover:text-[#88241D] font-medium px-2 py-1"
                >
                  Clear all
                </button>
              )}
              <button 
                onClick={onClose}
                className="p-1 rounded-md text-[#6B5E57] hover:text-[#251D1A] hover:bg-[#FAF7F2]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {notifications.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 text-[#6B5E57]">
                <div className="w-12 h-12 rounded-full bg-[#F3EDE2] flex items-center justify-center mb-3 text-[#C85A32]">
                  <Sparkles className="w-6 h-6" />
                </div>
                <p className="font-medium text-sm text-[#251D1A]">All caught up!</p>
                <p className="text-xs mt-1">Actions in Business or Worker portals will trigger live events here.</p>
              </div>
            ) : (
              notifications.map((notif) => (
                <div
                  key={notif.id}
                  onClick={() => markNotificationAsRead(notif.id)}
                  className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
                    notif.read 
                      ? 'bg-[#FAF7F2] border-[#E8DFD3] opacity-80' 
                      : 'bg-white border-[#C85A32]/30 shadow-xs ring-1 ring-[#C85A32]/10'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-1.5 text-xs font-semibold">
                      <span className={`w-2 h-2 rounded-full ${notif.read ? 'bg-gray-300' : 'bg-[#C85A32] animate-pulse'}`} />
                      <span className="text-[#88241D]">{notif.title}</span>
                    </div>
                    <span className="text-[11px] text-[#6B5E57] flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {notif.timestamp}
                    </span>
                  </div>

                  <p className="text-xs text-[#251D1A] mt-1.5 leading-relaxed">
                    {notif.message}
                  </p>

                  <div className="mt-2.5 pt-2 border-t border-[#F3EDE2] flex items-center justify-between">
                    <span className="text-[10px] font-medium uppercase tracking-wider text-[#6B5E57] bg-[#F3EDE2] px-2 py-0.5 rounded">
                      {notif.targetRole} event
                    </span>

                    {notif.type === 'progress_updated' && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setCurrentRole('business');
                          setActiveBusinessTab('tracking');
                          onClose();
                        }}
                        className="text-[11px] font-semibold text-[#88241D] hover:underline flex items-center gap-1"
                      >
                        View in Business Tracker <ArrowRight className="w-3 h-3" />
                      </button>
                    )}

                    {notif.type === 'order_assigned' && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setCurrentRole('worker');
                          setActiveWorkerTab('active_work');
                          onClose();
                        }}
                        className="text-[11px] font-semibold text-[#C85A32] hover:underline flex items-center gap-1"
                      >
                        View in Worker Queue <ArrowRight className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer note */}
          <div className="p-3 bg-[#F3EDE2] border-t border-[#E8DFD3] text-center text-xs text-[#6B5E57]">
            State is fully reactive across both roles in real time.
          </div>
        </div>
      </div>
    </div>
  );
};
