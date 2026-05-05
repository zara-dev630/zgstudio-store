import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function Button({ 
  children, 
  variant = 'primary', 
  className, 
  ...props 
}) {
  const baseStyles = "inline-flex items-center justify-center transition-all duration-250 ease-in-out font-medium text-sm uppercase tracking-widest";
  
  const variants = {
    primary: "bg-zg-gold text-white px-8 py-3.5 rounded-sm hover:bg-zg-gold-dark hover:shadow-[0_4px_12px_rgba(184,150,62,0.3)]",
    secondary: "bg-transparent border-[1.5px] border-zg-gold text-zg-gold px-8 py-3.5 rounded-sm hover:bg-zg-gold hover:text-white",
    ghost: "bg-transparent text-zg-text-main border-b-2 border-transparent hover:border-zg-gold pb-1",
    destructive: "bg-transparent text-zg-error font-normal hover:underline"
  };

  return (
    <button 
      className={cn(baseStyles, variants[variant], className)}
      {...props}
    >
      {children}
    </button>
  );
}
