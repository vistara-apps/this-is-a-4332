import React from 'react';

const Input = ({ 
  variant = 'default', 
  className = '', 
  type = 'text',
  placeholder = '',
  ...props 
}) => {
  const baseClasses = 'flex w-full rounded-md border border-border bg-input px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50';
  
  const variants = {
    default: 'h-10',
    withIcon: 'h-10 pl-10',
    textarea: 'min-h-[80px] resize-none',
  };
  
  if (variant === 'textarea') {
    return (
      <textarea
        className={`${baseClasses} ${variants[variant]} ${className}`}
        placeholder={placeholder}
        {...props}
      />
    );
  }
  
  return (
    <input
      type={type}
      className={`${baseClasses} ${variants[variant]} ${className}`}
      placeholder={placeholder}
      {...props}
    />
  );
};

export default Input;