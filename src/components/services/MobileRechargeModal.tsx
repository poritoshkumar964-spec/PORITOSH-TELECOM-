import React, { useState, useEffect } from 'react';
import { useTelecom } from '../../context/TelecomContext';
import { Operator, Transaction } from '../../types';
import { X, Smartphone, Sparkles, ShieldCheck, ArrowRight, Wallet } from 'lucide-react';
import { motion } from 'motion/react';

interface MobileRechargeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccessReceipt: (tx: Transaction) => void;
}

const OPERATORS: { key: Operator; name: string; color: string; bg: string; border: string; logoText: string }[] = [
  { key: 'GP', name: 'Grameenphone', color: 'text-sky-500', bg: 'bg-sky-50 dark:bg-sky-950/40', border: 'border-sky-500', logoText: 'GP' },
  { key: 'Robi', name: 'Robi', color: 'text-rose-500', bg: 'bg-rose-50 dark:bg-rose-950/40', border: 'border-rose-500', logoText: 'Robi' },
  { key: 'Banglalink', name: 'Banglalink', color: 'text-amber-500', bg: 'bg-amber-50 dark:bg-amber-950/40', border: 'border-amber-500', logoText: 'BL' },
  { key: 'Teletalk', name: 'Teletalk', color: 'text-emerald-500', bg: 'bg-emerald-50 dark:bg-emerald-950/40', border: 'border-emerald-500', logoText: 'TT' },
  { key: 'Skitto', name: 'Skitto', color: 'text-purple-500', bg: 'bg-purple-50 dark:bg-purple-950/40', border: 'border-purple-500', logoText: 'Skitto' }
];

const QUICK_AMOUNTS = [20, 50, 100, 200, 300, 500, 1000];

export const MobileRechargeModal: React.FC<MobileRechargeModalProps> = ({ isOpen, onClose, onSuccessReceipt }) => {
  const { currentUser, performRecharge, supportConfig, showToast } = useTelecom();

  const [operator, setOperator] = useState<Operator>('GP');
  const [number, setNumber] = useState('');
  const [amount, setAmount] = useState<number | ''>('');
  const [type, setType] = useState<'prepaid' | 'postpaid'>('prepaid');
  const [pin, setPin] = useState('');
  const [step, setStep] = useState<1 | 2>(1); // Step 1: details, Step 2: PIN confirmation

  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setPin('');
      if (currentUser?.phone && !number) {
        setNumber(currentUser.phone);
        detectOperator(currentUser.phone);
      }
    }
  }, [isOpen]);

  const detectOperator = (num: string) => {
    const clean = num.replace(/\s+/g, '');
    if (clean.startsWith('017') || clean.startsWith('013')) {
      setOperator('GP');
    } else if (clean.startsWith('018')) {
      setOperator('Robi');
    } else if (clean.startsWith('019') || clean.startsWith('014')) {
      setOperator('Banglalink');
    } else if (clean.startsWith('015')) {
      setOperator('Teletalk');
    } else if (clean.startsWith('016')) {
      setOperator('Robi');
    }
  };

  const handleNumberChange = (val: string) => {
    setNumber(val);
    detectOperator(val);
  };

  const numAmount = typeof amount === 'number' ? amount : 0;
  const commission = Number(((numAmount * supportConfig.rechargeCommissionRate) / 1000).toFixed(2));
  const payable = numAmount > 0 ? numAmount : 0;

  const handleNext = () => {
    if (!currentUser) {
      showToast('অনুগ্রহ করে প্রথমে লগইন করুন।', 'error');
      return;
    }
    if (!number || number.length < 11) {
      showToast('সঠিক ১১ ডিজিটের মোবাইল নম্বর লিখুন।', 'error');
      return;
    }
    if (!numAmount || numAmount < 10) {
      showToast('সর্বনিম্ন রিচার্জ পরিমাণ ৳১০ টাকা।', 'error');
      return;
    }
    if (currentUser.balance < numAmount) {
      showToast(`পর্যাপ্ত ব্যালেন্স নেই! আপনার ব্যালেন্স ৳${currentUser.balance}`, 'error');
      return;
    }
    setStep(2);
  };

  const handleConfirmRecharge = () => {
    if (!pin) {
      showToast('আপনার পিন (PIN) নম্বর লিখুন।', 'error');
      return;
    }

    const res = performRecharge({
      operator,
      number,
      amount: numAmount,
      type,
      pin
    });

    if (res.success && res.transaction) {
      onClose();
      onSuccessReceipt(res.transaction);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-md w-full overflow-hidden shadow-2xl"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-white/15">
              <Smartphone className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base">মোবাইল রিচার্জ (Mobile Recharge)</h3>
              <p className="text-xs text-cyan-100">তাৎক্ষণিক রিচার্জ ও নিশ্চিত অটো কমিশন</p>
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
        <div className="p-5 space-y-4">
          {/* Balance info */}
          {currentUser && (
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-sm">
              <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                <Wallet className="w-4 h-4 text-blue-500" />
                <span>বর্তমান ব্যালেন্স:</span>
              </div>
              <span className="font-extrabold text-blue-600 dark:text-blue-400">৳{currentUser.balance.toLocaleString()}</span>
            </div>
          )}

          {step === 1 ? (
            <>
              {/* Operator Selection */}
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-2">
                  অপারেটর নির্বাচন করুন:
                </label>
                <div className="grid grid-cols-5 gap-2">
                  {OPERATORS.map((op) => {
                    const isSelected = operator === op.key;
                    return (
                      <button
                        key={op.key}
                        type="button"
                        onClick={() => setOperator(op.key)}
                        className={`p-2.5 rounded-xl border flex flex-col items-center justify-center transition-all ${
                          isSelected
                            ? `${op.bg} ${op.border} ring-2 ring-blue-500 font-bold shadow-sm`
                            : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-slate-300'
                        }`}
                      >
                        <span className={`text-xs font-black ${op.color}`}>{op.logoText}</span>
                        <span className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">{op.key}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Mobile Number */}
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                  মোবাইল নম্বর (১১ ডিজিট):
                </label>
                <div className="relative">
                  <input
                    type="tel"
                    maxLength={11}
                    value={number}
                    onChange={(e) => handleNumberChange(e.target.value)}
                    placeholder="017XXXXXXXX"
                    className="w-full pl-3 pr-20 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-mono text-base font-semibold focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                  <div className="absolute right-2 top-1/2 -translate-y-1/2">
                    <span className="text-xs font-bold px-2 py-1 rounded bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300">
                      {operator}
                    </span>
                  </div>
                </div>
              </div>

              {/* Prepaid / Postpaid */}
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setType('prepaid')}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-all ${
                    type === 'prepaid'
                      ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                      : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800'
                  }`}
                >
                  প্রিপেইড (Prepaid)
                </button>
                <button
                  type="button"
                  onClick={() => setType('postpaid')}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-all ${
                    type === 'postpaid'
                      ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                      : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800'
                  }`}
                >
                  পোস্টপেইড (Postpaid)
                </button>
              </div>

              {/* Amount */}
              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                    রিচার্জ পরিমাণ (টাকা):
                  </label>
                  {numAmount > 0 && (
                    <span className="text-xs text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5" /> কমিশন: +৳{commission}
                    </span>
                  )}
                </div>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-slate-400 text-lg">৳</span>
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value === '' ? '' : Number(e.target.value))}
                    placeholder="পরিমাণ লিখুন (যেমন: 100)"
                    className="w-full pl-8 pr-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-bold text-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>

                {/* Quick amounts */}
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {QUICK_AMOUNTS.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => setAmount(q)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors ${
                        amount === q
                          ? 'bg-blue-100 dark:bg-blue-950 border-blue-500 text-blue-700 dark:text-blue-300 font-bold'
                          : 'border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      ৳{q}
                    </button>
                  ))}
                </div>
              </div>

              {/* Next Button */}
              <button
                type="button"
                onClick={handleNext}
                className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold flex items-center justify-center gap-2 shadow-lg shadow-blue-600/25 transition-all text-sm"
              >
                পরবর্তী ধাপ <ArrowRight className="w-4 h-4" />
              </button>
            </>
          ) : (
            /* Step 2: PIN Confirmation */
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-500 dark:text-slate-400">অপারেটর:</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">{operator} ({type === 'prepaid' ? 'প্রিপেইড' : 'পোস্টপেইড'})</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 dark:text-slate-400">মোবাইল নম্বর:</span>
                  <span className="font-mono font-bold text-slate-900 dark:text-white">{number}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 dark:text-slate-400">রিচার্জ পরিমাণ:</span>
                  <span className="font-extrabold text-blue-600 dark:text-blue-400">৳{numAmount}</span>
                </div>
                <div className="flex justify-between text-emerald-600 dark:text-emerald-400 font-medium">
                  <span>অর্জিত কমিশন:</span>
                  <span className="font-bold">+৳{commission}</span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                  আপনার ৪ ডিজিট একাউন্ট পিন (PIN) দিন:
                </label>
                <input
                  type="password"
                  maxLength={6}
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="PIN লিখুন (যেমন: 1234)"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-center tracking-widest text-lg font-bold focus:ring-2 focus:ring-blue-500 outline-none"
                  autoFocus
                />
                <p className="text-[11px] text-slate-400 text-center mt-1">ডেমো পিন: 1234</p>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="flex-1 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold text-sm transition-colors"
                >
                  ফিরে যান
                </button>
                <button
                  type="button"
                  onClick={handleConfirmRecharge}
                  className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-lg shadow-emerald-600/25 transition-all flex items-center justify-center gap-1.5"
                >
                  <ShieldCheck className="w-4 h-4" /> রিচার্জ নিশ্চিত করুন
                </button>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};
