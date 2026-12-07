import {
  Brain, Baby, Sparkles, Flower2, HeartPulse, Bone, Salad, Users, Thermometer, Activity,
  Sprout, Apple, ShieldCheck, Stethoscope, BookOpen, Leaf,
} from 'lucide-react';

export const iconMap = {
  Brain, Baby, Sparkles, Flower2, HeartPulse, Bone, Salad, Users, Thermometer, Activity,
  Sprout, Apple, ShieldCheck, Stethoscope, BookOpen,
};
export const getIcon = (name) => iconMap[name] || Leaf;
