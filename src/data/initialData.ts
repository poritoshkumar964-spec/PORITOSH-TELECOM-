import { 
  User, 
  MobilePackage, 
  SpecialDriveOffer, 
  ElectricityProvider, 
  SupportConfig, 
  AppNotification, 
  Transaction,
  AddMoneyRequest,
  ChatMessage
} from '../types';

export const INITIAL_SUPPORT_CONFIG: SupportConfig = {
  hotline: '01712-345678',
  whatsappNumber: '8801712345678',
  whatsappMessage: 'হ্যালো পরিতোষ টেলিকম, আমার একটি সার্ভিস সাপোর্ট প্রয়োজন।',
  email: 'support@poritoshtelecom.com',
  address: 'স্টেশন রোড, সদর বাজার, ঢাকা - ১২০০, বাংলাদেশ',
  officeHours: 'সকাল ৮:০০ টা - রাত ১১:০০ টা (প্রতিদিন)',
  rechargeCommissionRate: 28, // ৳28 per ৳1000
  marqueeNotice: '🔥 স্পেশাল ড্রাইভ অফার চলছে! যেকোনো রিচার্জে পাচ্ছেন সর্বোচ্চ ৳১৫০ পর্যন্ত ক্যাশব্যাক ও অটো কমিশন। অ্যাড মানি সার্ভিস ২৪ ঘণ্টা সচল। 🚀',
  smsAlertsEnabled: true,
  bkashPersonal: '01712345678',
  bkashAgent: '01798765432',
  nagadPersonal: '01812345678',
  nagadAgent: '01898765432',
  rocketPersonal: '019123456789',
  rocketAgent: '019987654321',
  upayPersonal: '01512345678',
  upayAgent: '01598765432'
};

export const INITIAL_USERS: User[] = [
  {
    id: 'usr-1',
    customerId: 'PT-7701',
    name: 'পরিতোষ কুমার (Poritosh)',
    phone: '01712345678',
    email: 'poritosh@telecom.com',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    balance: 5450,
    totalRecharged: 18200,
    totalCommission: 512,
    pin: '1234',
    status: 'active',
    createdAt: '2025-01-10T10:00:00Z',
    role: 'user'
  },
  {
    id: 'usr-2',
    customerId: 'PT-8802',
    name: 'রহিম ইসলাম (Rahim)',
    phone: '01899112233',
    email: 'rahim@gmail.com',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    balance: 1250,
    totalRecharged: 4500,
    totalCommission: 126,
    pin: '1234',
    status: 'active',
    createdAt: '2025-02-01T12:30:00Z',
    role: 'user'
  },
  {
    id: 'usr-3',
    customerId: 'PT-9903',
    name: 'সুমাইয়া আকতার (Sumaiya)',
    phone: '01977665544',
    email: 'sumaiya@gmail.com',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    balance: 890,
    totalRecharged: 6200,
    totalCommission: 174,
    pin: '1234',
    status: 'active',
    createdAt: '2025-02-15T09:15:00Z',
    role: 'user'
  }
];

export const INITIAL_PACKAGES: MobilePackage[] = [
  // Minutes
  {
    id: 'pkg-m1',
    operator: 'GP',
    type: 'minute',
    title: '৫০ মিনিট লোকাল টকটাইম',
    description: 'যেকোনো লোকাল নাম্বারে কথা বলুন নির্দ্বিধায়',
    minutes: 50,
    validityDays: 5,
    validityText: '৫ দিন',
    regularPrice: 38,
    offerPrice: 34,
    commission: 2.5,
    isActive: true
  },
  {
    id: 'pkg-m2',
    operator: 'GP',
    type: 'minute',
    title: '১৬০ মিনিট + ৫১২ এমবি',
    description: 'GP & অন্যান্য লোকাল অপারেটরে ব্যবহারযোগ্য',
    minutes: 160,
    dataMB: 512,
    validityDays: 10,
    validityText: '১০ দিন',
    regularPrice: 114,
    offerPrice: 108,
    commission: 6,
    isPopular: true,
    isActive: true
  },
  {
    id: 'pkg-m3',
    operator: 'GP',
    type: 'minute',
    title: '৪৫০ মিনিট মেগা প্যাক',
    description: '৩০ দিনের নিশ্চিন্ত টকটাইম প্যাক',
    minutes: 450,
    validityDays: 30,
    validityText: '৩০ দিন',
    regularPrice: 307,
    offerPrice: 289,
    commission: 15,
    isPopular: true,
    isActive: true
  },
  {
    id: 'pkg-m4',
    operator: 'Robi',
    type: 'minute',
    title: '১১০ মিনিট রবি টকটাইম',
    description: 'যেকোনো দেশীয় নাম্বারে ব্যবহারযোগ্য',
    minutes: 110,
    validityDays: 7,
    validityText: '৭ দিন',
    regularPrice: 77,
    offerPrice: 72,
    commission: 4,
    isActive: true
  },
  {
    id: 'pkg-m5',
    operator: 'Robi',
    type: 'minute',
    title: '৫০০ মিনিট সুপার রবি প্যাক',
    description: 'মাসিক সেরা টকটাইম বান্ডেল',
    minutes: 500,
    validityDays: 30,
    validityText: '৩০ দিন',
    regularPrice: 337,
    offerPrice: 315,
    commission: 18,
    isPopular: true,
    isActive: true
  },
  {
    id: 'pkg-m6',
    operator: 'Banglalink',
    type: 'minute',
    title: '১৮০ মিনিট বাংলালিংক',
    description: 'যেকোনো অপারেটরে নিরবচ্ছিন্ন কথা বলুন',
    minutes: 180,
    validityDays: 15,
    validityText: '১৫ দিন',
    regularPrice: 127,
    offerPrice: 119,
    commission: 7,
    isActive: true
  },
  {
    id: 'pkg-m7',
    operator: 'Banglalink',
    type: 'minute',
    title: '৬০০ মিনিট পাওয়ার টকটাইম',
    description: '৩০ দিন মেয়াদী সেরা মিনিট প্যাক',
    minutes: 600,
    validityDays: 30,
    validityText: '৩০ দিন',
    regularPrice: 387,
    offerPrice: 360,
    commission: 22,
    isPopular: true,
    isActive: true
  },
  {
    id: 'pkg-m8',
    operator: 'Teletalk',
    type: 'minute',
    title: '৩৫০ মিনিট টেলিটক স্বদেশ',
    description: 'সরকারি নেটওয়ার্কে সাশ্রয়ী মিনিট প্যাক',
    minutes: 350,
    validityDays: 30,
    validityText: '৩০ দিন',
    regularPrice: 198,
    offerPrice: 185,
    commission: 12,
    isActive: true
  },

  // Internet
  {
    id: 'pkg-i1',
    operator: 'GP',
    type: 'internet',
    title: '১.৫ জিবি রেগুলার ইন্টারনেট',
    description: 'হাই স্পিড 4G ইন্টারনেট প্যাক',
    dataMB: 1536,
    validityDays: 3,
    validityText: '৩ দিন',
    regularPrice: 48,
    offerPrice: 44,
    commission: 3,
    isActive: true
  },
  {
    id: 'pkg-i2',
    operator: 'GP',
    type: 'internet',
    title: '১০ জিবি + ২০০ মিনিট ধামাকা',
    description: 'সাত দিনের ফুল স্পিড ডাটা ও টকটাইম কম্বো',
    minutes: 200,
    dataMB: 10240,
    validityDays: 7,
    validityText: '৭ দিন',
    regularPrice: 239,
    offerPrice: 219,
    commission: 14,
    isPopular: true,
    isActive: true
  },
  {
    id: 'pkg-i3',
    operator: 'GP',
    type: 'internet',
    title: '৩০ জিবি মেগা ইন্টারনেট',
    description: 'সারা মাসের আনলিমিটেড ব্রাউজিং ও স্ট্রিমিং',
    dataMB: 30720,
    validityDays: 30,
    validityText: '৩০ দিন',
    regularPrice: 499,
    offerPrice: 469,
    commission: 25,
    isPopular: true,
    isActive: true
  },
  {
    id: 'pkg-i4',
    operator: 'Robi',
    type: 'internet',
    title: '৫ জিবি রবি সুপারফাস্ট 4.5G',
    description: 'সপ্তাহব্যাপী দ্রুতগতির ইন্টারনেট',
    dataMB: 5120,
    validityDays: 7,
    validityText: '৭ দিন',
    regularPrice: 118,
    offerPrice: 109,
    commission: 6,
    isActive: true
  },
  {
    id: 'pkg-i5',
    operator: 'Robi',
    type: 'internet',
    title: '৪০ জিবি + ৮০০ মিনিট বিগ অফার',
    description: 'মাসিক অল-ইন-ওয়ান মেগা ডাটা বান্ডেল',
    minutes: 800,
    dataMB: 40960,
    validityDays: 30,
    validityText: '৩০ দিন',
    regularPrice: 699,
    offerPrice: 649,
    commission: 40,
    isPopular: true,
    isActive: true
  },
  {
    id: 'pkg-i6',
    operator: 'Banglalink',
    type: 'internet',
    title: '৮ জিবি বাংলালিংক 4G ডাটা',
    description: 'উইকলি স্পেশাল ওটিটি ফ্রেন্ডলি ইন্টারনেট',
    dataMB: 8192,
    validityDays: 7,
    validityText: '৭ দিন',
    regularPrice: 149,
    offerPrice: 135,
    commission: 8,
    isActive: true
  },
  {
    id: 'pkg-i7',
    operator: 'Banglalink',
    type: 'internet',
    title: '৫০ জিবি আনলিমিটেড ড্রাইভ',
    description: 'মাসিক হাই স্পিড ডেটা প্যাক',
    dataMB: 51200,
    validityDays: 30,
    validityText: '৩০ দিন',
    regularPrice: 598,
    offerPrice: 549,
    commission: 35,
    isPopular: true,
    isActive: true
  },
  {
    id: 'pkg-i8',
    operator: 'Teletalk',
    type: 'internet',
    title: '২৫ জিবি অপরাজিতা মেগা ডাটা',
    description: 'টেলিটকের দীর্ঘমেয়াদী জনপ্রিয় ইন্টারনেট',
    dataMB: 25600,
    validityDays: 30,
    validityText: '৩০ দিন',
    regularPrice: 299,
    offerPrice: 279,
    commission: 20,
    isActive: true
  }
];

export const INITIAL_SPECIAL_OFFERS: SpecialDriveOffer[] = [
  {
    id: 'drv-1',
    operator: 'GP',
    title: '🔥 GP ৫০ জিবি + ১০০০ মিনিট মেগা ড্রাইভ',
    details: '৩০ দিন মেয়াদ | রেগুলার মূল্য ৳৮৯৯ | ক্যাশব্যাক ৳১১০',
    regularPrice: 899,
    offerPrice: 789,
    cashback: 110,
    division: 'সকল বিভাগ',
    validityDays: 30,
    validityText: '৩০ দিন',
    expiresAt: 'আজ রাত ১১:৫৯ পর্যন্ত',
    isActive: true
  },
  {
    id: 'drv-2',
    operator: 'Robi',
    title: '🔥 Robi ৬০ জিবি + ৮০০ মিনিট স্পেশাল কম্বো',
    details: '৩০ দিন মেয়াদ | রেগুলার মূল্য ৳৭৯৯ | ক্যাশব্যাক ৳১২০',
    regularPrice: 799,
    offerPrice: 679,
    cashback: 120,
    division: 'ঢাকা ও চট্টগ্রাম বিভাগ',
    validityDays: 30,
    validityText: '৩০ দিন',
    expiresAt: 'আজ রাত ১০:০০ পর্যন্ত',
    isActive: true
  },
  {
    id: 'drv-3',
    operator: 'Banglalink',
    title: '🔥 Banglalink ৪৫ জিবি + ৭০০ মিনিট ধামাকা অফার',
    details: '৩০ দিন মেয়াদ | রেগুলার মূল্য ৳৬৯৮ | ক্যাশব্যাক ৳৯৫',
    regularPrice: 698,
    offerPrice: 603,
    cashback: 95,
    division: 'সকল বিভাগ',
    validityDays: 30,
    validityText: '৩০ দিন',
    expiresAt: 'চলতি সপ্তাহব্যাপী',
    isActive: true
  },
  {
    id: 'drv-4',
    operator: 'Teletalk',
    title: '🔥 Teletalk ৪০ জিবি স্বদেশ ড্রাইভ প্যাক',
    details: '৩০ দিন মেয়াদ | রেগুলার মূল্য ৳৪৫০ | ক্যাশব্যাক ৳৭০',
    regularPrice: 450,
    offerPrice: 380,
    cashback: 70,
    division: 'সকল বিভাগ',
    validityDays: 30,
    validityText: '৩০ দিন',
    expiresAt: 'স্টক থাকা পর্যন্ত',
    isActive: true
  },
  {
    id: 'drv-5',
    operator: 'GP',
    title: '🔥 GP ২৫ জিবি + ৫০০ মিনিট উইকলি রাশ',
    details: '১৫ দিন মেয়াদ | রেগুলার মূল্য ৳৪৯৯ | ক্যাশব্যাক ৳৬৫',
    regularPrice: 499,
    offerPrice: 434,
    cashback: 65,
    division: 'রাজশাহী ও খুলনা বিভাগ',
    validityDays: 15,
    validityText: '১৫ দিন',
    expiresAt: 'সীমিত সময়ের অফার',
    isActive: true
  }
];

export const ELECTRICITY_PROVIDERS: ElectricityProvider[] = [
  { id: 'desco', name: 'DESCO (ঢাকা ইলেকট্রিক সাপ্লাই)', code: 'DESCO', type: 'both', icon: '⚡' },
  { id: 'dpdc', name: 'DPDC (ঢাকা পাওয়ার ডিস্ট্রিবিউশন)', code: 'DPDC', type: 'both', icon: '🔌' },
  { id: 'breb', name: 'BREB (পল্লী বিদ্যুৎ)', code: 'BREB', type: 'both', icon: '🏡' },
  { id: 'nesco', name: 'NESCO (নর্দান ইলেকট্রিসিটি সাপ্লাই)', code: 'NESCO', type: 'both', icon: '💡' },
  { id: 'wzpdcl', name: 'WZPDCL (ওয়েস্ট জোন পাওয়ার)', code: 'WZPDCL', type: 'both', icon: '🏭' }
];

export const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: 'tx-101',
    trxId: 'PTX89218201',
    userId: 'usr-1',
    userName: 'পরিতোষ কুমার',
    userPhone: '01712345678',
    type: 'recharge',
    operator: 'GP',
    recipientNumber: '01711223344',
    amount: 100,
    commission: 2.8,
    netAmount: 97.2,
    details: 'GP প্রিপেইড রিচার্জ সফল',
    status: 'success',
    createdAt: '2025-02-18T14:20:00Z'
  },
  {
    id: 'tx-102',
    trxId: 'PTX89218202',
    userId: 'usr-1',
    userName: 'পরিতোষ কুমার',
    userPhone: '01712345678',
    type: 'internet',
    operator: 'Robi',
    recipientNumber: '01855667788',
    amount: 219,
    commission: 14,
    netAmount: 205,
    details: '১০ জিবি + ২০০ মিনিট ধামাকা প্যাক',
    status: 'success',
    createdAt: '2025-02-18T16:45:00Z'
  },
  {
    id: 'tx-103',
    trxId: 'PTX89218203',
    userId: 'usr-1',
    userName: 'পরিতোষ কুমার',
    userPhone: '01712345678',
    type: 'add_money',
    paymentMethod: 'bKash',
    paymentType: 'personal',
    amount: 2000,
    commission: 0,
    netAmount: 2000,
    details: 'bKash পার্সোনাল থেকে ওয়ালেটে টাকা যোগ (TrxID: BK78901234)',
    status: 'success',
    createdAt: '2025-02-18T17:10:00Z'
  },
  {
    id: 'tx-104',
    trxId: 'PTX89218204',
    userId: 'usr-2',
    userName: 'রহিম ইসলাম',
    userPhone: '01899112233',
    type: 'electricity',
    recipientNumber: '01899112233',
    amount: 1250,
    commission: 10,
    netAmount: 1240,
    details: 'DESCO প্রিপেইড বিদ্যুৎ বিল পরিশোধ',
    meterNumber: '54209811234',
    billerName: 'DESCO',
    status: 'success',
    createdAt: '2025-02-18T18:00:00Z'
  }
];

export const INITIAL_ADD_MONEY_REQUESTS: AddMoneyRequest[] = [
  {
    id: 'am-1',
    userId: 'usr-2',
    userName: 'রহিম ইসলাম',
    userPhone: '01899112233',
    method: 'bKash',
    type: 'personal',
    senderNumber: '01899112233',
    amount: 1500,
    trxId: 'BK991122AA',
    status: 'pending',
    createdAt: '2025-02-18T18:30:00Z'
  },
  {
    id: 'am-2',
    userId: 'usr-3',
    userName: 'সুমাইয়া আকতার',
    userPhone: '01977665544',
    method: 'Nagad',
    type: 'agent',
    senderNumber: '01977665544',
    amount: 3000,
    trxId: 'NG776655BB',
    status: 'pending',
    createdAt: '2025-02-18T19:00:00Z'
  }
];

export const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif-1',
    title: '🎉 স্বাগতম পরিতোষ টেলিকমে!',
    message: 'মোবাইল রিচার্জ ও ড্রাইভ অফারে প্রতিদিন উপভোগ করুন সেরা কমিশন ও তাৎক্ষণিক সেবা।',
    imageUrl: 'https://images.unsplash.com/photo-1556742049-0a67e5572293?w=500&auto=format&fit=crop&q=80',
    type: 'system',
    createdAt: '2025-02-18T08:00:00Z',
    isRead: false
  },
  {
    id: 'notif-2',
    title: '🔥 আজকের হট ড্রাইভ অফার আপডেট!',
    message: 'GP ও Robi ড্রাইভ প্যাক কিনলেই ওয়ালেটে পাবেন সরাসরি ৳১২০ পর্যন্ত ক্যাশব্যাক।',
    type: 'promo',
    createdAt: '2025-02-18T11:00:00Z',
    isRead: false
  },
  {
    id: 'notif-3',
    title: '💳 অ্যাড মানি সার্ভিস আপডেট',
    message: 'বিকাশ, নগদ ও রকেট একাউন্টে স্বয়ংক্রিয় অ্যাড মানি সুবিধা চালু রয়েছে।',
    type: 'alert',
    createdAt: '2025-02-18T13:00:00Z',
    isRead: true
  }
];

export const INITIAL_CHAT_MESSAGES: ChatMessage[] = [
  {
    id: 'chat-1',
    userId: 'usr-1',
    sender: 'bot',
    senderName: 'পরিতোষ টেলিকম সাপোর্ট বট',
    message: 'আসসালামু আলাইকুম! পরিতোষ টেলিকম গ্রাহক সেবায় আপনাকে স্বাগতম। রিচার্জ, প্যাকেজ বা যেকোনো সমস্যায় আমাদের মেসেজ দিন।',
    timestamp: '2025-02-18T10:00:00Z',
    isRead: true
  },
  {
    id: 'chat-2',
    userId: 'usr-1',
    sender: 'user',
    senderName: 'পরিতোষ কুমার',
    message: 'ভাইয়া, জিপি ৫০ জিবি অফারটি কি সকল সিমে পাওয়া যাবে?',
    timestamp: '2025-02-18T14:10:00Z',
    isRead: true
  },
  {
    id: 'chat-3',
    userId: 'usr-1',
    sender: 'admin',
    senderName: 'পরিতোষ (এডমিন)',
    message: 'জি ভাইয়া, এটি সকল প্রিপেইড সিমে এক্টিভ হবে এবং সাথে সাথেই ৳১১০ ক্যাশব্যাক পেয়ে যাবেন।',
    timestamp: '2025-02-18T14:12:00Z',
    isRead: true
  }
];

export const AVATAR_OPTIONS = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80'
];
