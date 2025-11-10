import React from 'react';
import { Mission } from './types';

interface StartScreenProps {
  onStart: () => void;
  onShowCharacterSelect: () => void;
  onShowAchievements: () => void;
  onShowSettings: () => void;
  missions: Mission[];
}

const StartScreen: React.FC<StartScreenProps> = ({ onStart, onShowCharacterSelect, onShowAchievements, onShowSettings, missions }) => {
  return (
    <div className="w-full h-full bg-gradient-to-br from-blue-900 to-purple-900 flex flex-col items-center justify-center p-4 text-center">
      <h1 className="text-5xl md:text-6xl font-bold text-yellow-300 drop-shadow-lg mb-4" style={{ fontFamily: '"Press Start 2P", cursive' }}>
        TIME
        <br />
        SNACK
        <br />
        RUNNER
      </h1>
      <p className="text-lg text-gray-200 mb-6">
        Travel through eras, grab delicious snacks, and dodge crazy obstacles!
      </p>

      {missions.length > 0 && (
        <div className="w-full max-w-sm mb-6 p-3 bg-black/30 rounded-lg">
          <h2 className="text-lg font-bold text-yellow-200 mb-2">Daily Missions</h2>
          <ul className="space-y-1 text-sm text-left">
            {missions.map(mission => (
              <li key={mission.id} className={`flex items-center gap-2 ${mission.isComplete ? 'text-gray-400 line-through' : 'text-white'}`}>
                <span>{mission.isComplete ? '✅' : '🎯'}</span>
                <span>{mission.description} (+{mission.reward})</span>
              </li>
            ))}
          </ul>
        </div>
      )}


      <div className="flex flex-col gap-4">
        <button
          onClick={onStart}
          className="px-8 py-4 bg-green-500 text-white font-bold text-2xl rounded-lg shadow-lg hover:bg-green-600 transform hover:scale-105 transition-transform duration-200"
        >
          START GAME
        </button>
        <button
          onClick={onShowCharacterSelect}
          className="px-6 py-3 bg-yellow-500 text-black font-bold text-xl rounded-lg shadow-lg hover:bg-yellow-600 transform hover:scale-105 transition-transform duration-200"
        >
          OUTFITS
        </button>
        <button
          onClick={onShowAchievements}
          className="px-6 py-3 bg-cyan-500 text-black font-bold text-xl rounded-lg shadow-lg hover:bg-cyan-600 transform hover:scale-105 transition-transform duration-200"
        >
          ACHIEVEMENTS
        </button>
         <button
          onClick={onShowSettings}
          className="px-6 py-3 bg-gray-500 text-white font-bold text-xl rounded-lg shadow-lg hover:bg-gray-600 transform hover:scale-105 transition-transform duration-200"
        >
          SETTINGS
        </button>
      </div>
      <div className="mt-8 text-gray-400 text-sm">
        <h2 className="font-bold mb-2">Controls</h2>
        <p><span className="font-semibold">Desktop:</span> ← → (Move)</p>
        <p className="mt-1"><span className="font-semibold">Mobile:</span> Hold Left/Right to Move</p>
      </div>
    </div>
  );
};

export default StartScreen;