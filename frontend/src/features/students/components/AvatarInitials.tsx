import React from 'react';
import { cn } from '../../../lib/cn';

interface AvatarInitialsProps {
  name: string;
  photoUrl?: string | null;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const PALETTE = [
  'bg-indigo-500 text-white',
  'bg-cyan-500 text-slate-900',
  'bg-emerald-500 text-white',
  'bg-amber-500 text-slate-900',
  'bg-purple-500 text-white',
  'bg-rose-500 text-white',
  'bg-orange-500 text-white',
  'bg-teal-500 text-slate-900',
];

function getHash(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  return Math.abs(hash);
}

export function AvatarInitials({ name, photoUrl, size = 'md', className }: AvatarInitialsProps) {
  const sizeClasses = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-14 h-14 text-lg',
    xl: 'w-24 h-24 text-2xl',
  };

  if (photoUrl) {
    return (
      <img 
        src={photoUrl} 
        alt={name} 
        className={cn("rounded-full object-cover border border-white/10", sizeClasses[size], className)}
      />
    );
  }

  const initials = name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
  const colorClass = PALETTE[getHash(name) % PALETTE.length];

  return (
    <div className={cn("flex items-center justify-center rounded-full font-bold", sizeClasses[size], colorClass, className)}>
      {initials}
    </div>
  );
}
