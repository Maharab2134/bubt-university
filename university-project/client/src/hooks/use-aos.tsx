import { useEffect } from 'react';

declare global {
  interface Window {
    AOS: {
      init: (options?: any) => void;
      refresh: () => void;
    };
  }
}

export function useAOS() {
  useEffect(() => {
    // Initialize AOS when component mounts
    const initAOS = () => {
      if (window.AOS) {
        window.AOS.init({
          duration: 1000,
          easing: 'ease-in-out',
          once: true,
          offset: 100
        });
      }
    };

    // If AOS is already loaded, initialize it
    if (window.AOS) {
      initAOS();
    } else {
      // Wait for AOS to load
      const checkAOS = setInterval(() => {
        if (window.AOS) {
          initAOS();
          clearInterval(checkAOS);
        }
      }, 100);

      // Cleanup interval after 5 seconds
      setTimeout(() => clearInterval(checkAOS), 5000);
    }

    return () => {
      // Cleanup if needed
    };
  }, []);

  const refreshAOS = () => {
    if (window.AOS) {
      window.AOS.refresh();
    }
  };

  return { refreshAOS };
}
