import React from 'react';
import {
  BookOpen,
  Briefcase,
  Dumbbell,
  Gamepad2,
  Headphones,
  HeartPulse,
  PenTool,
  Puzzle,
  Shirt,
  Sofa,
  Sparkles,
  Utensils,
} from 'lucide-react';

interface CategoryIconProps {
  name: string;
  className?: string;
  style?: React.CSSProperties;
}

export const CategoryIcon: React.FC<CategoryIconProps> = ({ name, className = 'h-5 w-5', style }) => {
  switch (name) {
    case 'Headphones':
      return <Headphones className={className} style={style} />;
    case 'Shirt':
      return <Shirt className={className} style={style} />;
    case 'Sofa':
      return <Sofa className={className} style={style} />;
    case 'Sparkles':
      return <Sparkles className={className} style={style} />;
    case 'Dumbbell':
      return <Dumbbell className={className} style={style} />;
    case 'Gamepad2':
      return <Gamepad2 className={className} style={style} />;
    case 'BookOpen':
      return <BookOpen className={className} style={style} />;
    case 'Puzzle':
      return <Puzzle className={className} style={style} />;
    case 'Utensils':
      return <Utensils className={className} style={style} />;
    case 'Briefcase':
      return <Briefcase className={className} style={style} />;
    case 'PenTool':
      return <PenTool className={className} style={style} />;
    case 'HeartPulse':
      return <HeartPulse className={className} style={style} />;
    default:
      return <Sparkles className={className} style={style} />;
  }
};
