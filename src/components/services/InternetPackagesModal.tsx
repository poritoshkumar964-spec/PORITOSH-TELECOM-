import React, { useState } from 'react';
import { useTelecom } from '../../context/TelecomContext';
import { MobilePackage, Operator, Transaction } from '../../types';
import { X, Globe, Sparkles, Clock, Check, Search, ShieldCheck, Wifi } from 'lucide-react';
import { motion } from 'motion/react';

interface InternetPackagesModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccessReceipt: (tx: Transaction) => void;
}

const OPERATORS: (Operator | 'ALL')[] = ['ALL', 'GP', 'Robi', 'Banglalink', 'Teletalk'];

export const InternetPackagesModal: React.FC<InternetPackagesModalProps> = ({ isOpen, onClose, onSuccessReceipt }) => {
  const { packages, currentUser, buyPackage, showToast } = useTelecom();

  const [selectedOp, setSelectedOp] = useState<Operator | 'ALL'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPkg, setSelectedPkg] = useState<MobilePackage | null>(null);
  const [recipientNumber, setRecipientNumber] = useState('');
  const [pin, setPin] = useState('');
  const [showConfirm, setShowConfirm] = useState(false);

  if (!isOpen) return null;

  const internetPackages = packages.filter(
    (p) => (p.type === 'internet' || p.type === 'combo') && p.isActive && (selectedOp === 'ALL' || p.operator === selectedOp)
  ).filter((p) => 
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    p.operator.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSelectPackage = (pkg: MobilePackage) => {
    setSelectedPkg(pkg);
    setRecipientNumber(currentUser?.phone || '');
    setPin('');
    setShowConfirm(true);
  };

  const handleConfirmPurchase = () => {
    if (!selectedPkg) return;
    if (!recipientNumber || recipientNumber.length < 11) {
      showToast('সঠিক ১১ ডিজিটের মোবাইল নম্বর লিখুন।', 'error');
      return;
    }
    if (!pin) {
      showToast('আপনার পিন (PIN) লিখুন।', 'error');
      return;
    }

    const res = buyPackage({
      packageId: selectedPkg.id,
      number: recipientNumber,
      pin
    });

    if (res.success && res.transaction) {
      setShowConfirm(false);
      onClose();
      onSuccessReceipt(res.transaction);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-xl w-full overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-white/15">
              <Globe className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base">ইন্টারনেট ডাটা প্যাক (Internet Packages)</h3>
              <p className="text-xs text-indigo-100">সুপারফাস্ট 4G / 4.5G ডাটা বান্ডেল ও ক্যাশব্যাক</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filters */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 space-y-3 shrink-0 bg-slate-50 dark:bg-slate-900">
          {/* Operator Chips */}
          <div className="flex gap-1.5 overflow-x-auto pb-1">
            {OPERATORS.map((op) => (
              <button
                key={op}
                type="button"
                onClick={() => setSelectedOp(op)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  selectedOp === op
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                    : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-slate-300'
                }`}
              >
                {op === 'ALL' ? 'সকল অপারেটর' : op}
              </button>
            ))}
          </div>

          {/* Search bar */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ডাটা পরিমাণ বা মেয়াদ খুঁজুন (যেমন: 30GB, 50GB)..."
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-xs outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Package List */}
        <div className="p-4 overflow-y-auto space-y-3 flex-1">
          {internetPackages.length === 0 ? (
            <div className="text-center py-10 text-slate-400 text-sm">
              কোনো ইন্টারনেট প্যাকেজ পাওয়া যায়নি।
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {internetPackages.map((pkg) => (
                <div
                  key={pkg.id}
                  className="p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/80 hover:border-blue-500 dark:hover:border-blue-500 transition-all flex flex-col justify-between group shadow-sm hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[11px] font-black px-2 py-0.5 rounded-md bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300">
                        {pkg.operator}
                      </span>
                      {pkg.commission > 0 && (
                        <span className="text-[11px] font-bold text-amber-600 dark:text-amber-400 flex items-center gap-0.5">
                          <Sparkles className="w-3 h-3" /> ক্যাশব্যাক ৳{pkg.commission}
                        </span>
                      )}
                    </div>
                    <h4 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors flex items-center gap-1.5">
                      <Wifi className="w-3.5 h-3.5 text-blue-500 shrink-0" /> {pkg.title}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                      {pkg.description}
                    </p>
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between">
                    <div>
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-base font-extrabold text-blue-600 dark:text-blue-400">
                          ৳{pkg.offerPrice}
                        </span>
                        {pkg.regularPrice > pkg.offerPrice && (
                          <span className="text-xs line-through text-slate-400">
                            ৳{pkg.regularPrice}
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] text-slate-400 flex items-center gap-1 mt-0.5">
                        <Clock className="w-3 h-3" /> {pkg.validityText}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleSelectPackage(pkg)}
                      className="px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-600/20 transition-all flex items-center gap-1"
                    >
                      কিনুন <Check className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Buy Confirmation Modal overlay */}
        {showConfirm && selectedPkg && (
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm z-20 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 max-w-sm w-full shadow-2xl space-y-4"
            >
              <div className="flex justify-between items-center pb-2 border-b border-slate-100 dark:border-slate-800">
                <h4 className="font-bold text-sm text-slate-900 dark:text-white">ইন্টারনেট প্যাক ক্রয় নিশ্চিতকরণ</h4>
                <button onClick={() => setShowConfirm(false)} className="p-1 rounded text-slate-400 hover:text-slate-600">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900 text-xs space-y-1.5">
                <div className="font-bold text-slate-900 dark:text-white text-sm">{selectedPkg.title}</div>
                <div className="flex justify-between text-slate-600 dark:text-slate-300">
                  <span>অপারেটর ও মেয়াদ:</span>
                  <span className="font-semibold">{selectedPkg.operator} ({selectedPkg.validityText})</span>
                </div>
                <div className="flex justify-between text-slate-600 dark:text-slate-300">
                  <span>মূল্য:</span>
                  <span className="font-extrabold text-blue-600 dark:text-blue-400">৳{selectedPkg.offerPrice}</span>
                </div>
                {selectedPkg.commission > 0 && (
                  <div className="flex justify-between text-amber-600 dark:text-amber-400 font-bold">
                    <span>কমিশন ক্যাশব্যাক:</span>
                    <span>+ ৳{selectedPkg.commission}</span>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                  মোবাইল নম্বর (১১ ডিজিট):
                </label>
                <input
                  type="tel"
                  maxLength={11}
                  value={recipientNumber}
                  onChange={(e) => setRecipientNumber(e.target.value)}
                  placeholder="01XXXXXXXXX"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-mono text-sm font-semibold outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                  আপনার ৪ ডিজিট একাউন্ট পিন (PIN):
                </label>
                <input
                  type="password"
                  maxLength={6}
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="PIN লিখুন"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-center tracking-widest text-base font-bold outline-none focus:ring-2 focus:ring-blue-500"
                  autoFocus
                />
                <p className="text-[10px] text-slate-400 text-center mt-1">ডেমো পিন: 1234</p>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowConfirm(false)}
                  className="flex-1 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  বাতিল
                </button>
                <button
                  type="button"
                  onClick={handleConfirmPurchase}
                  className="flex-1 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md shadow-blue-600/25 flex items-center justify-center gap-1"
                >
                  <ShieldCheck className="w-4 h-4" /> নিশ্চিত করুন
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </motion.div>
    </div>
  );
};
