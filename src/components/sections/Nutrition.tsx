import React from 'react';
import { motion } from 'framer-motion';
import { Apple, Clock, Flame, ChefHat, ExternalLink } from 'lucide-react';
import { Recipe } from '../../types';

const recipes: Recipe[] = [
  {
    id: '1',
    name: 'Vitality Buddha Bowl',
    calories: 450,
    protein: '25g',
    prepTime: '20 min',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/9e27c725-6d9c-4a6c-81a2-bf42d1029148/recipe-1-bowl-8f6a2b83-1774947300165.webp',
    tags: ['Vegan', 'High Fiber']
  },
  {
    id: '2',
    name: 'Berry Protein Blast',
    calories: 320,
    protein: '35g',
    prepTime: '5 min',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/9e27c725-6d9c-4a6c-81a2-bf42d1029148/recipe-2-smoothie-8fa3d3ea-1774947299515.webp',
    tags: ['Quick', 'Post-Workout']
  },
  {
    id: '3',
    name: 'Grilled Salmon Asparagus',
    calories: 550,
    protein: '45g',
    prepTime: '30 min',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/9e27c725-6d9c-4a6c-81a2-bf42d1029148/recipe-3-salmon-bf7260d8-1774947313967.webp',
    tags: ['Low Carb', 'High Protein']
  }
];

export const Nutrition = () => {
  return (
    <section id="nutrition" className="py-24 bg-zinc-950">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-16">
          <div className="lg:w-1/3">
            <h2 className="text-sm font-bold text-primary tracking-[0.2em] uppercase mb-4">Fuel Your Body</h2>
            <h3 className="text-4xl md:text-5xl font-black text-white mb-6">NUTRITION FOR PERFORMANCE</h3>
            <p className="text-white/50 mb-8">
              Training is only half the battle. Get science-based nutrition guides, meal plans, and over 200+ healthy recipes tailored to your fitness goals.
            </p>
            <div className="space-y-6">
              {[
                { title: 'Meal Planning', desc: 'Custom plans based on your macros.', icon: <ChefHat className="text-primary" /> },
                { title: 'Macro Tracker', desc: 'Log your meals with our AI scanner.', icon: <Apple className="text-primary" /> },
                { title: 'Supplements', desc: 'Curated advice on what actually works.', icon: <Flame className="text-primary" /> },
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-white">{item.title}</h4>
                    <p className="text-sm text-white/40">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:w-2/3 grid md:grid-cols-3 gap-6">
            {recipes.map((recipe, idx) => (
              <div key={recipe.id} className="group relative h-[400px] rounded-[2rem] overflow-hidden">
                <img src={recipe.image} alt={recipe.name} className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40" />
                <div className="absolute bottom-0 p-6">
                  <h4 className="text-xl font-bold text-white">{recipe.name}</h4>
                  <p className="text-sm text-white/60">{recipe.calories} kcal</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};