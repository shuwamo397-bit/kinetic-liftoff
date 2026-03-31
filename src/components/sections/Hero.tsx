import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play, Award, Zap, Users } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-black">
      <div 
        className="absolute inset-0 z-0 opacity-60"
        style={{
          backgroundImage: `url('https://storage.googleapis.com/dala-prod-public-storage/generated-images/9e27c725-6d9c-4a6c-81a2-bf42d1029148/hero-bg-176d0d05-1774947305852.webp')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
      </div>

      <div className="container mx-auto px-4 z-10 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 bg-primary/20 border border-primary/30 px-3 py-1 rounded-full text-primary text-sm font-semibold mb-6">
            <Zap className="w-4 h-4 fill-current" />
            <span>FUEL YOUR TRANSFORMATION</span>
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-tight mb-6">
            EVOLVE YOUR <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-orange-400 to-primary-foreground">POTENTIAL.</span>
          </h1>
          <p className="text-lg md:text-xl text-white/60 mb-8 max-w-xl leading-relaxed">
            Unleash the athlete within. Access elite training programs, personalized nutrition plans, and a community dedicated to greatness.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded-full font-bold text-lg flex items-center justify-center gap-2 transition-all">
              Start Free Trial
              <ArrowRight className="w-5 h-5" />
            </button>
            <button className="bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-full font-bold text-lg flex items-center justify-center gap-2 transition-all">
              <Play className="w-5 h-5 fill-current" />
              Watch Video
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};