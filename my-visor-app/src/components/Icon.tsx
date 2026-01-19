import React from 'react';
import { icons } from 'lucide-react';

const toPascalCase = (str: string) => str.replace(/(^\w|-\w)/g, (text) => text.replace(/-/, '').toUpperCase());

interface IconProps {
  name: string;
  size?: number;
  className?: string;
  strokeWidth?: number;
}

const Icon: React.FC<IconProps> = ({ name, size = 24, className = '', strokeWidth = 2 }) => {
  const LucideIcon = icons[toPascalCase(name) as keyof typeof icons];

  if (!LucideIcon) {
    console.warn(`Icon ${name} not found`);
    return null;
  }

  return <LucideIcon size={size} className={className} strokeWidth={strokeWidth} />;
};

export default Icon;