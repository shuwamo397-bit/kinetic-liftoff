import React from 'react';
import { motion } from 'framer-motion';
import { Check, Star } from 'lucide-react';

const plans = [
  { name: 'Starter', price: '29', features: ['Access to basic gym', 'Standard workout library'], recommended: false },
  { name: 'Elite', price: '59', features: ['24/7 Premium access', 'All workout programs'], recommended: true },
];

export const Pricing = () => {
  return (
    <section id="pricing" className="py-24 bg-zinc-950">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-primary tracking-[0.2em] uppercase mb-4">Membership</h2>
          <h3 className="text-4xl md:text-5xl font-black text-white">READY TO TRANSFORM?</h3>
        </div>
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {plans.map((plan) => (
            <div key={plan.name} className={`p-8 rounded-[2.5rem] border ${plan.recommended ? 'bg-zinc-900 border-primary' : 'bg-zinc-900/50 border-white/10'}`}>
              <h4 className="text-xl font-bold text-white mb-2">{plan.name}</h4>
              <p className="text-4xl font-black text-white mb-6">${plan.price}/mo</p>
              <ul className="space-y-4 mb-10">
                {plan.features.map(f => <li key={f} className="flex items-center gap-3 text-white/70 text-sm"><Check className="w-4 h-4 text-primary" />{f}</li>)}
              </ul>
              <button className={`w-full py-4 rounded-2xl font-bold ${plan.recommended ? 'bg-primary text-black' : 'bg-white/5 text-white border border-white/10'}`}>Get Started</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};