import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, Sparkles, X } from 'lucide-react';
import { Badge } from '../../types';

interface BadgeNotificationProps {
  badge: Badge | null;
  onClose: () => void;
}

export const BadgeNotification: React.FC<BadgeNotificationProps> = ({ badge, onClose }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (badge) {
      setVisible(true);
      const timer = setTimeout(() => {
        setVisible(false);
        setTimeout(onClose, 500); // Wait for exit animation
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [badge, onClose]);

  return (
    <AnimatePresence>
      {visible && badge && (
        <motion.div
          initial={{ opacity: 0, x: 100, scale: 0.8 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: 100, scale: 0.8 }}
          className="fixed top-24 right-6 z-[60] w-80 overflow-hidden rounded-2xl bg-white shadow-2xl border border-blue-100"
        >
          <div className="relative p-6">
            <button 
              onClick={() => {
                setVisible(false);
                setTimeout(onClose, 500);
              }}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              <X className="h-4 w-4" />
            </button>
            
            <div className="flex items-center gap-4">
              <div className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-3xl ${badge.color} shadow-inner`}>
                {badge.icon}
              </div>
              <div>
                <div className="flex items-center gap-1 text-[10px] font-bold text-blue-600 uppercase tracking-widest">
                  <Sparkles className="h-3 w-3" />
                  New Achievement!
                </div>
                <h3 className="text-lg font-bold text-gray-900">{badge.name}</h3>
                <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                  {badge.description}
                </p>
              </div>
            </div>
            
            <div className="mt-4 flex items-center justify-between border-t pt-4">
              <div className="flex items-center gap-1 text-[10px] font-bold text-gray-400 uppercase">
                <Award className="h-3 w-3" />
                Badge Earned
              </div>
              <span className="text-[10px] font-bold text-blue-600">+500 XP</span>
            </div>
          </div>
          <div className="h-1 w-full bg-gray-100">
            <motion.div 
              initial={{ width: "100%" }}
              animate={{ width: "0%" }}
              transition={{ duration: 5, ease: "linear" }}
              className="h-full bg-blue-600"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
