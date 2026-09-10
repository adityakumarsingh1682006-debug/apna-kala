export type UserRole = 'landing' | 'worker' | 'business';

export type SkillType = 
  | 'Embroidery'
  | 'Tailoring'
  | 'Handicrafts'
  | 'Rakhi & Festive Goods'
  | 'Candle & Scent Craft'
  | 'Packaging & Box Assembly'
  | 'Macrame & Weaving'
  | 'Crochet & Knitting';

export interface WorkerPreference {
  workType: 'Home-based only' | 'Hybrid pickup' | 'Flexible';
  batchPreference: 'Small batches (20-100 pcs)' | 'Medium batches (100-300 pcs)' | 'Custom sample pieces';
  workingHours: string;
  accessibilitySupport?: string;
}

export interface Worker {
  id: string;
  name: string;
  avatar: string;
  location: string;
  primarySkills: SkillType[];
  secondarySkills?: string[];
  experienceYears: number;
  dailyCapacityPieces: number;
  reliabilityScore: number; // e.g. 96 (%)
  completionRate: number; // e.g. 98 (%)
  rating: number; // e.g. 4.9
  completedOrdersCount: number;
  verificationStatus: 'Verified Craftsperson' | 'Master Artisan' | 'Under Review';
  tagline: string;
  bio: string;
  preferences: WorkerPreference;
  earnings: {
    thisMonth: number;
    pending: number;
    completedLifetime: number;
  };
  sampleWorkImages?: string[];
}

export interface Business {
  id: string;
  name: string;
  brandName: string;
  logo: string;
  industry: string;
  location: string;
  verified: boolean;
  activeOrdersCount: number;
  completedOrdersCount: number;
  totalPiecesProduced: number;
}

export interface WorkerAssignment {
  workerId: string;
  workerName: string;
  workerAvatar: string;
  quantityAssigned: number;
  quantityCompleted: number;
  ratePerPiece: number;
  totalEarnings: number;
  status: 'assigned' | 'accepted' | 'in_progress' | 'completed' | 'quality_approved';
  acceptedAt?: string;
  completedAt?: string;
  lastProgressUpdate?: string;
  matchScore: number;
}

export interface JobOrder {
  id: string;
  orderNumber: string;
  title: string;
  businessId: string;
  businessName: string;
  businessLogo: string;
  businessLocation: string;
  skillRequired: SkillType;
  totalQuantity: number;
  pricePerPiece: number;
  totalBudget: number;
  deadlineDays: number;
  deadlineDate: string;
  materialStatus: 'Delivered to Worker' | 'Dispatched via Hub' | 'Worker Sourced' | 'Self Picked';
  qualityRequirements: string[];
  instructions: string;
  designSampleUrl?: string;
  sampleNotes?: string;
  status: 'open' | 'assigned' | 'in_progress' | 'completed' | 'delivered';
  createdAt: string;
  assignments: WorkerAssignment[];
  categoryIcon?: string;
}

export interface PayoutRecord {
  id: string;
  workerId: string;
  orderId: string;
  orderTitle: string;
  piecesCount: number;
  amount: number;
  status: 'transferred' | 'pending' | 'processing';
  payoutDate: string;
  paymentMethod: string;
  refNumber: string;
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  type: 'order_assigned' | 'order_accepted' | 'progress_updated' | 'order_completed' | 'payout_credited';
  targetRole: 'worker' | 'business' | 'all';
  read: boolean;
  orderId?: string;
}
