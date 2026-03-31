import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, CheckCircle2, ChevronRight } from 'lucide-react';
import { toast } from 'sonner';

export const BookingSystem = () => {
  const [step, setStep] = useState(1);
  const trainers = ['Marcus Thorne', 'Sarah Jenkins'];

  return (
    <div className="max-w-4xl mx-auto p-6 md:p-12 bg-zinc-900 border border-white/5 rounded-[2.5rem]">
      <h4 className="text-2xl font-bold text-white mb-8">Book a Session</h4>
      {step === 1 && (
        <div className="grid md:grid-cols-2 gap-4">
          {trainers.map(t => (
            <button key={t} onClick={() => setStep(2)} className="p-6 rounded-2xl border border-white/5 bg-white/5 text-white font-bold flex justify-between items-center group">
              {t} <ChevronRight className="w-5 h-5 group-hover:text-primary" />
            </button>
          ))}
        </div>
      )}
      {step === 2 && (
        <div className="text-center py-8">
          <CheckCircle2 className="w-16 h-16 text-primary mx-auto mb-4" />
          <p className="text-white mb-6 text-xl">Confirming your session...</p>
          <button onClick={() => {toast.success('Booked!'); setStep(1);}} className="bg-primary text-black px-8 py-3 rounded-xl font-bold">Confirm Booking</button>
        </div>
      )}
    </div>
  );
};