import React, { useEffect, useState, useRef, useImperativeHandle, forwardRef } from 'react';

export interface FlashLightRef {
  play: (code: string) => Promise<void>;
  stop: () => void;
}

interface FlashLightProps {
  unitMs?: number;
}

export const FlashLight = forwardRef<FlashLightRef, FlashLightProps>(({ unitMs = 100 }, ref) => {
  const [isOn, setIsOn] = useState(false);
  const cancelRef = useRef(false);

  useImperativeHandle(ref, () => ({
    play: async (code: string) => {
      cancelRef.current = false;
      setIsOn(false);
      
      for (let i = 0; i < code.length; i++) {
        if (cancelRef.current) break;
        
        setIsOn(true);
        const char = code[i];
        if (char === '.') {
          await new Promise(r => setTimeout(r, unitMs));
        } else if (char === '-' || char === '_') {
          await new Promise(r => setTimeout(r, unitMs * 4));
        } else if (char === ' ') {
          await new Promise(r => setTimeout(r, unitMs * 4));
        }
        
        if (cancelRef.current) {
          setIsOn(false);
          break;
        }
        
        setIsOn(false);
        if (i < code.length - 1) {
          await new Promise(r => setTimeout(r, unitMs));
        }
      }
    },
    stop: () => {
      cancelRef.current = true;
      setIsOn(false);
    }
  }));

  useEffect(() => {
    return () => {
      cancelRef.current = true;
    };
  }, []);

  return (
    <div className="flex justify-center items-center p-8">
      <div 
        className={`w-40 h-40 rounded-full transition-colors duration-75 ${
          isOn 
            ? 'bg-yellow-400 shadow-[0_0_60px_20px_rgba(250,204,21,0.6)]' 
            : 'bg-slate-800 shadow-inner'
        }`}
      />
    </div>
  );
});
