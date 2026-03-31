import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, User, Calendar as CalendarIcon } from 'lucide-react';

const scheduleData = [
  { id: '1', name: 'Power Hour', time: '08:00 AM', trainer: 'Marcus Thorne', day: 'Mon', category: 'Strength' },
  { id: '2', name: 'Vinyasa Flow', time: '10:00 AM', trainer: 'Sarah Jenkins', day: 'Mon', category: 'Yoga' },
];

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export const Schedule = () => {
  const [activeDay, setActiveDay] = useState('Mon');
  const filteredSchedule = scheduleData.filter(s => s.day === activeDay);

  return (
    <section id="schedule" className="py-24 bg-black">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-primary tracking-[0.2em] uppercase mb-4">Timetable</h2>
          <h3 className="text-4xl md:text-5xl font-black text-white">CLASS SCHEDULE</h3>
        </div>
        <div className="max-w-4xl mx-auto">
          <div className="flex overflow-x-auto pb-4 gap-2 mb-8 justify-center">
            {days.map((day) => (
              <button
                key={day}
                onClick={() => setActiveDay(day)}
                className={`min-w-[80px] py-4 rounded-2xl flex flex-col items-center transition-all ${
                  activeDay === day ? 'bg-primary text-black' : 'bg-zinc-900 text-white/40'
                }`}
              >
                <span className="text-xs uppercase font-bold">{day}</span>
              </button>
            ))}
          </div>
          <div className="space-y-4">
            {filteredSchedule.map((item) => (
              <div key={item.id} className="bg-zinc-900/50 border border-white/5 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-6">
                  <Clock className="w-6 h-6 text-primary" />
                  <div>
                    <p className="text-2xl font-bold text-white">{item.time}</p>
                    <p className="text-sm text-white/40">Duration: 60 min</p>
                  </div>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white">{item.name}</h4>
                  <div className="flex items-center gap-2 text-sm text-white/40">
                    <User className="w-4 h-4" />
                    {item.trainer}
                  </div>
                </div>
                <button className="bg-white text-black px-6 py-2 rounded-xl font-bold text-sm">Book Spot</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};