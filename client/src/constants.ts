import { Era, PowerUpType, CharacterOutfit, Achievement, AchievementStat, Mission, MissionStat } from './types';

export const GAME_WIDTH = 100; // Using percentage
export const GAME_HEIGHT = 100; // Using percentage

export const PLAYER_START_X = 45;
export const PLAYER_START_Y = 75;
export const PLAYER_WIDTH = 10;
export const PLAYER_HEIGHT = 10;

export const PLAYER_SPEED = 1.5;

export const INITIAL_GAME_SPEED = 0.5;
export const SPEED_INCREMENT = 0.05;
export const SNACKS_PER_SPEED_INCREMENT = 10;

export const COMBO_STEP = 5; // Number of snacks for multiplier to increase
export const MAX_MULTIPLIER = 5; // Maximum score multiplier

export const OBJECT_SPAWN_RATE = 1000; // ms
export const POWERUP_SPAWN_CHANCE = 0.1; // 10%
export const SHOOTER_SPAWN_CHANCE = 0.15; // 15% of non-food/powerup spawns
export const SHOOTER_ATTACK_Y_MIN = 20;
export const SHOOTER_ATTACK_Y_MAX = 40;
export const SHOOTER_CHARGE_DURATION = 500; // ms
export const SHOOTER_ATTACK_DURATION = 1500; // ms


export const HIGH_SCORES_KEY = 'timeSnackRunnerHighScores';
export const TOTAL_SCORE_KEY = 'timeSnackRunnerTotalScore';
export const UNLOCKED_OUTFITS_KEY = 'timeSnackRunnerUnlockedOutfits';
export const SELECTED_OUTFIT_KEY = 'timeSnackRunnerSelectedOutfit';
export const PLAYER_STATS_KEY = 'timeSnackRunnerPlayerStats';
export const UNLOCKED_ACHIEVEMENTS_KEY = 'timeSnackRunnerUnlockedAchievements';
export const SETTINGS_KEY = 'timeSnackRunnerSettings';
export const TUTORIAL_SEEN_KEY = 'timeSnackRunnerTutorialSeen';
export const DAILY_MISSIONS_KEY = 'timeSnackRunnerDailyMissions';


export const ERAS: Era[] = [
  {
    name: 'Stone Age',
    duration: 30000,
    backgroundClass: 'from-orange-300 to-yellow-200',
    floorClass: 'bg-green-700',
    food: ['🍖', '🍗'],
    obstacles: ['🦖', '🪨'],
    shooter: { emoji: '🌋', laserColor: 'bg-orange-500' },
  },
  {
    name: 'Middle Ages',
    duration: 30000,
    backgroundClass: 'from-slate-400 to-gray-500',
    floorClass: 'bg-stone-500',
    food: ['🐔', '🍞'],
    obstacles: ['🤺', '🏰'],
    shooter: { emoji: '♖', laserColor: 'bg-yellow-400' },
  },
  {
    name: '1980s',
    duration: 30000,
    backgroundClass: 'from-purple-500 to-pink-500',
    floorClass: 'bg-gray-800',
    food: ['🍔', '🍕'],
    obstacles: ['📺', '🚗'],
    shooter: { emoji: '👾', laserColor: 'bg-pink-500' },
  },
  {
    name: 'Future',
    duration: 30000,
    backgroundClass: 'from-cyan-500 to-blue-700',
    floorClass: 'bg-indigo-900',
    food: ['💊', '🔋'],
    obstacles: ['🤖', '🛸'],
    shooter: { emoji: '🛰️', laserColor: 'bg-cyan-400' },
  },
];

export const POWERUPS = [
    PowerUpType.TimeFreeze,
    PowerUpType.MegaSnack,
    PowerUpType.Shield,
    PowerUpType.Magnet
];

export const OUTFITS: CharacterOutfit[] = [
  { name: 'Default', emoji: '🧑‍🚀', cost: 0 },
  { name: 'Knight Armor', emoji: '♞', cost: 1000 },
  { name: 'Cowboy', emoji: '🤠', cost: 1500 },
  { name: 'Future Suit', emoji: '🤖', cost: 2000 },
  { name: 'Wizard', emoji: '🧙', cost: 2500 },
  { name: 'Pirate', emoji: '🏴‍☠️', cost: 3500 },
  { name: 'Ninja', emoji: '🥷', cost: 5000 },
  { name: 'Alien', emoji: '👽', cost: 7500 },
  { name: 'Vampire', emoji: '🧛', cost: 10000 },
];

export const ACHIEVEMENTS: Achievement[] = [
  { id: 'score_1', name: 'Score Novice', description: 'Reach a score of 1000 in a single run.', stat: AchievementStat.ScoreInRun, goal: 1000, reward: 100 },
  { id: 'score_2', name: 'Score Pro', description: 'Reach a score of 10000 in a single run.', stat: AchievementStat.ScoreInRun, goal: 10000, reward: 250 },
  { id: 'snacks_1', name: 'Snack Rookie', description: 'Collect 100 total snacks.', stat: AchievementStat.TotalSnacks, goal: 100, reward: 50 },
  { id: 'snacks_2', name: 'Snack Enthusiast', description: 'Collect 1000 total snacks.', stat: AchievementStat.TotalSnacks, goal: 1000, reward: 200 },
  { id: 'survival_1', name: 'Time Tourist', description: 'Survive through all 4 eras in one run.', stat: AchievementStat.ErasInRun, goal: 4, reward: 150 },
  { id: 'games_1', name: 'Persistent Player', description: 'Play 10 games.', stat: AchievementStat.GamesPlayed, goal: 10, reward: 100 },
  { id: 'unlock_1', name: 'Fashionista', description: 'Unlock all available outfits.', stat: AchievementStat.OutfitsUnlocked, goal: OUTFITS.length, reward: 500 },
];

export const MISSIONS_POOL: Omit<Mission, 'isComplete'>[] = [
    { id: 'msn_snack_1', description: 'Collect 25 snacks in one run', stat: MissionStat.SnacksInRun, goal: 25, reward: 50 },
    { id: 'msn_snack_2', description: 'Collect 50 snacks in one run', stat: MissionStat.SnacksInRun, goal: 50, reward: 100 },
    { id: 'msn_dodge_1', description: 'Dodge 10 obstacles in one run', stat: MissionStat.ObstaclesDodgedInRun, goal: 10, reward: 75 },
    { id: 'msn_dodge_2', description: 'Dodge 20 obstacles in one run', stat: MissionStat.ObstaclesDodgedInRun, goal: 20, reward: 150 },
    { id: 'msn_score_1', description: 'Score 1500 points in one run', stat: MissionStat.ScoreInRun, goal: 1500, reward: 100 },
    { id: 'msn_score_2', description: 'Score 3000 points in one run', stat: MissionStat.ScoreInRun, goal: 3000, reward: 200 },
];


export const SOUNDS = {
  CLICK: '/sounds/click.wav',
  COLLECT: '/sounds/collect.wav',
  POWERUP: '/sounds/powerup.wav',
  HIT: '/sounds/hit.wav',
  GAMEOVER: '/sounds/gameover.wav',
  MUSIC: {
    'Stone Age': '/sounds/music-stoneage.mp3',
    'Middle Ages': '/sounds/music-middleages.mp3',
    '1980s': '/sounds/music-80s.mp3',
    'Future': '/sounds/music-future.mp3',
  }
};
