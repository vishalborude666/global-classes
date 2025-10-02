import { useState, useEffect } from 'react';

export const useVisitCounter = () => {
  const [visitCount, setVisitCount] = useState(0);

  useEffect(() => {
    // Get current count from localStorage
    const currentCount = parseInt(localStorage.getItem('site-visit-count') || '0');
    
    // Increment the count
    const newCount = currentCount + 1;
    
    // Save back to localStorage
    localStorage.setItem('site-visit-count', newCount.toString());
    
    // Update state
    setVisitCount(newCount);
  }, []);

  return visitCount;
};