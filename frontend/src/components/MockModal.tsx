import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

interface MockModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description: string;
  icon?: React.ReactNode;
  children?: React.ReactNode;
}

export function MockModal({ isOpen, onClose, title, description, icon, children }: MockModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50"
          />
          <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-3xl p-6 sm:p-8 shadow-2xl w-full max-w-sm pointer-events-auto relative overflow-hidden"
            >
              <button 
                onClick={onClose}
                className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-700 transition"
              >
                <X size={18} />
              </button>
              
              <div className="flex flex-col items-center text-center">
                {icon && <div className="mb-4">{icon}</div>}
                <h3 className="text-2xl font-black text-slate-900 tracking-tight mb-2">{title}</h3>
                <p className="text-sm text-slate-500 font-medium mb-6 leading-relaxed">
                  {description}
                </p>
                {children}
                <button 
                  onClick={onClose}
                  className="w-full py-3.5 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition shadow-lg"
                >
                  Понятно
                </button>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
