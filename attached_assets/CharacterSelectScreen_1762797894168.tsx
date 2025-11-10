import React from 'react';
import { CharacterOutfit } from './types';

interface CharacterSelectScreenProps {
  totalScore: number;
  outfits: CharacterOutfit[];
  unlockedOutfits: string[];
  selectedOutfit: CharacterOutfit;
  onSelectOutfit: (outfit: CharacterOutfit) => void;
  onUnlockOutfit: (outfit: CharacterOutfit) => void;
  onBack: () => void;
}

const CharacterSelectScreen: React.FC<CharacterSelectScreenProps> = ({
  totalScore,
  outfits,
  unlockedOutfits,
  selectedOutfit,
  onSelectOutfit,
  onUnlockOutfit,
  onBack,
}) => {
  return (
    <div className="w-full h-full bg-gradient-to-br from-gray-800 to-indigo-900 flex flex-col items-center justify-start p-4 text-center overflow-y-auto">
      <h1 className="text-4xl font-bold text-yellow-300 drop-shadow-lg my-4" style={{ fontFamily: '"Press Start 2P", cursive' }}>
        OUTFITS
      </h1>
      <div className="mb-4 bg-black bg-opacity-50 p-2 rounded-lg text-lg">
        Total Score: <span className="font-bold text-yellow-400">{totalScore}</span>
      </div>

      <div className="grid grid-cols-2 gap-4 w-full px-4">
        {outfits.map((outfit) => {
          const isUnlocked = unlockedOutfits.includes(outfit.name);
          const isSelected = selectedOutfit.name === outfit.name;

          return (
            <div key={outfit.name} className={`p-4 rounded-lg flex flex-col items-center justify-between gap-2 ${isSelected ? 'bg-yellow-500/30 border-2 border-yellow-400' : 'bg-black/30'}`}>
              <span className="text-5xl">{outfit.emoji}</span>
              <span className="font-bold text-sm">{outfit.name}</span>
              
              {isUnlocked ? (
                <button
                  onClick={() => onSelectOutfit(outfit)}
                  disabled={isSelected}
                  className={`w-full py-2 text-sm font-bold rounded ${
                    isSelected
                      ? 'bg-gray-500 text-gray-300 cursor-not-allowed'
                      : 'bg-green-500 hover:bg-green-600'
                  }`}
                >
                  {isSelected ? 'SELECTED' : 'SELECT'}
                </button>
              ) : (
                <button
                  onClick={() => onUnlockOutfit(outfit)}
                  disabled={totalScore < outfit.cost}
                  className="w-full py-2 text-sm font-bold rounded bg-blue-500 hover:bg-blue-500 disabled:bg-gray-600 disabled:cursor-not-allowed"
                >
                  UNLOCK ({outfit.cost})
                </button>
              )}
            </div>
          );
        })}
      </div>
      
      <button
        onClick={onBack}
        className="mt-auto mb-4 px-8 py-3 bg-gray-600 text-white font-bold text-lg rounded-lg shadow-lg hover:bg-gray-700 transition-transform duration-200"
      >
        BACK
      </button>
    </div>
  );
};

export default CharacterSelectScreen;