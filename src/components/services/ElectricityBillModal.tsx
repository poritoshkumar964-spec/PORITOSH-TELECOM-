import React, { useState } from 'react';
import { useTelecom } from '../../context/TelecomContext';
import { ELECTRICITY_PROVIDERS } from '../../data/initialData';
import { Transaction } from '../../types';
import { X, Zap, Sparkles, CheckCircle2, ShieldCheck, FileText, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface ElectricityBillModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccessReceipt: (tx: Transaction) => void;
}

const MONTHS = ['চলতি মাস (Current)', 'জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'];

export const ElectricityBillModal: React.FC<ElectricityBillModalProps> = ({ isOpen, onClose, onSuccessReceipt }) => {
  const { currentUser, payElectricityBill, showToast } = useTelecom();

  const [provider, setProvider] = useState(ELECTRICITY_PROVIDERS[0].name);
  const [meterType, setMeterType] = useState<'prepaid' | 'postpaid'>('prepaid');
  const [meterNumber, setMeterNumber] = useState('');
  const [billMonth, setBillMonth] = useState(MONTHS[0]);
  const [amount, setAmount] = useState<number | ''>('');
  const [contactNumber, setContactNumber] = useState('');
  const [pin, setPin] = useState('');
  const [step, setStep] = useState<1 | 2>(1);

  if (!isOpen) return null;

  const numAmount = typeof amount === 'number' ? amount : 0;
  const convenienceFee = 5;
  const billCommission = 10; // commission earned
  const netAmount = numAmount + convenienceFee - billCommission;

  const handleNext = () => {
    if (!currentUser) {
      showToast('অনুগ্রহ করে প্রথমে লগইন করুন।', 'error');
      return;
    }
    if (!meterNumber || meterNumber.length < 6) {
      showToast('সঠিক মিটার বা এসএমএস একাউন্ট নম্বর লিখুন।', 'error');
      return;
    }
    if (!numAmount || numAmount < 50) {
      showToast('সর্বনিম্ন বিলের পরিমাণ ৳৫০ টাকা।', 'error');
      return;
    }
    if (!contactNumber || contactNumber.length < 11) {
      showToast('সঠিক গ্রাহক যোগাযোগ নম্বর দিন।', 'error');
      return;
    }
    if (currentUser.balance < numAmount + convenienceFee) {
      showToast(`পর্যাপ্ত ব্যালেন্স নেই! প্রয়োজন ৳${numAmount + convenienceFee}, আপনার আছে ৳${currentUser.balance}`, 'error');
      return;
    }
    setStep(2);
  };

  const handleConfirmBill = () => {
    if (!pin) {
      showToast('আপনার পিন (PIN) নম্বর লিখুন।', 'error');
      return;
    }

    const res = payElectricityBill({
      billerName: provider,
      meterNumber,
      billMonth,
      amount: numAmount,
      contactNumber,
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
        <div className="bg-gradient-to-r from-amber-500 to-yellow-600 text-white p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-white/15">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base">বিদ্যুৎ বিল পেমেন্ট (Electricity Bill)</h3>
              <p className="text-xs text-amber-100">DESCO, DPDC, পল্লী বিদ্যুৎ ও অন্যান্য বোর্ড</p>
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
              {/* Provider Selection */}
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">
                  বিদ্যুৎ সরবরাহকারী প্রতিষ্ঠান (Biller):
                </label>
                <select
                  value={provider}
                  onChange={(e) => setProvider(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm font-medium outline-none focus:ring-2 focus:ring-amber-500"
                >
                  {ELECTRICITY_PROVIDERS.map((p) => (
                    <option key={p.id} value={p.name}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Prepaid / Postpaid toggle */}
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setMeterType('prepaid')}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-all ${
                    meterType === 'prepaid'
                      ? 'bg-amber-500 text-white border-amber-500 shadow-sm'
                      : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800'
                  }`}
                >
                  প্রিপেইড মিটার (Prepaid)
                </button>
                <button
                  type="button"
                  onClick={() => setMeterType('postpaid')}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-all ${
                    meterType === 'postpaid'
                      ? 'bg-amber-500 text-white border-amber-500 shadow-sm'
                      : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800'
                  }`}
                >
                  পোস্টপেইড বিল (Postpaid)
                </button>
              </div>

              {/* Meter / Account Number */}
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                  মিটার নম্বর / এসএমএস একাউন্ট নম্বর:
                </label>
                <input
                  type="text"
                  value={meterNumber}
                  onChange={(e) => setMeterNumber(e.target.value)}
                  placeholder="যেমন: 54001928374"
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-mono text-sm font-semibold outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              {/* Bill Month */}
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                  বিলের মাস (Bill Month):
                </label>
                <select
                  value={billMonth}
                  onChange={(e) => setBillMonth(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-xs outline-none focus:ring-2 focus:ring-amber-500"
                >
                  {MONTHS.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>

              {/* Bill Amount */}
              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                    বিলের পরিমাণ (টাকা):
                  </label>
                  <span className="text-xs text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" /> কমিশন: +৳{billCommission}
                  </span>
                </div>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-slate-400 text-base">৳</span>
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value === '' ? '' : Number(e.target.value))}
                    placeholder="বিলের টাকা লিখুন (যেমন: 1250)"
                    className="w-full pl-8 pr-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-bold text-base focus:ring-2 focus:ring-amber-500 outline-none"
                  />
                </div>
              </div>

              {/* Contact Number */}
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                  টোকেন / এসএমএস প্রাপ্তির মোবাইল নম্বর:
                </label>
                <input
                  type="tel"
                  maxLength={11}
                  value={contactNumber}
                  onChange={(e) => setContactNumber(e.target.value)}
                  placeholder="01XXXXXXXXX"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-mono text-sm outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <button
                type="button"
                onClick={handleNext}
                className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold flex items-center justify-center gap-2 shadow-lg shadow-amber-500/25 transition-all text-sm"
              >
                বিল পর্যালোচনা করুন <ArrowRight className="w-4 h-4" />
              </button>
            </>
          ) : (
            /* Step 2: Confirm Bill Payment */
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-amber-50/50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 text-xs space-y-2">
                <div className="font-bold text-slate-900 dark:text-white text-sm flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-amber-500" /> {provider}
                </div>
                <div className="flex justify-between text-slate-600 dark:text-slate-300">
                  <span>মিটার / একাউন্ট নং:</span>
                  <span className="font-mono font-bold text-slate-900 dark:text-white">{meterNumber}</span>
                </div>
                <div className="flex justify-between text-slate-600 dark:text-slate-300">
                  <span>ধরণ ও মাস:</span>
                  <span className="font-semibold">{meterType === 'prepaid' ? 'প্রিপেইড' : 'পোস্টপেইড'} ({billMonth})</span>
                </div>
                <div className="flex justify-between text-slate-600 dark:text-slate-300">
                  <span>মূল বিলের পরিমাণ:</span>
                  <span className="font-bold">৳{numAmount}</span>
                </div>
                <div className="flex justify-between text-slate-600 dark:text-slate-300">
                  <span>সার্ভিস ফি:</span>
                  <span>+ ৳{convenienceFee}</span>
                </div>
                <div className="flex justify-between text-emerald-600 dark:text-emerald-400 font-bold border-t border-amber-200 dark:border-amber-900 pt-1.5">
                  <span>বিল কমিশন ক্যাশব্যাক:</span>
                  <span>- ৳{billCommission}</span>
                </div>
                <div className="flex justify-between text-slate-900 dark:text-white font-extrabold text-sm border-t border-dashed border-amber-300 dark:border-amber-800 pt-1.5">
                  <span>মোট কর্তন (Net Debit):</span>
                  <span className="text-amber-600 dark:text-amber-400">৳{netAmount}</span>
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
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-center tracking-widest text-lg font-bold focus:ring-2 focus:ring-amber-500 outline-none"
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
                  onClick={handleConfirmBill}
                  className="flex-1 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm shadow-lg shadow-amber-500/25 transition-all flex items-center justify-center gap-1.5"
                >
                  <ShieldCheck className="w-4 h-4" /> বিল পরিশোধ সম্পন্ন করুন
                </button>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};
