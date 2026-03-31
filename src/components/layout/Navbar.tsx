import React, { useState, useEffect } from 'react';
import { Menu, X, Dumbbell, User, Calendar, Utensils, LayoutDashboard } from 'lucide-react';
import { cn } from '../../lib/utils';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Programs', href: '#programs', icon: <Dumbbell className="w-4 h-4" /> },
    { name: 'Schedule', href: '#schedule', icon: <Calendar className="w-4 h-4" /> },
    { name: 'Nutrition', href: '#nutrition', icon: <Utensils className="w-4 h-4" /> },
    { name: 'Trainers', href: '#trainers', icon: <User className="w-4 h-4" /> },
    { name: 'Dashboard', href: '#dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-4 py-3",
      scrolled ? "bg-black/90 backdrop-blur-md border-b border-white/10" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-primary p-1.5 rounded-lg">
            <Dumbbell className="w-6 h-6 text-primary-foreground" />
          </div>
          <span className="font-bold text-xl tracking-tighter text-white">VITALITY<span className="text-primary">X</span></span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-white/70 hover:text-primary transition-colors flex items-center gap-2"
            >
              {link.icon}
              {link.name}
            </a>
          ))}
          <button className="bg-primary hover:bg-primary/90 text-primary-foreground px-5 py-2 rounded-full text-sm font-bold transition-all transform hover:scale-105">
            Join Now
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white p-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-black border-b border-white/10 p-4 flex flex-col gap-4 animate-in slide-in-from-top duration-300">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-lg font-medium text-white/80 flex items-center gap-3 p-2 hover:bg-white/5 rounded-lg"
              onClick={() => setIsOpen(false)}
            >
              {link.icon}
              {link.name}
            </a>
          ))}
          <button className="bg-primary text-primary-foreground py-3 rounded-xl font-bold mt-2">
            Get Started
          </button>
        </div>
      )}
    </nav>
  );
};