import React from 'react';

interface ConfirmQuitScreenProps {
  onConfirm: () => void;
  onCancel: () => void;
}

const ConfirmQuitScreen: React.FC<ConfirmQuitScreenProps> = ({ onConfirm, onCancel }) => {
  return (
    <div className="absolute inset-0 bg-black/80 z-30 flex items-center justify-center p-4">
      <div className="bg-gray-800 border-2 border-yellow-400 rounded-lg p-6 w-full max-w-sm text-center flex flex-col items-center gap-4">
        <h2 className="text-2xl font-bold text-yellow-300" style={{ fontFamily: '"Press Start 2P", cursive' }}>
          ARE YOU SURE?
        </h2>
        <p className="text-lg text-white">
          Quitting now will discard your current score and mission progress for this run.
        </p>
        <div className="flex w-full justify-around items-center mt-4 gap-4">
          <button
            onClick={onConfirm}
            className="w-full px-4 py-3 bg-red-600 text-white font-bold text-lg rounded-lg shadow-lg hover:bg-red-700 transform hover:scale-105 transition-transform duration-200"
          >
            YES, QUIT
          </button>
          <button
            onClick={onCancel}
            className="w-full px-4 py-3 bg-gray-500 text-white font-bold text-lg rounded-lg shadow-lg hover:bg-gray-600 transform hover:scale-105 transition-transform duration-200"
          >
            NO, GO BACK
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmQuitScreen;