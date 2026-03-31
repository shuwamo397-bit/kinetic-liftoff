import React from 'react';
import { motion } from 'framer-motion';
import { Dumbbell, Clock, Flame, ChevronRight, PlayCircle } from 'lucide-react';
import { WorkoutProgram } from '../../types';

const programs: WorkoutProgram[] = [
  { id: '1', title: 'Absolute Strength', description: 'Strength program.', duration: '12 Weeks', level: 'Intermediate', category: 'Strength', image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/9e27c725-6d9c-4a6c-81a2-bf42d1029148/strength-program-709d932e-1774947300807.webp' },
];

export const Programs = () => {
  return (
    <section id="programs" className="py-24 bg-zinc-950">
      <div className="container mx-auto px-4">
        <h3 className="text-4xl md:text-5xl font-black text-white mb-12">ELITE PROGRAMS</h3>
        <div className="grid md:grid-cols-3 gap-8">
          {programs.map((program) => (
            <div key={program.id} className="group relative overflow-hidden rounded-3xl bg-zinc-900 border border-white/5">
              <div className="aspect-[4/5] overflow-hidden">
                <img src={program.image} alt={program.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-6">
                <h4 className="text-2xl font-bold text-white mb-2">{program.title}</h4>
                <div className="flex items-center gap-4 text-white/40 text-xs">
                  <Clock className="w-4 h-4 text-primary" /> {program.duration}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};