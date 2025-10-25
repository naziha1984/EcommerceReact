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
    primary: "bg-gold hover:bg-gold-dark text-bg border border-gold hover:border-gold-dark",
    secondary: "bg-transparent hover:bg-muted text-white border border-muted hover:border-gold hover:text-gold",
    ghost: "bg-transparent hover:bg-gold/10 text-gold hover:text-gold-dark border-0"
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
        transform hover:shadow-lg hover:shadow-gold/25
        disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100
        focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 focus:ring-offset-bg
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
