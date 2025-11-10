import React, { useEffect, useState } from 'react';
import { Achievement } from './types';

interface AchievementNotificationProps {
  achievement: Achievement;
}

const AchievementNotification: React.FC<AchievementNotificationProps> = ({ achievement }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
    const timer = setTimeout(() => {
      setVisible(false);
    }, 2800); // Should be slightly less than the animation duration
    return () => clearTimeout(timer);
  }, [achievement]);

  return (
    <div
      className={`absolute top-4 left-1/2 -translate-x-1/2 z-50 p-4 w-11/12 max-w-md bg-gradient-to-r from-yellow-400 to-orange-500 rounded-lg shadow-2xl border-2 border-white text-black transition-transform duration-300 ease-out ${
        visible ? 'translate-y-0 opacity-100' : '-translate-y-20 opacity-0'
      }`}
    >
      <div className="flex items-center gap-4">
        <span className="text-4xl animate-pulse">🏆</span>
        <div>
          <h3 className="font-bold text-sm uppercase">Achievement Unlocked!</h3>
          <p className="text-lg font-semibold">{achievement.name}</p>
        </div>
      </div>
    </div>
  );
};

export default AchievementNotification;