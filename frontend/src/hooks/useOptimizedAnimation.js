import { useMemo } from 'react';

// Hook pour optimiser les animations et éviter les re-créations
export const useOptimizedAnimation = (variants) => {
  return useMemo(() => variants, []);
};

// Hook pour les animations de stagger
export const useStaggerAnimation = (delay = 0.1) => {
  return useMemo(() => ({
    animate: {
      transition: {
        staggerChildren: delay
      }
    }
  }), [delay]);
};

// Hook pour les transitions optimisées
export const useOptimizedTransition = (type = 'smooth') => {
  return useMemo(() => {
    const transitions = {
      smooth: {
        duration: 0.3,
        ease: [0.4, 0.0, 0.2, 1]
      },
      spring: {
        type: "spring",
        stiffness: 300,
        damping: 30
      },
      fast: {
        duration: 0.2,
        ease: "easeOut"
      }
    };
    
    return transitions[type] || transitions.smooth;
  }, [type]);
};
