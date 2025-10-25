import React, { memo } from 'react';
import { motion } from 'framer-motion';
import { Loader2, Cpu, Zap, Brain } from 'lucide-react';

const LoadingSpinner = memo(({ size = 'medium', text = 'Chargement...', variant = 'default' }) => {
  const sizeClasses = {
    small: 'h-4 w-4',
    medium: 'h-8 w-8',
    large: 'h-12 w-12'
  };

  const containerClasses = {
    small: 'p-2',
    medium: 'p-4',
    large: 'p-8'
  };

  const getSpinnerIcon = () => {
    switch (variant) {
      case 'cyber':
        return <Cpu className={sizeClasses[size]} />;
      case 'tech':
        return <Zap className={sizeClasses[size]} />;
      case 'ai':
        return <Brain className={sizeClasses[size]} />;
      default:
        return <Loader2 className={sizeClasses[size]} />;
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ duration: 0.3 }}
      className={`flex flex-col items-center justify-center ${containerClasses[size]}`}
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ 
          duration: variant === 'cyber' ? 2 : 1, 
          repeat: Infinity, 
          ease: "linear" 
        }}
        className="relative"
      >
        {getSpinnerIcon()}
        
        {/* Cyber Glow Effect */}
        {variant === 'cyber' && (
          <motion.div
            animate={{ 
              scale: [1, 1.5, 1],
              opacity: [0.3, 0.8, 0.3]
            }}
            transition={{ 
              duration: 2, 
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute inset-0 bg-primary/20 rounded-full blur-md"
          />
        )}
        
        {/* Tech Pulse Effect */}
        {variant === 'tech' && (
          <motion.div
            animate={{ 
              scale: [1, 1.3, 1],
              opacity: [0.5, 1, 0.5]
            }}
            transition={{ 
              duration: 1.5, 
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute inset-0 bg-accent/30 rounded-full blur-sm"
          />
        )}
        
        {/* AI Brain Effect */}
        {variant === 'ai' && (
          <motion.div
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.4, 0.9, 0.4]
            }}
            transition={{ 
              duration: 1.8, 
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute inset-0 bg-primary/25 rounded-full blur-lg"
          />
        )}
      </motion.div>
      
      {text && (
        <motion.p 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-4 text-muted font-poppins text-sm"
        >
          {text}
        </motion.p>
      )}
      
      {/* Loading Dots */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="flex space-x-1 mt-2"
      >
        {[0, 1, 2].map((index) => (
          <motion.div
            key={index}
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.3, 1, 0.3]
            }}
            transition={{ 
              duration: 1,
              repeat: Infinity,
              delay: index * 0.2
            }}
            className="w-2 h-2 bg-primary rounded-full"
          />
        ))}
      </motion.div>
    </motion.div>
  );
});

LoadingSpinner.displayName = 'LoadingSpinner';

export default LoadingSpinner;