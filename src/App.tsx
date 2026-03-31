import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Dumbbell, 
  Users, 
  Calendar, 
  LayoutDashboard, 
  PlayCircle, 
  Utensils, 
  Zap, 
  Menu, 
  X, 
  ChevronRight,
  TrendingUp,
  Award,
  Clock,
  Heart,
  Search,
  Plus
} from 'lucide-react';
import { Toaster, toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardContent, CardFooter } from '@/components/ui/card';

// --- Data ---
const IMAGES = {
  hero: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/9e27c725-6d9c-4a6c-81a2-bf42d1029148/hero-bg-1d5d2def-1774947633085.webp",
  trainer1: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/9e27c725-6d9c-4a6c-81a2-bf42d1029148/trainer-1-c5b81333-1774947633096.webp",
  trainer2: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/9e27c725-6d9c-4a6c-81a2-bf42d1029148/trainer-2-db4e701b-1774947638405.webp",
  recipe1: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/9e27c725-6d9c-4a6c-81a2-bf42d1029148/healthy-recipe-1-b857a309-1774947633555.webp",
  workout1: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/9e27c725-6d9c-4a6c-81a2-bf42d1029148/workout-program-1-497dce6a-1774947638955.webp",
  class1: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/9e27c725-6d9c-4a6c-81a2-bf42d1029148/class-schedule-1-c9b249c9-1774947637874.webp",
};

const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: Zap },
  { id: 'workouts', label: 'Workouts', icon: Dumbbell },
  { id: 'trainers', label: 'Trainers', icon: Users },
  { id: 'nutrition', label: 'Nutrition', icon: Utensils },
  { id: 'schedule', label: 'Schedule', icon: Calendar },
  { id: 'dashboard', label: 'My Progress', icon: LayoutDashboard },
];

const PROGRAMS = [
  { id: 1, title: 'Strength Reborn', level: 'Advanced', duration: '12 Weeks', type: 'Weightlifting', img: IMAGES.workout1 },
  { id: 2, title: 'HIIT Shred', level: 'Intermediate', duration: '8 Weeks', type: 'Cardio', img: IMAGES.class1 },
  { id: 3, title: 'Yoga Flow', level: 'Beginner', duration: '6 Weeks', type: 'Mobility', img: IMAGES.trainer2 },
];

const TRAINERS = [
  { id: 1, name: 'Marcus Steel', specialty: 'Hypertrophy & Strength', img: IMAGES.trainer1, bio: '10+ years experience in professional bodybuilding and strength conditioning.' },
  { id: 2, name: 'Elena Rivers', specialty: 'Yoga & Mindfulness', img: IMAGES.trainer2, bio: 'Certified master instructor focusing on holistic wellness and structural balance.' },
];

const RECIPES = [
  { id: 1, name: 'Quinoa Energy Bowl', calories: 450, protein: '25g', carbs: '55g', img: IMAGES.recipe1 },
  { id: 2, name: 'Grilled Salmon Salad', calories: 380, protein: '35g', carbs: '12g', img: IMAGES.hero },
];

// --- Components ---

const Navbar = ({ activeSection, setSection }: { activeSection: string, setSection: (s: string) => void }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-zinc-200">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2 font-black text-2xl tracking-tighter text-zinc-900">
          <Zap className="fill-orange-500 text-orange-500" />
          <span>VITALITY<span className="text-orange-600">X</span></span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => setSection(item.id)}
              className={`text-sm font-semibold transition-colors ${
                activeSection === item.id ? 'text-orange-600' : 'text-zinc-600 hover:text-orange-500'
              }`}
            >
              {item.label}
            </button>
          ))}
          <Button className="bg-orange-600 hover:bg-orange-700 text-white rounded-full px-6" onClick={() => toast.success('Welcome to the Elite Membership!')}>Join Now</Button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-16 left-0 right-0 bg-white border-b border-zinc-200 p-4 md:hidden flex flex-col gap-4"
          >
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setSection(item.id);
                  setIsOpen(false);
                }}
                className="flex items-center gap-3 text-lg font-medium text-zinc-700"
              >
                <item.icon size={20} />
                {item.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = ({ onExplore }: { onExplore: () => void }) => (
  <section className="relative h-screen flex items-center justify-center overflow-hidden">
    <div className="absolute inset-0 z-0">
      <img src={IMAGES.hero} alt="Gym Hero" className="w-full h-full object-cover scale-105" />
      <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/90 via-zinc-950/60 to-transparent" />
    </div>
    
    <div className="relative z-10 max-w-7xl mx-auto px-4 w-full">
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-2xl"
      >
        <span className="inline-block px-3 py-1 bg-orange-600 text-white text-xs font-bold uppercase tracking-widest rounded-full mb-6">
          Unleash Your Potential
        </span>
        <h1 className="text-6xl md:text-8xl font-black text-white leading-[0.9] mb-8">
          EVOLVE <br /> <span className="text-orange-500">BEYOND</span> LIMITS.
        </h1>
        <p className="text-zinc-300 text-lg mb-10 max-w-lg leading-relaxed">
          Premium training, personalized nutrition, and a community that pushes you to be your absolute best. Ready to transform?
        </p>
        <div className="flex flex-wrap gap-4">
          <Button size="lg" className="bg-orange-600 hover:bg-orange-700 text-white rounded-full" onClick={onExplore}>Start Your Journey</Button>
          <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-zinc-900 rounded-full">View Programs</Button>
        </div>
      </motion.div>
    </div>

    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1, duration: 1 }}
      className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white flex flex-col items-center gap-2"
    >
      <p className="text-xs uppercase tracking-widest font-bold opacity-60">Scroll to explore</p>
      <div className="w-px h-12 bg-gradient-to-b from-orange-500 to-transparent" />
    </motion.div>
  </section>
);

const WorkoutsSection = () => (
  <section className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-4">
      <div className="flex justify-between items-end mb-12">
        <div>
          <h2 className="text-4xl font-black text-zinc-900 mb-4">WORKOUT PROGRAMS</h2>
          <p className="text-zinc-500 max-w-xl">Curated training plans designed by industry experts to help you reach specific goals faster.</p>
        </div>
        <Button variant="ghost" className="hidden md:flex gap-2">View All Programs <ChevronRight size={16} /></Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {PROGRAMS.map((p, i) => (
          <motion.div 
            key={p.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            viewport={{ once: true }}
          >
            <Card className="group cursor-pointer p-0 overflow-hidden rounded-2xl">
              <div className="relative h-64 overflow-hidden">
                <img src={p.img} alt={p.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute top-4 right-4 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-bold text-zinc-900">
                  {p.type}
                </div>
              </div>
              <CardHeader className="py-4">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-bold text-orange-600 uppercase tracking-tighter">{p.level}</span>
                  <span className="text-zinc-300">•</span>
                  <span className="text-xs font-medium text-zinc-500">{p.duration}</span>
                </div>
                <h3 className="text-xl font-bold text-zinc-900 group-hover:text-orange-600 transition-colors">{p.title}</h3>
              </CardHeader>
              <CardFooter className="flex items-center justify-between pb-6">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-zinc-200 overflow-hidden">
                      <img src={`https://i.pravatar.cc/100?u=${i + p.id}`} alt="user" />
                    </div>
                  ))}
                  <div className="w-8 h-8 rounded-full border-2 border-white bg-zinc-100 flex items-center justify-center text-[10px] font-bold text-zinc-500">
                    +1k
                  </div>
                </div>
                <Button variant="outline" size="sm" className="rounded-full">Learn More</Button>
              </CardFooter>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const TrainersSection = () => {
  const [bookingTrainer, setBookingTrainer] = useState<null | number>(null);

  const handleBooking = (name: string) => {
    toast.success(`Booking request sent to ${name}! They will contact you shortly.`);
    setBookingTrainer(null);
  };

  return (
    <section className="py-24 bg-zinc-50">
      <div className="max-w-7xl mx-auto px-4 text-center mb-16">
        <h2 className="text-4xl font-black text-zinc-900 mb-4 uppercase italic">Elite Trainers</h2>
        <p className="text-zinc-600 max-w-2xl mx-auto">Learn from the best. Our certified trainers provide 1-on-1 coaching tailored to your body and goals.</p>
      </div>

      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 px-4">
        {TRAINERS.map((trainer) => (
          <Card key={trainer.id} className="flex flex-col md:flex-row items-stretch p-0 overflow-hidden rounded-3xl">
            <div className="md:w-1/2 h-80 md:h-auto relative">
              <img src={trainer.img} alt={trainer.name} className="absolute inset-0 w-full h-full object-cover" />
            </div>
            <div className="md:w-1/2 p-8 flex flex-col justify-center">
              <span className="text-orange-600 font-bold text-sm mb-2">{trainer.specialty}</span>
              <h3 className="text-2xl font-black mb-4 text-zinc-900">{trainer.name}</h3>
              <p className="text-zinc-600 mb-8 leading-relaxed text-sm">
                {trainer.bio}
              </p>
              <div className="space-y-4">
                <Button className="w-full bg-zinc-900 text-white rounded-xl" onClick={() => setBookingTrainer(trainer.id)}>Book Session</Button>
                <div className="flex justify-center gap-4">
                  {['Instagram', 'LinkedIn', 'X'].map(social => (
                    <button key={social} className="text-xs font-bold text-zinc-400 hover:text-orange-600 transition-colors">{social}</button>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Booking Modal (Simplified) */}
      <AnimatePresence>
        {bookingTrainer !== null && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              onClick={() => setBookingTrainer(null)}
              className="absolute inset-0 bg-zinc-950/60 backdrop-blur-sm" 
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl"
            >
              <h3 className="text-2xl font-black mb-2">Book Your Session</h3>
              <p className="text-zinc-500 mb-6 text-sm">Choose your preferred date and time for a session with {TRAINERS.find(t => t.id === bookingTrainer)?.name}.</p>
              
              <div className="space-y-4 mb-8">
                <div>
                  <label className="text-xs font-bold uppercase text-zinc-400 mb-1 block">Preferred Date</label>
                  <input type="date" className="w-full p-3 bg-zinc-100 border-none rounded-xl focus:ring-2 focus:ring-orange-500 outline-none" />
                </div>
                <div>
                  <label className="text-xs font-bold uppercase text-zinc-400 mb-1 block">Goals for Session</label>
                  <textarea className="w-full p-3 bg-zinc-100 border-none rounded-xl focus:ring-2 focus:ring-orange-500 outline-none h-24" placeholder="What do you want to achieve?"></textarea>
                </div>
              </div>

              <div className="flex gap-4">
                <Button variant="ghost" className="flex-1 rounded-xl" onClick={() => setBookingTrainer(null)}>Cancel</Button>
                <Button className="flex-1 bg-orange-600 hover:bg-orange-700 text-white rounded-xl" onClick={() => handleBooking(TRAINERS.find(t => t.id === bookingTrainer)?.name || 'Trainer')}>Confirm</Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

const NutritionSection = () => (
  <section className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-4">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16">
        <div>
          <h2 className="text-4xl font-black text-zinc-900 mb-4 italic">NUTRITION & RECIPES</h2>
          <p className="text-zinc-600 max-w-xl">Fuel your performance with science-backed nutrition guides and chef-curated healthy recipes.</p>
        </div>
        <div className="mt-6 md:mt-0 flex gap-4">
          <Button variant="outline" size="sm" className="rounded-full">Nutrition Guides</Button>
          <Button variant="outline" size="sm" className="rounded-full">Meal Planners</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        {RECIPES.map((recipe) => (
          <div key={recipe.id} className="group flex gap-6 bg-zinc-50 p-4 rounded-3xl items-center border border-zinc-100 hover:border-orange-200 transition-colors cursor-pointer">
            <div className="w-32 h-32 flex-shrink-0 rounded-2xl overflow-hidden shadow-md">
              <img src={recipe.img} alt={recipe.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-zinc-900 mb-2">{recipe.name}</h3>
              <div className="flex gap-4">
                <div className="flex items-center gap-1 text-zinc-500 text-sm">
                  <Zap size={14} className="text-orange-500" />
                  <span>{recipe.calories} kcal</span>
                </div>
                <div className="flex items-center gap-1 text-zinc-500 text-sm">
                  <div className="w-2 h-2 rounded-full bg-blue-500" />
                  <span>{recipe.protein} Protein</span>
                </div>
              </div>
            </div>
            <Button size="icon" variant="ghost" className="rounded-full bg-white shadow-sm border border-zinc-100 group-hover:text-orange-600">
              <Plus size={20} />
            </Button>
          </div>
        ))}
      </div>

      <div className="bg-orange-600 rounded-[3rem] p-12 relative overflow-hidden text-white">
        <div className="relative z-10 max-w-xl">
          <h3 className="text-3xl font-black mb-4">WANT A CUSTOM MEAL PLAN?</h3>
          <p className="text-orange-100 mb-8 text-lg">Our nutritionists will create a bespoke plan based on your DNA, goals, and lifestyle.</p>
          <Button className="bg-zinc-900 hover:bg-zinc-800 text-white rounded-full px-8 py-6 text-lg font-bold">Get My Plan</Button>
        </div>
        <div className="absolute right-0 bottom-0 opacity-20 translate-x-1/4 translate-y-1/4 pointer-events-none">
          <Utensils size={400} />
        </div>
      </div>
    </div>
  </section>
);

const ScheduleSection = () => {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const classes = [
    { time: '07:00 AM', name: 'Sunrise Yoga', room: 'Studio A', trainer: 'Elena' },
    { time: '09:00 AM', name: 'CrossFit Core', room: 'Main Gym', trainer: 'Marcus' },
    { time: '05:30 PM', name: 'Spinning Rush', room: 'Studio B', trainer: 'Sarah' },
    { time: '07:00 PM', name: 'Heavy Lifting', room: 'Weight Area', trainer: 'Steel' },
  ];

  return (
    <section className="py-24 bg-zinc-950 text-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black mb-4 italic tracking-tight">CLASS SCHEDULE</h2>
          <div className="flex justify-center gap-2 md:gap-4 overflow-x-auto pb-4 no-scrollbar">
            {days.map((day, idx) => (
              <button 
                key={day} 
                className={`px-6 py-3 rounded-full text-sm font-bold border transition-all shrink-0 ${
                  idx === 0 ? 'bg-orange-600 border-orange-600' : 'border-zinc-800 hover:border-zinc-700'
                }`}
              >
                {day}
              </button>
            ))}
          </div>
        </div>

        <div className="max-w-4xl mx-auto space-y-4">
          {classes.map((c, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="flex items-center gap-6 p-6 bg-zinc-900 rounded-2xl border border-zinc-800 hover:border-orange-500/50 transition-all group"
            >
              <div className="text-lg font-black text-orange-500 w-24">{c.time}</div>
              <div className="flex-1">
                <h4 className="text-xl font-bold group-hover:text-orange-500 transition-colors">{c.name}</h4>
                <div className="flex gap-4 text-xs font-bold text-zinc-500 uppercase mt-1">
                  <span>{c.room}</span>
                  <span>•</span>
                  <span>{c.trainer}</span>
                </div>
              </div>
              <Button variant="outline" size="sm" className="border-zinc-700 text-zinc-300 hover:text-white rounded-full">Reserve</Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const DashboardSection = () => (
  <section className="py-24 bg-zinc-50">
    <div className="max-w-7xl mx-auto px-4">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sidebar Stats */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-zinc-900 rounded-3xl p-8 text-white relative overflow-hidden">
            <div className="relative z-10">
              <p className="text-zinc-400 font-bold text-xs uppercase mb-1">Current Streak</p>
              <h3 className="text-5xl font-black mb-4 flex items-end gap-2">
                12 <span className="text-xl text-zinc-500 mb-1">DAYS</span>
              </h3>
              <div className="w-full bg-zinc-800 h-2 rounded-full mb-6">
                <div className="bg-orange-600 h-full rounded-full w-[80%]" />
              </div>
              <Button className="w-full bg-white text-zinc-900 hover:bg-zinc-100 rounded-xl">Log Workout</Button>
            </div>
            <Zap className="absolute -right-4 -bottom-4 text-orange-600/10 w-40 h-40" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Card className="p-6">
              <TrendingUp className="text-green-500 mb-2" size={24} />
              <p className="text-zinc-500 text-xs font-bold uppercase">Weight</p>
              <h4 className="text-2xl font-black">78.5 kg</h4>
              <p className="text-[10px] text-green-500 font-bold">-1.2 kg this week</p>
            </Card>
            <Card className="p-6">
              <Clock className="text-blue-500 mb-2" size={24} />
              <p className="text-zinc-500 text-xs font-bold uppercase">Active Time</p>
              <h4 className="text-2xl font-black">420 min</h4>
              <p className="text-[10px] text-zinc-400 font-bold">Goal: 600 min</p>
            </Card>
          </div>
        </div>

        {/* Main Dashboard Content */}
        <div className="lg:col-span-8 space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="text-3xl font-black text-zinc-900">ACTIVITY FEED</h2>
            <div className="flex gap-2">
              <Button size="icon" variant="ghost" className="bg-white rounded-full"><Search size={18} /></Button>
              <Button size="icon" variant="ghost" className="bg-white rounded-full"><Users size={18} /></Button>
            </div>
          </div>

          {[1, 2].map((post) => (
            <Card key={post} className="border-none shadow-sm p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center">
                  <Award className="text-orange-600" size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-zinc-900">Achievement Unlocked!</h4>
                  <p className="text-xs text-zinc-500">2 hours ago</p>
                </div>
              </div>
              <div className="px-0">
                <p className="text-zinc-600 leading-relaxed mb-4">
                  You've completed 5 HIIT sessions this week. You're in the top 5% of athletes in your local area! Keep pushing those limits.
                </p>
                <div className="bg-zinc-50 rounded-2xl p-4 flex items-center justify-between border border-zinc-100">
                  <div className="flex items-center gap-3">
                    <div className="bg-orange-100 p-2 rounded-lg text-orange-600">
                      <Zap size={20} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-zinc-400 uppercase">Power Level</p>
                      <p className="text-sm font-bold">850 Points Earned</p>
                    </div>
                  </div>
                  <Button size="sm" variant="ghost" className="text-zinc-400 hover:text-orange-600">Share</Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const VideoLibrarySection = () => (
  <section className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-4">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-black text-zinc-900 italic">EXERCISE LIBRARY</h2>
        <p className="text-zinc-500 mt-2">Master your form with high-definition video guides for every movement.</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {['Squat Technique', 'Deadlift Form', 'Shoulder Press', 'Lat Pulldown', 'Plank Basics', 'Kettlebell Swing', 'Box Jumps', 'Burpees'].map((v, i) => (
          <div key={i} className="group relative rounded-2xl overflow-hidden aspect-video cursor-pointer">
            <img 
              src={`https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Z3ltfGVufDB8fDB8fHww&u=${i}`} 
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" 
              alt={v}
            />
            <div className="absolute inset-0 bg-zinc-900/40 group-hover:bg-zinc-900/10 transition-colors flex items-center justify-center">
              <div className="w-12 h-12 rounded-full bg-white/30 backdrop-blur-md flex items-center justify-center text-white scale-0 group-hover:scale-100 transition-transform">
                <PlayCircle size={32} />
              </div>
            </div>
            <div className="absolute bottom-4 left-4">
              <p className="text-white font-bold text-sm">{v}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-zinc-900 text-white py-16 border-t border-zinc-800">
    <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
      <div className="col-span-1 md:col-span-2">
        <div className="flex items-center gap-2 font-black text-2xl tracking-tighter mb-6">
          <Zap className="fill-orange-500 text-orange-500" />
          <span>VITALITY<span className="text-orange-600">X</span></span>
        </div>
        <p className="text-zinc-500 max-w-sm leading-relaxed">
          The ultimate platform for fitness enthusiasts who demand excellence. We provide the tools, the tech, and the community. You provide the effort.
        </p>
      </div>
      <div>
        <h4 className="font-bold mb-6 text-zinc-100">Explore</h4>
        <ul className="space-y-4 text-zinc-500 text-sm">
          <li><a href="#" className="hover:text-orange-500 transition-colors">Workout Programs</a></li>
          <li><a href="#" className="hover:text-orange-500 transition-colors">Nutrition Plans</a></li>
          <li><a href="#" className="hover:text-orange-500 transition-colors">Trainer Profiles</a></li>
          <li><a href="#" className="hover:text-orange-500 transition-colors">Gym Locations</a></li>
        </ul>
      </div>
      <div>
        <h4 className="font-bold mb-6 text-zinc-100">Newsletter</h4>
        <p className="text-zinc-500 text-sm mb-4">Get weekly motivation and fitness tips.</p>
        <div className="flex gap-2">
          <input type="email" placeholder="Email address" className="bg-zinc-800 border-none rounded-lg px-4 py-2 text-sm w-full outline-none focus:ring-1 focus:ring-orange-500" />
          <Button size="sm" className="bg-orange-600 hover:bg-orange-700 text-white rounded-lg px-4">Go</Button>
        </div>
      </div>
    </div>
    <div className="max-w-7xl mx-auto px-4 mt-16 pt-8 border-t border-zinc-800 flex flex-col md:flex-row justify-between items-center gap-4 text-zinc-600 text-xs">
      <p>© 2024 VITALITYX. All rights reserved.</p>
      <div className="flex gap-8">
        <a href="#">Privacy Policy</a>
        <a href="#">Terms of Service</a>
        <a href="#">Cookie Settings</a>
      </div>
    </div>
  </footer>
);

export default function App() {
  const [activeSection, setSection] = useState('home');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activeSection]);

  const renderContent = () => {
    switch(activeSection) {
      case 'home':
        return (
          <>
            <Hero onExplore={() => setSection('workouts')} />
            <WorkoutsSection />
            <TrainersSection />
            <NutritionSection />
            <ScheduleSection />
            <VideoLibrarySection />
          </>
        );
      case 'workouts': return <WorkoutsSection />;
      case 'trainers': return <TrainersSection />;
      case 'nutrition': return <NutritionSection />;
      case 'schedule': return <ScheduleSection />;
      case 'dashboard': return <DashboardSection />;
      default: return <Hero onExplore={() => setSection('workouts')} />;
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 font-sans text-zinc-900 selection:bg-orange-100 selection:text-orange-900">
      <Toaster position="top-right" richColors />
      <Navbar activeSection={activeSection} setSection={setSection} />
      <main className="pt-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}