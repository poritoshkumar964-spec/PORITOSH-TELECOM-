import React, { useState } from 'react';
import { useTelecom } from '../../context/TelecomContext';
import { 
  User, 
  MobilePackage, 
  SpecialDriveOffer, 
  Operator, 
  PaymentMethod 
} from '../../types';
import { 
  Users, 
  Wallet, 
  CreditCard, 
  PhoneCall, 
  Globe, 
  Flame, 
  Zap, 
  MessageSquare, 
  Bell, 
  Settings, 
  Plus, 
  Edit, 
  Trash2, 
  Check, 
  X, 
  ShieldCheck, 
  UserCheck, 
  UserX, 
  Search, 
  Sparkles, 
  DollarSign, 
  Send, 
  RefreshCw, 
  ExternalLink,
  ChevronRight,
  TrendingUp,
  AlertCircle
} from 'lucide-react';
import { motion } from 'motion/react';

const OPERATORS_LIST: Operator[] = ['GP', 'Robi', 'Banglalink', 'Teletalk', 'Skitto'];

export const AdminDashboard: React.FC = () => {
  const { 
    users, 
    transactions, 
    packages, 
    specialOffers, 
    addMoneyRequests, 
    notifications, 
    chatMessages, 
    supportConfig, 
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
    resetAllDataToDefault,
    showToast
  } = useTelecom();

  const [activeTab, setActiveTab] = useState<
    'users' | 'requests' | 'balance' | 'minutes' | 'internet' | 'offers' | 'bills' | 'chat' | 'notifs' | 'settings'
  >('users');

  // Search states
  const [userSearch, setUserSearch] = useState('');
  
  // User Modal State
  const [showUserModal, setShowUserModal] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [userFormData, setUserFormData] = useState({
    name: '',
    phone: '',
    email: '',
    balance: 0,
    pin: '1234',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    status: 'active' as 'active' | 'blocked',
    role: 'user' as 'user' | 'admin'
  });

  // Balance Adjust Modal State
  const [showBalanceModal, setShowBalanceModal] = useState(false);
  const [selectedUserForBal, setSelectedUserForBal] = useState<User | null>(null);
  const [adjustAmount, setAdjustAmount] = useState<number | ''>('');
  const [adjustType, setAdjustType] = useState<'add' | 'deduct'>('add');
  const [adjustNote, setAdjustNote] = useState('');

  // Package Modal State (Minute / Internet)
  const [showPkgModal, setShowPkgModal] = useState(false);
  const [pkgType, setPkgType] = useState<'minute' | 'internet'>('minute');
  const [editingPkg, setEditingPkg] = useState<MobilePackage | null>(null);
  const [pkgForm, setPkgForm] = useState<Partial<MobilePackage>>({
    operator: 'GP',
    type: 'minute',
    title: '',
    description: '',
    minutes: 0,
    dataMB: 0,
    validityDays: 30,
    validityText: '৩০ দিন',
    regularPrice: 100,
    offerPrice: 90,
    commission: 5,
    isActive: true
  });

  // Special Offer Modal State
  const [showOfferModal, setShowOfferModal] = useState(false);
  const [editingOffer, setEditingOffer] = useState<SpecialDriveOffer | null>(null);
  const [offerForm, setOfferForm] = useState<Partial<SpecialDriveOffer>>({
    operator: 'GP',
    title: '',
    details: '',
    regularPrice: 500,
    offerPrice: 420,
    cashback: 80,
    division: 'সকল বিভাগ',
    validityDays: 30,
    validityText: '৩০ দিন',
    expiresAt: 'আজ রাত ১১:৫৯ পর্যন্ত',
    isActive: true
  });

  // Notification creation form
  const [notifTitle, setNotifTitle] = useState('');
  const [notifMsg, setNotifMsg] = useState('');
  const [notifImg, setNotifImg] = useState('');
  const [notifType, setNotifType] = useState<'promo' | 'alert' | 'system' | 'commission'>('promo');

  // Support config state
  const [configForm, setConfigForm] = useState(supportConfig);

  // Admin chat response state
  const [selectedChatUser, setSelectedChatUser] = useState<string>(users[0]?.id || 'guest');
  const [adminReplyText, setAdminReplyText] = useState('');

  // Overall KPI statistics
  const totalUserBalance = users.reduce((sum, u) => sum + u.balance, 0);
  const totalRechargeVolume = transactions
    .filter(t => t.status === 'success' && t.type !== 'add_money')
    .reduce((sum, t) => sum + t.amount, 0);
  const totalCommissionDistributed = transactions
    .filter(t => t.status === 'success')
    .reduce((sum, t) => sum + t.commission, 0);
  const pendingRequestsCount = addMoneyRequests.filter(r => r.status === 'pending').length;

  // Handlers for User Modal
  const openAddUser = () => {
    setEditingUser(null);
    setUserFormData({
      name: '',
      phone: '',
      email: '',
      balance: 0,
      pin: '1234',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      status: 'active',
      role: 'user'
    });
    setShowUserModal(true);
  };

  const openEditUser = (u: User) => {
    setEditingUser(u);
    setUserFormData({
      name: u.name,
      phone: u.phone,
      email: u.email,
      balance: u.balance,
      pin: u.pin,
      avatar: u.avatar,
      status: u.status,
      role: u.role
    });
    setShowUserModal(true);
  };

  const handleSaveUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userFormData.name || !userFormData.phone) {
      showToast('নাম ও মোবাইল নাম্বার দিন।', 'error');
      return;
    }

    if (editingUser) {
      adminUpdateUser(editingUser.id, userFormData);
    } else {
      adminAddUser(userFormData);
    }
    setShowUserModal(false);
  };

  // Handlers for Balance Adjust
  const openBalanceModal = (u: User) => {
    setSelectedUserForBal(u);
    setAdjustAmount('');
    setAdjustType('add');
    setAdjustNote('');
    setShowBalanceModal(true);
  };

  const handleConfirmBalanceAdjust = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedUserForBal) return;
    const num = typeof adjustAmount === 'number' ? adjustAmount : 0;
    if (!num || num <= 0) {
      showToast('সঠিক টাকার পরিমাণ লিখুন।', 'error');
      return;
    }

    adminAdjustUserBalance(selectedUserForBal.id, num, adjustType, adjustNote);
    setShowBalanceModal(false);
  };

  // Handlers for Packages
  const openAddPackage = (type: 'minute' | 'internet') => {
    setPkgType(type);
    setEditingPkg(null);
    setPkgForm({
      id: `pkg-${Date.now()}`,
      operator: 'GP',
      type: type,
      title: '',
      description: '',
      minutes: type === 'minute' ? 100 : 0,
      dataMB: type === 'internet' ? 10240 : 0,
      validityDays: 30,
      validityText: '৩০ দিন',
      regularPrice: 150,
      offerPrice: 135,
      commission: 8,
      isActive: true
    });
    setShowPkgModal(true);
  };

  const openEditPackage = (pkg: MobilePackage) => {
    setPkgType(pkg.type === 'minute' ? 'minute' : 'internet');
    setEditingPkg(pkg);
    setPkgForm(pkg);
    setShowPkgModal(true);
  };

  const handleSavePackage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pkgForm.title || !pkgForm.offerPrice) {
      showToast('প্যাকেজের শিরোনাম ও মূল্য পূরণ করুন।', 'error');
      return;
    }
    const pkgToSave = {
      ...pkgForm,
      id: editingPkg ? editingPkg.id : `pkg-${Date.now()}`,
      type: pkgType,
      isActive: pkgForm.isActive ?? true
    } as MobilePackage;

    adminSavePackage(pkgToSave);
    setShowPkgModal(false);
  };

  // Handlers for Special Offers
  const openAddOffer = () => {
    setEditingOffer(null);
    setOfferForm({
      id: `drv-${Date.now()}`,
      operator: 'GP',
      title: '',
      details: '',
      regularPrice: 600,
      offerPrice: 520,
      cashback: 80,
      division: 'সকল বিভাগ',
      validityDays: 30,
      validityText: '৩০ দিন',
      expiresAt: 'আজ রাত ১১:৫৯ পর্যন্ত',
      isActive: true
    });
    setShowOfferModal(true);
  };

  const openEditOffer = (offer: SpecialDriveOffer) => {
    setEditingOffer(offer);
    setOfferForm(offer);
    setShowOfferModal(true);
  };

  const handleSaveOffer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!offerForm.title || !offerForm.offerPrice) {
      showToast('অফারের শিরোনাম ও অফার মূল্য দিন।', 'error');
      return;
    }
    const offerToSave = {
      ...offerForm,
      id: editingOffer ? editingOffer.id : `drv-${Date.now()}`,
      isActive: offerForm.isActive ?? true
    } as SpecialDriveOffer;

    adminSaveSpecialOffer(offerToSave);
    setShowOfferModal(false);
  };

  // Handlers for Notification creation
  const handleCreateNotif = (e: React.FormEvent) => {
    e.preventDefault();
    if (!notifTitle || !notifMsg) {
      showToast('নোটিফিকেশনের শিরোনাম ও মেসেজ দিন।', 'error');
      return;
    }

    adminCreateNotification({
      title: notifTitle,
      message: notifMsg,
      imageUrl: notifImg.trim() || undefined,
      type: notifType,
      targetUser: 'all'
    });

    setNotifTitle('');
    setNotifMsg('');
    setNotifImg('');
  };

  // Handlers for Support Config update
  const handleSaveConfig = (e: React.FormEvent) => {
    e.preventDefault();
    adminUpdateSupportConfig(configForm);
  };

  // Admin send reply to user in chat
  const handleSendAdminReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminReplyText.trim()) return;
    adminSendReply(selectedChatUser, adminReplyText);
    setAdminReplyText('');
  };

  return (
    <div className="space-y-6">
      {/* Top Banner KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium block">মোট ইউজার</span>
            <span className="text-2xl font-extrabold text-slate-900 dark:text-white">{users.length} জন</span>
          </div>
          <div className="p-3 rounded-xl bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400">
            <Users className="w-5 h-5" />
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium block">মোট ওয়ালেট ব্যালেন্স</span>
            <span className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">৳{totalUserBalance.toLocaleString()}</span>
          </div>
          <div className="p-3 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400">
            <Wallet className="w-5 h-5" />
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium block">মোট রিচার্জ ও ড্রাইভ ভলিউম</span>
            <span className="text-2xl font-extrabold text-indigo-600 dark:text-indigo-400">৳{totalRechargeVolume.toLocaleString()}</span>
          </div>
          <div className="p-3 rounded-xl bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
            <TrendingUp className="w-5 h-5" />
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium block">অপেক্ষারত অ্যাড মানি</span>
            <span className={`text-2xl font-extrabold ${pendingRequestsCount > 0 ? 'text-amber-500 animate-pulse' : 'text-slate-900 dark:text-white'}`}>
              {pendingRequestsCount} টি
            </span>
          </div>
          <div className="p-3 rounded-xl bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400">
            <CreditCard className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Admin Navigation Tabs */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-1.5 shadow-sm overflow-x-auto">
        <div className="flex gap-1 min-w-max">
          <button
            type="button"
            onClick={() => setActiveTab('users')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
              activeTab === 'users' ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Users className="w-4 h-4" /> ইউজার ম্যানেজমেন্ট ({users.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('requests')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
              activeTab === 'requests' ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <CreditCard className="w-4 h-4" /> অ্যাড মানি রিকোয়েস্ট {pendingRequestsCount > 0 && <span className="px-1.5 py-0.2 rounded-full bg-rose-500 text-white text-[10px]">{pendingRequestsCount}</span>}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('balance')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
              activeTab === 'balance' ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Wallet className="w-4 h-4" /> ব্যালেন্স ও কমিশন রেট
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('minutes')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
              activeTab === 'minutes' ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <PhoneCall className="w-4 h-4" /> মিনিট প্যাক
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('internet')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
              activeTab === 'internet' ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Globe className="w-4 h-4" /> ইন্টারনেট প্যাক
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('offers')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
              activeTab === 'offers' ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Flame className="w-4 h-4" /> স্পেশাল ড্রাইভ অফার
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('bills')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
              activeTab === 'bills' ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Zap className="w-4 h-4" /> বিদ্যুৎ বিল লগ
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('chat')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
              activeTab === 'chat' ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <MessageSquare className="w-4 h-4" /> লাইভ চ্যাট ডেস্ক
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('notifs')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
              activeTab === 'notifs' ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Bell className="w-4 h-4" /> নোটিশ ও এসএমএস
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('settings')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
              activeTab === 'settings' ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Settings className="w-4 h-4" /> সাপোর্ট ও সেটিংস
          </button>
        </div>
      </div>

      {/* TAB 1: User Management */}
      {activeTab === 'users' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="font-bold text-base text-slate-900 dark:text-white">গ্রাহক ইউজার ম্যানেজমেন্ট</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">সকল গ্রাহকের তথ্য, আইডি ও ব্যালেন্স নিয়ন্ত্রণ</p>
            </div>

            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={userSearch}
                  onChange={(e) => setUserSearch(e.target.value)}
                  placeholder="নাম, ফোন বা আইডি খুঁজুন..."
                  className="pl-9 pr-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <button
                type="button"
                onClick={openAddUser}
                className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center gap-1 shadow-sm"
              >
                <Plus className="w-4 h-4" /> নতুন ইউজার যোগ
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 bg-slate-50/50 dark:bg-slate-800/40">
                  <th className="p-3">গ্রাহক ও আইডি</th>
                  <th className="p-3">মোবাইল ও ইমেইল</th>
                  <th className="p-3">ব্যালেন্স (Wallet)</th>
                  <th className="p-3">কমিশন আয়</th>
                  <th className="p-3">পিন (PIN)</th>
                  <th className="p-3">স্ট্যাটাস</th>
                  <th className="p-3 text-right">অ্যাকশন</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {users
                  .filter(u => 
                    u.name.toLowerCase().includes(userSearch.toLowerCase()) || 
                    u.phone.includes(userSearch) || 
                    u.customerId.toLowerCase().includes(userSearch.toLowerCase())
                  )
                  .map((u) => (
                    <tr key={u.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                      <td className="p-3 flex items-center gap-2.5">
                        <img src={u.avatar} alt={u.name} className="w-8 h-8 rounded-full object-cover border border-slate-200 dark:border-slate-700" />
                        <div>
                          <div className="font-bold text-slate-900 dark:text-white">{u.name}</div>
                          <span className="font-mono text-[10px] text-blue-600 dark:text-blue-400 font-bold bg-blue-50 dark:bg-blue-950 px-1.5 py-0.5 rounded">
                            {u.customerId}
                          </span>
                        </div>
                      </td>
                      <td className="p-3">
                        <div className="font-mono font-semibold">{u.phone}</div>
                        <div className="text-[11px] text-slate-400">{u.email}</div>
                      </td>
                      <td className="p-3">
                        <span className="font-bold text-base text-emerald-600 dark:text-emerald-400">
                          ৳{u.balance.toLocaleString()}
                        </span>
                      </td>
                      <td className="p-3">
                        <span className="font-bold text-amber-600 dark:text-amber-400">
                          +৳{u.totalCommission}
                        </span>
                      </td>
                      <td className="p-3">
                        <span className="font-mono font-bold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                          {u.pin}
                        </span>
                      </td>
                      <td className="p-3">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          u.status === 'active' 
                            ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300' 
                            : 'bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300'
                        }`}>
                          {u.status === 'active' ? 'Active' : 'Blocked'}
                        </span>
                      </td>
                      <td className="p-3 text-right space-x-1 whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => openBalanceModal(u)}
                          className="p-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950 text-emerald-600 hover:bg-emerald-100 dark:hover:bg-emerald-900 transition-colors"
                          title="টপ-আপ ব্যালেন্স"
                        >
                          <DollarSign className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => openEditUser(u)}
                          className="p-1.5 rounded-lg bg-blue-50 dark:bg-blue-950 text-blue-600 hover:bg-blue-100 dark:hover:bg-blue-900 transition-colors"
                          title="এডিট"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => adminToggleUserStatus(u.id)}
                          className={`p-1.5 rounded-lg transition-colors ${
                            u.status === 'active' 
                              ? 'bg-amber-50 dark:bg-amber-950 text-amber-600 hover:bg-amber-100' 
                              : 'bg-emerald-50 dark:bg-emerald-950 text-emerald-600 hover:bg-emerald-100'
                          }`}
                          title={u.status === 'active' ? 'ব্লক করুন' : 'আনব্লক করুন'}
                        >
                          {u.status === 'active' ? <UserX className="w-3.5 h-3.5" /> : <UserCheck className="w-3.5 h-3.5" />}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            if (confirm(`${u.name} ব্যবহারকারীকে মুছে ফেলতে চান?`)) {
                              adminDeleteUser(u.id);
                            }
                          }}
                          className="p-1.5 rounded-lg bg-rose-50 dark:bg-rose-950 text-rose-600 hover:bg-rose-100 dark:hover:bg-rose-900 transition-colors"
                          title="মুছে ফেলুন"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: Add Money & Cash Out Requests */}
      {activeTab === 'requests' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-base text-slate-900 dark:text-white">অ্যাড মানি ও ক্যাশ আউট অনুমোদন</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">bKash, Nagad, Rocket ও Upay অনুরোধ যাচাই ও তাৎক্ষণিক ব্যালেন্স জমা</p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 bg-slate-50/50 dark:bg-slate-800/40">
                  <th className="p-3">গ্রাহক নাম ও ফোন</th>
                  <th className="p-3">মেথড ও ধরণ</th>
                  <th className="p-3">প্রেরক মোবাইল</th>
                  <th className="p-3">পরিমাণ (BDT)</th>
                  <th className="p-3">TrxID</th>
                  <th className="p-3">সময়</th>
                  <th className="p-3">স্ট্যাটাস</th>
                  <th className="p-3 text-right">সিদ্ধান্ত (Action)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {addMoneyRequests.map((req) => (
                  <tr key={req.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="p-3 font-semibold text-slate-900 dark:text-white">
                      <div>{req.userName}</div>
                      <span className="text-[11px] text-slate-400 font-mono">{req.userPhone}</span>
                    </td>
                    <td className="p-3">
                      <span className="font-bold text-blue-600 dark:text-blue-400">
                        {req.method}
                      </span>
                      <span className="text-[10px] text-slate-400 block">{req.type === 'personal' ? 'Personal' : 'Agent'}</span>
                    </td>
                    <td className="p-3 font-mono font-bold">{req.senderNumber}</td>
                    <td className="p-3 font-extrabold text-emerald-600 dark:text-emerald-400 text-sm">
                      ৳{req.amount}
                    </td>
                    <td className="p-3 font-mono font-bold text-blue-600 dark:text-blue-400">{req.trxId}</td>
                    <td className="p-3 text-slate-400">
                      {new Date(req.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', month: 'short', day: 'numeric' })}
                    </td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        req.status === 'success'
                          ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                          : req.status === 'pending'
                          ? 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300 animate-pulse'
                          : 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                      }`}>
                        {req.status === 'success' ? 'অনুমোদিত' : req.status === 'pending' ? 'অপেক্ষারত' : 'বাতিল'}
                      </span>
                    </td>
                    <td className="p-3 text-right space-x-1.5">
                      {req.status === 'pending' ? (
                        <>
                          <button
                            type="button"
                            onClick={() => adminReviewAddMoneyRequest(req.id, 'success')}
                            className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs inline-flex items-center gap-1 shadow-sm"
                          >
                            <Check className="w-3.5 h-3.5" /> অনুমোদন
                          </button>
                          <button
                            type="button"
                            onClick={() => adminReviewAddMoneyRequest(req.id, 'rejected', 'ভুল TrxID বা টাকা পাওয়া যায়নি')}
                            className="px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs inline-flex items-center gap-1 shadow-sm"
                          >
                            <X className="w-3.5 h-3.5" /> বাতিল
                          </button>
                        </>
                      ) : (
                        <span className="text-[11px] text-slate-400">নিষ্পন্ন</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: Balance & Commission Rates */}
      {activeTab === 'balance' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-4">
            <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-500" /> অটো কমিশন কনফিগারেশন (Auto Commission)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              গ্রাহক প্রতি ১০০০ টাকা মোবাইল রিচার্জে কত টাকা কমিশন বা ক্যাশব্যাক পাবেন তা নির্ধারণ করুন।
            </p>

            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-3">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                প্রতি ১০০০ টাকায় কমিশন (BDT):
              </label>
              <div className="flex items-center gap-3">
                <input
                  type="number"
                  value={configForm.rechargeCommissionRate}
                  onChange={(e) => setConfigForm({ ...configForm, rechargeCommissionRate: Number(e.target.value) })}
                  className="w-32 px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 font-extrabold text-lg text-emerald-600 text-center outline-none focus:ring-2 focus:ring-blue-500"
                />
                <span className="text-sm font-bold text-slate-600 dark:text-slate-300">টাকা / ৳১০০০ (যেমন: ৳২৮)</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  adminUpdateSupportConfig({ rechargeCommissionRate: configForm.rechargeCommissionRate });
                }}
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs"
              >
                কমিশন রেট সংরক্ষণ
              </button>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-4">
            <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <RefreshCw className="w-5 h-5 text-blue-500" /> ডেমো ডাটা রিসেট
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              অ্যাপ্লিকেশনের সকল লেনদেন, ইউজার ও প্যাকেজ প্রাথমিক অবস্থায় ফিরিয়ে আনুন।
            </p>
            <button
              type="button"
              onClick={() => {
                if (confirm('আপনি কি নিশ্চিত যে সকল ডেমো ডাটা রিসেট করতে চান?')) {
                  resetAllDataToDefault();
                }
              }}
              className="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm"
            >
              <RefreshCw className="w-4 h-4" /> ফ্যাক্টরি ডেমো ডাটা রিসেট
            </button>
          </div>
        </div>
      )}

      {/* TAB 4: Minute Packages Management */}
      {activeTab === 'minutes' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-base text-slate-900 dark:text-white">মিনিট প্যাক ম্যানেজমেন্ট</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">সকল অপারেটরের মিনিট বান্ডেল তৈরি ও পরিবর্তন করুন</p>
            </div>
            <button
              type="button"
              onClick={() => openAddPackage('minute')}
              className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-1 shadow-sm"
            >
              <Plus className="w-4 h-4" /> নতুন মিনিট প্যাক যোগ
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {packages.filter(p => p.type === 'minute').map((pkg) => (
              <div key={pkg.id} className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="px-2 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-xs font-black">
                    {pkg.operator}
                  </span>
                  <span className="text-xs font-bold text-amber-600 dark:text-amber-400">
                    কমিশন: ৳{pkg.commission}
                  </span>
                </div>
                <h4 className="font-bold text-sm text-slate-900 dark:text-white">{pkg.title}</h4>
                <p className="text-xs text-slate-500">{pkg.description}</p>
                <div className="flex justify-between items-center pt-2 border-t border-slate-200 dark:border-slate-700 text-xs">
                  <span className="font-extrabold text-emerald-600 text-base">৳{pkg.offerPrice}</span>
                  <span className="text-slate-400">{pkg.validityText}</span>
                  <div className="space-x-1">
                    <button
                      type="button"
                      onClick={() => openEditPackage(pkg)}
                      className="p-1 rounded bg-blue-100 text-blue-600 dark:bg-blue-950 dark:text-blue-300"
                    >
                      <Edit className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => adminDeletePackage(pkg.id)}
                      className="p-1 rounded bg-rose-100 text-rose-600 dark:bg-rose-950 dark:text-rose-300"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: Internet Packages Management */}
      {activeTab === 'internet' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-base text-slate-900 dark:text-white">ইন্টারনেট প্যাক ম্যানেজমেন্ট</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">সকল অপারেটরের ডাটা প্যাক নিয়ন্ত্রণ</p>
            </div>
            <button
              type="button"
              onClick={() => openAddPackage('internet')}
              className="px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center gap-1 shadow-sm"
            >
              <Plus className="w-4 h-4" /> নতুন ডাটা প্যাক যোগ
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {packages.filter(p => p.type === 'internet' || p.type === 'combo').map((pkg) => (
              <div key={pkg.id} className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="px-2 py-0.5 rounded-md bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 text-xs font-black">
                    {pkg.operator}
                  </span>
                  <span className="text-xs font-bold text-amber-600 dark:text-amber-400">
                    কমিশন: ৳{pkg.commission}
                  </span>
                </div>
                <h4 className="font-bold text-sm text-slate-900 dark:text-white">{pkg.title}</h4>
                <p className="text-xs text-slate-500">{pkg.description}</p>
                <div className="flex justify-between items-center pt-2 border-t border-slate-200 dark:border-slate-700 text-xs">
                  <span className="font-extrabold text-blue-600 text-base">৳{pkg.offerPrice}</span>
                  <span className="text-slate-400">{pkg.validityText}</span>
                  <div className="space-x-1">
                    <button
                      type="button"
                      onClick={() => openEditPackage(pkg)}
                      className="p-1 rounded bg-blue-100 text-blue-600 dark:bg-blue-950 dark:text-blue-300"
                    >
                      <Edit className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => adminDeletePackage(pkg.id)}
                      className="p-1 rounded bg-rose-100 text-rose-600 dark:bg-rose-950 dark:text-rose-300"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 6: Special Drive Offers Control */}
      {activeTab === 'offers' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-base text-slate-900 dark:text-white">স্পেশাল ড্রাইভ অফার ম্যানেজমেন্ট</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">হট ড্রাইভ অফার ও সর্বোচ্চ ক্যাশব্যাক নিয়ন্ত্রণ</p>
            </div>
            <button
              type="button"
              onClick={openAddOffer}
              className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-orange-500 to-rose-600 hover:from-orange-600 hover:to-rose-700 text-white font-bold text-xs flex items-center gap-1 shadow-sm"
            >
              <Plus className="w-4 h-4" /> নতুন ড্রাইভ অফার যোগ
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {specialOffers.map((offer) => (
              <div key={offer.id} className="p-4 rounded-2xl border-2 border-orange-200 dark:border-orange-950/60 bg-orange-50/20 dark:bg-slate-800/60 space-y-2 relative">
                <div className="flex justify-between items-center">
                  <span className="px-2 py-0.5 rounded bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300 text-xs font-bold">
                    {offer.operator} • {offer.division}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-amber-500 text-white text-[11px] font-black">
                    ক্যাশব্যাক ৳{offer.cashback}
                  </span>
                </div>
                <h4 className="font-bold text-sm text-slate-900 dark:text-white">{offer.title}</h4>
                <p className="text-xs text-slate-500">{offer.details}</p>
                <div className="flex justify-between items-center pt-2 border-t border-orange-100 dark:border-slate-700 text-xs">
                  <div>
                    <span className="font-extrabold text-rose-600 text-base">৳{offer.offerPrice}</span>
                    <span className="text-[10px] text-slate-400 line-through ml-1">৳{offer.regularPrice}</span>
                  </div>
                  <span className="text-[11px] text-amber-600 font-semibold">{offer.expiresAt}</span>
                  <div className="space-x-1">
                    <button
                      type="button"
                      onClick={() => openEditOffer(offer)}
                      className="p-1 rounded bg-blue-100 text-blue-600 dark:bg-blue-950 dark:text-blue-300"
                    >
                      <Edit className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => adminDeleteSpecialOffer(offer.id)}
                      className="p-1 rounded bg-rose-100 text-rose-600 dark:bg-rose-950 dark:text-rose-300"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 7: Electricity Bill Payment Logs */}
      {activeTab === 'bills' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-4">
          <div>
            <h3 className="font-bold text-base text-slate-900 dark:text-white">বিদ্যুৎ বিল পেমেন্ট রেকর্ডস</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">DESCO, DPDC, পল্লী বিদ্যুৎ ইত্যাদি বিলের হিসেব</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 bg-slate-50/50 dark:bg-slate-800/40">
                  <th className="p-3">গ্রাহকের নাম</th>
                  <th className="p-3">মিটার / একাউন্ট নং</th>
                  <th className="p-3">বিলার প্রতিষ্ঠান</th>
                  <th className="p-3">বিলের পরিমাণ</th>
                  <th className="p-3">কমিশন</th>
                  <th className="p-3">TrxID</th>
                  <th className="p-3">তারিখ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {transactions.filter(t => t.type === 'electricity').map((tx) => (
                  <tr key={tx.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                    <td className="p-3 font-semibold">{tx.userName}</td>
                    <td className="p-3 font-mono font-bold">{tx.meterNumber || 'N/A'}</td>
                    <td className="p-3 font-bold text-amber-600">{tx.billerName || 'Electricity'}</td>
                    <td className="p-3 font-extrabold text-sm">৳{tx.amount}</td>
                    <td className="p-3 font-bold text-emerald-600">+৳{tx.commission}</td>
                    <td className="p-3 font-mono text-blue-600">{tx.trxId}</td>
                    <td className="p-3 text-slate-400">{new Date(tx.createdAt).toLocaleDateString('bn-BD')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 8: Live Chat Support Desk */}
      {activeTab === 'chat' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-4">
          <div>
            <h3 className="font-bold text-base text-slate-900 dark:text-white">লাইভ চ্যাট সাপোর্ট কন্ট্রোল ডেস্ক</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">গ্রাহকের মেসেজের সরাসরি উত্তর দিন</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 h-[480px]">
            {/* User List */}
            <div className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-y-auto p-2 space-y-1">
              <span className="text-[11px] font-bold text-slate-500 px-2 block mb-1">গ্রাহক তালিকা:</span>
              {users.map((u) => (
                <button
                  key={u.id}
                  type="button"
                  onClick={() => setSelectedChatUser(u.id)}
                  className={`w-full p-2.5 rounded-xl flex items-center gap-2 text-left transition-colors ${
                    selectedChatUser === u.id
                      ? 'bg-blue-600 text-white'
                      : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200'
                  }`}
                >
                  <img src={u.avatar} alt={u.name} className="w-7 h-7 rounded-full object-cover" />
                  <div className="overflow-hidden">
                    <div className="text-xs font-bold truncate">{u.name}</div>
                    <div className={`text-[10px] truncate ${selectedChatUser === u.id ? 'text-blue-100' : 'text-slate-400'}`}>
                      {u.phone} ({u.customerId})
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* Chat conversation */}
            <div className="md:col-span-2 border border-slate-200 dark:border-slate-800 rounded-xl flex flex-col overflow-hidden">
              <div className="p-3 bg-slate-50 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 text-xs font-bold">
                কথোপকথন ({users.find(u => u.id === selectedChatUser)?.name || 'গ্রাহক'})
              </div>

              <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-50/30 dark:bg-slate-950/20">
                {chatMessages
                  .filter(m => m.userId === selectedChatUser || m.userId === 'guest')
                  .map((msg) => {
                    const isAdminMsg = msg.sender === 'admin';
                    return (
                      <div key={msg.id} className={`flex ${isAdminMsg ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[75%] p-3 rounded-2xl text-xs ${
                          isAdminMsg
                            ? 'bg-blue-600 text-white rounded-br-none'
                            : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-bl-none'
                        }`}>
                          <div className="flex justify-between gap-2 text-[10px] opacity-75 mb-1">
                            <span className="font-bold">{msg.senderName}</span>
                            <span>{new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                          </div>
                          <p>{msg.message}</p>
                        </div>
                      </div>
                    );
                  })}
              </div>

              <form onSubmit={handleSendAdminReply} className="p-3 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex gap-2">
                <input
                  type="text"
                  value={adminReplyText}
                  onChange={(e) => setAdminReplyText(e.target.value)}
                  placeholder="অ্যাডমিন হিসেবে রিপ্লাই লিখুন..."
                  className="flex-1 px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs bg-slate-50 dark:bg-slate-800 outline-none"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center gap-1"
                >
                  <Send className="w-3.5 h-3.5" /> পাঠান
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* TAB 9: Notifications & Notice Board */}
      {activeTab === 'notifs' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Create Notification Form */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-4">
            <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <Bell className="w-5 h-5 text-blue-500" /> নতুন ব্রডকাস্ট নোটিশ তৈরি
            </h3>

            <form onSubmit={handleCreateNotif} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                  নোটিশের ধরন:
                </label>
                <select
                  value={notifType}
                  onChange={(e) => setNotifType(e.target.value as any)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs outline-none"
                >
                  <option value="promo">প্রমোশনাল অফার (Promo)</option>
                  <option value="alert">জরুরি অ্যালার্ট (Alert)</option>
                  <option value="system">সিস্টেম নোটিশ (System)</option>
                  <option value="commission">কমিশন আপডেট (Commission)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                  শিরোনাম (Title):
                </label>
                <input
                  type="text"
                  value={notifTitle}
                  onChange={(e) => setNotifTitle(e.target.value)}
                  placeholder="যেমন: আজকের মেগা ড্রাইভ অফার শুরু!"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                  বিস্তারিত বার্তা (Message):
                </label>
                <textarea
                  rows={3}
                  value={notifMsg}
                  onChange={(e) => setNotifMsg(e.target.value)}
                  placeholder="নোটিশের বিস্তারিত লিখুন..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                  ছবি / ব্যানার ইমেজ URL (ঐচ্ছিক):
                </label>
                <input
                  type="url"
                  value={notifImg}
                  onChange={(e) => setNotifImg(e.target.value)}
                  placeholder="https://images.unsplash.com/photo-..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-md"
              >
                <Send className="w-4 h-4" /> নোটিশ পাবলিশ করুন
              </button>
            </form>
          </div>

          {/* Published notifications list */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-3">
            <h3 className="font-bold text-base text-slate-900 dark:text-white">প্রকাশিত নোটিশ তালিকা</h3>
            <div className="space-y-2.5 max-h-[420px] overflow-y-auto">
              {notifications.map((n) => (
                <div key={n.id} className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 flex items-start justify-between gap-2 text-xs">
                  <div>
                    <h5 className="font-bold text-slate-900 dark:text-white">{n.title}</h5>
                    <p className="text-slate-500 mt-0.5 line-clamp-2">{n.message}</p>
                    <span className="text-[10px] text-slate-400 mt-1 block">{new Date(n.createdAt).toLocaleDateString('bn-BD')}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => adminDeleteNotification(n.id)}
                    className="text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950 p-1.5 rounded-lg"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 10: Support & Payment Numbers Settings */}
      {activeTab === 'settings' && (
        <form onSubmit={handleSaveConfig} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-5">
          <div>
            <h3 className="font-bold text-base text-slate-900 dark:text-white">সাপোর্ট ও বিকাশ/নগদ পেমেন্ট নাম্বার কনফিগারেশন</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">গ্রাহকদের জন্য প্রদর্শিত অ্যাড মানি নম্বর ও যোগাযোগ নম্বর পরিবর্তন করুন</p>
          </div>

          {/* Marquee notice */}
          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
              মারকুই স্ক্রলিং নোটিশ বার টেক্সট (Marquee Scrolling Notice):
            </label>
            <input
              type="text"
              value={configForm.marqueeNotice}
              onChange={(e) => setConfigForm({ ...configForm, marqueeNotice: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-medium outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Payment Numbers */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-1">
              💳 অ্যাড মানি পেমেন্ট একাউন্ট নম্বরসমূহ:
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block text-[11px] text-pink-600 font-bold mb-1">bKash পার্সোনাল নম্বর:</label>
                <input
                  type="text"
                  value={configForm.bkashPersonal}
                  onChange={(e) => setConfigForm({ ...configForm, bkashPersonal: e.target.value })}
                  className="w-full px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 font-mono"
                />
              </div>
              <div>
                <label className="block text-[11px] text-pink-600 font-bold mb-1">bKash এজেন্ট নম্বর:</label>
                <input
                  type="text"
                  value={configForm.bkashAgent}
                  onChange={(e) => setConfigForm({ ...configForm, bkashAgent: e.target.value })}
                  className="w-full px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 font-mono"
                />
              </div>

              <div>
                <label className="block text-[11px] text-orange-600 font-bold mb-1">Nagad পার্সোনাল নম্বর:</label>
                <input
                  type="text"
                  value={configForm.nagadPersonal}
                  onChange={(e) => setConfigForm({ ...configForm, nagadPersonal: e.target.value })}
                  className="w-full px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 font-mono"
                />
              </div>
              <div>
                <label className="block text-[11px] text-orange-600 font-bold mb-1">Nagad এজেন্ট নম্বর:</label>
                <input
                  type="text"
                  value={configForm.nagadAgent}
                  onChange={(e) => setConfigForm({ ...configForm, nagadAgent: e.target.value })}
                  className="w-full px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 font-mono"
                />
              </div>

              <div>
                <label className="block text-[11px] text-purple-600 font-bold mb-1">Rocket পার্সোনাল নম্বর:</label>
                <input
                  type="text"
                  value={configForm.rocketPersonal}
                  onChange={(e) => setConfigForm({ ...configForm, rocketPersonal: e.target.value })}
                  className="w-full px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 font-mono"
                />
              </div>
              <div>
                <label className="block text-[11px] text-purple-600 font-bold mb-1">Rocket এজেন্ট নম্বর:</label>
                <input
                  type="text"
                  value={configForm.rocketAgent}
                  onChange={(e) => setConfigForm({ ...configForm, rocketAgent: e.target.value })}
                  className="w-full px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 font-mono"
                />
              </div>
            </div>
          </div>

          {/* Support Contacts */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-1">
              📞 সাপোর্ট ও কন্টাক্ট ইনফরমেশন:
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              <div>
                <label className="block text-[11px] text-slate-500 mb-1">হটলাইন মোবাইল:</label>
                <input
                  type="text"
                  value={configForm.hotline}
                  onChange={(e) => setConfigForm({ ...configForm, hotline: e.target.value })}
                  className="w-full px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700"
                />
              </div>
              <div>
                <label className="block text-[11px] text-slate-500 mb-1">WhatsApp নম্বর (country code সহ):</label>
                <input
                  type="text"
                  value={configForm.whatsappNumber}
                  onChange={(e) => setConfigForm({ ...configForm, whatsappNumber: e.target.value })}
                  className="w-full px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700"
                />
              </div>
              <div>
                <label className="block text-[11px] text-slate-500 mb-1">সাপোর্ট ইমেইল:</label>
                <input
                  type="email"
                  value={configForm.email}
                  onChange={(e) => setConfigForm({ ...configForm, email: e.target.value })}
                  className="w-full px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-600/25 flex items-center gap-1.5"
          >
            <ShieldCheck className="w-4 h-4" /> সেটিংস সংরক্ষণ করুন
          </button>
        </form>
      )}

      {/* Modal: Add/Edit User */}
      {showUserModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
          <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="bg-white dark:bg-slate-900 rounded-2xl p-5 max-w-md w-full shadow-2xl space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-slate-200 dark:border-slate-800">
              <h4 className="font-bold text-base text-slate-900 dark:text-white">
                {editingUser ? 'ব্যবহারকারীর তথ্য পরিবর্তন' : 'নতুন ব্যবহারকারী যোগ'}
              </h4>
              <button onClick={() => setShowUserModal(false)}><X className="w-4 h-4 text-slate-400" /></button>
            </div>

            <form onSubmit={handleSaveUser} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold mb-1">নাম:</label>
                <input
                  type="text"
                  value={userFormData.name}
                  onChange={(e) => setUserFormData({ ...userFormData, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 outline-none"
                  required
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">মোবাইল নম্বর:</label>
                <input
                  type="tel"
                  value={userFormData.phone}
                  onChange={(e) => setUserFormData({ ...userFormData, phone: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 outline-none font-mono"
                  required
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">ইমেইল:</label>
                <input
                  type="email"
                  value={userFormData.email}
                  onChange={(e) => setUserFormData({ ...userFormData, email: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-semibold mb-1">ব্যালেন্স (BDT):</label>
                  <input
                    type="number"
                    value={userFormData.balance}
                    onChange={(e) => setUserFormData({ ...userFormData, balance: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-bold outline-none"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">পিন (PIN):</label>
                  <input
                    type="text"
                    value={userFormData.pin}
                    onChange={(e) => setUserFormData({ ...userFormData, pin: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono outline-none"
                  />
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowUserModal(false)}
                  className="flex-1 py-2 rounded-xl border border-slate-300 dark:border-slate-700"
                >
                  বাতিল
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold"
                >
                  সংরক্ষণ করুন
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* Modal: Top-up / Adjust Balance */}
      {showBalanceModal && selectedUserForBal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="bg-white dark:bg-slate-900 rounded-2xl p-5 max-w-sm w-full shadow-2xl space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-slate-200 dark:border-slate-800">
              <h4 className="font-bold text-sm text-slate-900 dark:text-white">ব্যালেন্স টপ-আপ / কর্তন</h4>
              <button onClick={() => setShowBalanceModal(false)}><X className="w-4 h-4 text-slate-400" /></button>
            </div>

            <form onSubmit={handleConfirmBalanceAdjust} className="space-y-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800">
                <div className="font-bold text-slate-900 dark:text-white">{selectedUserForBal.name}</div>
                <div className="text-slate-500">{selectedUserForBal.phone} ({selectedUserForBal.customerId})</div>
                <div className="text-emerald-600 font-extrabold mt-1">বর্তমান ব্যালেন্স: ৳{selectedUserForBal.balance}</div>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setAdjustType('add')}
                  className={`flex-1 py-2 rounded-xl font-bold border transition-colors ${
                    adjustType === 'add' ? 'bg-emerald-600 text-white border-emerald-600' : 'border-slate-300 dark:border-slate-700'
                  }`}
                >
                  + ব্যালেন্স যোগ
                </button>
                <button
                  type="button"
                  onClick={() => setAdjustType('deduct')}
                  className={`flex-1 py-2 rounded-xl font-bold border transition-colors ${
                    adjustType === 'deduct' ? 'bg-rose-600 text-white border-rose-600' : 'border-slate-300 dark:border-slate-700'
                  }`}
                >
                  - ব্যালেন্স কর্তন
                </button>
              </div>

              <div>
                <label className="block font-semibold mb-1">টাকার পরিমাণ (BDT):</label>
                <input
                  type="number"
                  value={adjustAmount}
                  onChange={(e) => setAdjustAmount(e.target.value === '' ? '' : Number(e.target.value))}
                  placeholder="যেমন: 500"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 font-bold text-base outline-none"
                  required
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">কারণ / নোট (ঐচ্ছিক):</label>
                <input
                  type="text"
                  value={adjustNote}
                  onChange={(e) => setAdjustNote(e.target.value)}
                  placeholder="যেমন: ক্যাশ গ্রহণ করা হয়েছে"
                  className="w-full px-3 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 outline-none"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowBalanceModal(false)}
                  className="flex-1 py-2 rounded-xl border border-slate-300 dark:border-slate-700"
                >
                  বাতিল
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold"
                >
                  সম্পন্ন করুন
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* Modal: Add/Edit Package */}
      {showPkgModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
          <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="bg-white dark:bg-slate-900 rounded-2xl p-5 max-w-md w-full shadow-2xl space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-slate-200 dark:border-slate-800">
              <h4 className="font-bold text-base text-slate-900 dark:text-white">
                {editingPkg ? 'প্যাকেজ এডিট' : `নতুন ${pkgType === 'minute' ? 'মিনিট' : 'ইন্টারনেট'} প্যাক`}
              </h4>
              <button onClick={() => setShowPkgModal(false)}><X className="w-4 h-4 text-slate-400" /></button>
            </div>

            <form onSubmit={handleSavePackage} className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-semibold mb-1">অপারেটর:</label>
                  <select
                    value={pkgForm.operator}
                    onChange={(e) => setPkgForm({ ...pkgForm, operator: e.target.value as Operator })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-bold"
                  >
                    {OPERATORS_LIST.map(op => <option key={op} value={op}>{op}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block font-semibold mb-1">মেয়াদ (Text):</label>
                  <input
                    type="text"
                    value={pkgForm.validityText}
                    onChange={(e) => setPkgForm({ ...pkgForm, validityText: e.target.value })}
                    placeholder="যেমন: ৩০ দিন"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-1">শিরোনাম (Title):</label>
                <input
                  type="text"
                  value={pkgForm.title}
                  onChange={(e) => setPkgForm({ ...pkgForm, title: e.target.value })}
                  placeholder="যেমন: ৫০০ মিনিট সুপার রবি প্যাক"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                  required
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">বিবরণ (Description):</label>
                <input
                  type="text"
                  value={pkgForm.description}
                  onChange={(e) => setPkgForm({ ...pkgForm, description: e.target.value })}
                  placeholder="প্যাকেজের সংক্ষিপ্ত বিবরণ"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block font-semibold mb-1">রেগুলার মূল্য:</label>
                  <input
                    type="number"
                    value={pkgForm.regularPrice}
                    onChange={(e) => setPkgForm({ ...pkgForm, regularPrice: Number(e.target.value) })}
                    className="w-full px-2 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 font-bold"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">অফার মূল্য:</label>
                  <input
                    type="number"
                    value={pkgForm.offerPrice}
                    onChange={(e) => setPkgForm({ ...pkgForm, offerPrice: Number(e.target.value) })}
                    className="w-full px-2 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 font-bold text-emerald-600"
                    required
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">কমিশন (BDT):</label>
                  <input
                    type="number"
                    value={pkgForm.commission}
                    onChange={(e) => setPkgForm({ ...pkgForm, commission: Number(e.target.value) })}
                    className="w-full px-2 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 font-bold text-amber-600"
                  />
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowPkgModal(false)}
                  className="flex-1 py-2 rounded-xl border border-slate-300 dark:border-slate-700"
                >
                  বাতিল
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold"
                >
                  সংরক্ষণ করুন
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* Modal: Add/Edit Special Offer */}
      {showOfferModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
          <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="bg-white dark:bg-slate-900 rounded-2xl p-5 max-w-md w-full shadow-2xl space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-slate-200 dark:border-slate-800">
              <h4 className="font-bold text-base text-slate-900 dark:text-white">
                {editingOffer ? 'স্পেশাল ড্রাইভ অফার এডিট' : 'নতুন স্পেশাল ড্রাইভ অফার'}
              </h4>
              <button onClick={() => setShowOfferModal(false)}><X className="w-4 h-4 text-slate-400" /></button>
            </div>

            <form onSubmit={handleSaveOffer} className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-semibold mb-1">অপারেটর:</label>
                  <select
                    value={offerForm.operator}
                    onChange={(e) => setOfferForm({ ...offerForm, operator: e.target.value as Operator })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-bold"
                  >
                    {OPERATORS_LIST.map(op => <option key={op} value={op}>{op}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block font-semibold mb-1">বিভাগ / রিজিওন:</label>
                  <input
                    type="text"
                    value={offerForm.division}
                    onChange={(e) => setOfferForm({ ...offerForm, division: e.target.value })}
                    placeholder="যেমন: সকল বিভাগ বা ঢাকা বিভাগ"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-1">অফার শিরোনাম:</label>
                <input
                  type="text"
                  value={offerForm.title}
                  onChange={(e) => setOfferForm({ ...offerForm, title: e.target.value })}
                  placeholder="যেমন: GP ৫০ জিবি + ১০০০ মিনিট মেগা ড্রাইভ"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                  required
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">অফার বিস্তারিত:</label>
                <input
                  type="text"
                  value={offerForm.details}
                  onChange={(e) => setOfferForm({ ...offerForm, details: e.target.value })}
                  placeholder="৩০ দিন মেয়াদ | রেগুলার মূল্য ৳৮৯৯ | ক্যাশব্যাক ৳১১০"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block font-semibold mb-1">রেগুলার মূল্য:</label>
                  <input
                    type="number"
                    value={offerForm.regularPrice}
                    onChange={(e) => setOfferForm({ ...offerForm, regularPrice: Number(e.target.value) })}
                    className="w-full px-2 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 font-bold"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">অফার মূল্য:</label>
                  <input
                    type="number"
                    value={offerForm.offerPrice}
                    onChange={(e) => setOfferForm({ ...offerForm, offerPrice: Number(e.target.value) })}
                    className="w-full px-2 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 font-bold text-rose-600"
                    required
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">ক্যাশব্যাক (BDT):</label>
                  <input
                    type="number"
                    value={offerForm.cashback}
                    onChange={(e) => setOfferForm({ ...offerForm, cashback: Number(e.target.value) })}
                    className="w-full px-2 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 font-bold text-amber-600"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-1">অফার সময়সীমা টেক্সট:</label>
                <input
                  type="text"
                  value={offerForm.expiresAt}
                  onChange={(e) => setOfferForm({ ...offerForm, expiresAt: e.target.value })}
                  placeholder="যেমন: আজ রাত ১১:৫৯ পর্যন্ত"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowOfferModal(false)}
                  className="flex-1 py-2 rounded-xl border border-slate-300 dark:border-slate-700"
                >
                  বাতিল
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 rounded-xl bg-gradient-to-r from-orange-500 to-rose-600 hover:from-orange-600 hover:to-rose-700 text-white font-bold"
                >
                  ড্রাইভ অফার সংরক্ষণ
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
};
