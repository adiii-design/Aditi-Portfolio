import { createContext, useContext, useEffect, useState } from 'react';

const MotionContext = createContext({
  motionEnabled: true,
  isTouchDevice: false,
  toggleMotion: () => {},
});

function getInitialMotion() {
  if (typeof window === 'undefined') return true;
  try {
    const saved = window.localStorage.getItem('portfolio-motion');
    if (saved === 'off') return false;
    if (saved === 'on') return true;
  } catch {
    // Ignore storage access errors in restricted browsing modes
  }
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function MotionProvider({ children }) {
  const [motionEnabled, setMotionEnabled] = useState(getInitialMotion);
  const [isTouchDevice] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(pointer: coarse)').matches;
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-motion', motionEnabled ? 'on' : 'off');
    try {
      window.localStorage.setItem('portfolio-motion', motionEnabled ? 'on' : 'off');
    } catch {
      // Ignore storage write errors in restricted browsing modes
    }
  }, [motionEnabled]);

  const toggleMotion = () => {
    setMotionEnabled((prev) => !prev);
  };

  return (
    <MotionContext.Provider value={{ motionEnabled, isTouchDevice, toggleMotion }}>
      {children}
    </MotionContext.Provider>
  );
}

export function useMotionPreference() {
  return useContext(MotionContext);
}
