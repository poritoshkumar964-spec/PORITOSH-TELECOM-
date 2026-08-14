import React, { useState } from 'react';
import { useTelecom } from '../../context/TelecomContext';
import { PaymentMethod } from '../../types';
import { X, CreditCard, Copy, Check, Info, ShieldCheck, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface AddMoneyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const METHODS: { key: PaymentMethod; name: string; color: string; bg: string; border: string; logoText: string }[] = [
  { key: 'bKash', name: 'বিকাশ (bKash)', color: 'text-pink-600', bg: 'bg-pink-50 dark:bg-pink-950/40', border: 'border-pink-500', logoText: 'bKash' },
  { key: 'Nagad', name: 'নগদ (Nagad)', color: 'text-orange-600', bg: 'bg-orange-50 dark:bg-orange-950/40', border: 'border-orange-500', logoText: 'Nagad' },
  { key: 'Rocket', name: 'রকেট (Rocket)', color: 'text-purple-600', bg: 'bg-purple-50 dark:bg-purple-950/40', border: 'border-purple-500', logoText: 'Rocket' },
  { key: 'Upay', name: 'উপায় (Upay)', color: 'text-blue-600', bg: 'bg-blue-50 dark:bg-blue-950/40', border: 'border-blue-500', logoText: 'Upay' }
];

export const AddMoneyModal: React.FC<AddMoneyModalProps> = ({ isOpen, onClose }) => {
  const { supportConfig, currentUser, submitAddMoneyRequest, showToast } = useTelecom();

  const [method, setMethod] = useState<PaymentMethod>('bKash');
  const [accountType, setAccountType] = useState<'personal' | 'agent'>('personal');
  const [senderNumber, setSenderNumber] = useState(currentUser?.phone || '');
  const [amount, setAmount] = useState<number | ''>('');
  const [trxId, setTrxId] = useState('');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const getTargetNumber = () => {
    switch (method) {
      case 'bKash':
        return accountType === 'personal' ? supportConfig.bkashPersonal : supportConfig.bkashAgent;
      case 'Nagad':
        return accountType === 'personal' ? supportConfig.nagadPersonal : supportConfig.nagadAgent;
      case 'Rocket':
        return accountType === 'personal' ? supportConfig.rocketPersonal : supportConfig.rocketAgent;
      case 'Upay':
        return accountType === 'personal' ? supportConfig.upayPersonal : supportConfig.upayAgent;
      default:
        return supportConfig.bkashPersonal;
    }
  };

  const targetNumber = getTargetNumber();

  const handleCopy = () => {
    navigator.clipboard.writeText(targetNumber);
    setCopied(true);
    showToast('নাম্বার কপি করা হয়েছে!', 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) {
      showToast('অনুগ্রহ করে প্রথমে লগইন করুন।', 'error');
      return;
    }
    const numAmount = typeof amount === 'number' ? amount : 0;
    if (!numAmount || numAmount < 20) {
      showToast('সর্বনিম্ন অ্যাড মানি পরিমাণ ৳২০ টাকা।', 'error');
      return;
    }
    if (!senderNumber || senderNumber.length < 11) {
      showToast('সঠিক প্রেরক নম্বর দিন।', 'error');
      return;
    }
    if (!trxId || trxId.trim().length < 6) {
      showToast('সঠিক ট্রানজেকশন আইডি (TrxID) লিখুন।', 'error');
      return;
    }

    const res = submitAddMoneyRequest({
      method,
      type: accountType,
      senderNumber,
      amount: numAmount,
      trxId: trxId.trim()
    });

    if (res.success) {
      setAmount('');
      setTrxId('');
      onClose();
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
            <div className="p-2 rounded-xl bg-white/15">
              <CreditCard className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base">Add Money (ওয়ালেটে টাকা যোগ)</h3>
              <p className="text-xs text-indigo-100">bKash, Nagad, Rocket ও Upay অটো ভেরিফিকেশন</p>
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
        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          {/* Method Selector */}
          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">
              পেমেন্ট মেথড নির্বাচন করুন:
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
                        ? `${m.bg} ${m.border} ring-2 ring-blue-500 font-bold shadow-sm`
                        : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    <span className={`text-xs font-extrabold ${m.color}`}>{m.logoText}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Account Type (Personal / Agent) */}
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setAccountType('personal')}
              className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-all ${
                accountType === 'personal'
                  ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                  : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800'
              }`}
            >
              পার্সোনাল (Personal - Send Money)
            </button>
            <button
              type="button"
              onClick={() => setAccountType('agent')}
              className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-all ${
                accountType === 'agent'
                  ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                  : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800'
              }`}
            >
              এজেন্ট (Agent - Cash In)
            </button>
          </div>

          {/* Official Number Box */}
          <div className="p-3.5 rounded-xl bg-blue-50/80 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900 flex items-center justify-between">
            <div>
              <span className="text-[11px] text-blue-600 dark:text-blue-400 font-semibold block">
                {method} ({accountType === 'personal' ? 'Send Money নম্বর' : 'Cash In এজেন্ট নম্বর'}):
              </span>
              <span className="font-mono font-extrabold text-base text-slate-900 dark:text-white">
                {targetNumber}
              </span>
            </div>
            <button
              type="button"
              onClick={handleCopy}
              className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-1 transition-colors shadow-sm"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'কপি হয়েছে' : 'কপি করুন'}
            </button>
          </div>

          {/* Instruction helper */}
          <div className="flex items-start gap-2 p-2.5 rounded-lg bg-slate-100 dark:bg-slate-800/80 text-[11px] text-slate-600 dark:text-slate-400">
            <Info className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
            <span>
              উপরের নাম্বারে <strong>{accountType === 'personal' ? 'Send Money' : 'Cash In'}</strong> করে নিচে আপনার প্রেরক মোবাইল নম্বর, প্রেরিত টাকার পরিমাণ ও TrxID দিন।
            </span>
          </div>

          {/* Input: Sender Number */}
          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
              যে নম্বর থেকে টাকা পাঠিয়েছেন (Sender Mobile):
            </label>
            <input
              type="tel"
              maxLength={11}
              value={senderNumber}
              onChange={(e) => setSenderNumber(e.target.value)}
              placeholder="01XXXXXXXXX"
              className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-mono text-sm font-semibold outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* Input: Amount */}
          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
              প্রেরিত টাকার পরিমাণ (Amount in BDT):
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-slate-400">৳</span>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value === '' ? '' : Number(e.target.value))}
                placeholder="যেমন: 500"
                className="w-full pl-8 pr-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-bold text-base outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
          </div>

          {/* Input: TrxID */}
          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
              ট্রানজেকশন আইডি (TrxID / Transaction ID):
            </label>
            <input
              type="text"
              value={trxId}
              onChange={(e) => setTrxId(e.target.value.toUpperCase())}
              placeholder="যেমন: BK991122AA"
              className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-mono text-sm font-bold uppercase tracking-wider outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-lg shadow-blue-600/25 flex items-center justify-center gap-2 transition-all"
          >
            <ShieldCheck className="w-4 h-4" /> ভেরিফাই ও অ্যাড মানি সাবমিট করুন
          </button>
        </form>
      </motion.div>
    </div>
  );
};
