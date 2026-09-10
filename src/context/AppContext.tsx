import React, { createContext, useContext, useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { 
  UserRole, 
  Worker, 
  Business, 
  JobOrder, 
  PayoutRecord, 
  AppNotification, 
  WorkerAssignment,
  SkillType
} from '../types';
import { 
  INITIAL_WORKERS, 
  INITIAL_BUSINESSES, 
  INITIAL_JOB_ORDERS, 
  INITIAL_PAYOUTS 
} from '../data/seedData';

interface AppContextType {
  currentRole: UserRole;
  setCurrentRole: (role: UserRole) => void;
  selectedWorkerId: string;
  setSelectedWorkerId: (id: string) => void;
  selectedBusinessId: string;
  setSelectedBusinessId: (id: string) => void;
  
  workers: Worker[];
  businesses: Business[];
  jobOrders: JobOrder[];
  payouts: PayoutRecord[];
  notifications: AppNotification[];
  
  activeWorkerTab: string;
  setActiveWorkerTab: (tab: string) => void;
  activeBusinessTab: string;
  setActiveBusinessTab: (tab: string) => void;
  
  // Presentation / Tour mode
  isPresentationMode: boolean;
  setIsPresentationMode: (active: boolean) => void;
  presentationStep: number;
  setPresentationStep: (step: number) => void;

  // Real workflow actions
  createNewOrder: (order: Partial<JobOrder>) => JobOrder;
  assignWorkersToOrder: (orderId: string, assignments: { workerId: string; quantity: number }[]) => void;
  acceptAssignment: (orderId: string, workerId: string) => void;
  updateWorkerProgress: (orderId: string, workerId: string, newCompletedCount: number) => void;
  completeWorkerAssignment: (orderId: string, workerId: string) => void;
  markNotificationAsRead: (notificationId: string) => void;
  clearAllNotifications: () => void;
  resetToDefaultData: () => void;
  
  // Active selected entities helpers
  activeWorker: Worker;
  activeBusiness: Business;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEY_ORDERS = 'apnikala_orders_v1';
const STORAGE_KEY_WORKERS = 'apnikala_workers_v1';
const STORAGE_KEY_PAYOUTS = 'apnikala_payouts_v1';

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentRole, setCurrentRole] = useState<UserRole>('landing');
  const [selectedWorkerId, setSelectedWorkerId] = useState<string>('w-priya');
  const [selectedBusinessId, setSelectedBusinessId] = useState<string>('b-aarohi');
  
  const [activeWorkerTab, setActiveWorkerTab] = useState<string>('dashboard');
  const [activeBusinessTab, setActiveBusinessTab] = useState<string>('dashboard');

  const [isPresentationMode, setIsPresentationMode] = useState<boolean>(false);
  const [presentationStep, setPresentationStep] = useState<number>(1);

  // Persistence state
  const [workers, setWorkers] = useState<Worker[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_WORKERS);
    return saved ? JSON.parse(saved) : INITIAL_WORKERS;
  });

  const [businesses] = useState<Business[]>(INITIAL_BUSINESSES);

  const [jobOrders, setJobOrders] = useState<JobOrder[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_ORDERS);
    return saved ? JSON.parse(saved) : INITIAL_JOB_ORDERS;
  });

  const [payouts, setPayouts] = useState<PayoutRecord[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_PAYOUTS);
    return saved ? JSON.parse(saved) : INITIAL_PAYOUTS;
  });

  const [notifications, setNotifications] = useState<AppNotification[]>([
    {
      id: 'notif-1',
      title: 'Order In Production',
      message: 'Priya Sharma updated progress to 32/50 pieces on Order #AK-2026-089.',
      timestamp: '10 mins ago',
      type: 'progress_updated',
      targetRole: 'business',
      read: false,
      orderId: 'ord-101'
    },
    {
      id: 'notif-2',
      title: 'New Work Available',
      message: 'Aarohi Boutique posted a 500-piece Embroidery batch with 94% skill match.',
      timestamp: '1 hour ago',
      type: 'order_assigned',
      targetRole: 'worker',
      read: false,
      orderId: 'ord-101'
    }
  ]);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_ORDERS, JSON.stringify(jobOrders));
  }, [jobOrders]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_WORKERS, JSON.stringify(workers));
  }, [workers]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_PAYOUTS, JSON.stringify(payouts));
  }, [payouts]);

  const activeWorker = workers.find(w => w.id === selectedWorkerId) || workers[0];
  const activeBusiness = businesses.find(b => b.id === selectedBusinessId) || businesses[0];

  const addNotification = (notif: Omit<AppNotification, 'id' | 'timestamp' | 'read'>) => {
    const newNotif: AppNotification = {
      ...notif,
      id: `notif-${Date.now()}`,
      timestamp: 'Just now',
      read: false
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  // 1. Create a new job order from business
  const createNewOrder = (orderData: Partial<JobOrder>): JobOrder => {
    const orderNum = `AK-2026-${Math.floor(100 + Math.random() * 900)}`;
    const newOrder: JobOrder = {
      id: `ord-${Date.now()}`,
      orderNumber: orderNum,
      title: orderData.title || 'Custom Small-Batch Order',
      businessId: activeBusiness.id,
      businessName: activeBusiness.name,
      businessLogo: activeBusiness.logo,
      businessLocation: activeBusiness.location,
      skillRequired: (orderData.skillRequired as SkillType) || 'Embroidery',
      totalQuantity: orderData.totalQuantity || 100,
      pricePerPiece: orderData.pricePerPiece || 25,
      totalBudget: (orderData.totalQuantity || 100) * (orderData.pricePerPiece || 25),
      deadlineDays: orderData.deadlineDays || 7,
      deadlineDate: orderData.deadlineDate || 'In 7 Days',
      materialStatus: 'Delivered to Worker',
      qualityRequirements: orderData.qualityRequirements || ['Strict quality tolerance', 'Clean finish'],
      instructions: orderData.instructions || 'Craft with precision according to technical sample specifications.',
      designSampleUrl: orderData.designSampleUrl || 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600&auto=format&fit=crop&q=80',
      status: 'open',
      createdAt: 'Today',
      assignments: []
    };

    setJobOrders(prev => [newOrder, ...prev]);
    addNotification({
      title: 'Order Created',
      message: `${activeBusiness.name} created order ${orderNum} (${newOrder.totalQuantity} pieces).`,
      type: 'order_assigned',
      targetRole: 'business',
      orderId: newOrder.id
    });

    return newOrder;
  };

  // 2. Business assigns quantities to specific workers
  const assignWorkersToOrder = (orderId: string, assignmentsData: { workerId: string; quantity: number }[]) => {
    setJobOrders(prevOrders => {
      return prevOrders.map(order => {
        if (order.id !== orderId) return order;

        const newAssignments: WorkerAssignment[] = assignmentsData.map(item => {
          const worker = workers.find(w => w.id === item.workerId);
          const workerName = worker ? worker.name : 'Artisan';
          const workerAvatar = worker ? worker.avatar : '';
          
          // Calculate match score based on skill match
          const hasPrimary = worker?.primarySkills.includes(order.skillRequired);
          const matchScore = hasPrimary ? Math.floor(92 + Math.random() * 7) : 85;

          return {
            workerId: item.workerId,
            workerName,
            workerAvatar,
            quantityAssigned: item.quantity,
            quantityCompleted: 0,
            ratePerPiece: order.pricePerPiece,
            totalEarnings: item.quantity * order.pricePerPiece,
            status: 'assigned',
            matchScore
          };
        });

        // Merge with any existing
        const merged = [...order.assignments];
        newAssignments.forEach(na => {
          const idx = merged.findIndex(a => a.workerId === na.workerId);
          if (idx >= 0) {
            merged[idx] = na;
          } else {
            merged.push(na);
          }
        });

        return {
          ...order,
          status: 'assigned',
          assignments: merged
        };
      });
    });

    // Notify workers
    assignmentsData.forEach(item => {
      const worker = workers.find(w => w.id === item.workerId);
      addNotification({
        title: 'Work Assigned to You',
        message: `${item.quantity} pieces assigned to ${worker?.name || 'Worker'} by ${activeBusiness.name}.`,
        type: 'order_assigned',
        targetRole: 'worker',
        orderId
      });
    });
  };

  // 3. Worker accepts assignment
  const acceptAssignment = (orderId: string, workerId: string) => {
    setJobOrders(prevOrders => {
      return prevOrders.map(order => {
        if (order.id !== orderId) return order;

        const updatedAssignments = order.assignments.map(assign => {
          if (assign.workerId === workerId) {
            return {
              ...assign,
              status: 'accepted' as const,
              acceptedAt: 'Today, Just now'
            };
          }
          return assign;
        });

        return {
          ...order,
          status: 'in_progress',
          assignments: updatedAssignments
        };
      });
    });

    const worker = workers.find(w => w.id === workerId);
    addNotification({
      title: 'Assignment Accepted',
      message: `${worker?.name} accepted the work assignment. Material dispatched.`,
      type: 'order_accepted',
      targetRole: 'business',
      orderId
    });
  };

  // 4. Worker updates progress count (0..50)
  const updateWorkerProgress = (orderId: string, workerId: string, newCompletedCount: number) => {
    let justCompleted = false;
    let assignmentEarnings = 0;
    let orderTitle = '';
    let piecesDone = newCompletedCount;

    setJobOrders(prevOrders => {
      return prevOrders.map(order => {
        if (order.id !== orderId) return order;
        orderTitle = order.title;

        const updatedAssignments = order.assignments.map(assign => {
          if (assign.workerId === workerId) {
            const cappedCount = Math.min(newCompletedCount, assign.quantityAssigned);
            const isFinished = cappedCount >= assign.quantityAssigned;
            if (isFinished && assign.status !== 'completed') {
              justCompleted = true;
              assignmentEarnings = assign.totalEarnings;
              piecesDone = assign.quantityAssigned;
            }

            return {
              ...assign,
              quantityCompleted: cappedCount,
              status: isFinished ? ('completed' as const) : ('in_progress' as const),
              lastProgressUpdate: 'Just now',
              completedAt: isFinished ? 'Today' : assign.completedAt
            };
          }
          return assign;
        });

        // Check if entire order is completed
        const allCompleted = updatedAssignments.length > 0 && 
          updatedAssignments.every(a => a.status === 'completed');

        return {
          ...order,
          status: allCompleted ? ('completed' as const) : ('in_progress' as const),
          assignments: updatedAssignments
        };
      });
    });

    const worker = workers.find(w => w.id === workerId);

    if (justCompleted) {
      // Trigger celebration confetti
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#88241D', '#C85A32', '#3B6B4C', '#D4AF37']
        });
      } catch (e) {
        console.log(e);
      }

      // Update worker earnings
      setWorkers(prevWorkers => {
        return prevWorkers.map(w => {
          if (w.id === workerId) {
            return {
              ...w,
              completedOrdersCount: w.completedOrdersCount + 1,
              earnings: {
                ...w.earnings,
                thisMonth: w.earnings.thisMonth + assignmentEarnings,
                pending: Math.max(0, w.earnings.pending - assignmentEarnings),
                completedLifetime: w.earnings.completedLifetime + assignmentEarnings
              }
            };
          }
          return w;
        });
      });

      // Add payout transaction record
      const newPayout: PayoutRecord = {
        id: `pay-${Date.now()}`,
        workerId: workerId,
        orderId: orderId,
        orderTitle: orderTitle || 'Completed Batch Assignment',
        piecesCount: piecesDone,
        amount: assignmentEarnings,
        status: 'transferred',
        payoutDate: 'Today',
        paymentMethod: 'UPI Instant Payout',
        refNumber: `UPI/${Date.now().toString().slice(-8)}/AXIS`
      };
      setPayouts(prev => [newPayout, ...prev]);

      addNotification({
        title: 'Work Completed & Payout Credited! 🎉',
        message: `${worker?.name} completed ${piecesDone} pieces! ₹${assignmentEarnings.toLocaleString('en-IN')} released to worker wallet.`,
        type: 'order_completed',
        targetRole: 'all',
        orderId
      });
    } else {
      addNotification({
        title: 'Progress Updated',
        message: `${worker?.name} completed ${newCompletedCount} pieces.`,
        type: 'progress_updated',
        targetRole: 'business',
        orderId
      });
    }
  };

  const completeWorkerAssignment = (orderId: string, workerId: string) => {
    const order = jobOrders.find(o => o.id === orderId);
    const assign = order?.assignments.find(a => a.workerId === workerId);
    if (assign) {
      updateWorkerProgress(orderId, workerId, assign.quantityAssigned);
    }
  };

  const markNotificationAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const clearAllNotifications = () => {
    setNotifications([]);
  };

  const resetToDefaultData = () => {
    localStorage.removeItem(STORAGE_KEY_ORDERS);
    localStorage.removeItem(STORAGE_KEY_WORKERS);
    localStorage.removeItem(STORAGE_KEY_PAYOUTS);
    setWorkers(INITIAL_WORKERS);
    setJobOrders(INITIAL_JOB_ORDERS);
    setPayouts(INITIAL_PAYOUTS);
    setSelectedWorkerId('w-priya');
    setSelectedBusinessId('b-aarohi');
    setCurrentRole('landing');
    setPresentationStep(1);
    setIsPresentationMode(false);
  };

  return (
    <AppContext.Provider
      value={{
        currentRole,
        setCurrentRole,
        selectedWorkerId,
        setSelectedWorkerId,
        selectedBusinessId,
        setSelectedBusinessId,
        workers,
        businesses,
        jobOrders,
        payouts,
        notifications,
        activeWorkerTab,
        setActiveWorkerTab,
        activeBusinessTab,
        setActiveBusinessTab,
        isPresentationMode,
        setIsPresentationMode,
        presentationStep,
        setPresentationStep,
        createNewOrder,
        assignWorkersToOrder,
        acceptAssignment,
        updateWorkerProgress,
        completeWorkerAssignment,
        markNotificationAsRead,
        clearAllNotifications,
        resetToDefaultData,
        activeWorker,
        activeBusiness
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
