import React from 'react';
import { motion } from 'framer-motion';

const ButtonPrimary = ({ 
  children, 
  onClick, 
  className = "", 
  disabled = false, 
  size = "md",
  variant = "primary",
  icon: Icon,
  ...props 
}) => {
  const sizeClasses = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg"
  };

  const variantClasses = {
    primary: "bg-primary hover:bg-primary-dark text-white border border-primary/10",
    secondary: "bg-white hover:bg-slate-100 text-slate-700 border border-slate-200",
    ghost: "bg-transparent hover:bg-slate-100 text-slate-700 border-0"
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      disabled={disabled}
      className={`
        ${sizeClasses[size]}
        ${variantClasses[variant]}
        font-medium rounded-lg transition-all duration-300 ease-out
        transform hover:shadow-glow
        disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100
        focus:outline-none focus:ring-2 focus:ring-primary/40 focus:ring-offset-2 focus:ring-offset-bg
        flex items-center justify-center space-x-2
        ${className}
      `}
      {...props}
    >
      {Icon && <Icon className="h-5 w-5" />}
      <span>{children}</span>
    </motion.button>
  );
};

export default ButtonPrimary;
