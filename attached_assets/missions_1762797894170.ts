import { Mission } from './types';
import { DAILY_MISSIONS_KEY, MISSIONS_POOL } from './constants';

export const getDailyMissions = (): Mission[] => {
  try {
    const storedData = localStorage.getItem(DAILY_MISSIONS_KEY);
    if (storedData) {
      const { missions, timestamp } = JSON.parse(storedData);
      const oneDay = 24 * 60 * 60 * 1000;
      if (Date.now() - timestamp < oneDay) {
        return missions;
      }
    }
  } catch (error) {
    console.error('Failed to read missions from localStorage', error);
  }

  // Generate new missions
  const shuffled = [...MISSIONS_POOL].sort(() => 0.5 - Math.random());
  const newMissions = shuffled.slice(0, 3).map(m => ({ ...m, isComplete: false }));

  try {
    localStorage.setItem(DAILY_MISSIONS_KEY, JSON.stringify({
      missions: newMissions,
      timestamp: Date.now(),
    }));
  } catch (error) {
    console.error('Failed to save new missions to localStorage', error);
  }

  return newMissions;
};
