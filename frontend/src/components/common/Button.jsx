import React from 'react';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';

const Button = ({
  children,
  type = 'button',
  variant = 'primary',
  size = 'md',
  isLoading = false,
  isDisabled = false,
  icon: Icon,
  onClick,
  className = '',
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-medium rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-sm';

  const sizes = {
    sm: 'px-3 py-1.5 text-xs gap-1.5',
    md: 'px-4 py-2.5 text-sm gap-2',
    lg: 'px-6 py-3.5 text-base gap-2.5 font-semibold'
  };

  const variants = {
    primary: 'bg-gradient-to-r from-brand-600 to-brand-500 hover:from-brand-500 hover:to-brand-400 text-white shadow-glow hover:shadow-indigo-500/40 focus:ring-brand-500',
    secondary: 'bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700 focus:ring-slate-500 light:bg-slate-100 light:hover:bg-slate-200 light:text-slate-800 light:border-slate-300',
    accent: 'bg-gradient-to-r from-pink-600 to-rose-500 hover:from-pink-500 hover:to-rose-400 text-white shadow-glow-accent focus:ring-pink-500',
    glass: 'bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/15 shadow-glass focus:ring-white/30 light:bg-slate-900/10 light:hover:bg-slate-900/20 light:text-slate-900 light:border-slate-900/15',
    outline: 'border border-brand-500/50 hover:bg-brand-500/10 text-brand-400 focus:ring-brand-500 light:text-brand-600',
    danger: 'bg-rose-600 hover:bg-rose-500 text-white focus:ring-rose-500'
  };

  return (
    <motion.button
      whileTap={{ scale: isDisabled || isLoading ? 1 : 0.98 }}
      whileHover={{ scale: isDisabled || isLoading ? 1 : 1.01 }}
      type={type}
      onClick={onClick}
      disabled={isDisabled || isLoading}
      className={`${baseStyles} ${sizes[size]} ${variants[variant]} ${className}`}
      {...props}
    >
      {isLoading ? (
        <>
          <Loader2 className="w-4 h-4 animate-spin text-current" />
          <span>Loading...</span>
        </>
      ) : (
        <>
          {Icon && <Icon className="w-4 h-4" />}
          <span>{children}</span>
        </>
      )}
    </motion.button>
  );
};

export default Button;
