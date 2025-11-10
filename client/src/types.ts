export enum GameStatus {
  Start,
  Playing,
  Paused,
  GameOver,
  CharacterSelect,
  Achievements,
  Settings,
}

export interface GameObject {
  id: number;
  x: number; // percentage from left (0-100)
  y: number; // percentage from top (0-100)
  type: 'food' | 'obstacle' | 'powerup' | 'shooter';
  emoji: string;
  powerUpType?: PowerUpType;
  width: number;
  height: number;
  shooterState?: 'falling' | 'charging' | 'attacking';
  attackStartTime?: number;
  targetY?: number;
  collectedTime?: number;
}

export interface PlayerState {
  x: number;
  y: number;
  vx: number; // horizontal velocity
  width: number;
  height: number;
  isInvincible: boolean;
  hasShield: boolean;
}

export interface Era {
  name: string;
  duration: number;
  backgroundClass: string;
  floorClass: string;
  food: string[];
  obstacles: string[];
  shooter?: { emoji: string; laserColor: string };
}

export enum PowerUpType {
  TimeFreeze = '🕐',
  MegaSnack = '🍔',
  Shield = '🛡️',
  Magnet = '🧲',
}

export interface CharacterOutfit {
  name: string;
  emoji: string;
  cost: number;
}

export enum AchievementStat {
  ScoreInRun = 'scoreInRun',
  TotalSnacks = 'totalSnacks',
  ErasInRun = 'erasInRun',
  GamesPlayed = 'gamesPlayed',
  OutfitsUnlocked = 'outfitsUnlocked',
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  stat: AchievementStat;
  goal: number;
  reward: number; // reward is points added to totalScore
}

export interface PlayerStats {
  totalSnacks: number;
  gamesPlayed: number;
}

export interface SettingsState {
  soundOn: boolean;
  screenShakeOn: boolean;
}

export enum MissionStat {
  SnacksInRun = 'snacksInRun',
  ObstaclesDodgedInRun = 'obstaclesDodgedInRun',
  ScoreInRun = 'scoreInRun',
}

export interface Mission {
  id: string;
  description: string;
  stat: MissionStat;
  goal: number;
  reward: number;
  isComplete: boolean;
}
