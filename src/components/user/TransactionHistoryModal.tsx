import React, { useState } from 'react';
import { useTelecom } from '../../context/TelecomContext';
import { Transaction, ServiceType } from '../../types';
import { X, History, Search, Filter, Receipt, ArrowDownLeft, ArrowUpRight, CheckCircle2, Clock, XCircle, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

interface TransactionHistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectReceipt: (tx: Transaction) => void;
}

const SERVICE_FILTERS: { key: string; label: string }[] = [
  { key: 'all', label: 'সকল লেনদেন' },
  { key: 'recharge', label: 'মোবাইল রিচার্জ' },
  { key: 'special_offer', label: 'ড্রাইভ অফার' },
  { key: 'internet', label: 'ইন্টারনেট' },
  { key: 'minute', label: 'মিনিট প্যাক' },
  { key: 'electricity', label: 'বিদ্যুৎ বিল' },
  { key: 'add_money', label: 'অ্যাড মানি' },
  { key: 'cash_out', label: 'ক্যাশ আউট' }
];

export const TransactionHistoryModal: React.FC<TransactionHistoryModalProps> = ({ isOpen, onClose, onSelectReceipt }) => {
  const { transactions, currentUser, isAdmin } = useTelecom();

  const [typeFilter, setTypeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [search, setSearch] = useState('');

  if (!isOpen) return null;

  // Filter transactions for current user or all if admin
  const userTransactions = transactions.filter((t) => {
    if (!isAdmin && currentUser && t.userId !== currentUser.id) return false;
    if (typeFilter !== 'all' && t.type !== typeFilter) return false;
    if (statusFilter !== 'all' && t.status !== statusFilter) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        t.trxId.toLowerCase().includes(q) ||
        (t.recipientNumber && t.recipientNumber.includes(q)) ||
        t.details.toLowerCase().includes(q) ||
        t.userName.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const getStatusBadge = (status: Transaction['status']) => {
    switch (status) {
      case 'success':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300">
            <CheckCircle2 className="w-3 h-3" /> সফল
          </span>
        );
      case 'pending':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 dark:bg-amber-950/70 text-amber-700 dark:text-amber-300">
            <Clock className="w-3 h-3" /> অপেক্ষারত
          </span>
        );
      case 'rejected':
      case 'failed':
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-100 dark:bg-rose-950/70 text-rose-700 dark:text-rose-300">
            <XCircle className="w-3 h-3" /> বাতিল
          </span>
        );
    }
  };

  const getIcon = (type: ServiceType) => {
    if (type === 'add_money') {
      return <ArrowDownLeft className="w-4 h-4 text-emerald-500" />;
    }
    return <ArrowUpRight className="w-4 h-4 text-blue-500" />;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-white/15">
              <History className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base">লেনদেন ইতিহাস ও রশিদ (History)</h3>
              <p className="text-xs text-blue-100">সকল রিচার্জ, প্যাকেজ, ক্যাশব্যাক ও স্টেটমেন্ট</p>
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
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="TrxID বা নম্বর দিয়ে খুঁজুন..."
                className="w-full pl-9 pr-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-700 dark:text-slate-200 outline-none"
            >
              <option value="all">সকল স্ট্যাটাস</option>
              <option value="success">সফল (Success)</option>
              <option value="pending">অপেক্ষারত (Pending)</option>
              <option value="rejected">বাতিল (Rejected)</option>
            </select>
          </div>

          {/* Service types chips */}
          <div className="flex gap-1.5 overflow-x-auto pb-1">
            {SERVICE_FILTERS.map((sf) => (
              <button
                key={sf.key}
                type="button"
                onClick={() => setTypeFilter(sf.key)}
                className={`px-3 py-1 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  typeFilter === sf.key
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                {sf.label}
              </button>
            ))}
          </div>
        </div>

        {/* Transactions List */}
        <div className="p-4 overflow-y-auto space-y-2.5 flex-1">
          {userTransactions.length === 0 ? (
            <div className="text-center py-12 text-slate-400 text-sm">
              কোনো লেনদেনের রেকর্ড পাওয়া যায়নি।
            </div>
          ) : (
            userTransactions.map((tx) => (
              <div
                key={tx.id}
                onClick={() => onSelectReceipt(tx)}
                className="p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/80 hover:border-blue-500 dark:hover:border-blue-500 transition-all cursor-pointer flex items-center justify-between group shadow-sm hover:shadow-md"
              >
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-700/60 mt-0.5">
                    {getIcon(tx.type)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors">
                        {tx.details}
                      </h4>
                      {getStatusBadge(tx.status)}
                    </div>
                    <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400 mt-1">
                      <span className="font-mono text-[11px] font-semibold text-blue-600 dark:text-blue-400">
                        {tx.trxId}
                      </span>
                      <span>•</span>
                      <span>{new Date(tx.createdAt).toLocaleDateString('bn-BD', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
                      {tx.recipientNumber && (
                        <>
                          <span>•</span>
                          <span className="font-mono">{tx.recipientNumber}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <div className="text-right shrink-0 pl-3">
                  <div className={`text-base font-extrabold ${tx.type === 'add_money' ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-900 dark:text-white'}`}>
                    {tx.type === 'add_money' ? '+' : '-'} ৳{tx.amount}
                  </div>
                  {tx.commission > 0 && (
                    <div className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 flex items-center justify-end gap-0.5">
                      <Sparkles className="w-3 h-3" /> +৳{tx.commission}
                    </div>
                  )}
                  <button
                    type="button"
                    className="mt-1 inline-flex items-center gap-1 text-[10px] font-bold text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    <Receipt className="w-3 h-3" /> রশিদ দেখুন
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </motion.div>
    </div>
  );
};
