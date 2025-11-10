import React from 'react';

interface PauseScreenProps {
  onResume: () => void;
  onShowConfirmQuit: () => void;
}

const PauseScreen: React.FC<PauseScreenProps> = ({ onResume, onShowConfirmQuit }) => {
  return (
    <div className="absolute inset-0 bg-black/70 z-20 flex flex-col items-center justify-center p-8 text-center">
      <h1 className="text-6xl font-bold text-yellow-300 drop-shadow-lg mb-8" style={{ fontFamily: '"Press Start 2P", cursive' }}>
        PAUSED
      </h1>
      <div className="flex flex-col gap-4">
        <button
          onClick={onResume}
          className="px-8 py-4 bg-green-500 text-white font-bold text-2xl rounded-lg shadow-lg hover:bg-green-600 transform hover:scale-105 transition-transform duration-200"
        >
          RESUME
        </button>
        <button
          onClick={onShowConfirmQuit}
          className="px-6 py-3 bg-red-600 text-white font-bold text-xl rounded-lg shadow-lg hover:bg-red-700 transform hover:scale-105 transition-transform duration-200"
        >
          QUIT TO MENU
        </button>
      </div>
    </div>
  );
};

export default PauseScreen;