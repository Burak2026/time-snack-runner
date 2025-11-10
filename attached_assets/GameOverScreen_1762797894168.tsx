import React from 'react';
import { Mission } from './types';

interface GameOverScreenProps {
  score: number;
  highScores: number[];
  onRestart: () => void;
  onReturnToMenu: () => void;
  completedMissions: Mission[];
}

const GameOverScreen: React.FC<GameOverScreenProps> = ({ score, highScores, onRestart, onReturnToMenu, completedMissions }) => {
  return (
    <div className="w-full h-full bg-gradient-to-br from-red-800 to-gray-900 flex flex-col items-center justify-center p-4 text-center">
      <h1 className="text-6xl font-bold text-yellow-300 drop-shadow-lg mb-4">
        GAME OVER
      </h1>
      <div className="text-2xl mb-4 bg-black bg-opacity-40 p-4 rounded-lg">
        <p className="text-gray-300">Your Score:</p>
        <p className="text-4xl font-bold text-white">{score}</p>
      </div>

      {completedMissions.length > 0 && (
         <div className="w-full max-w-xs mb-4">
          <h2 className="text-xl font-bold mb-2 text-green-300">Missions Completed!</h2>
           <ul className="text-left bg-black bg-opacity-30 p-3 rounded-lg text-sm">
             {completedMissions.map(mission => (
                <li key={mission.id}>
                  ✅ {mission.description} <span className="font-bold text-yellow-300">(+{mission.reward}!)</span>
                </li>
             ))}
           </ul>
        </div>
      )}

      <div className="w-full max-w-xs mb-6">
        <h2 className="text-2xl font-bold mb-2 text-yellow-200">Top 5 Scores</h2>
        <ul className="text-left bg-black bg-opacity-30 p-4 rounded-lg">
          {highScores.length > 0 ? (
            highScores.map((hs, index) => (
              <li key={index} className="flex justify-between text-lg py-1 border-b border-gray-600 last:border-b-0">
                <span>{index + 1}.</span>
                <span className="font-semibold">{hs}</span>
              </li>
            ))
          ) : (
            <li className="text-center text-gray-400">No scores yet!</li>
          )}
        </ul>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-4">
        <button
          onClick={onRestart}
          className="px-8 py-4 bg-blue-500 text-white font-bold text-2xl rounded-lg shadow-lg hover:bg-blue-600 transform hover:scale-105 transition-transform duration-200"
        >
          RESTART
        </button>
        <button
          onClick={onReturnToMenu}
          className="px-6 py-3 bg-gray-600 text-white font-bold text-lg rounded-lg shadow-lg hover:bg-gray-700 transform hover:scale-105 transition-transform duration-200"
        >
          Return to Menu
        </button>
      </div>
    </div>
  );
};

export default GameOverScreen;