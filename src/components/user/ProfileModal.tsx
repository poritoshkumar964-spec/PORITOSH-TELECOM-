import React, { useState } from 'react';
import { useTelecom } from '../../context/TelecomContext';
import { AVATAR_OPTIONS } from '../../data/initialData';
import { X, User, Phone, Mail, Lock, ShieldCheck, Camera, Check, Calendar, Hash } from 'lucide-react';
import { motion } from 'motion/react';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({ isOpen, onClose }) => {
  const { currentUser, updateUserProfile, showToast } = useTelecom();

  if (!isOpen || !currentUser) return null;

  const [name, setName] = useState(currentUser.name);
  const [phone, setPhone] = useState(currentUser.phone);
  const [email, setEmail] = useState(currentUser.email);
  const [avatar, setAvatar] = useState(currentUser.avatar);
  const [customAvatarUrl, setCustomAvatarUrl] = useState('');
  const [currentPin, setCurrentPin] = useState('');
  const [newPin, setNewPin] = useState('');
  const [showCustomUrlInput, setShowCustomUrlInput] = useState(false);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      showToast('নাম খালি রাখা যাবে না।', 'error');
      return;
    }

    const updates: Partial<typeof currentUser> = {
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      avatar: avatar
    };

    if (newPin) {
      if (currentPin !== currentUser.pin) {
        showToast('বর্তমান পিন (Current PIN) সঠিক নয়!', 'error');
        return;
      }
      if (newPin.length < 4) {
        showToast('নতুন পিন কমপক্ষে ৪ ডিজিট হতে হবে।', 'error');
        return;
      }
      updates.pin = newPin;
    }

    updateUserProfile(currentUser.id, updates);
    onClose();
  };

  const applyCustomUrl = () => {
    if (customAvatarUrl.trim()) {
      setAvatar(customAvatarUrl.trim());
      setShowCustomUrlInput(false);
      showToast('কাস্টম ছবি সেট করা হয়েছে।', 'success');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-md w-full overflow-hidden shadow-2xl"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <User className="w-5 h-5" />
            <div>
              <h3 className="font-bold text-base">আমার প্রোফাইল ও অ্যাকাউন্ট</h3>
              <p className="text-xs text-blue-100">কাস্টমার আইডি ও সিকিউরিটি তথ্য</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <form onSubmit={handleSaveProfile} className="p-5 space-y-4 max-h-[80vh] overflow-y-auto">
          {/* Profile Picture Card */}
          <div className="flex flex-col items-center p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
            <div className="relative group">
              <img
                src={avatar}
                alt={name}
                className="w-20 h-20 rounded-full object-cover border-4 border-white dark:border-slate-700 shadow-md"
              />
              <button
                type="button"
                onClick={() => setShowCustomUrlInput(!showCustomUrlInput)}
                className="absolute bottom-0 right-0 p-1.5 rounded-full bg-blue-600 text-white hover:bg-blue-700 shadow"
                title="Change Photo URL"
              >
                <Camera className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="mt-2 text-center">
              <h4 className="font-bold text-base text-slate-900 dark:text-white">{currentUser.name}</h4>
              <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 text-xs font-bold mt-1">
                <Hash className="w-3 h-3" /> আইডি: {currentUser.customerId}
              </div>
            </div>

            {/* Avatar Selector */}
            <div className="mt-3 w-full">
              <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 block mb-1.5 text-center">
                প্রোফাইল অবতার নির্বাচন করুন:
              </span>
              <div className="flex justify-center gap-2 overflow-x-auto py-1">
                {AVATAR_OPTIONS.map((av, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setAvatar(av)}
                    className={`relative rounded-full p-0.5 transition-transform ${
                      avatar === av ? 'ring-2 ring-blue-500 scale-110' : 'opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={av} alt="avatar" className="w-8 h-8 rounded-full object-cover" />
                    {avatar === av && (
                      <span className="absolute bottom-0 right-0 bg-blue-500 text-white rounded-full p-0.5">
                        <Check className="w-2 h-2" />
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {showCustomUrlInput && (
              <div className="mt-3 w-full flex gap-1.5">
                <input
                  type="url"
                  value={customAvatarUrl}
                  onChange={(e) => setCustomAvatarUrl(e.target.value)}
                  placeholder="https://example.com/photo.jpg"
                  className="flex-1 px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs outline-none focus:ring-1 focus:ring-blue-500"
                />
                <button
                  type="button"
                  onClick={applyCustomUrl}
                  className="px-3 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-semibold"
                >
                  সেট
                </button>
              </div>
            )}
          </div>

          {/* User Details */}
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                পূর্ণ নাম:
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-xs outline-none focus:ring-2 focus:ring-blue-500 font-semibold"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                মোবাইল নম্বর:
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-xs font-mono outline-none focus:ring-2 focus:ring-blue-500 font-semibold"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                ইমেইল:
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-xs outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>

          {/* Change PIN section */}
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 space-y-2.5">
            <h5 className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-blue-500" /> পিন (PIN) পরিবর্তন করুন (ঐচ্ছিক)
            </h5>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[11px] text-slate-500 dark:text-slate-400 mb-1">বর্তমান পিন:</label>
                <input
                  type="password"
                  maxLength={6}
                  value={currentPin}
                  onChange={(e) => setCurrentPin(e.target.value)}
                  placeholder="পুরাতন PIN"
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-mono tracking-widest outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-[11px] text-slate-500 dark:text-slate-400 mb-1">নতুন পিন:</label>
                <input
                  type="password"
                  maxLength={6}
                  value={newPin}
                  onChange={(e) => setNewPin(e.target.value)}
                  placeholder="নতুন ৪ ডিজিট PIN"
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-mono tracking-widest outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-md shadow-blue-600/20 flex items-center justify-center gap-1.5 transition-all"
            >
              <ShieldCheck className="w-4 h-4" /> পরিবর্তন সংরক্ষণ করুন
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};
