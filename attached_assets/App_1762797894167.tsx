import React, { useState, useCallback, useEffect } from 'react';
import GameScreen from './GameScreen';
import StartScreen from './StartScreen';
import GameOverScreen from './GameOverScreen';
import CharacterSelectScreen from './CharacterSelectScreen';
import AchievementsScreen from './AchievementsScreen';
import AchievementNotification from './AchievementNotification';
import SettingsScreen from './SettingsScreen';
import TutorialScreen from './TutorialScreen';
import PauseScreen from './PauseScreen';
import ConfirmQuitScreen from './ConfirmQuitScreen';
// FIX: Import MissionStat to use in the switch statement.
import { GameStatus, CharacterOutfit, Achievement, PlayerStats, SettingsState, AchievementStat, Mission, MissionStat } from './types';
import { 
  HIGH_SCORES_KEY, OUTFITS, TOTAL_SCORE_KEY, UNLOCKED_OUTFITS_KEY, 
  SELECTED_OUTFIT_KEY, SOUNDS, ACHIEVEMENTS, PLAYER_STATS_KEY, 
  UNLOCKED_ACHIEVEMENTS_KEY, SETTINGS_KEY, TUTORIAL_SEEN_KEY, DAILY_MISSIONS_KEY
} from './constants';
import { getDailyMissions } from './missions';
import { setMuted, playSound, stopAllSounds } from './sound';

const initialPlayerStats: PlayerStats = {
  totalSnacks: 0,
  gamesPlayed: 0,
};

const initialSettings: SettingsState = {
  soundOn: true,
  screenShakeOn: true,
};

const App: React.FC = () => {
  const [gameStatus, setGameStatus] = useState<GameStatus>(GameStatus.Start);
  const [score, setScore] = useState(0);
  const [highScores, setHighScores] = useState<number[]>([]);
  const [settings, setSettings] = useState<SettingsState>(initialSettings);
  
  const [totalScore, setTotalScore] = useState(0);
  const [unlockedOutfits, setUnlockedOutfits] = useState<string[]>(['Default']);
  const [selectedOutfit, setSelectedOutfit] = useState<CharacterOutfit>(OUTFITS[0]);

  const [playerStats, setPlayerStats] = useState<PlayerStats>(initialPlayerStats);
  const [unlockedAchievements, setUnlockedAchievements] = useState<string[]>([]);
  const [achievementNotification, setAchievementNotification] = useState<Achievement | null>(null);

  const [dailyMissions, setDailyMissions] = useState<Mission[]>([]);
  const [completedMissions, setCompletedMissions] = useState<Mission[]>([]);

  const [showTutorial, setShowTutorial] = useState(false);
  const [isFirstPlay, setIsFirstPlay] = useState(false);
  const [showConfirmQuit, setShowConfirmQuit] = useState(false);

  useEffect(() => {
    try {
      const storedHighScores = localStorage.getItem(HIGH_SCORES_KEY);
      if (storedHighScores) setHighScores(JSON.parse(storedHighScores));

      const storedTotalScore = localStorage.getItem(TOTAL_SCORE_KEY);
      if (storedTotalScore) setTotalScore(parseInt(storedTotalScore, 10));
      
      const storedUnlocked = localStorage.getItem(UNLOCKED_OUTFITS_KEY);
      if (storedUnlocked) setUnlockedOutfits(JSON.parse(storedUnlocked));

      const storedSelected = localStorage.getItem(SELECTED_OUTFIT_KEY);
      if (storedSelected) {
          const foundOutfit = OUTFITS.find(o => o.name === storedSelected);
          if (foundOutfit) setSelectedOutfit(foundOutfit);
      }

      const storedPlayerStats = localStorage.getItem(PLAYER_STATS_KEY);
      if(storedPlayerStats) setPlayerStats(JSON.parse(storedPlayerStats));

      const storedUnlockedAchievements = localStorage.getItem(UNLOCKED_ACHIEVEMENTS_KEY);
      if(storedUnlockedAchievements) setUnlockedAchievements(JSON.parse(storedUnlockedAchievements));
      
      const storedSettings = localStorage.getItem(SETTINGS_KEY);
      if (storedSettings) {
        const parsedSettings = JSON.parse(storedSettings);
        setSettings(parsedSettings);
        setMuted(!parsedSettings.soundOn);
      }

      const tutorialSeen = localStorage.getItem(TUTORIAL_SEEN_KEY);
      if (tutorialSeen !== 'true') {
        setIsFirstPlay(true);
      }
      
      setDailyMissions(getDailyMissions());

    } catch (error) {
      console.error("Failed to load data from localStorage", error);
    }
  }, []);


  const handleSettingsChange = useCallback((newSettings: SettingsState) => {
    setSettings(newSettings);
    setMuted(!newSettings.soundOn);
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(newSettings));
    } catch (error) {
      console.error("Failed to save settings", error);
    }
  }, []);

  const startGame = useCallback(() => {
    playSound(SOUNDS.CLICK);
    setScore(0);
    setCompletedMissions([]);
    setGameStatus(GameStatus.Playing);
  }, []);

  const handleStartGame = useCallback(() => {
    if (isFirstPlay) {
      setShowTutorial(true);
    } else {
      startGame();
    }
  }, [isFirstPlay, startGame]);

  const handleTutorialComplete = useCallback(() => {
    try {
      localStorage.setItem(TUTORIAL_SEEN_KEY, 'true');
    } catch (error) {
      console.error("Failed to save tutorial status", error);
    }
    setIsFirstPlay(false);
    setShowTutorial(false);
    startGame();
  }, [startGame]);

  const handlePauseGame = useCallback(() => {
    if (gameStatus === GameStatus.Playing) {
      stopAllSounds();
      setGameStatus(GameStatus.Paused);
    }
  }, [gameStatus]);

  const handleResumeGame = useCallback(() => {
    if (gameStatus === GameStatus.Paused) {
      setGameStatus(GameStatus.Playing);
    }
  }, [gameStatus]);

  const handleReturnToMenu = useCallback(() => {
    playSound(SOUNDS.CLICK);
    setGameStatus(GameStatus.Start);
  }, []);
  
  const handleShowConfirmQuit = useCallback(() => setShowConfirmQuit(true), []);
  const handleCancelQuit = useCallback(() => setShowConfirmQuit(false), []);
  const handleConfirmQuit = useCallback(() => {
    setShowConfirmQuit(false);
    handleReturnToMenu();
  }, [handleReturnToMenu]);

  const checkAndUnlockAchievements = useCallback((runStats: { score: number; snacksCollected: number; erasSurvived: number; obstaclesDodged: number }, newPlayerStats: PlayerStats, currentUnlockedOutfits: string[], prevUnlockedAchievements: string[]) => {
      const allStats: Record<AchievementStat, number> = {
          [AchievementStat.ScoreInRun]: runStats.score,
          [AchievementStat.TotalSnacks]: newPlayerStats.totalSnacks,
          [AchievementStat.ErasInRun]: runStats.erasSurvived,
          [AchievementStat.GamesPlayed]: newPlayerStats.gamesPlayed,
          [AchievementStat.OutfitsUnlocked]: currentUnlockedOutfits.length
      };
  
      let achievementReward = 0;
      const newlyUnlocked: string[] = [];
      
      ACHIEVEMENTS.forEach(achievement => {
        if (!prevUnlockedAchievements.includes(achievement.id)) {
          if (allStats[achievement.stat] >= achievement.goal) {
            newlyUnlocked.push(achievement.id);
            achievementReward += achievement.reward;
            setAchievementNotification(achievement);
            playSound(SOUNDS.POWERUP);
            setTimeout(() => setAchievementNotification(null), 3000);
          }
        }
      });
  
      return { newlyUnlocked, achievementReward };
  }, []);

  const handleGameOver = useCallback((runStats: { score: number; snacksCollected: number; erasSurvived: number; obstaclesDodged: number }) => {
      playSound(SOUNDS.GAMEOVER);
      stopAllSounds();
  
      setScore(runStats.score);

      // FIX: Map MissionStat to runStats properties to get the correct value for mission progress.
      // The previous dynamic access caused a type error because MissionStat enum values did not match runStats property names.
      const newlyCompletedMissions = dailyMissions.filter(mission => {
        if (mission.isComplete) return false;
        let runValue = 0;
        switch (mission.stat) {
          case MissionStat.ScoreInRun:
            runValue = runStats.score;
            break;
          case MissionStat.SnacksInRun:
            runValue = runStats.snacksCollected;
            break;
          case MissionStat.ObstaclesDodgedInRun:
            runValue = runStats.obstaclesDodged;
            break;
        }
        return runValue >= mission.goal;
      });
      setCompletedMissions(newlyCompletedMissions);
      const missionReward = newlyCompletedMissions.reduce((total, m) => total + m.reward, 0);

      if (newlyCompletedMissions.length > 0) {
        const updatedMissions = dailyMissions.map(m => newlyCompletedMissions.find(nm => nm.id === m.id) ? { ...m, isComplete: true } : m);
        setDailyMissions(updatedMissions);
        try {
          const missionData = JSON.parse(localStorage.getItem(DAILY_MISSIONS_KEY) || '{}');
          missionData.missions = updatedMissions;
          localStorage.setItem(DAILY_MISSIONS_KEY, JSON.stringify(missionData));
        } catch(e) { console.error("Failed to save missions", e); }
      }
  
      // Use functional updates to prevent stale state issues
      setHighScores(prev => {
          const newHighScores = [...prev, runStats.score].sort((a, b) => b - a).slice(0, 5);
          try {
              localStorage.setItem(HIGH_SCORES_KEY, JSON.stringify(newHighScores));
          } catch (e) { console.error("Failed to save high scores", e); }
          return newHighScores;
      });
  
      setPlayerStats(prevPlayerStats => {
          const newPlayerStats: PlayerStats = {
              totalSnacks: prevPlayerStats.totalSnacks + runStats.snacksCollected,
              gamesPlayed: prevPlayerStats.gamesPlayed + 1,
          };
          try {
              localStorage.setItem(PLAYER_STATS_KEY, JSON.stringify(newPlayerStats));
          } catch (e) { console.error("Failed to save player stats", e); }
  
          // Now that we have the definite newPlayerStats, we can handle achievements and total score
          setUnlockedOutfits(prevUnlockedOutfits => {
              setUnlockedAchievements(prevUnlockedAchievements => {
                  
                  const { newlyUnlocked, achievementReward } = checkAndUnlockAchievements(
                      runStats,
                      newPlayerStats,
                      prevUnlockedOutfits,
                      prevUnlockedAchievements
                  );

                  let finalNewAchievements = prevUnlockedAchievements;
                  if (newlyUnlocked.length > 0) {
                      finalNewAchievements = [...prevUnlockedAchievements, ...newlyUnlocked];
                      try {
                          localStorage.setItem(UNLOCKED_ACHIEVEMENTS_KEY, JSON.stringify(finalNewAchievements));
                      } catch (e) { console.error("Failed to save achievements", e); }
                  }

                  setTotalScore(prevTotalScore => {
                      const finalTotalScore = prevTotalScore + runStats.score + achievementReward + missionReward;
                      try {
                          localStorage.setItem(TOTAL_SCORE_KEY, finalTotalScore.toString());
                      } catch (e) { console.error("Failed to save total score", e); }
                      return finalTotalScore;
                  });
                  
                  return finalNewAchievements;
              });
              return prevUnlockedOutfits; // Outfits are not changed here
          });
          
          return newPlayerStats;
      });
  
      setGameStatus(GameStatus.GameOver);
  }, [checkAndUnlockAchievements, dailyMissions]);

  const handleSelectOutfit = useCallback((outfit: CharacterOutfit) => {
    playSound(SOUNDS.CLICK);
    setSelectedOutfit(outfit);
    try {
      localStorage.setItem(SELECTED_OUTFIT_KEY, outfit.name);
    } catch (error) {
      console.error("Failed to save selected outfit", error);
    }
  }, []);

  const handleUnlockOutfit = useCallback((outfit: CharacterOutfit) => {
    if (totalScore >= outfit.cost && !unlockedOutfits.includes(outfit.name)) {
      playSound(SOUNDS.POWERUP);
      const newTotalScore = totalScore - outfit.cost;
      const newUnlockedOutfits = [...unlockedOutfits, outfit.name];
      setTotalScore(newTotalScore);
      setUnlockedOutfits(newUnlockedOutfits);
      
      try {
        localStorage.setItem(TOTAL_SCORE_KEY, newTotalScore.toString());
        localStorage.setItem(UNLOCKED_OUTFITS_KEY, JSON.stringify(newUnlockedOutfits));
      } catch (error) {
        console.error("Failed to save unlocked outfit", error);
      }
    }
  }, [totalScore, unlockedOutfits]);

  const showCharacterSelect = useCallback(() => {
    playSound(SOUNDS.CLICK);
    setGameStatus(GameStatus.CharacterSelect);
  }, []);
  
  const showAchievements = useCallback(() => {
    playSound(SOUNDS.CLICK);
    setGameStatus(GameStatus.Achievements);
  }, []);

  const showSettings = useCallback(() => {
    playSound(SOUNDS.CLICK);
    setGameStatus(GameStatus.Settings);
  }, []);

  return (
    <div className="w-screen h-screen bg-black font-sans text-white overflow-hidden">
      <main className="w-full h-full max-w-lg max-h-[900px] mx-auto relative shadow-2xl shadow-purple-500/30">
        {gameStatus === GameStatus.Start && (
          <StartScreen 
            onStart={handleStartGame} 
            onShowCharacterSelect={showCharacterSelect}
            onShowAchievements={showAchievements}
            onShowSettings={showSettings}
            missions={dailyMissions}
          />
        )}
        {(gameStatus === GameStatus.Playing || gameStatus === GameStatus.Paused) && (
          <GameScreen 
            onGameOver={handleGameOver} 
            characterEmoji={selectedOutfit.emoji}
            screenShakeOn={settings.screenShakeOn}
            isPaused={gameStatus === GameStatus.Paused}
            onPause={handlePauseGame}
          />
        )}
        {gameStatus === GameStatus.GameOver && (
          <GameOverScreen 
            score={score} 
            highScores={highScores} 
            onRestart={startGame} 
            onReturnToMenu={handleReturnToMenu}
            completedMissions={completedMissions}
          />
        )}
        {gameStatus === GameStatus.CharacterSelect && (
          <CharacterSelectScreen
            totalScore={totalScore}
            outfits={OUTFITS}
            unlockedOutfits={unlockedOutfits}
            selectedOutfit={selectedOutfit}
            onSelectOutfit={handleSelectOutfit}
            onUnlockOutfit={handleUnlockOutfit}
            onBack={handleReturnToMenu}
          />
        )}
        {gameStatus === GameStatus.Achievements && (
            <AchievementsScreen 
                unlockedAchievements={unlockedAchievements} 
                onBack={handleReturnToMenu} 
            />
        )}
        {gameStatus === GameStatus.Settings && (
          <SettingsScreen 
            settings={settings}
            onSettingsChange={handleSettingsChange}
            onBack={handleReturnToMenu}
          />
        )}
        {gameStatus === GameStatus.Paused && (
          <PauseScreen
            onResume={handleResumeGame}
            onShowConfirmQuit={handleShowConfirmQuit}
          />
        )}

        {showConfirmQuit && (
          <ConfirmQuitScreen 
            onConfirm={handleConfirmQuit}
            onCancel={handleCancelQuit}
          />
        )}


        {achievementNotification && <AchievementNotification achievement={achievementNotification} />}
        {showTutorial && <TutorialScreen onComplete={handleTutorialComplete} />}
      </main>
    </div>
  );
};

export default App;