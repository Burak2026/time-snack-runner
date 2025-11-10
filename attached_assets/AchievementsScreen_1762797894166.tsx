import React from 'react';
import { ACHIEVEMENTS } from './constants';

interface AchievementsScreenProps {
  unlockedAchievements: string[];
  onBack: () => void;
}

const AchievementsScreen: React.FC<AchievementsScreenProps> = ({ unlockedAchievements, onBack }) => {
  return (
    <div className="w-full h-full bg-gradient-to-br from-gray-800 to-indigo-900 flex flex-col items-center justify-start p-4 text-center overflow-y-auto">
      <h1 className="text-4xl font-bold text-yellow-300 drop-shadow-lg my-4" style={{ fontFamily: '"Press Start 2P", cursive' }}>
        ACHIEVEMENTS
      </h1>

      <div className="w-full px-2 space-y-3">
        {ACHIEVEMENTS.map((achievement) => {
          const isUnlocked = unlockedAchievements.includes(achievement.id);
          return (
            <div 
              key={achievement.id} 
              className={`p-3 rounded-lg flex items-center gap-4 text-left transition-all duration-300 ${
                isUnlocked 
                  ? 'bg-yellow-500/20 border-l-4 border-yellow-400' 
                  : 'bg-black/30'
              }`}
            >
              <div className="text-4xl">{isUnlocked ? '🏆' : '🔒'}</div>
              <div>
                <h2 className={`font-bold text-base ${isUnlocked ? 'text-white' : 'text-gray-400'}`}>{achievement.name}</h2>
                <p className={`text-sm ${isUnlocked ? 'text-gray-300' : 'text-gray-500'}`}>{achievement.description}</p>
                 {isUnlocked && <p className="text-xs text-yellow-400 font-bold mt-1">REWARD: {achievement.reward} POINTS</p>}
              </div>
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

export default AchievementsScreen;