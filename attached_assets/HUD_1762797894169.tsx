import React from 'react';

interface HUDProps {
  score: number;
  lives: number;
  era: string;
  multiplier: number;
  speedIncreased: boolean;
  onPause: () => void;
}

const HUD: React.FC<HUDProps> = ({ score, lives, era, multiplier, speedIncreased, onPause }) => {
  return (
    <div className="absolute top-0 left-0 w-full p-4 z-10 text-white bg-black bg-opacity-30 flex justify-between items-center text-lg md:text-xl">
      <div className="flex items-baseline gap-3 w-1/3 justify-start">
        <div>
          <span className="font-bold">SCORE:</span> {score}
        </div>
        {multiplier > 1 && (
          <div className="text-yellow-300 font-bold text-2xl">
            x{multiplier}
          </div>
        )}
      </div>
      <div className="w-1/3 text-center relative">
        <span className="font-bold hidden sm:inline">ERA:</span> {era}
        {speedIncreased && (
           <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xl font-bold text-yellow-300 whitespace-nowrap animate-speed-up-hud">
            SPEED UP!
          </div>
        )}
      </div>
      <div className="w-1/3 text-right flex items-center justify-end gap-4">
        <div>
          <span className="font-bold">LIVES:</span> {'❤️'.repeat(lives)}
        </div>
        <button onClick={onPause} className="text-3xl font-bold hover:text-yellow-300 transition-colors">
          ||
        </button>
      </div>
    </div>
  );
};

export default HUD;