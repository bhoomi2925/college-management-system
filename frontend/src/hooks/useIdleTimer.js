import { useEffect, useRef } from 'react';

export const useIdleTimer = ({ onIdle, idleTimeout, isEnabled }) => {
  const timeoutRef = useRef(null);

  useEffect(() => {
    const events = ['mousemove', 'keydown', 'mousedown', 'touchstart'];

    const resetTimer = () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = setTimeout(onIdle, idleTimeout * 1000);
    };

    const handleActivity = () => {
      resetTimer();
    };

    // If the timer is enabled, set up the listeners and start the timer.
    if (isEnabled) {
      resetTimer();
      events.forEach(event => window.addEventListener(event, handleActivity));
    }

    // The cleanup function will run when `isEnabled` changes or the component unmounts.
    // This removes the listeners when the user logs out.
    return () => {
      clearTimeout(timeoutRef.current);
      events.forEach(event => window.removeEventListener(event, handleActivity));
    };
    
  }, [isEnabled, idleTimeout, onIdle]); // The effect now depends on `isEnabled`.
};