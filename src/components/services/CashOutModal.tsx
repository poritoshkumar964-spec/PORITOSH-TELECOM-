import React, { useState } from 'react';
import { useTelecom } from '../../context/TelecomContext';
import { PaymentMethod, Transaction } from '../../types';
import { X, Banknote, ShieldCheck, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface CashOutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccessReceipt: (tx: Transaction) => void;
}

const METHODS: { key: PaymentMethod; name: string; color: string; bg: string; border: string; logoText: string }[] = [
  { key: 'bKash', name: 'বিকাশ (bKash)', color: 'text-pink-600', bg: 'bg-pink-50 dark:bg-pink-950/40', border: 'border-pink-500', logoText: 'bKash' },
  { key: 'Nagad', name: 'নগদ (Nagad)', color: 'text-orange-600', bg: 'bg-orange-50 dark:bg-orange-950/40', border: 'border-orange-500', logoText: 'Nagad' },
  { key: 'Rocket', name: 'রকেট (Rocket)', color: 'text-purple-600', bg: 'bg-purple-50 dark:bg-purple-950/40', border: 'border-purple-500', logoText: 'Rocket' },
  { key: 'Upay', name: 'উপায় (Upay)', color: 'text-blue-600', bg: 'bg-blue-50 dark:bg-blue-950/40', border: 'border-blue-500', logoText: 'Upay' }
];

export const CashOutModal: React.FC<CashOutModalProps> = ({ isOpen, onClose, onSuccessReceipt }) => {
  const { currentUser, submitCashOutRequest, showToast } = useTelecom();

  const [method, setMethod] = useState<PaymentMethod>('bKash');
  const [agentNumber, setAgentNumber] = useState('');
  const [amount, setAmount] = useState<number | ''>('');
  const [pin, setPin] = useState('');
  const [step, setStep] = useState<1 | 2>(1);

  if (!isOpen) return null;

  const numAmount = typeof amount === 'number' ? amount : 0;
  const cashOutFee = Number((numAmount * 0.015).toFixed(2)); // 1.5% fee
  const totalDebit = Number((numAmount + cashOutFee).toFixed(2));

  const handleNext = () => {
    if (!currentUser) {
      showToast('অনুগ্রহ করে প্রথমে লগইন করুন।', 'error');
      return;
    }
    if (!agentNumber || agentNumber.length < 11) {
      showToast('সঠিক ১১ ডিজিটের এজেন্ট নম্বর লিখুন।', 'error');
      return;
    }
    if (!numAmount || numAmount < 50) {
      showToast('সর্বনিম্ন ক্যাশ আউট পরিমাণ ৳৫০ টাকা।', 'error');
      return;
    }
    if (currentUser.balance < totalDebit) {
      showToast(`পর্যাপ্ত ব্যালেন্স নেই! মোট প্রয়োজন ৳${totalDebit}, আপনার ব্যালেন্স ৳${currentUser.balance}`, 'error');
      return;
    }
    setStep(2);
  };

  const handleConfirmCashOut = () => {
    if (!pin) {
      showToast('আপনার পিন (PIN) লিখুন।', 'error');
      return;
    }

    const res = submitCashOutRequest({
      method,
      agentNumber,
      amount: numAmount,
      pin
    });

    if (res.success && res.transaction) {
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
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-md w-full overflow-hidden shadow-2xl"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-600 to-green-700 text-white p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-white/15">
              <Banknote className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base">Cash Out (ক্যাশ আউট)</h3>
              <p className="text-xs text-emerald-100">bKash, Nagad, Rocket ও Upay এজেন্ট ক্যাশ আউট</p>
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
          {step === 1 ? (
            <>
              {/* Method Selector */}
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">
                  এজেন্ট মাধ্যম নির্বাচন করুন:
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {METHODS.map((m) => {
                    const isSelected = method === m.key;
                    return (
                      <button
                        key={m.key}
                        type="button"
                        onClick={() => setMethod(m.key)}
                        className={`py-2 rounded-xl border flex flex-col items-center justify-center transition-all ${
                          isSelected
                            ? `${m.bg} ${m.border} ring-2 ring-emerald-500 font-bold shadow-sm`
                            : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        <span className={`text-xs font-extrabold ${m.color}`}>{m.logoText}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Agent Number */}
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                  এজেন্ট মোবাইল নম্বর (Agent Mobile):
                </label>
                <input
                  type="tel"
                  maxLength={11}
                  value={agentNumber}
                  onChange={(e) => setAgentNumber(e.target.value)}
                  placeholder="01XXXXXXXXX"
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-mono text-sm font-semibold outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              {/* Amount */}
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                  ক্যাশ আউট পরিমাণ (টাকা):
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-slate-400">৳</span>
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value === '' ? '' : Number(e.target.value))}
                    placeholder="পরিমাণ লিখুন (যেমন: 500)"
                    className="w-full pl-8 pr-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-bold text-base outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              {/* Fee summary breakdown */}
              {numAmount > 0 && (
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs space-y-1.5">
                  <div className="flex justify-between text-slate-600 dark:text-slate-300">
                    <span>ক্যাশ আউট টাকা:</span>
                    <span className="font-bold">৳{numAmount}</span>
                  </div>
                  <div className="flex justify-between text-slate-600 dark:text-slate-300">
                    <span>চার্জ ও ফি (1.5%):</span>
                    <span>৳{cashOutFee}</span>
                  </div>
                  <div className="flex justify-between text-slate-900 dark:text-white font-extrabold border-t border-slate-200 dark:border-slate-700 pt-1.5">
                    <span>মোট কর্তন:</span>
                    <span className="text-emerald-600 dark:text-emerald-400">৳{totalDebit}</span>
                  </div>
                </div>
              )}

              <button
                type="button"
                onClick={handleNext}
                className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-lg shadow-emerald-600/25 flex items-center justify-center gap-2 transition-all"
              >
                পরবর্তী ধাপ <ArrowRight className="w-4 h-4" />
              </button>
            </>
          ) : (
            /* Step 2: PIN Confirmation */
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 text-xs space-y-2">
                <div className="flex justify-between text-slate-600 dark:text-slate-300">
                  <span>ক্যাশ আউট মাধ্যম:</span>
                  <span className="font-bold text-slate-900 dark:text-white">{method} Agent</span>
                </div>
                <div className="flex justify-between text-slate-600 dark:text-slate-300">
                  <span>এজেন্ট নম্বর:</span>
                  <span className="font-mono font-bold text-slate-900 dark:text-white">{agentNumber}</span>
                </div>
                <div className="flex justify-between text-slate-600 dark:text-slate-300">
                  <span>পরিমাণ:</span>
                  <span className="font-extrabold text-emerald-600 dark:text-emerald-400">৳{numAmount}</span>
                </div>
                <div className="flex justify-between text-slate-600 dark:text-slate-300">
                  <span>ফি সহ মোট কর্তন:</span>
                  <span className="font-bold">৳{totalDebit}</span>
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
                  placeholder="PIN লিখুন"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-center tracking-widest text-lg font-bold focus:ring-2 focus:ring-emerald-500 outline-none"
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
                  onClick={handleConfirmCashOut}
                  className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-lg shadow-emerald-600/25 transition-all flex items-center justify-center gap-1.5"
                >
                  <ShieldCheck className="w-4 h-4" /> ক্যাশ আউট নিশ্চিত করুন
                </button>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};
