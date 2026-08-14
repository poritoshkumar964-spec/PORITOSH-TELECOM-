import React from 'react';
import { useTelecom } from '../../context/TelecomContext';
import { X, Phone, Mail, Clock, MapPin, MessageCircle, ExternalLink, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

interface SupportContactsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenLiveChat: () => void;
}

export const SupportContactsModal: React.FC<SupportContactsModalProps> = ({ isOpen, onClose, onOpenLiveChat }) => {
  const { supportConfig } = useTelecom();

  if (!isOpen) return null;

  const handleWhatsApp = () => {
    const cleanNum = supportConfig.whatsappNumber.replace(/[^0-9]/g, '');
    const url = `https://wa.me/${cleanNum}?text=${encodeURIComponent(supportConfig.whatsappMessage)}`;
    window.open(url, '_blank');
  };

  const handleCall = () => {
    window.location.href = `tel:${supportConfig.hotline}`;
  };

  const handleEmail = () => {
    window.location.href = `mailto:${supportConfig.email}?subject=Poritosh%20Telecom%20Service%20Support`;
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
        <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 text-white p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-white/15">
              <Phone className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base">হেল্পলাইন ও কাস্টমার সাপোর্ট</h3>
              <p className="text-xs text-teal-100">২৪ ঘণ্টা গ্রাহক সেবা ও জরুরি সমাধান</p>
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
        <div className="p-5 space-y-3.5">
          {/* WhatsApp Direct */}
          <button
            type="button"
            onClick={handleWhatsApp}
            className="w-full p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 hover:border-emerald-500 flex items-center justify-between group transition-all text-left"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold">
                <MessageCircle className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-emerald-600 transition-colors">
                  WhatsApp সাপোর্ট
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">+{supportConfig.whatsappNumber}</p>
              </div>
            </div>
            <ExternalLink className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          </button>

          {/* Hotline Call */}
          <button
            type="button"
            onClick={handleCall}
            className="w-full p-3.5 rounded-2xl bg-blue-50 dark:bg-blue-950/40 border border-blue-300 dark:border-blue-800 hover:border-blue-500 flex items-center justify-between group transition-all text-left"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors">
                  হটলাইন সরাসরি কল
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">{supportConfig.hotline}</p>
              </div>
            </div>
            <ExternalLink className="w-4 h-4 text-blue-600 dark:text-blue-400" />
          </button>

          {/* Live Chat in-app */}
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenLiveChat();
            }}
            className="w-full p-3.5 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-300 dark:border-indigo-800 hover:border-indigo-500 flex items-center justify-between group transition-all text-left"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold">
                <MessageCircle className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-indigo-600 transition-colors">
                  ইন-অ্যাপ লাইভ চ্যাট
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400">তাৎক্ষণিক মেসেজিং ও সহায়তা</p>
              </div>
            </div>
            <ExternalLink className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
          </button>

          {/* Email Support */}
          <button
            type="button"
            onClick={handleEmail}
            className="w-full p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 hover:border-slate-400 flex items-center justify-between group transition-all text-left"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-slate-700 text-white flex items-center justify-center font-bold">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors">
                  ইমেইল সাপোর্ট
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400">{supportConfig.email}</p>
              </div>
            </div>
            <ExternalLink className="w-4 h-4 text-slate-400" />
          </button>

          {/* Office hours & address */}
          <div className="p-3.5 rounded-2xl bg-slate-100 dark:bg-slate-800/80 text-xs text-slate-600 dark:text-slate-300 space-y-2">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-blue-500 shrink-0" />
              <span><strong>অফিস সময়:</strong> {supportConfig.officeHours}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-rose-500 shrink-0" />
              <span><strong>ঠিকানা:</strong> {supportConfig.address}</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
