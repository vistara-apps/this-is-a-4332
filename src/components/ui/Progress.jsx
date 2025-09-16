import React from 'react';

const Progress = ({ 
  value = 0, 
  max = 100, 
  className = '', 
  variant = 'linear',
  ...props 
}) => {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));
  
  if (variant === 'linear') {
    return (
      <div className={`relative h-2 w-full overflow-hidden rounded-full bg-muted ${className}`} {...props}>
        <div 
          className="h-full bg-primary transition-all duration-300 ease-in-out"
          style={{ width: `${percentage}%` }}
        />
      </div>
    );
  }
  
  return null;
};

export default Progress;