import React, { useState } from 'react';
import { useTelecom } from '../../context/TelecomContext';
import { SpecialDriveOffer, Operator, Transaction } from '../../types';
import { X, Flame, Sparkles, Clock, MapPin, Check, ShieldCheck, Zap } from 'lucide-react';
import { motion } from 'motion/react';

interface SpecialOffersModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccessReceipt: (tx: Transaction) => void;
}

const OPERATORS: (Operator | 'ALL')[] = ['ALL', 'GP', 'Robi', 'Banglalink', 'Teletalk'];

export const SpecialOffersModal: React.FC<SpecialOffersModalProps> = ({ isOpen, onClose, onSuccessReceipt }) => {
  const { specialOffers, currentUser, buySpecialOffer, showToast } = useTelecom();

  const [selectedOp, setSelectedOp] = useState<Operator | 'ALL'>('ALL');
  const [selectedOffer, setSelectedOffer] = useState<SpecialDriveOffer | null>(null);
  const [recipientNumber, setRecipientNumber] = useState('');
  const [pin, setPin] = useState('');
  const [showConfirm, setShowConfirm] = useState(false);

  if (!isOpen) return null;

  const filteredOffers = specialOffers.filter(
    (o) => o.isActive && (selectedOp === 'ALL' || o.operator === selectedOp)
  );

  const handleSelectOffer = (offer: SpecialDriveOffer) => {
    setSelectedOffer(offer);
    setRecipientNumber(currentUser?.phone || '');
    setPin('');
    setShowConfirm(true);
  };

  const handleConfirmOffer = () => {
    if (!selectedOffer) return;
    if (!recipientNumber || recipientNumber.length < 11) {
      showToast('সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন।', 'error');
      return;
    }
    if (!pin) {
      showToast('আপনার পিন (PIN) নম্বর লিখুন।', 'error');
      return;
    }

    const res = buySpecialOffer({
      offerId: selectedOffer.id,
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
        <div className="bg-gradient-to-r from-amber-500 via-orange-600 to-rose-600 text-white p-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-white/15 animate-bounce">
              <Flame className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base">হট ড্রাইভ স্পেশাল অফার (Special Drive Offers)</h3>
              <p className="text-xs text-amber-100">সর্বোচ্চ ক্যাশব্যাক ও ধামাকা কমিশন অফার</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Operator Filter */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 shrink-0 bg-slate-50 dark:bg-slate-900">
          <div className="flex gap-1.5 overflow-x-auto pb-1">
            {OPERATORS.map((op) => (
              <button
                key={op}
                type="button"
                onClick={() => setSelectedOp(op)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  selectedOp === op
                    ? 'bg-rose-600 text-white shadow-md shadow-rose-600/20'
                    : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-slate-300'
                }`}
              >
                {op === 'ALL' ? 'সকল অপারেটর' : op}
              </button>
            ))}
          </div>
        </div>

        {/* Offer Cards List */}
        <div className="p-4 overflow-y-auto space-y-3.5 flex-1">
          {filteredOffers.length === 0 ? (
            <div className="text-center py-10 text-slate-400 text-sm">
              বর্তমানে কোনো স্পেশাল অফার নেই।
            </div>
          ) : (
            filteredOffers.map((offer) => (
              <div
                key={offer.id}
                className="relative p-4 rounded-2xl border-2 border-orange-200 dark:border-orange-950/60 bg-gradient-to-br from-white via-orange-50/20 to-amber-50/30 dark:from-slate-800/90 dark:via-slate-800 dark:to-orange-950/20 shadow-md hover:shadow-lg transition-all"
              >
                {/* Cashback pill badge */}
                <div className="absolute top-3 right-3 flex items-center gap-1 px-3 py-1 rounded-full bg-gradient-to-r from-rose-500 to-amber-500 text-white text-xs font-black shadow-md shadow-rose-500/25">
                  <Sparkles className="w-3.5 h-3.5" /> ক্যাশব্যাক ৳{offer.cashback}
                </div>

                <div className="pr-28">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-[11px] font-black px-2 py-0.5 rounded-md bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300">
                      {offer.operator}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-orange-500" /> {offer.division}
                    </span>
                  </div>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white leading-tight">
                    {offer.title}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    {offer.details}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div>
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-lg font-black text-rose-600 dark:text-rose-400">
                          ৳{offer.offerPrice}
                        </span>
                        <span className="text-xs line-through text-slate-400">
                          ৳{offer.regularPrice}
                        </span>
                      </div>
                      <span className="text-[10px] text-amber-600 dark:text-amber-400 flex items-center gap-1 font-medium">
                        <Clock className="w-3 h-3" /> {offer.expiresAt}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleSelectOffer(offer)}
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-orange-500 to-rose-600 hover:from-orange-600 hover:to-rose-700 text-white font-bold text-xs shadow-md shadow-rose-600/30 transition-all flex items-center gap-1.5"
                  >
                    <Zap className="w-3.5 h-3.5 fill-current" /> ড্রাইভ অফার নিন
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Confirmation Modal */}
        {showConfirm && selectedOffer && (
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm z-20 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 max-w-sm w-full shadow-2xl space-y-4"
            >
              <div className="flex justify-between items-center pb-2 border-b border-slate-100 dark:border-slate-800">
                <h4 className="font-bold text-sm text-slate-900 dark:text-white">স্পেশাল ড্রাইভ হিট নিশ্চিতকরণ</h4>
                <button onClick={() => setShowConfirm(false)} className="p-1 rounded text-slate-400 hover:text-slate-600">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-3 rounded-xl bg-orange-50 dark:bg-orange-950/30 border border-orange-200 dark:border-orange-900 text-xs space-y-1.5">
                <div className="font-bold text-slate-900 dark:text-white text-sm">{selectedOffer.title}</div>
                <div className="flex justify-between text-slate-600 dark:text-slate-300">
                  <span>অপারেটর ও রিজিওন:</span>
                  <span className="font-semibold">{selectedOffer.operator} ({selectedOffer.division})</span>
                </div>
                <div className="flex justify-between text-slate-600 dark:text-slate-300">
                  <span>অফার মূল্য:</span>
                  <span className="font-extrabold text-rose-600 dark:text-rose-400">৳{selectedOffer.offerPrice}</span>
                </div>
                <div className="flex justify-between text-amber-600 dark:text-amber-400 font-bold">
                  <span>ওয়ালেটে ক্যাশব্যাক যোগ হবে:</span>
                  <span>+ ৳{selectedOffer.cashback}</span>
                </div>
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
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-mono text-sm font-semibold outline-none focus:ring-2 focus:ring-rose-500"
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
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-center tracking-widest text-base font-bold outline-none focus:ring-2 focus:ring-rose-500"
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
                  onClick={handleConfirmOffer}
                  className="flex-1 py-2 rounded-xl bg-gradient-to-r from-orange-500 to-rose-600 hover:from-orange-600 hover:to-rose-700 text-white text-xs font-bold shadow-md shadow-rose-600/25 flex items-center justify-center gap-1"
                >
                  <ShieldCheck className="w-4 h-4" /> অফারটি নিশ্চিত করুন
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </motion.div>
    </div>
  );
};
