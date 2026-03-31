import React from 'react';
import { motion } from 'framer-motion';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';
import { Activity, Target, Flame, Heart, ChevronUp, Clock } from 'lucide-react';

const data = [
  { name: 'Mon', calories: 2100, weight: 82.5, intensity: 70 },
  { name: 'Tue', calories: 2400, weight: 82.3, intensity: 85 },
  { name: 'Wed', calories: 1900, weight: 82.4, intensity: 40 },
  { name: 'Thu', calories: 2800, weight: 82.1, intensity: 90 },
  { name: 'Fri', calories: 2300, weight: 81.9, intensity: 75 },
  { name: 'Sat', calories: 3100, weight: 81.8, intensity: 95 },
  { name: 'Sun', calories: 1500, weight: 81.9, intensity: 20 },
];

const StatCard = ({ title, value, unit, icon: Icon, trend, color }: any) => (
  <div className="bg-zinc-900 border border-white/5 p-6 rounded-[2rem]">
    <div className="flex justify-between items-start mb-4">
      <div className={`p-3 rounded-2xl ${color}`}>
        <Icon className="w-6 h-6 text-white" />
      </div>
      <div className="flex items-center gap-1 text-green-500 text-sm font-bold">
        <ChevronUp className="w-4 h-4" />
        {trend}%
      </div>
    </div>
    <p className="text-white/40 text-sm font-medium uppercase tracking-wider mb-1">{title}</p>
    <div className="flex items-baseline gap-1">
      <h4 className="text-3xl font-black text-white">{value}</h4>
      <span className="text-white/40 text-sm">{unit}</span>
    </div>
  </div>
);

export const ProgressTracker = () => {
  return (
    <section id="dashboard" className="py-24 bg-black">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-6">
          <div>
            <h2 className="text-sm font-bold text-primary tracking-[0.2em] uppercase mb-4">Member Dashboard</h2>
            <h3 className="text-4xl md:text-5xl font-black text-white">YOUR PROGRESS</h3>
          </div>
          <button className="bg-white/5 border border-white/10 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-white/10 transition-all">
            <Clock className="w-5 h-5" />
            View History
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard title="Active Calories" value="1,842" unit="kcal" icon={Flame} trend="12" color="bg-orange-500" />
          <StatCard title="Avg Heart Rate" value="128" unit="bpm" icon={Heart} trend="5" color="bg-red-500" />
          <StatCard title="Workout Time" value="4.5" unit="hrs" icon={Activity} trend="8" color="bg-blue-500" />
          <StatCard title="Weight Progress" value="-2.4" unit="kg" icon={Target} trend="2" color="bg-green-500" />
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-zinc-900 border border-white/5 p-8 rounded-[2.5rem]">
            <div className="flex items-center justify-between mb-8">
              <h4 className="text-xl font-bold text-white">Intensity Activity</h4>
              <div className="flex gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-primary" />
                  <span className="text-xs text-white/40">Burn</span>
                </div>
              </div>
            </div>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#caff00" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#caff00" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                  <XAxis dataKey="name" stroke="#ffffff40" fontSize={12} axisLine={false} tickLine={false} />
                  <YAxis stroke="#ffffff40" fontSize={12} axisLine={false} tickLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#18181b', border: '1px solid #ffffff10', borderRadius: '12px' }}
                    itemStyle={{ color: '#caff00' }}
                  />
                  <Area type="monotone" dataKey="intensity" stroke="#caff00" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-zinc-900 border border-white/5 p-8 rounded-[2.5rem]">
            <h4 className="text-xl font-bold text-white mb-6">Upcoming Goals</h4>
            <div className="space-y-6">
              {[
                { label: 'Bodyweight Goal', progress: 75, target: '80kg', current: '81.9kg' },
                { label: 'Bench Press', progress: 40, target: '100kg', current: '85kg' },
                { label: 'Monthly Cardio', progress: 90, target: '20hrs', current: '18hrs' },
              ].map((goal, i) => (
                <div key={i}>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-white font-medium">{goal.label}</span>
                    <span className="text-primary">{goal.progress}%</span>
                  </div>
                  <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${goal.progress}%` }}
                      transition={{ duration: 1, delay: i * 0.2 }}
                      className="h-full bg-primary rounded-full"
                    />
                  </div>
                  <div className="flex justify-between mt-1.5">
                    <span className="text-[10px] text-white/30">Current: {goal.current}</span>
                    <span className="text-[10px] text-white/30">Target: {goal.target}</span>
                  </div>
                </div>
              ))}
            </div>
            
            <button className="w-full mt-10 py-4 border border-white/10 rounded-2xl text-white font-bold hover:bg-white hover:text-black transition-all">
              Add New Goal
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};