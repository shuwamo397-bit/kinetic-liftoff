export interface WorkoutProgram {
  id: string;
  title: string;
  description: string;
  duration: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  category: 'Strength' | 'Yoga' | 'Cardio' | 'HIIT';
  image: string;
}

export interface Trainer {
  id: string;
  name: string;
  specialty: string;
  bio: string;
  image: string;
  rating: number;
}

export interface Recipe {
  id: string;
  name: string;
  calories: number;
  protein: string;
  prepTime: string;
  image: string;
  tags: string[];
}