import React from 'react';
import { motion } from 'framer-motion';
import { Star, Link as LinkIcon, ExternalLink } from 'lucide-react';
import { Trainer } from '../../types';

const trainers: Trainer[] = [
  { id: '1', name: 'Marcus Thorne', specialty: 'Powerlifting', bio: 'Expert coach.', image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/9e27c725-6d9c-4a6c-81a2-bf42d1029148/trainer-1-1cdd1bdd-1774947304754.webp', rating: 4.9 },
];

export const Trainers = () => {
  return (
    <section id="trainers" className="py-24 bg-black">
      <div className="container mx-auto px-4">
        <h3 className="text-4xl md:text-5xl font-black text-white mb-12">EXPERTS</h3>
        <div className="grid md:grid-cols-2 gap-12">
          {trainers.map((trainer) => (
            <div key={trainer.id} className="bg-zinc-900 rounded-[2rem] p-6 border border-white/5 flex gap-8">
              <img src={trainer.image} alt={trainer.name} className="w-40 h-40 rounded-2xl object-cover" />
              <div>
                <h4 className="text-2xl font-bold text-white">{trainer.name}</h4>
                <p className="text-primary font-bold mb-4">{trainer.specialty}</p>
                <div className="flex gap-2">
                  <LinkIcon className="w-4 h-4 text-white/30" />
                  <ExternalLink className="w-4 h-4 text-white/30" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};