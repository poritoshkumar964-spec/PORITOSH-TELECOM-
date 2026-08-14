export type Operator = 'GP' | 'Robi' | 'Banglalink' | 'Teletalk' | 'Skitto';

export type ServiceType = 
  | 'recharge' 
  | 'minute' 
  | 'internet' 
  | 'special_offer' 
  | 'electricity' 
  | 'add_money' 
  | 'cash_out';

export type PaymentMethod = 'bKash' | 'Nagad' | 'Rocket' | 'Upay';

export type TransactionStatus = 'pending' | 'success' | 'failed' | 'rejected';

export interface User {
  id: string;
  customerId: string; // e.g. "PT-1002"
  name: string;
  phone: string;
  email: string;
  avatar: string;
  balance: number;
  totalRecharged: number;
  totalCommission: number;
  pin: string;
  status: 'active' | 'blocked';
  createdAt: string;
  role: 'user' | 'admin';
}

export interface Transaction {
  id: string;
  trxId: string;
  userId: string;
  userName: string;
  userPhone: string;
  type: ServiceType;
  operator?: Operator;
  recipientNumber?: string;
  amount: number;
  commission: number;
  netAmount: number;
  paymentMethod?: PaymentMethod;
  paymentType?: 'personal' | 'agent';
  details: string;
  status: TransactionStatus;
  createdAt: string;
  meterNumber?: string;
  billerName?: string;
  adminNote?: string;
}

export interface MobilePackage {
  id: string;
  operator: Operator;
  type: 'minute' | 'internet' | 'combo';
  title: string;
  description: string;
  minutes?: number;
  dataMB?: number; // In MB or GB representation
  validityDays: number;
  validityText: string;
  regularPrice: number;
  offerPrice: number;
  commission: number;
  isPopular?: boolean;
  isActive: boolean;
}

export interface SpecialDriveOffer {
  id: string;
  operator: Operator;
  title: string;
  details: string;
  regularPrice: number;
  offerPrice: number;
  cashback: number; // Commission/Cashback back to user wallet
  division: string; // e.g., 'সকল বিভাগ' (All Division) or 'ঢাকা', 'চট্টগ্রাম', etc.
  validityDays: number;
  validityText: string;
  expiresAt: string;
  isActive: boolean;
}

export interface ElectricityProvider {
  id: string;
  name: string;
  code: string;
  type: 'prepaid' | 'postpaid' | 'both';
  icon: string;
}

export interface AddMoneyRequest {
  id: string;
  userId: string;
  userName: string;
  userPhone: string;
  method: PaymentMethod;
  type: 'personal' | 'agent';
  senderNumber: string;
  amount: number;
  trxId: string;
  status: TransactionStatus;
  createdAt: string;
  reviewedAt?: string;
  adminNote?: string;
}

export interface ChatMessage {
  id: string;
  userId: string;
  sender: 'user' | 'admin' | 'bot';
  senderName: string;
  message: string;
  timestamp: string;
  isRead: boolean;
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  imageUrl?: string;
  type: 'promo' | 'alert' | 'system' | 'commission';
  createdAt: string;
  isRead?: boolean;
  targetUser?: string; // 'all' or userId
}

export interface SupportConfig {
  hotline: string;
  whatsappNumber: string;
  whatsappMessage: string;
  email: string;
  address: string;
  officeHours: string;
  rechargeCommissionRate: number; // e.g. 28 Taka per 1000
  marqueeNotice: string;
  smsAlertsEnabled: boolean;
  bkashPersonal: string;
  bkashAgent: string;
  nagadPersonal: string;
  nagadAgent: string;
  rocketPersonal: string;
  rocketAgent: string;
  upayPersonal: string;
  upayAgent: string;
}
