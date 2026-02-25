// User and Auth types
export type UserRole = 'citizen' | 'officer' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  aadhaar: string;
  role: UserRole;
  department?: 'electricity' | 'gas' | 'municipal';
  address: string;
  city: string;
  state: string;
  pincode: string;
  createdAt: string;
  lastLogin: string;
}

export interface AuthSession {
  token: string;
  user: User;
  expiresAt: number;
}

// Bill types
export type BillType = 'electricity' | 'gas' | 'municipal';
export type BillStatus = 'paid' | 'pending' | 'overdue' | 'cancelled';

export interface Bill {
  id: string;
  userId: string;
  type: BillType;
  amount: number;
  dueDate: string;
  issuedDate: string;
  status: BillStatus;
  units?: number;
  rate?: number;
  consumptionPeriod: string;
  reference: string;
}

// Complaint types
export type ComplaintStatus = 'submitted' | 'in-progress' | 'assigned' | 'resolved';
export type ComplaintPriority = 'low' | 'medium' | 'high' | 'urgent';
export type ServiceType = 'power-outage' | 'gas-leakage' | 'water-issue' | 'garbage' | 'streetlight' | 'property-tax' | 'other';

export interface Complaint {
  id: string;
  referenceNumber: string;
  userId: string;
  userName: string;
  department: BillType;
  serviceType: ServiceType;
  description: string;
  priority: ComplaintPriority;
  status: ComplaintStatus;
  location: string;
  documents: string[];
  assignedTo?: string;
  remarks: string[];
  createdAt: string;
  updatedAt: string;
  timeline: TimelineEvent[];
}

export interface TimelineEvent {
  status: ComplaintStatus;
  timestamp: string;
  note: string;
}

// Payment types
export type PaymentMethod = 'upi' | 'debit-card' | 'net-banking';
export type PaymentStatus = 'pending' | 'processing' | 'success' | 'failed';

export interface Payment {
  id: string;
  transactionId: string;
  receiptNumber: string;
  userId: string;
  userName: string;
  billId: string;
  amount: number;
  method: PaymentMethod;
  status: PaymentStatus;
  department: BillType;
  reference: string;
  createdAt: string;
  metadata?: {
    upiId?: string;
    cardLast4?: string;
    bankName?: string;
  };
}

// Service Request types
export interface ServiceRequest {
  id: string;
  referenceNumber: string;
  userId: string;
  department: BillType;
  type: string;
  description: string;
  documents: string[];
  status: 'pending' | 'in-progress' | 'completed' | 'rejected';
  createdAt: string;
  updatedAt: string;
}

// Notification types
export interface Notification {
  id: string;
  userId: string;
  type: 'bill' | 'complaint' | 'payment' | 'service' | 'system';
  title: string;
  message: string;
  read: boolean;
  link?: string;
  createdAt: string;
}

// Activity Log types
export interface ActivityLog {
  id: string;
  userId: string;
  userRole: UserRole;
  action: string;
  resource: string;
  resourceId: string;
  details: Record<string, any>;
  ipAddress: string;
  timestamp: string;
}
