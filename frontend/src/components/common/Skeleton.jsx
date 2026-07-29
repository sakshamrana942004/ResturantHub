import React from 'react';

const Skeleton = ({ className = '', variant = 'text', width, height }) => {
  const baseClasses = 'animate-pulse bg-slate-800/60 light:bg-slate-200/80';
  
  const variants = {
    text: 'h-4 rounded-md w-full',
    circular: 'rounded-full',
    rectangular: 'rounded-xl w-full h-32',
    button: 'h-10 rounded-xl w-28'
  };

  const style = {
    width: width ? width : undefined,
    height: height ? height : undefined
  };

  return (
    <div
      className={`${baseClasses} ${variants[variant]} ${className}`}
      style={style}
    />
  );
};

export default Skeleton;
