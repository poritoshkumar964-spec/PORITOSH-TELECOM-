import React, { useState } from 'react';
import { TelecomProvider, useTelecom } from './context/TelecomContext';
import { Toast } from './components/Toast';
import { MobileRechargeModal } from './components/services/MobileRechargeModal';
import { MinutePackagesModal } from './components/services/MinutePackagesModal';
import { InternetPackagesModal } from './components/services/InternetPackagesModal';
import { SpecialOffersModal } from './components/services/SpecialOffersModal';
import { ElectricityBillModal } from './components/services/ElectricityBillModal';
import { AddMoneyModal } from './components/services/AddMoneyModal';
import { CashOutModal } from './components/services/CashOutModal';
import { ReceiptModal } from './components/services/ReceiptModal';
import { TransactionHistoryModal } from './components/user/TransactionHistoryModal';
import { AuthModal } from './components/auth/AuthModal';
import { ProfileModal } from './components/user/ProfileModal';
import { NotificationModal } from './components/user/NotificationModal';
import { LiveChatWidget } from './components/user/LiveChatWidget';
import { SupportContactsModal } from './components/user/SupportContactsModal';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { Transaction } from './types';
import { 
  Smartphone, 
  PhoneCall, 
  Globe, 
  Flame, 
  Zap, 
  CreditCard, 
  Banknote, 
  History, 
  Moon, 
  Sun, 
  Bell, 
  MessageSquare, 
  User as UserIcon, 
  Shield, 
  Eye, 
  EyeOff, 
  Sparkles, 
  ArrowRight, 
  Phone, 
  CheckCircle2,
  ChevronRight,
  TrendingUp,
  Receipt,
  Headphones,
  Home,
  LogOut,
  Megaphone
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

function TelecomApp() {
  const { 
    currentUser, 
    isAdmin, 
    theme, 
    toggleTheme, 
    notifications, 
    supportConfig, 
    transactions, 
    logout, 
    specialOffers 
  } = useTelecom();

  // Navigation / View state
  const [currentView, setCurrentView] = useState<'home' | 'admin'>('home');
  const [showBalance, setShowBalance] = useState(true);

  // Modals state
  const [modalState, setModalState] = useState<{
    recharge: boolean;
    minute: boolean;
    internet: boolean;
    offers: boolean;
    electricity: boolean;
    addMoney: boolean;
    cashOut: boolean;
    history: boolean;
    receipt: boolean;
    auth: boolean;
    authMode: 'login' | 'register' | 'admin';
    profile: boolean;
    notifications: boolean;
    liveChat: boolean;
    support: boolean;
  }>({
    recharge: false,
    minute: false,
    internet: false,
    offers: false,
    electricity: false,
    addMoney: false,
    cashOut: false,
    history: false,
    receipt: false,
    auth: false,
    authMode: 'login',
    profile: false,
    notifications: false,
    liveChat: false,
    support: false,
  });

  const [activeReceipt, setActiveReceipt] = useState<Transaction | null>(null);

  const openReceipt = (tx: Transaction) => {
    setActiveReceipt(tx);
    setModalState(prev => ({ ...prev, receipt: true }));
  };

  const unreadNotifsCount = notifications.filter(n => !n.isRead).length;

  const topRecentTransactions = transactions
    .filter(t => !currentUser || t.userId === currentUser.id || isAdmin)
    .slice(0, 4);

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans transition-colors duration-200 pb-24 select-none">
      <Toast />

      {/* Top Main Navigation Bar */}
      <header className="sticky top-0 z-40 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800 shadow-xs">
        <div className="max-w-4xl mx-auto px-4 py-2.5 flex items-center justify-between">
          <div 
            onClick={() => setCurrentView('home')} 
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-blue-600 to-cyan-500 flex items-center justify-center text-white shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform">
              <Smartphone className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h1 className="font-extrabold text-base tracking-tight text-slate-900 dark:text-white">
                  PORITOSH TELECOM
                </h1>
                <span className="px-1.5 py-0.5 rounded text-[10px] font-black bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300">
                  PRO
                </span>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                ডিজিটাল রিচার্জ ও টেলিকম সার্ভিস
              </p>
            </div>
          </div>

          {/* Right Action buttons */}
          <div className="flex items-center gap-1.5">
            {/* Theme switch */}
            <button
              type="button"
              onClick={toggleTheme}
              className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              title="থিম পরিবর্তন"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
            </button>

            {/* Notification Bell */}
            <button
              type="button"
              onClick={() => setModalState(prev => ({ ...prev, notifications: true }))}
              className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors relative"
              title="নোটিফিকেশন"
            >
              <Bell className="w-4 h-4" />
              {unreadNotifsCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-rose-500 text-white rounded-full text-[9px] font-bold flex items-center justify-center">
                  {unreadNotifsCount}
                </span>
              )}
            </button>

            {/* Live Chat Support Icon */}
            <button
              type="button"
              onClick={() => setModalState(prev => ({ ...prev, liveChat: true }))}
              className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              title="লাইভ চ্যাট"
            >
              <MessageSquare className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            </button>

            {/* User Profile / Login Avatar */}
            {currentUser ? (
              <div className="flex items-center gap-1.5 pl-1">
                <button
                  type="button"
                  onClick={() => setModalState(prev => ({ ...prev, profile: true }))}
                  className="flex items-center gap-1.5 p-1 pr-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-500 bg-white dark:bg-slate-800 transition-all"
                >
                  <img
                    src={currentUser.avatar}
                    alt={currentUser.name}
                    className="w-7 h-7 rounded-lg object-cover"
                  />
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200 hidden sm:inline max-w-[80px] truncate">
                    {currentUser.name.split(' ')[0]}
                  </span>
                </button>

                {isAdmin && (
                  <button
                    type="button"
                    onClick={() => setCurrentView(currentView === 'admin' ? 'home' : 'admin')}
                    className={`px-2.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1 transition-all ${
                      currentView === 'admin' 
                        ? 'bg-rose-600 text-white shadow-sm' 
                        : 'bg-rose-50 dark:bg-rose-950 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-900'
                    }`}
                  >
                    <Shield className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">{currentView === 'admin' ? 'ইউজার ভিউ' : 'অ্যাডমিন প্যানেল'}</span>
                  </button>
                )}
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setModalState(prev => ({ ...prev, auth: true, authMode: 'login' }))}
                className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-sm flex items-center gap-1.5 transition-colors"
              >
                <UserIcon className="w-3.5 h-3.5" /> লগইন
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Marquee Announcement Bar */}
      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600 text-white text-xs py-1.5 px-4 overflow-hidden flex items-center shadow-inner">
        <div className="max-w-4xl mx-auto w-full flex items-center gap-2">
          <span className="flex items-center gap-1 font-bold text-[11px] bg-white/20 px-2 py-0.5 rounded-full shrink-0">
            <Megaphone className="w-3 h-3 text-amber-300" /> নোটিশ:
          </span>
          <div className="overflow-hidden whitespace-nowrap w-full">
            <div className="inline-block animate-marquee font-medium text-[11px] text-blue-50">
              {supportConfig.marqueeNotice}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="max-w-4xl mx-auto px-4 pt-4 space-y-4">
        {currentView === 'admin' ? (
          /* Admin View */
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-2xl bg-gradient-to-r from-rose-600 to-pink-600 text-white shadow-md">
              <div>
                <h2 className="font-extrabold text-lg flex items-center gap-2">
                  <Shield className="w-5 h-5" /> PORITOSH TELECOM অ্যাডমিন ড্যাশবোর্ড
                </h2>
                <p className="text-xs text-rose-100">ইউজার, ব্যালেন্স, ড্রাইভ অফার ও কমিশন সম্পূর্ণ নিয়ন্ত্রণ</p>
              </div>
              <button
                type="button"
                onClick={() => setCurrentView('home')}
                className="px-3 py-1.5 rounded-xl bg-white/20 hover:bg-white/30 text-white text-xs font-bold transition-colors"
              >
                গ্রাহক অ্যাপ দেখুন
              </button>
            </div>
            <AdminDashboard />
          </div>
        ) : (
          /* Client User View */
          <>
            {/* Top Wallet Balance & Action Card */}
            <div className="bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white rounded-3xl p-5 sm:p-6 shadow-xl shadow-blue-600/15 relative overflow-hidden">
              {/* Abstract decorative backdrop circles */}
              <div className="absolute -right-8 -top-8 w-40 h-40 rounded-full bg-white/10 blur-2xl pointer-events-none"></div>
              <div className="absolute right-20 -bottom-10 w-32 h-32 rounded-full bg-cyan-400/20 blur-xl pointer-events-none"></div>

              <div className="relative z-10 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-blue-200">
                      {currentUser ? `${currentUser.name} এর ওয়ালেট` : 'ডেমো গ্রাহক ওয়ালেট'}
                    </span>
                    {currentUser && (
                      <span className="px-2 py-0.5 rounded-full bg-white/15 text-[10px] font-mono font-bold">
                        ID: {currentUser.customerId}
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowBalance(!showBalance)}
                    className="flex items-center gap-1 text-xs text-blue-200 hover:text-white transition-colors bg-white/10 px-2.5 py-1 rounded-full font-medium"
                  >
                    {showBalance ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    <span>{showBalance ? 'ব্যালেন্স লুকান' : 'ব্যালেন্স দেখুন'}</span>
                  </button>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                  <div>
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-3xl sm:text-4xl font-extrabold tracking-tight font-sans">
                        {showBalance ? `৳ ${(currentUser?.balance ?? 5000).toLocaleString()}` : '৳ ••••••'}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-[11px] text-blue-200 flex items-center gap-1 font-medium">
                        <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                        মোট কমিশন আয়: <strong>৳{currentUser?.totalCommission ?? 145}</strong>
                      </span>
                    </div>
                  </div>

                  {/* Add Money & Cash Out Fast Buttons */}
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setModalState(prev => ({ ...prev, addMoney: true }))}
                      className="flex-1 sm:flex-none px-4 py-2.5 rounded-2xl bg-white text-blue-700 hover:bg-blue-50 font-bold text-xs flex items-center justify-center gap-1.5 shadow-md transition-all active:scale-95"
                    >
                      <CreditCard className="w-4 h-4 text-blue-600" />
                      Add Money
                    </button>
                    <button
                      type="button"
                      onClick={() => setModalState(prev => ({ ...prev, cashOut: true }))}
                      className="flex-1 sm:flex-none px-4 py-2.5 rounded-2xl bg-white/15 hover:bg-white/25 text-white font-bold text-xs flex items-center justify-center gap-1.5 backdrop-blur-xs border border-white/20 transition-all active:scale-95"
                    >
                      <Banknote className="w-4 h-4 text-emerald-300" />
                      Cash Out
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Primary Services Grid (Matching User Spec) */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between px-1">
                <h3 className="font-extrabold text-sm text-slate-800 dark:text-slate-200">
                  ডিজিটাল রিচার্জ ও সার্ভিসসমূহ
                </h3>
                <span className="text-[11px] font-bold text-blue-600 dark:text-blue-400">
                  অটো কমিশন সক্রিয়
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {/* 1. Mobile Recharge */}
                <button
                  type="button"
                  onClick={() => setModalState(prev => ({ ...prev, recharge: true }))}
                  className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-blue-500 dark:hover:border-blue-500 shadow-xs hover:shadow-md transition-all text-center group flex flex-col items-center justify-center cursor-pointer active:scale-95"
                >
                  <div className="w-13 h-13 rounded-2xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-2.5 group-hover:scale-110 transition-transform">
                    <span className="text-2xl">📱</span>
                  </div>
                  <h4 className="font-extrabold text-sm text-slate-900 dark:text-white leading-tight">
                    মোবাইল রিচার্জ
                  </h4>
                  <span className="text-[10px] font-semibold text-slate-400 mt-0.5">
                    GP, Robi, BL, Teletalk
                  </span>
                </button>

                {/* 2. Minute Pack */}
                <button
                  type="button"
                  onClick={() => setModalState(prev => ({ ...prev, minute: true }))}
                  className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-emerald-500 dark:hover:border-emerald-500 shadow-xs hover:shadow-md transition-all text-center group flex flex-col items-center justify-center cursor-pointer active:scale-95"
                >
                  <div className="w-13 h-13 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-2.5 group-hover:scale-110 transition-transform">
                    <span className="text-2xl">📞</span>
                  </div>
                  <h4 className="font-extrabold text-sm text-slate-900 dark:text-white leading-tight">
                    মিনিট প্যাক
                  </h4>
                  <span className="text-[10px] font-semibold text-slate-400 mt-0.5">
                    ৫০, ১০০, ৫০০+ মিনিট
                  </span>
                </button>

                {/* 3. Internet Pack */}
                <button
                  type="button"
                  onClick={() => setModalState(prev => ({ ...prev, internet: true }))}
                  className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-cyan-500 dark:hover:border-cyan-500 shadow-xs hover:shadow-md transition-all text-center group flex flex-col items-center justify-center cursor-pointer active:scale-95"
                >
                  <div className="w-13 h-13 rounded-2xl bg-cyan-50 dark:bg-cyan-950/60 text-cyan-600 dark:text-cyan-400 flex items-center justify-center mb-2.5 group-hover:scale-110 transition-transform">
                    <span className="text-2xl">🌐</span>
                  </div>
                  <h4 className="font-extrabold text-sm text-slate-900 dark:text-white leading-tight">
                    ইন্টারনেট প্যাক
                  </h4>
                  <span className="text-[10px] font-semibold text-slate-400 mt-0.5">
                    1GB থেকে 100GB ডাটা
                  </span>
                </button>

                {/* 4. Special Offers */}
                <button
                  type="button"
                  onClick={() => setModalState(prev => ({ ...prev, offers: true }))}
                  className="p-4 rounded-2xl bg-gradient-to-b from-orange-50/50 to-rose-50/50 dark:from-slate-900 dark:to-slate-900 border-2 border-orange-200 dark:border-orange-950 hover:border-orange-500 dark:hover:border-orange-500 shadow-xs hover:shadow-md transition-all text-center group flex flex-col items-center justify-center cursor-pointer active:scale-95 relative overflow-hidden"
                >
                  <div className="absolute -right-2 -top-2 bg-rose-500 text-white text-[9px] font-black px-2 py-0.5 rounded-bl-lg">
                    HOT
                  </div>
                  <div className="w-13 h-13 rounded-2xl bg-orange-100 dark:bg-orange-950/60 text-orange-600 dark:text-orange-400 flex items-center justify-center mb-2.5 group-hover:scale-110 transition-transform">
                    <span className="text-2xl">🔥</span>
                  </div>
                  <h4 className="font-extrabold text-sm text-rose-600 dark:text-rose-400 leading-tight">
                    স্পেশাল ড্রাইভ অফার
                  </h4>
                  <span className="text-[10px] font-bold text-amber-600 dark:text-amber-400 mt-0.5">
                    সর্বোচ্চ ক্যাশব্যাক
                  </span>
                </button>

                {/* 5. Electricity Bill */}
                <button
                  type="button"
                  onClick={() => setModalState(prev => ({ ...prev, electricity: true }))}
                  className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-amber-500 dark:hover:border-amber-500 shadow-xs hover:shadow-md transition-all text-center group flex flex-col items-center justify-center cursor-pointer active:scale-95"
                >
                  <div className="w-13 h-13 rounded-2xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-2.5 group-hover:scale-110 transition-transform">
                    <span className="text-2xl">💡</span>
                  </div>
                  <h4 className="font-extrabold text-sm text-slate-900 dark:text-white leading-tight">
                    বিদ্যুৎ বিল
                  </h4>
                  <span className="text-[10px] font-semibold text-slate-400 mt-0.5">
                    পল্লী বিদ্যুৎ, DPDC, DESCO
                  </span>
                </button>

                {/* 6. Add Money */}
                <button
                  type="button"
                  onClick={() => setModalState(prev => ({ ...prev, addMoney: true }))}
                  className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-blue-500 dark:hover:border-blue-500 shadow-xs hover:shadow-md transition-all text-center group flex flex-col items-center justify-center cursor-pointer active:scale-95"
                >
                  <div className="w-13 h-13 rounded-2xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-2.5 group-hover:scale-110 transition-transform">
                    <span className="text-2xl">💳</span>
                  </div>
                  <h4 className="font-extrabold text-sm text-slate-900 dark:text-white leading-tight">
                    Add Money
                  </h4>
                  <span className="text-[10px] font-semibold text-slate-400 mt-0.5">
                    bKash, Nagad, Rocket
                  </span>
                </button>

                {/* 7. Cash Out */}
                <button
                  type="button"
                  onClick={() => setModalState(prev => ({ ...prev, cashOut: true }))}
                  className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-emerald-500 dark:hover:border-emerald-500 shadow-xs hover:shadow-md transition-all text-center group flex flex-col items-center justify-center cursor-pointer active:scale-95"
                >
                  <div className="w-13 h-13 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-2.5 group-hover:scale-110 transition-transform">
                    <span className="text-2xl">💰</span>
                  </div>
                  <h4 className="font-extrabold text-sm text-slate-900 dark:text-white leading-tight">
                    Cash Out
                  </h4>
                  <span className="text-[10px] font-semibold text-slate-400 mt-0.5">
                    এজেন্ট ক্যাশ আউট
                  </span>
                </button>

                {/* 8. History & Statements */}
                <button
                  type="button"
                  onClick={() => setModalState(prev => ({ ...prev, history: true }))}
                  className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-purple-500 dark:hover:border-purple-500 shadow-xs hover:shadow-md transition-all text-center group flex flex-col items-center justify-center cursor-pointer active:scale-95"
                >
                  <div className="w-13 h-13 rounded-2xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 flex items-center justify-center mb-2.5 group-hover:scale-110 transition-transform">
                    <span className="text-2xl">📜</span>
                  </div>
                  <h4 className="font-extrabold text-sm text-slate-900 dark:text-white leading-tight">
                    লেনদেন ইতিহাস
                  </h4>
                  <span className="text-[10px] font-semibold text-slate-400 mt-0.5">
                    রশিদ ও স্টেটমেন্ট
                  </span>
                </button>
              </div>
            </div>

            {/* Special Drive Offer Highlight Banner */}
            {specialOffers.length > 0 && (
              <div 
                onClick={() => setModalState(prev => ({ ...prev, offers: true }))}
                className="p-4 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-rose-600 text-white shadow-lg shadow-orange-500/15 cursor-pointer hover:opacity-95 transition-all flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-white/20 flex items-center justify-center text-xl shrink-0">
                    🔥
                  </div>
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-wider bg-black/20 px-2 py-0.5 rounded-full">
                      আজকের মেগা ড্রাইভ
                    </span>
                    <h4 className="font-extrabold text-sm mt-0.5">{specialOffers[0].title}</h4>
                    <p className="text-xs text-orange-100 font-medium">{specialOffers[0].details}</p>
                  </div>
                </div>
                <div className="text-right shrink-0 pl-2">
                  <span className="text-lg font-black block">৳{specialOffers[0].offerPrice}</span>
                  <span className="text-[10px] font-bold bg-white text-rose-600 px-2 py-0.5 rounded-full">
                    ক্যাশব্যাক ৳{specialOffers[0].cashback}
                  </span>
                </div>
              </div>
            )}

            {/* Recent Transaction History Stream */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-5 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-lg bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400">
                    <History className="w-4 h-4" />
                  </div>
                  <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
                    সাম্প্রতিক লেনদেন ইতিহাস
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setModalState(prev => ({ ...prev, history: true }))}
                  className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-0.5"
                >
                  সকল দেখুন <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
                {topRecentTransactions.length === 0 ? (
                  <div className="text-center py-6 text-slate-400 text-xs">
                    এখনও কোনো লেনদেন হয়নি।
                  </div>
                ) : (
                  topRecentTransactions.map((tx) => (
                    <div
                      key={tx.id}
                      onClick={() => openReceipt(tx)}
                      className="py-3 flex items-center justify-between cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/40 rounded-xl px-2 -mx-2 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-sm shrink-0 font-bold">
                          {tx.type === 'recharge' ? '📱' : tx.type === 'minute' ? '📞' : tx.type === 'internet' ? '🌐' : tx.type === 'electricity' ? '💡' : tx.type === 'add_money' ? '💳' : '🔥'}
                        </div>
                        <div>
                          <div className="font-bold text-xs text-slate-900 dark:text-white line-clamp-1">
                            {tx.details}
                          </div>
                          <div className="text-[10px] text-slate-400 flex items-center gap-2 mt-0.5">
                            <span className="font-mono">{tx.trxId}</span>
                            <span>•</span>
                            <span>{new Date(tx.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                          </div>
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <span className={`text-xs font-black ${tx.type === 'add_money' ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-900 dark:text-white'}`}>
                          {tx.type === 'add_money' ? '+' : '-'} ৳{tx.amount}
                        </span>
                        {tx.commission > 0 && (
                          <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 block">
                            +৳{tx.commission} কমিশন
                          </span>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Quick 24/7 Helpline & WhatsApp Support banner */}
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex items-center gap-3 text-center sm:text-left">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 flex items-center justify-center font-bold shrink-0">
                  <Headphones className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-xs text-slate-900 dark:text-white">যেকোনো প্রয়োজনে আমাদের সাপোর্ট টিম পাশে আছে</h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">হটলাইন: {supportConfig.hotline} • WhatsApp: +{supportConfig.whatsappNumber}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setModalState(prev => ({ ...prev, support: true }))}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm whitespace-nowrap"
              >
                <Phone className="w-3.5 h-3.5" /> কন্টাক্ট সাপোর্ট
              </button>
            </div>
          </>
        )}
      </main>

      {/* Fixed Bottom Quick-Navigation Bar (Matching User Spec) */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 py-2 shadow-lg">
        <div className="max-w-md mx-auto px-4 flex items-center justify-around">
          <button
            type="button"
            onClick={() => {
              setCurrentView('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className={`flex flex-col items-center gap-1 text-[11px] font-bold transition-colors ${
              currentView === 'home' ? 'text-blue-600 dark:text-blue-400' : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <Home className="w-5 h-5" />
            <span>হোম</span>
          </button>

          <button
            type="button"
            onClick={() => setModalState(prev => ({ ...prev, recharge: true }))}
            className="flex flex-col items-center gap-1 text-[11px] font-bold text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
            <Smartphone className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <span>রিচার্জ</span>
          </button>

          <button
            type="button"
            onClick={() => setModalState(prev => ({ ...prev, offers: true }))}
            className="flex flex-col items-center gap-1 text-[11px] font-bold text-slate-500 hover:text-orange-500 transition-colors relative"
          >
            <Flame className="w-5 h-5 text-orange-500" />
            <span>অফার</span>
          </button>

          <button
            type="button"
            onClick={() => setModalState(prev => ({ ...prev, cashOut: true }))}
            className="flex flex-col items-center gap-1 text-[11px] font-bold text-slate-500 hover:text-emerald-600 transition-colors"
          >
            <Banknote className="w-5 h-5 text-emerald-600" />
            <span>ক্যাশ আউট</span>
          </button>

          <button
            type="button"
            onClick={() => {
              if (isAdmin) {
                setCurrentView('admin');
              } else {
                setModalState(prev => ({ ...prev, auth: true, authMode: 'admin' }));
              }
            }}
            className={`flex flex-col items-center gap-1 text-[11px] font-bold transition-colors ${
              currentView === 'admin' ? 'text-rose-600 dark:text-rose-400' : 'text-slate-500 hover:text-rose-600'
            }`}
          >
            <Shield className="w-5 h-5 text-rose-500" />
            <span>অ্যাডমিন</span>
          </button>
        </div>
      </nav>

      {/* MODALS */}
      <MobileRechargeModal
        isOpen={modalState.recharge}
        onClose={() => setModalState(prev => ({ ...prev, recharge: false }))}
        onSuccessReceipt={openReceipt}
      />

      <MinutePackagesModal
        isOpen={modalState.minute}
        onClose={() => setModalState(prev => ({ ...prev, minute: false }))}
        onSuccessReceipt={openReceipt}
      />

      <InternetPackagesModal
        isOpen={modalState.internet}
        onClose={() => setModalState(prev => ({ ...prev, internet: false }))}
        onSuccessReceipt={openReceipt}
      />

      <SpecialOffersModal
        isOpen={modalState.offers}
        onClose={() => setModalState(prev => ({ ...prev, offers: false }))}
        onSuccessReceipt={openReceipt}
      />

      <ElectricityBillModal
        isOpen={modalState.electricity}
        onClose={() => setModalState(prev => ({ ...prev, electricity: false }))}
        onSuccessReceipt={openReceipt}
      />

      <AddMoneyModal
        isOpen={modalState.addMoney}
        onClose={() => setModalState(prev => ({ ...prev, addMoney: false }))}
      />

      <CashOutModal
        isOpen={modalState.cashOut}
        onClose={() => setModalState(prev => ({ ...prev, cashOut: false }))}
        onSuccessReceipt={openReceipt}
      />

      {/* Transaction History Modal */}
      <TransactionHistoryModal
        isOpen={modalState.history}
        onClose={() => setModalState(prev => ({ ...prev, history: false }))}
        onSelectReceipt={openReceipt}
      />

      {/* Receipt Modal */}
      <ReceiptModal
        isOpen={modalState.receipt}
        onClose={() => setModalState(prev => ({ ...prev, receipt: false }))}
        transaction={activeReceipt}
      />

      {/* Auth Modal */}
      <AuthModal
        isOpen={modalState.auth}
        onClose={() => setModalState(prev => ({ ...prev, auth: false }))}
        initialMode={modalState.authMode}
      />

      {/* Profile Modal */}
      <ProfileModal
        isOpen={modalState.profile}
        onClose={() => setModalState(prev => ({ ...prev, profile: false }))}
      />

      {/* Notification Modal */}
      <NotificationModal
        isOpen={modalState.notifications}
        onClose={() => setModalState(prev => ({ ...prev, notifications: false }))}
      />

      {/* Live Chat Widget */}
      <LiveChatWidget
        isOpen={modalState.liveChat}
        onClose={() => setModalState(prev => ({ ...prev, liveChat: false }))}
      />

      {/* Support Contacts Modal */}
      <SupportContactsModal
        isOpen={modalState.support}
        onClose={() => setModalState(prev => ({ ...prev, support: false }))}
        onOpenLiveChat={() => setModalState(prev => ({ ...prev, liveChat: true }))}
      />
    </div>
  );
}

export default function App() {
  return (
    <TelecomProvider>
      <TelecomApp />
    </TelecomProvider>
  );
}
