import React, { useState } from 'react';
import { useTelecom } from '../../context/TelecomContext';
import { AVATAR_OPTIONS } from '../../data/initialData';
import { X, LogIn, UserPlus, Shield, User, Smartphone, Lock, Mail, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: 'login' | 'register' | 'admin';
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, initialMode = 'login' }) => {
  const { loginUser, registerUser, loginAdmin, users, showToast } = useTelecom();

  const [mode, setMode] = useState<'login' | 'register' | 'admin'>(initialMode);
  
  // User Login Form
  const [identifier, setIdentifier] = useState('01712345678');
  const [pin, setPin] = useState('1234');

  // Register Form
  const [regName, setRegName] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPin, setRegPin] = useState('1234');
  const [regAvatar, setRegAvatar] = useState(AVATAR_OPTIONS[0]);

  // Admin Login Form
  const [adminUser, setAdminUser] = useState('PORITOSH');
  const [adminPass, setAdminPass] = useState('PORITOSH@247');

  if (!isOpen) return null;

  const handleUserLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier || !pin) {
      showToast('সকল তথ্য পূরণ করুন।', 'error');
      return;
    }
    const success = loginUser(identifier, pin);
    if (success) {
      onClose();
    }
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName || !regPhone || !regPin) {
      showToast('নাম, মোবাইল নাম্বার এবং পিন প্রদান আবশ্যক।', 'error');
      return;
    }
    const res = registerUser({
      name: regName,
      phone: regPhone,
      email: regEmail,
      pin: regPin,
      avatar: regAvatar
    });
    if (res.success) {
      onClose();
    } else {
      showToast(res.message, 'error');
    }
  };

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const success = loginAdmin(adminUser, adminPass);
    if (success) {
      onClose();
    }
  };

  const fillDemoUser = (u: typeof users[0]) => {
    setIdentifier(u.phone);
    setPin(u.pin);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-md w-full overflow-hidden shadow-2xl"
      >
        {/* Top Header */}
        <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600 text-white p-4 flex items-center justify-between">
          <div>
            <h3 className="font-bold text-base">PORITOSH TELECOM</h3>
            <p className="text-xs text-blue-100">
              {mode === 'login' ? 'গ্রাহক লগইন (User Login)' : mode === 'register' ? 'নতুন একাউন্ট নিবন্ধন (Register)' : 'অ্যাডমিন কন্ট্রোল প্যানেল লগইন'}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mode Tabs */}
        <div className="flex border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-xs font-bold">
          <button
            type="button"
            onClick={() => setMode('login')}
            className={`flex-1 py-3 text-center border-b-2 flex items-center justify-center gap-1.5 transition-colors ${
              mode === 'login'
                ? 'border-blue-600 text-blue-600 dark:text-blue-400 bg-white dark:bg-slate-800/60'
                : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
            }`}
          >
            <LogIn className="w-3.5 h-3.5" /> লগইন
          </button>
          <button
            type="button"
            onClick={() => setMode('register')}
            className={`flex-1 py-3 text-center border-b-2 flex items-center justify-center gap-1.5 transition-colors ${
              mode === 'register'
                ? 'border-blue-600 text-blue-600 dark:text-blue-400 bg-white dark:bg-slate-800/60'
                : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
            }`}
          >
            <UserPlus className="w-3.5 h-3.5" /> রেজিস্ট্রেশন
          </button>
          <button
            type="button"
            onClick={() => setMode('admin')}
            className={`flex-1 py-3 text-center border-b-2 flex items-center justify-center gap-1.5 transition-colors ${
              mode === 'admin'
                ? 'border-rose-600 text-rose-600 dark:text-rose-400 bg-white dark:bg-slate-800/60'
                : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
            }`}
          >
            <Shield className="w-3.5 h-3.5" /> অ্যাডমিন
          </button>
        </div>

        {/* Form area */}
        <div className="p-5 space-y-4">
          {mode === 'login' && (
            <form onSubmit={handleUserLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                  মোবাইল নম্বর / কাস্টমার আইডি (Customer ID):
                </label>
                <div className="relative">
                  <Smartphone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    placeholder="017XXXXXXXX বা PT-7701"
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                  ৪ ডিজিট একাউন্ট পিন (PIN):
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    maxLength={6}
                    value={pin}
                    onChange={(e) => setPin(e.target.value)}
                    placeholder="PIN নম্বর (যেমন: 1234)"
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm font-bold tracking-widest outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-md shadow-blue-600/20 transition-all flex items-center justify-center gap-1.5"
              >
                <LogIn className="w-4 h-4" /> লগইন করুন
              </button>

              {/* Demo users fast picker */}
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 block mb-1.5">
                  দ্রুত টেস্ট ডেমো অ্যাকাউন্ট:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {users.slice(0, 3).map((u) => (
                    <button
                      key={u.id}
                      type="button"
                      onClick={() => fillDemoUser(u)}
                      className="px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:border-blue-400 text-slate-700 dark:text-slate-300 text-xs font-medium flex items-center gap-1.5"
                    >
                      <img src={u.avatar} alt={u.name} className="w-4 h-4 rounded-full object-cover" />
                      <span>{u.name.split(' ')[0]} ({u.customerId})</span>
                    </button>
                  ))}
                </div>
              </div>
            </form>
          )}

          {mode === 'register' && (
            <form onSubmit={handleRegister} className="space-y-3.5">
              {/* Profile Avatar Selection */}
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">
                  প্রোফাইল ছবি নির্বাচন করুন:
                </label>
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {AVATAR_OPTIONS.map((av, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setRegAvatar(av)}
                      className={`relative rounded-full p-0.5 shrink-0 transition-transform ${
                        regAvatar === av ? 'ring-2 ring-blue-500 scale-105' : 'opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img src={av} alt="avatar" className="w-9 h-9 rounded-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                  আপনার পূর্ণ নাম:
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    placeholder="যেমন: মোঃ সাকিব হাসান"
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-xs outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                  মোবাইল নম্বর (১১ ডিজিট):
                </label>
                <div className="relative">
                  <Smartphone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    maxLength={11}
                    value={regPhone}
                    onChange={(e) => setRegPhone(e.target.value)}
                    placeholder="01XXXXXXXXX"
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-xs outline-none focus:ring-2 focus:ring-blue-500 font-mono"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                  ইমেইল ঠিকানা (ঐচ্ছিক):
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    placeholder="you@email.com"
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-xs outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                  ৪ ডিজিট নতুন পিন (PIN):
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    maxLength={6}
                    value={regPin}
                    onChange={(e) => setRegPin(e.target.value)}
                    placeholder="যেমন: 1234"
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-xs font-bold tracking-widest outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
              </div>

              <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-300 text-[11px] flex items-center gap-1.5 font-medium">
                <Sparkles className="w-4 h-4 shrink-0 text-emerald-500" />
                <span>নতুন একাউন্ট খুললেই পাচ্ছেন <strong>৳১০০</strong> ফ্রি ওয়েলকাম ব্যালেন্স!</span>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-md shadow-blue-600/20 transition-all flex items-center justify-center gap-1.5"
              >
                <UserPlus className="w-4 h-4" /> একাউন্ট তৈরি করুন
              </button>
            </form>
          )}

          {mode === 'admin' && (
            <form onSubmit={handleAdminLogin} className="space-y-4">
              <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900 text-rose-700 dark:text-rose-300 text-xs">
                <p className="font-bold flex items-center gap-1">
                  <Shield className="w-4 h-4 text-rose-500" /> অ্যাডমিন ক্রেডেনশিয়ালস (Demo Login):
                </p>
                <p className="mt-1">ইউজারনেম: <strong>PORITOSH</strong></p>
                <p>পাসওয়ার্ড: <strong>PORITOSH@247</strong></p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                  অ্যাডমিন ইউজারনেম (Admin Username):
                </label>
                <input
                  type="text"
                  value={adminUser}
                  onChange={(e) => setAdminUser(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm outline-none focus:ring-2 focus:ring-rose-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                  অ্যাডমিন পাসওয়ার্ড (Admin Password):
                </label>
                <input
                  type="password"
                  value={adminPass}
                  onChange={(e) => setAdminPass(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm font-mono outline-none focus:ring-2 focus:ring-rose-500"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-sm shadow-md shadow-rose-600/20 transition-all flex items-center justify-center gap-1.5"
              >
                <Shield className="w-4 h-4" /> অ্যাডমিন ড্যাশবোর্ডে প্রবেশ
              </button>
            </form>
          )}
        </div>
      </motion.div>
    </div>
  );
};
