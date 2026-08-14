import React from 'react';
import { Transaction } from '../../types';
import { X, Printer, CheckCircle2, ShieldCheck, Phone, Calendar, Hash, Zap } from 'lucide-react';
import { motion } from 'motion/react';

interface ReceiptModalProps {
  transaction: Transaction | null;
  onClose: () => void;
}

export const ReceiptModal: React.FC<ReceiptModalProps> = ({ transaction, onClose }) => {
  if (!transaction) return null;

  const handlePrint = () => {
    window.print();
  };

  const getServiceLabel = (type: Transaction['type']) => {
    switch (type) {
      case 'recharge': return 'মোবাইল রিচার্জ (Mobile Recharge)';
      case 'minute': return 'মিনিট প্যাক ক্রয় (Minute Pack)';
      case 'internet': return 'ইন্টারনেট ডাটা প্যাক (Internet Pack)';
      case 'special_offer': return 'স্পেশাল ড্রাইভ অফার (Special Drive Offer)';
      case 'electricity': return 'বিদ্যুৎ বিল পরিশোধ (Electricity Bill)';
      case 'add_money': return 'ওয়ালেটে টাকা যোগ (Add Money)';
      case 'cash_out': return 'ক্যাশ আউট (Cash Out)';
      default: return 'টেলিকম সার্ভিস লেনদেন';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center font-bold text-lg">
              PT
            </div>
            <div>
              <h3 className="font-bold text-lg leading-tight">PORITOSH TELECOM</h3>
              <p className="text-xs text-blue-100">অফিসিয়াল ট্রানজেকশন রশিদ (Receipt)</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Printable Area */}
        <div id="printable-receipt" className="p-6 space-y-5 text-slate-800 dark:text-slate-200">
          {/* Status Badge */}
          <div className="text-center pb-3 border-b border-dashed border-slate-200 dark:border-slate-700">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-sm font-semibold mb-2">
              <CheckCircle2 className="w-4 h-4" />
              {transaction.status === 'success' ? 'লেনদেন সফল (Success)' : transaction.status === 'pending' ? 'অপেক্ষারত (Pending)' : 'ব্যর্থ (Failed)'}
            </div>
            <div className="text-3xl font-extrabold text-slate-900 dark:text-white">
              ৳{transaction.amount.toLocaleString()}
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{getServiceLabel(transaction.type)}</p>
          </div>

          {/* Details Table */}
          <div className="space-y-3 text-sm">
            <div className="flex justify-between py-1.5 border-b border-slate-100 dark:border-slate-800">
              <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                <Hash className="w-4 h-4 text-blue-500" /> ট্রানজেকশন আইডি (TrxID)
              </span>
              <span className="font-mono font-bold text-blue-600 dark:text-blue-400">{transaction.trxId}</span>
            </div>

            <div className="flex justify-between py-1.5 border-b border-slate-100 dark:border-slate-800">
              <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-blue-500" /> তারিখ ও সময়
              </span>
              <span className="font-medium">{new Date(transaction.createdAt).toLocaleString('bn-BD', { dateStyle: 'medium', timeStyle: 'short' })}</span>
            </div>

            {transaction.recipientNumber && (
              <div className="flex justify-between py-1.5 border-b border-slate-100 dark:border-slate-800">
                <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                  <Phone className="w-4 h-4 text-blue-500" /> প্রাপক / একাউন্ট নম্বর
                </span>
                <span className="font-bold text-slate-900 dark:text-white">{transaction.recipientNumber}</span>
              </div>
            )}

            {transaction.operator && (
              <div className="flex justify-between py-1.5 border-b border-slate-100 dark:border-slate-800">
                <span className="text-slate-500 dark:text-slate-400">অপারেটর</span>
                <span className="font-bold px-2 py-0.5 rounded bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300">
                  {transaction.operator}
                </span>
              </div>
            )}

            {transaction.meterNumber && (
              <div className="flex justify-between py-1.5 border-b border-slate-100 dark:border-slate-800">
                <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                  <Zap className="w-4 h-4 text-amber-500" /> মিটার নম্বর
                </span>
                <span className="font-mono font-bold">{transaction.meterNumber}</span>
              </div>
            )}

            {transaction.commission > 0 && (
              <div className="flex justify-between py-1.5 border-b border-slate-100 dark:border-slate-800 bg-emerald-50/50 dark:bg-emerald-950/20 px-2 rounded-lg">
                <span className="text-emerald-600 dark:text-emerald-400 font-semibold">অর্জিত কমিশন / ক্যাশব্যাক</span>
                <span className="font-extrabold text-emerald-600 dark:text-emerald-400">+ ৳{transaction.commission}</span>
              </div>
            )}

            <div className="flex justify-between py-1.5 border-b border-slate-100 dark:border-slate-800">
              <span className="text-slate-500 dark:text-slate-400">গ্রাহকের নাম</span>
              <span className="font-medium">{transaction.userName}</span>
            </div>

            <div className="pt-2 text-xs text-slate-500 dark:text-slate-400">
              <p><strong className="text-slate-700 dark:text-slate-300">বিবরণ:</strong> {transaction.details}</p>
            </div>
          </div>

          {/* Security & Stamp */}
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-6 h-6 text-blue-500" />
              <div>
                <p className="font-bold text-slate-900 dark:text-white">PORITOSH TELECOM সিকিউরড</p>
                <p className="text-slate-500 dark:text-slate-400">স্বয়ংক্রিয় ডিজিটাল ভাউচার রশিদ</p>
              </div>
            </div>
            <div className="text-right">
              <span className="inline-block border-2 border-emerald-500 text-emerald-600 dark:text-emerald-400 font-black px-2 py-0.5 rounded text-[11px] uppercase tracking-wider rotate-[-5deg]">
                VERIFIED
              </span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="p-4 bg-slate-50 dark:bg-slate-800/80 border-t border-slate-200 dark:border-slate-800 flex gap-3">
          <button
            onClick={handlePrint}
            className="flex-1 py-2.5 px-4 rounded-xl bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-800 dark:text-slate-100 font-semibold flex items-center justify-center gap-2 transition-colors text-sm"
          >
            <Printer className="w-4 h-4" /> রশিদ প্রিন্ট / ডাউনলোড
          </button>
          <button
            onClick={onClose}
            className="flex-1 py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold flex items-center justify-center transition-colors text-sm"
          >
            বন্ধ করুন
          </button>
        </div>
      </motion.div>
    </div>
  );
};
