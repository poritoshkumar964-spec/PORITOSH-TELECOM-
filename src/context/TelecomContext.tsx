import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  User, 
  Transaction, 
  MobilePackage, 
  SpecialDriveOffer, 
  AddMoneyRequest, 
  AppNotification, 
  ChatMessage, 
  SupportConfig,
  Operator,
  PaymentMethod
} from '../types';
import { 
  INITIAL_USERS, 
  INITIAL_PACKAGES, 
  INITIAL_SPECIAL_OFFERS, 
  INITIAL_TRANSACTIONS, 
  INITIAL_ADD_MONEY_REQUESTS, 
  INITIAL_NOTIFICATIONS, 
  INITIAL_CHAT_MESSAGES, 
  INITIAL_SUPPORT_CONFIG 
} from '../data/initialData';

interface ToastInfo {
  id: string;
  text: string;
  type: 'success' | 'error' | 'info';
}

interface TelecomContextType {
  currentUser: User | null;
  users: User[];
  transactions: Transaction[];
  packages: MobilePackage[];
  specialOffers: SpecialDriveOffer[];
  addMoneyRequests: AddMoneyRequest[];
  notifications: AppNotification[];
  chatMessages: ChatMessage[];
  supportConfig: SupportConfig;
  isAdmin: boolean;
  language: 'bn' | 'en';
  theme: 'light' | 'dark';
  toast: ToastInfo | null;
  unreadNotifsCount: number;
  
  // UI state
  setLanguage: (lang: 'bn' | 'en') => void;
  setTheme: (theme: 'light' | 'dark') => void;
  showToast: (text: string, type?: 'success' | 'error' | 'info') => void;
  
  // Auth
  loginUser: (identifier: string, pin: string) => boolean;
  registerUser: (data: { name: string; phone: string; email: string; pin: string; avatar?: string }) => { success: boolean; message: string; user?: User };
  loginAdmin: (username: string, pass: string) => boolean;
  logout: () => void;
  updateUserProfile: (userId: string, updates: Partial<User>) => void;
  
  // User Actions
  performRecharge: (data: {
    operator: Operator;
    number: string;
    amount: number;
    type: 'prepaid' | 'postpaid';
    pin: string;
  }) => { success: boolean; message: string; transaction?: Transaction };

  buyPackage: (data: {
    packageId: string;
    number: string;
    pin: string;
  }) => { success: boolean; message: string; transaction?: Transaction };

  buySpecialOffer: (data: {
    offerId: string;
    number: string;
    pin: string;
  }) => { success: boolean; message: string; transaction?: Transaction };

  payElectricityBill: (data: {
    billerName: string;
    meterNumber: string;
    billMonth: string;
    amount: number;
    contactNumber: string;
    pin: string;
  }) => { success: boolean; message: string; transaction?: Transaction };

  submitAddMoneyRequest: (data: {
    method: PaymentMethod;
    type: 'personal' | 'agent';
    senderNumber: string;
    amount: number;
    trxId: string;
  }) => { success: boolean; message: string };

  submitCashOutRequest: (data: {
    method: PaymentMethod;
    agentNumber: string;
    amount: number;
    pin: string;
  }) => { success: boolean; message: string; transaction?: Transaction };

  sendChatMessage: (message: string) => void;
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsAsRead: () => void;

  // Admin Actions
  adminAddUser: (userData: Omit<User, 'id' | 'customerId' | 'createdAt' | 'totalRecharged' | 'totalCommission'>) => void;
  adminUpdateUser: (userId: string, updates: Partial<User>) => void;
  adminDeleteUser: (userId: string) => void;
  adminToggleUserStatus: (userId: string) => void;
  adminAdjustUserBalance: (userId: string, amount: number, type: 'add' | 'deduct', note: string) => void;
  adminReviewAddMoneyRequest: (requestId: string, status: 'success' | 'rejected', adminNote?: string) => void;
  adminSavePackage: (pkg: MobilePackage) => void;
  adminDeletePackage: (packageId: string) => void;
  adminSaveSpecialOffer: (offer: SpecialDriveOffer) => void;
  adminDeleteSpecialOffer: (offerId: string) => void;
  adminUpdateSupportConfig: (config: Partial<SupportConfig>) => void;
  adminCreateNotification: (notif: Omit<AppNotification, 'id' | 'createdAt'>) => void;
  adminDeleteNotification: (notifId: string) => void;
  adminSendReply: (userId: string, message: string) => void;
  resetAllDataToDefault: () => void;
}

const TelecomContext = createContext<TelecomContextType | undefined>(undefined);

export const TelecomProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load initial from localStorage or defaults
  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('pt_users');
    return saved ? JSON.parse(saved) : INITIAL_USERS;
  });

  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('pt_current_user');
    return saved ? JSON.parse(saved) : INITIAL_USERS[0]; // Default to Poritosh Kumar for immediate demo exploration
  });

  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    const saved = localStorage.getItem('pt_is_admin');
    return saved === 'true';
  });

  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem('pt_transactions');
    return saved ? JSON.parse(saved) : INITIAL_TRANSACTIONS;
  });

  const [packages, setPackages] = useState<MobilePackage[]>(() => {
    const saved = localStorage.getItem('pt_packages');
    return saved ? JSON.parse(saved) : INITIAL_PACKAGES;
  });

  const [specialOffers, setSpecialOffers] = useState<SpecialDriveOffer[]>(() => {
    const saved = localStorage.getItem('pt_special_offers');
    return saved ? JSON.parse(saved) : INITIAL_SPECIAL_OFFERS;
  });

  const [addMoneyRequests, setAddMoneyRequests] = useState<AddMoneyRequest[]>(() => {
    const saved = localStorage.getItem('pt_add_money_requests');
    return saved ? JSON.parse(saved) : INITIAL_ADD_MONEY_REQUESTS;
  });

  const [notifications, setNotifications] = useState<AppNotification[]>(() => {
    const saved = localStorage.getItem('pt_notifications');
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });

  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(() => {
    const saved = localStorage.getItem('pt_chat_messages');
    return saved ? JSON.parse(saved) : INITIAL_CHAT_MESSAGES;
  });

  const [supportConfig, setSupportConfig] = useState<SupportConfig>(() => {
    const saved = localStorage.getItem('pt_support_config');
    return saved ? JSON.parse(saved) : INITIAL_SUPPORT_CONFIG;
  });

  const [language, setLanguageState] = useState<'bn' | 'en'>(() => {
    const saved = localStorage.getItem('pt_lang');
    return saved === 'en' ? 'en' : 'bn';
  });

  const [theme, setThemeState] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('pt_theme');
    return saved === 'dark' ? 'dark' : 'light';
  });

  const [toast, setToast] = useState<ToastInfo | null>(null);

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem('pt_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('pt_current_user', JSON.stringify(currentUser));
      // Keep currentUser in sync with users array
      const freshUser = users.find(u => u.id === currentUser.id);
      if (freshUser && JSON.stringify(freshUser) !== JSON.stringify(currentUser)) {
        setCurrentUser(freshUser);
      }
    } else {
      localStorage.removeItem('pt_current_user');
    }
  }, [currentUser, users]);

  useEffect(() => {
    localStorage.setItem('pt_is_admin', isAdmin.toString());
  }, [isAdmin]);

  useEffect(() => {
    localStorage.setItem('pt_transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('pt_packages', JSON.stringify(packages));
  }, [packages]);

  useEffect(() => {
    localStorage.setItem('pt_special_offers', JSON.stringify(specialOffers));
  }, [specialOffers]);

  useEffect(() => {
    localStorage.setItem('pt_add_money_requests', JSON.stringify(addMoneyRequests));
  }, [addMoneyRequests]);

  useEffect(() => {
    localStorage.setItem('pt_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('pt_chat_messages', JSON.stringify(chatMessages));
  }, [chatMessages]);

  useEffect(() => {
    localStorage.setItem('pt_support_config', JSON.stringify(supportConfig));
  }, [supportConfig]);

  useEffect(() => {
    localStorage.setItem('pt_lang', language);
  }, [language]);

  useEffect(() => {
    localStorage.setItem('pt_theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const setLanguage = (lang: 'bn' | 'en') => {
    setLanguageState(lang);
  };

  const setTheme = (t: 'light' | 'dark') => {
    setThemeState(t);
  };

  const showToast = (text: string, type: 'success' | 'error' | 'info' = 'success') => {
    const id = Date.now().toString();
    setToast({ id, text, type });
    setTimeout(() => {
      setToast((prev) => (prev?.id === id ? null : prev));
    }, 3000);
  };

  // Auth operations
  const loginUser = (identifier: string, pin: string): boolean => {
    const cleanId = identifier.trim().toLowerCase();
    const user = users.find(
      u => (u.phone === cleanId || u.customerId.toLowerCase() === cleanId || u.email.toLowerCase() === cleanId)
    );

    if (!user) {
      showToast('ব্যবহারকারী পাওয়া যায়নি। মোবাইল নাম্বার বা কাস্টমার আইডি সঠিক লিখুন।', 'error');
      return false;
    }

    if (user.status === 'blocked') {
      showToast('আপনার অ্যাকাউন্ট সাময়িকভাবে স্থগিত (Blocked) রয়েছে। হেল্পলাইনে যোগাযোগ করুন।', 'error');
      return false;
    }

    if (user.pin !== pin) {
      showToast('ভুল পিন (PIN) প্রদান করেছেন। পুনরায় চেষ্টা করুন।', 'error');
      return false;
    }

    setCurrentUser(user);
    setIsAdmin(false);
    showToast(`স্বাগতম ${user.name}! লগইন সফল হয়েছে।`, 'success');
    return true;
  };

  const registerUser = (data: { name: string; phone: string; email: string; pin: string; avatar?: string }) => {
    const existing = users.find(u => u.phone === data.phone.trim());
    if (existing) {
      return { success: false, message: 'এই ফোন নাম্বার দিয়ে ইতিমধ্যে অ্যাকাউন্ট রয়েছে।' };
    }

    const newCustomerId = `PT-${Math.floor(1000 + Math.random() * 9000)}`;
    const newUser: User = {
      id: `usr-${Date.now()}`,
      customerId: newCustomerId,
      name: data.name.trim(),
      phone: data.phone.trim(),
      email: data.email.trim() || `${data.phone.trim()}@poritoshtelecom.com`,
      avatar: data.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      balance: 100, // Joining bonus
      totalRecharged: 0,
      totalCommission: 0,
      pin: data.pin.trim() || '1234',
      status: 'active',
      createdAt: new Date().toISOString(),
      role: 'user'
    };

    setUsers(prev => [newUser, ...prev]);
    setCurrentUser(newUser);
    setIsAdmin(false);

    // Add bonus transaction
    const bonusTx: Transaction = {
      id: `tx-${Date.now()}`,
      trxId: `PTX${Math.floor(10000000 + Math.random() * 90000000)}`,
      userId: newUser.id,
      userName: newUser.name,
      userPhone: newUser.phone,
      type: 'add_money',
      amount: 100,
      commission: 0,
      netAmount: 100,
      details: 'রেজিস্ট্রেশন ওয়েলকাম বোনাস উপহার',
      status: 'success',
      createdAt: new Date().toISOString()
    };
    setTransactions(prev => [bonusTx, ...prev]);

    showToast(`রেজিস্ট্রেশন সফল! আপনার কাস্টমার আইডি: ${newCustomerId} (৳১০০ বোনাস যুক্ত হয়েছে)`, 'success');
    return { success: true, message: 'সফল', user: newUser };
  };

  const loginAdmin = (username: string, pass: string): boolean => {
    const u = username.trim();
    const p = pass.trim();

    if ((u === 'PORITOSH' || u.toLowerCase() === 'admin') && (p === 'PORITOSH@247' || p === 'admin123')) {
      setIsAdmin(true);
      showToast('অ্যাডমিন প্যানেলে সফলভাবে লগইন করেছেন!', 'success');
      return true;
    }
    showToast('অ্যাডমিন ইউজারনেম অথবা পাসওয়ার্ড সঠিক নয়!', 'error');
    return false;
  };

  const logout = () => {
    setCurrentUser(null);
    setIsAdmin(false);
    showToast('সফলভাবে লগআউট হয়েছে।', 'info');
  };

  const updateUserProfile = (userId: string, updates: Partial<User>) => {
    setUsers(prev => prev.map(u => {
      if (u.id === userId) {
        const updated = { ...u, ...updates };
        if (currentUser?.id === userId) {
          setCurrentUser(updated);
        }
        return updated;
      }
      return u;
    }));
    showToast('প্রোফাইল সফলভাবে আপডেট করা হয়েছে।', 'success');
  };

  // User Actions
  const performRecharge = (data: {
    operator: Operator;
    number: string;
    amount: number;
    type: 'prepaid' | 'postpaid';
    pin: string;
  }) => {
    if (!currentUser) return { success: false, message: 'অনুগ্রহ করে প্রথমে লগইন করুন।' };
    if (currentUser.status === 'blocked') return { success: false, message: 'আপনার একাউন্ট স্থগিত করা হয়েছে।' };
    if (currentUser.pin !== data.pin) return { success: false, message: 'ভুল পিন নম্বর!' };

    // Calculate commission (e.g. 2.8% or supportConfig rate)
    const commission = Number(((data.amount * supportConfig.rechargeCommissionRate) / 1000).toFixed(2));
    const finalDebit = data.amount - commission; // Discounted/commission direct cash benefit or full debit + commission cash

    if (currentUser.balance < data.amount) {
      return { 
        success: false, 
        message: `পর্যাপ্ত ব্যালেন্স নেই! প্রয়োজন ৳${data.amount}, আপনার ব্যালেন্স ৳${currentUser.balance}` 
      };
    }

    const trxId = `PTX${Math.floor(10000000 + Math.random() * 90000000)}`;
    const newTx: Transaction = {
      id: `tx-${Date.now()}`,
      trxId,
      userId: currentUser.id,
      userName: currentUser.name,
      userPhone: currentUser.phone,
      type: 'recharge',
      operator: data.operator,
      recipientNumber: data.number,
      amount: data.amount,
      commission: commission,
      netAmount: finalDebit,
      details: `${data.operator} ${data.type === 'prepaid' ? 'প্রিপেইড' : 'পোস্টপেইড'} মোবাইল রিচার্জ (কমিশন ৳${commission})`,
      status: 'success',
      createdAt: new Date().toISOString()
    };

    // Update user balance: deduct amount, add commission to stats & balance
    const updatedBalance = Number((currentUser.balance - data.amount + commission).toFixed(2));
    const updatedTotalRecharged = currentUser.totalRecharged + data.amount;
    const updatedTotalCommission = Number((currentUser.totalCommission + commission).toFixed(2));

    updateUserProfile(currentUser.id, {
      balance: updatedBalance,
      totalRecharged: updatedTotalRecharged,
      totalCommission: updatedTotalCommission
    });

    setTransactions(prev => [newTx, ...prev]);
    showToast(`৳${data.amount} ${data.operator} রিচার্জ সফল! (কমিশন ৳${commission} ওয়ালেটে যুক্ত)`, 'success');
    return { success: true, message: 'রিচার্জ সফল হয়েছে', transaction: newTx };
  };

  const buyPackage = (data: {
    packageId: string;
    number: string;
    pin: string;
  }) => {
    if (!currentUser) return { success: false, message: 'অনুগ্রহ করে প্রথমে লগইন করুন।' };
    if (currentUser.pin !== data.pin) return { success: false, message: 'ভুল পিন নম্বর!' };

    const pkg = packages.find(p => p.id === data.packageId);
    if (!pkg) return { success: false, message: 'প্যাকেজটি পাওয়া যায়নি।' };

    const price = pkg.offerPrice || pkg.regularPrice;
    const commission = pkg.commission || 0;

    if (currentUser.balance < price) {
      return { success: false, message: `পর্যাপ্ত ব্যালেন্স নেই! প্যাকেজ মূল্য ৳${price}, বর্তমান ব্যালেন্স ৳${currentUser.balance}` };
    }

    const trxId = `PTX${Math.floor(10000000 + Math.random() * 90000000)}`;
    const newTx: Transaction = {
      id: `tx-${Date.now()}`,
      trxId,
      userId: currentUser.id,
      userName: currentUser.name,
      userPhone: currentUser.phone,
      type: pkg.type === 'minute' ? 'minute' : 'internet',
      operator: pkg.operator,
      recipientNumber: data.number,
      amount: price,
      commission: commission,
      netAmount: price - commission,
      details: `${pkg.operator} ${pkg.title} (${pkg.validityText}) - ক্যাশব্যাক ৳${commission}`,
      status: 'success',
      createdAt: new Date().toISOString()
    };

    const updatedBalance = Number((currentUser.balance - price + commission).toFixed(2));
    const updatedTotalRecharged = currentUser.totalRecharged + price;
    const updatedTotalCommission = Number((currentUser.totalCommission + commission).toFixed(2));

    updateUserProfile(currentUser.id, {
      balance: updatedBalance,
      totalRecharged: updatedTotalRecharged,
      totalCommission: updatedTotalCommission
    });

    setTransactions(prev => [newTx, ...prev]);
    showToast(`${pkg.title} ক্রয় সফল! ৳${commission} ক্যাশব্যাক যোগ হয়েছে`, 'success');
    return { success: true, message: 'প্যাকেজ ক্রয় সম্পন্ন হয়েছে', transaction: newTx };
  };

  const buySpecialOffer = (data: {
    offerId: string;
    number: string;
    pin: string;
  }) => {
    if (!currentUser) return { success: false, message: 'অনুগ্রহ করে প্রথমে লগইন করুন।' };
    if (currentUser.pin !== data.pin) return { success: false, message: 'ভুল পিন নম্বর!' };

    const offer = specialOffers.find(o => o.id === data.offerId);
    if (!offer) return { success: false, message: 'অফারটি পাওয়া যায়নি।' };

    const price = offer.offerPrice;
    const cashback = offer.cashback;

    if (currentUser.balance < price) {
      return { success: false, message: `পর্যাপ্ত ব্যালেন্স নেই! অফার মূল্য ৳${price}, ব্যালেন্স ৳${currentUser.balance}` };
    }

    const trxId = `PTX${Math.floor(10000000 + Math.random() * 90000000)}`;
    const newTx: Transaction = {
      id: `tx-${Date.now()}`,
      trxId,
      userId: currentUser.id,
      userName: currentUser.name,
      userPhone: currentUser.phone,
      type: 'special_offer',
      operator: offer.operator,
      recipientNumber: data.number,
      amount: price,
      commission: cashback,
      netAmount: price - cashback,
      details: `স্পেশাল ড্রাইভ: ${offer.title} (${offer.division}) - ক্যাশব্যাক ৳${cashback}`,
      status: 'success',
      createdAt: new Date().toISOString()
    };

    const updatedBalance = Number((currentUser.balance - price + cashback).toFixed(2));
    const updatedTotalRecharged = currentUser.totalRecharged + price;
    const updatedTotalCommission = Number((currentUser.totalCommission + cashback).toFixed(2));

    updateUserProfile(currentUser.id, {
      balance: updatedBalance,
      totalRecharged: updatedTotalRecharged,
      totalCommission: updatedTotalCommission
    });

    setTransactions(prev => [newTx, ...prev]);
    showToast(`ড্রাইভ অফার হিট সফল! ৳${cashback} ক্যাশব্যাক যুক্ত হয়েছে`, 'success');
    return { success: true, message: 'ড্রাইভ অফার কার্যকর হয়েছে', transaction: newTx };
  };

  const payElectricityBill = (data: {
    billerName: string;
    meterNumber: string;
    billMonth: string;
    amount: number;
    contactNumber: string;
    pin: string;
  }) => {
    if (!currentUser) return { success: false, message: 'অনুগ্রহ করে প্রথমে লগইন করুন।' };
    if (currentUser.pin !== data.pin) return { success: false, message: 'ভুল পিন নম্বর!' };

    const fee = 5; // Flat nominal convenience fee
    const commission = 10; // Commission earned for paying utility bills
    const totalDeduction = data.amount + fee - commission;

    if (currentUser.balance < data.amount + fee) {
      return { success: false, message: `পর্যাপ্ত ব্যালেন্স নেই! বিল + ফি ৳${data.amount + fee}, ব্যালেন্স ৳${currentUser.balance}` };
    }

    const trxId = `PTX${Math.floor(10000000 + Math.random() * 90000000)}`;
    const newTx: Transaction = {
      id: `tx-${Date.now()}`,
      trxId,
      userId: currentUser.id,
      userName: currentUser.name,
      userPhone: currentUser.phone,
      type: 'electricity',
      recipientNumber: data.contactNumber,
      meterNumber: data.meterNumber,
      billerName: data.billerName,
      amount: data.amount,
      commission: commission,
      netAmount: totalDeduction,
      details: `${data.billerName} বিদ্যুৎ বিল পরিশোধ (মিটার: ${data.meterNumber}, মাস: ${data.billMonth})`,
      status: 'success',
      createdAt: new Date().toISOString()
    };

    const updatedBalance = Number((currentUser.balance - (data.amount + fee) + commission).toFixed(2));
    const updatedTotalCommission = Number((currentUser.totalCommission + commission).toFixed(2));

    updateUserProfile(currentUser.id, {
      balance: updatedBalance,
      totalCommission: updatedTotalCommission
    });

    setTransactions(prev => [newTx, ...prev]);
    showToast(`বিদ্যুৎ বিল ৳${data.amount} পরিশোধ সম্পন্ন! (কমিশন ৳${commission})`, 'success');
    return { success: true, message: 'বিদ্যুৎ বিল পরিশোধ সফল হয়েছে', transaction: newTx };
  };

  const submitAddMoneyRequest = (data: {
    method: PaymentMethod;
    type: 'personal' | 'agent';
    senderNumber: string;
    amount: number;
    trxId: string;
  }) => {
    if (!currentUser) return { success: false, message: 'অনুগ্রহ করে প্রথমে লগইন করুন।' };
    if (!data.trxId || !data.amount || !data.senderNumber) {
      return { success: false, message: 'সকল প্রয়োজনীয় তথ্য পূরণ করুন।' };
    }

    const newReq: AddMoneyRequest = {
      id: `am-${Date.now()}`,
      userId: currentUser.id,
      userName: currentUser.name,
      userPhone: currentUser.phone,
      method: data.method,
      type: data.type,
      senderNumber: data.senderNumber,
      amount: data.amount,
      trxId: data.trxId.toUpperCase(),
      status: 'pending',
      createdAt: new Date().toISOString()
    };

    setAddMoneyRequests(prev => [newReq, ...prev]);

    // Create a pending transaction record
    const newTx: Transaction = {
      id: `tx-${Date.now()}`,
      trxId: data.trxId.toUpperCase(),
      userId: currentUser.id,
      userName: currentUser.name,
      userPhone: currentUser.phone,
      type: 'add_money',
      paymentMethod: data.method,
      paymentType: data.type,
      amount: data.amount,
      commission: 0,
      netAmount: data.amount,
      details: `${data.method} (${data.type === 'personal' ? 'পার্সোনাল' : 'এজেন্ট'}) থেকে ৳${data.amount} অ্যাড মানি অনুরোধ (TrxID: ${data.trxId.toUpperCase()})`,
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    setTransactions(prev => [newTx, ...prev]);

    showToast(`৳${data.amount} অ্যাড মানি রিকোয়েস্ট জমা হয়েছে। কিছুক্ষণের মধ্যেই ব্যালেন্স যুক্ত হবে।`, 'success');
    return { success: true, message: 'অনুরোধ জমা হয়েছে' };
  };

  const submitCashOutRequest = (data: {
    method: PaymentMethod;
    agentNumber: string;
    amount: number;
    pin: string;
  }) => {
    if (!currentUser) return { success: false, message: 'অনুগ্রহ করে প্রথমে লগইন করুন।' };
    if (currentUser.pin !== data.pin) return { success: false, message: 'ভুল পিন নম্বর!' };

    const chargeRate = 0.015; // 1.5% cash out fee
    const fee = Number((data.amount * chargeRate).toFixed(2));
    const totalRequired = data.amount + fee;

    if (currentUser.balance < totalRequired) {
      return { success: false, message: `পর্যাপ্ত ব্যালেন্স নেই! ক্যাশ আউট ৳${data.amount} + ফি ৳${fee} = ৳${totalRequired}` };
    }

    const trxId = `PTX${Math.floor(10000000 + Math.random() * 90000000)}`;
    const newTx: Transaction = {
      id: `tx-${Date.now()}`,
      trxId,
      userId: currentUser.id,
      userName: currentUser.name,
      userPhone: currentUser.phone,
      type: 'cash_out',
      paymentMethod: data.method,
      recipientNumber: data.agentNumber,
      amount: data.amount,
      commission: 0,
      netAmount: totalRequired,
      details: `${data.method} এজেন্ট নাম্বারে (${data.agentNumber}) ক্যাশ আউট (ফি: ৳${fee})`,
      status: 'success',
      createdAt: new Date().toISOString()
    };

    const updatedBalance = Number((currentUser.balance - totalRequired).toFixed(2));
    updateUserProfile(currentUser.id, { balance: updatedBalance });
    setTransactions(prev => [newTx, ...prev]);

    showToast(`৳${data.amount} ক্যাশ আউট সম্পন্ন হয়েছে।`, 'success');
    return { success: true, message: 'ক্যাশ আউট সম্পন্ন', transaction: newTx };
  };

  const sendChatMessage = (message: string) => {
    if (!message.trim()) return;
    const userId = currentUser ? currentUser.id : 'guest';
    const userName = currentUser ? currentUser.name : 'অতিথি গ্রাহক';

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      userId,
      sender: 'user',
      senderName: userName,
      message: message.trim(),
      timestamp: new Date().toISOString(),
      isRead: false
    };

    setChatMessages(prev => [...prev, userMsg]);

    // Simulated Smart Support Agent Bot auto-reply after 1.2s
    setTimeout(() => {
      let botReply = 'ধন্যবাদ আপনার মেসেজের জন্য। আমাদের একজন সাপোর্ট এক্সিকিউটিভ দ্রুত রেসপন্স করবেন। জরুরি সেবায় কল করুন: ' + supportConfig.hotline;
      const lower = message.toLowerCase();
      if (lower.includes('ড্রাইভ') || lower.includes('অফার') || lower.includes('offer')) {
        botReply = '🔥 আজকের সকল স্পেশাল ড্রাইভ অফার "স্পেশাল অফার" ট্যাবে পেয়ে যাবেন। যেকোনো অফার হিট করলে সরাসরি ৳১২০ পর্যন্ত ক্যাশব্যাক দেওয়া হচ্ছে!';
      } else if (lower.includes('টাকা') || lower.includes('অ্যাড') || lower.includes('add') || lower.includes('bkash')) {
        botReply = '💳 ওয়ালেটে টাকা যোগ করতে Add Money অপশনে গিয়ে বিকাশ, নগদ বা রকেট নম্বরে সেন্ড মানি করে TrxID সাবমিট করুন। ১-৩ মিনিটে ব্যালেন্স যুক্ত হবে।';
      } else if (lower.includes('কমিশন') || lower.includes('commission')) {
        botReply = `💰 পরিতোষ টেলিকমে প্রতি ১০০০ টাকা মোবাইল রিচার্জে পাচ্ছেন ৳${supportConfig.rechargeCommissionRate} অটো কমিশন!`;
      }

      const botMsg: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        userId,
        sender: 'bot',
        senderName: 'সাপোর্ট সহকারী',
        message: botReply,
        timestamp: new Date().toISOString(),
        isRead: false
      };
      setChatMessages(prev => [...prev, botMsg]);
    }, 1200);
  };

  const markNotificationAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
  };

  const markAllNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  // Admin Actions
  const adminAddUser = (userData: Omit<User, 'id' | 'customerId' | 'createdAt' | 'totalRecharged' | 'totalCommission'>) => {
    const newId = `usr-${Date.now()}`;
    const newCustomerId = `PT-${Math.floor(1000 + Math.random() * 9000)}`;
    const newUser: User = {
      ...userData,
      id: newId,
      customerId: newCustomerId,
      totalRecharged: 0,
      totalCommission: 0,
      createdAt: new Date().toISOString()
    };
    setUsers(prev => [newUser, ...prev]);
    showToast(`নতুন ব্যবহারকারী ${userData.name} (ID: ${newCustomerId}) যুক্ত করা হয়েছে।`, 'success');
  };

  const adminUpdateUser = (userId: string, updates: Partial<User>) => {
    setUsers(prev => prev.map(u => u.id === userId ? { ...u, ...updates } : u));
    if (currentUser?.id === userId) {
      setCurrentUser(prev => prev ? { ...prev, ...updates } : null);
    }
    showToast('ব্যবহারকারীর তথ্য সফলভাবে পরিবর্তন হয়েছে।', 'success');
  };

  const adminDeleteUser = (userId: string) => {
    setUsers(prev => prev.filter(u => u.id !== userId));
    if (currentUser?.id === userId) {
      setCurrentUser(null);
    }
    showToast('ব্যবহারকারী মুছে ফেলা হয়েছে।', 'info');
  };

  const adminToggleUserStatus = (userId: string) => {
    setUsers(prev => prev.map(u => {
      if (u.id === userId) {
        const nextStatus = u.status === 'active' ? 'blocked' : 'active';
        return { ...u, status: nextStatus };
      }
      return u;
    }));
    showToast('ব্যবহারকারীর স্ট্যাটাস আপডেট হয়েছে।', 'success');
  };

  const adminAdjustUserBalance = (userId: string, amount: number, type: 'add' | 'deduct', note: string) => {
    const targetUser = users.find(u => u.id === userId);
    if (!targetUser) return;

    const adjustment = type === 'add' ? amount : -amount;
    const newBalance = Math.max(0, Number((targetUser.balance + adjustment).toFixed(2)));

    updateUserProfile(userId, { balance: newBalance });

    const newTx: Transaction = {
      id: `tx-${Date.now()}`,
      trxId: `ADM${Math.floor(10000000 + Math.random() * 90000000)}`,
      userId: targetUser.id,
      userName: targetUser.name,
      userPhone: targetUser.phone,
      type: 'add_money',
      amount: amount,
      commission: 0,
      netAmount: amount,
      details: `এডমিন কর্তৃক ব্যালেন্স ${type === 'add' ? 'টপ-আপ' : 'কর্তন'} (${note || 'ম্যানুয়াল ব্যালেন্স অ্যাডজাস্টমেন্ট'})`,
      status: 'success',
      createdAt: new Date().toISOString()
    };
    setTransactions(prev => [newTx, ...prev]);

    showToast(`${targetUser.name}-এর ব্যালেন্স ৳${amount} ${type === 'add' ? 'যোগ' : 'কর্তন'} করা হয়েছে।`, 'success');
  };

  const adminReviewAddMoneyRequest = (requestId: string, status: 'success' | 'rejected', adminNote?: string) => {
    const req = addMoneyRequests.find(r => r.id === requestId);
    if (!req) return;

    setAddMoneyRequests(prev => prev.map(r => r.id === requestId ? { ...r, status, adminNote, reviewedAt: new Date().toISOString() } : r));

    // Also update transaction status
    setTransactions(prev => prev.map(t => {
      if (t.trxId === req.trxId) {
        return { ...t, status, adminNote };
      }
      return t;
    }));

    if (status === 'success') {
      const targetUser = users.find(u => u.id === req.userId);
      if (targetUser) {
        const newBal = Number((targetUser.balance + req.amount).toFixed(2));
        updateUserProfile(targetUser.id, { balance: newBal });
      }
      showToast(`৳${req.amount} অ্যাড মানি অনুমোদন সফল! গ্রাহকের একাউন্টে ব্যালেন্স যুক্ত হয়েছে।`, 'success');
    } else {
      showToast(`অ্যাড মানি রিকোয়েস্ট বাতিল করা হয়েছে।`, 'info');
    }
  };

  const adminSavePackage = (pkg: MobilePackage) => {
    setPackages(prev => {
      const exists = prev.some(p => p.id === pkg.id);
      if (exists) {
        return prev.map(p => p.id === pkg.id ? pkg : p);
      }
      return [pkg, ...prev];
    });
    showToast('প্যাকেজ সংরক্ষণ সফল হয়েছে।', 'success');
  };

  const adminDeletePackage = (packageId: string) => {
    setPackages(prev => prev.filter(p => p.id !== packageId));
    showToast('প্যাকেজ মুছে ফেলা হয়েছে।', 'info');
  };

  const adminSaveSpecialOffer = (offer: SpecialDriveOffer) => {
    setSpecialOffers(prev => {
      const exists = prev.some(o => o.id === offer.id);
      if (exists) {
        return prev.map(o => o.id === offer.id ? offer : o);
      }
      return [offer, ...prev];
    });
    showToast('স্পেশাল ড্রাইভ অফার সংরক্ষিত হয়েছে।', 'success');
  };

  const adminDeleteSpecialOffer = (offerId: string) => {
    setSpecialOffers(prev => prev.filter(o => o.id !== offerId));
    showToast('ড্রাইভ অফার মুছে ফেলা হয়েছে।', 'info');
  };

  const adminUpdateSupportConfig = (configUpdates: Partial<SupportConfig>) => {
    setSupportConfig(prev => ({ ...prev, ...configUpdates }));
    showToast('সাপোর্ট ও সিস্টেম সেটিংস আপডেট সফল হয়েছে।', 'success');
  };

  const adminCreateNotification = (notifData: Omit<AppNotification, 'id' | 'createdAt'>) => {
    const newNotif: AppNotification = {
      ...notifData,
      id: `notif-${Date.now()}`,
      createdAt: new Date().toISOString(),
      isRead: false
    };
    setNotifications(prev => [newNotif, ...prev]);
    showToast('নোটিফিকেশন ও নোটিশ সফলভাবে পাবলিশ হয়েছে!', 'success');
  };

  const adminDeleteNotification = (notifId: string) => {
    setNotifications(prev => prev.filter(n => n.id !== notifId));
    showToast('নোটিফিকেশন মুছে ফেলা হয়েছে।', 'info');
  };

  const adminSendReply = (userId: string, message: string) => {
    if (!message.trim()) return;
    const adminMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      userId,
      sender: 'admin',
      senderName: 'পরিতোষ (এডমিন)',
      message: message.trim(),
      timestamp: new Date().toISOString(),
      isRead: true
    };
    setChatMessages(prev => [...prev, adminMsg]);
    showToast('মেসেজ পাঠানো হয়েছে।', 'success');
  };

  const resetAllDataToDefault = () => {
    localStorage.clear();
    setUsers(INITIAL_USERS);
    setCurrentUser(INITIAL_USERS[0]);
    setIsAdmin(false);
    setPackages(INITIAL_PACKAGES);
    setSpecialOffers(INITIAL_SPECIAL_OFFERS);
    setTransactions(INITIAL_TRANSACTIONS);
    setAddMoneyRequests(INITIAL_ADD_MONEY_REQUESTS);
    setNotifications(INITIAL_NOTIFICATIONS);
    setChatMessages(INITIAL_CHAT_MESSAGES);
    setSupportConfig(INITIAL_SUPPORT_CONFIG);
    showToast('সকল ডেমো ডাটা রিসেট করা হয়েছে।', 'info');
  };

  const unreadNotifsCount = notifications.filter(n => !n.isRead).length;

  return (
    <TelecomContext.Provider
      value={{
        currentUser,
        users,
        transactions,
        packages,
        specialOffers,
        addMoneyRequests,
        notifications,
        chatMessages,
        supportConfig,
        isAdmin,
        language,
        theme,
        toast,
        unreadNotifsCount,
        setLanguage,
        setTheme,
        showToast,
        loginUser,
        registerUser,
        loginAdmin,
        logout,
        updateUserProfile,
        performRecharge,
        buyPackage,
        buySpecialOffer,
        payElectricityBill,
        submitAddMoneyRequest,
        submitCashOutRequest,
        sendChatMessage,
        markNotificationAsRead,
        markAllNotificationsAsRead,
        adminAddUser,
        adminUpdateUser,
        adminDeleteUser,
        adminToggleUserStatus,
        adminAdjustUserBalance,
        adminReviewAddMoneyRequest,
        adminSavePackage,
        adminDeletePackage,
        adminSaveSpecialOffer,
        adminDeleteSpecialOffer,
        adminUpdateSupportConfig,
        adminCreateNotification,
        adminDeleteNotification,
        adminSendReply,
        resetAllDataToDefault
      }}
    >
      {children}
    </TelecomContext.Provider>
  );
};

export const useTelecom = () => {
  const context = useContext(TelecomContext);
  if (!context) {
    throw new Error('useTelecom must be used within a TelecomProvider');
  }
  return context;
};
