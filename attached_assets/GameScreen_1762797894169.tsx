import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Era, GameObject, PlayerState, PowerUpType } from './types';
import {
  ERAS,
  GAME_HEIGHT,
  GAME_WIDTH,
  INITIAL_GAME_SPEED,
  OBJECT_SPAWN_RATE,
  PLAYER_HEIGHT,
  PLAYER_SPEED,
  PLAYER_START_X,
  PLAYER_START_Y,
  PLAYER_WIDTH,
  POWERUPS,
  POWERUP_SPAWN_CHANCE,
  SPEED_INCREMENT,
  SNACKS_PER_SPEED_INCREMENT,
  SOUNDS,
  COMBO_STEP,
  MAX_MULTIPLIER,
  SHOOTER_SPAWN_CHANCE,
  SHOOTER_ATTACK_Y_MIN,
  SHOOTER_ATTACK_Y_MAX,
  SHOOTER_CHARGE_DURATION,
  SHOOTER_ATTACK_DURATION,
} from './constants';
import HUD from './HUD';
import BackgroundAnimations from './BackgroundAnimations';
import { playSound, playMusic, stopAllSounds } from './sound';

interface GameScreenProps {
  onGameOver: (runStats: { score: number; snacksCollected: number; erasSurvived: number; obstaclesDodged: number }) => void;
  characterEmoji: string;
  screenShakeOn: boolean;
  isPaused: boolean;
  onPause: () => void;
}

const GameScreen: React.FC<GameScreenProps> = ({ onGameOver, characterEmoji, screenShakeOn, isPaused, onPause }) => {
  const [player, setPlayer] = useState<PlayerState>({
    x: PLAYER_START_X,
    y: PLAYER_START_Y,
    vx: 0,
    width: PLAYER_WIDTH,
    height: PLAYER_HEIGHT,
    isInvincible: false,
    hasShield: false,
  });
  const [gameObjects, setGameObjects] = useState<GameObject[]>([]);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [gameSpeed, setGameSpeed] = useState(INITIAL_GAME_SPEED);
  const [currentEraIndex, setCurrentEraIndex] = useState(0);
  
  const [activePowerUp, setActivePowerUp] = useState<{ type: PowerUpType; startTime: number } | null>(null);
  
  const [snacksCollected, setSnacksCollected] = useState(0);
  const [obstaclesDodged, setObstaclesDodged] = useState(0);
  const [erasSurvived, setErasSurvived] = useState(1);
  const [combo, setCombo] = useState(0);
  const [showSpeedUpIndicator, setShowSpeedUpIndicator] = useState(false);
  const [showHitFlash, setShowHitFlash] = useState(false);
  const [shakeEffect, setShakeEffect] = useState(false);

  const gameLoopRef = useRef<number | null>(null);
  const lastSpawnTimeRef = useRef(0);
  const lastEraChangeTimeRef = useRef(0);
  const keysPressedRef = useRef<Record<string, boolean>>({});
  const gameContainerRef = useRef<HTMLDivElement>(null);
  const touchStateRef = useRef({ startTime: 0, isHolding: false, moveDirection: 'none' as 'left' | 'right' | 'none', holdTimeout: null as number | null });
  const isHitProcessingRef = useRef(false);
  const collidedObjectsRef = useRef(new Set<number>());
  const magnetCircleRef = useRef<SVGCircleElement>(null); // Ref for magnet timer
  
  const runStatsRef = useRef({ score, snacksCollected, erasSurvived, obstaclesDodged });
  runStatsRef.current = { score, snacksCollected, erasSurvived, obstaclesDodged };

  const currentEra = ERAS[currentEraIndex];
  const multiplier = Math.min(MAX_MULTIPLIER, Math.floor(combo / COMBO_STEP) + 1);

  useEffect(() => {
    const musicSrc = SOUNDS.MUSIC[currentEra.name as keyof typeof SOUNDS.MUSIC];
    if (musicSrc && !isPaused) {
        playMusic(musicSrc);
    }
  }, [currentEra.name, isPaused]);
  
  // Effect for Magnet Timer Animation
  useEffect(() => {
    let animationFrameId: number;
    if (activePowerUp?.type === PowerUpType.Magnet && !isPaused) {
      const powerUpStartTime = activePowerUp.startTime;
      const duration = 5000;

      const animate = (timestamp: number) => {
        const elapsedTime = timestamp - powerUpStartTime;
        const progress = Math.max(0, 1 - elapsedTime / duration);

        if (magnetCircleRef.current) {
          const circle = magnetCircleRef.current;
          const radius = circle.r.baseVal.value;
          const circumference = 2 * Math.PI * radius;
          circle.style.strokeDashoffset = `${circumference * (1 - progress)}`;
        }

        if (progress > 0) {
          animationFrameId = requestAnimationFrame(animate);
        }
      };
      animationFrameId = requestAnimationFrame(animate);
    }

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [activePowerUp, isPaused]);


  const triggerShakeEffect = () => {
    if (!screenShakeOn) return;
    setShakeEffect(true);
    setTimeout(() => setShakeEffect(false), 300);
  };


  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    keysPressedRef.current[e.key] = true;
  }, []);

  const handleKeyUp = useCallback((e: KeyboardEvent) => {
    keysPressedRef.current[e.key] = false;
  }, []);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    
    const gameContainer = gameContainerRef.current;
    if (!gameContainer) return;

    const handleTouchStart = (e: TouchEvent) => {
      e.preventDefault();
      touchStateRef.current.startTime = Date.now();
      
      const touchX = e.touches[0].clientX;
      const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
      const relativeX = touchX - rect.left;
      const containerWidth = rect.width;
      const moveDir = relativeX < containerWidth / 2 ? 'left' : 'right';

      touchStateRef.current.holdTimeout = window.setTimeout(() => {
        touchStateRef.current.isHolding = true;
        touchStateRef.current.moveDirection = moveDir;
      }, 100);
    };

    const handleTouchEnd = (e: TouchEvent) => {
      e.preventDefault();
      if (touchStateRef.current.holdTimeout) {
        clearTimeout(touchStateRef.current.holdTimeout);
        touchStateRef.current.holdTimeout = null;
      }

      touchStateRef.current.isHolding = false;
      touchStateRef.current.moveDirection = 'none';
    };

    gameContainer.addEventListener('touchstart', handleTouchStart, { passive: false });
    gameContainer.addEventListener('touchend', handleTouchEnd, { passive: false });
    gameContainer.addEventListener('touchcancel', handleTouchEnd, { passive: false });

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      gameContainer.removeEventListener('touchstart', handleTouchStart);
      gameContainer.removeEventListener('touchend', handleTouchEnd);
      gameContainer.removeEventListener('touchcancel', handleTouchEnd);
    };
  }, [handleKeyDown, handleKeyUp]);

  const spawnGameObject = useCallback(() => {
    setGameObjects(prevObjects => {
      const isPowerUp = Math.random() < POWERUP_SPAWN_CHANCE;
      let newObject: GameObject;

      if (isPowerUp) {
        const powerUpType = POWERUPS[Math.floor(Math.random() * POWERUPS.length)];
        newObject = {
          id: Date.now(),
          x: Math.random() * (GAME_WIDTH - 10),
          y: -10,
          type: 'powerup',
          emoji: powerUpType,
          powerUpType: powerUpType,
          width: 8,
          height: 8,
        };
      } else {
        const isFood = Math.random() > 0.4;
         if (!isFood && currentEra.shooter && Math.random() < SHOOTER_SPAWN_CHANCE) {
           newObject = {
             id: Date.now(),
             x: Math.random() * (GAME_WIDTH - 12),
             y: -15, // Start from the top
             type: 'shooter',
             emoji: currentEra.shooter.emoji,
             width: 12,
             height: 12,
             shooterState: 'falling',
             targetY: SHOOTER_ATTACK_Y_MIN + Math.random() * (SHOOTER_ATTACK_Y_MAX - SHOOTER_ATTACK_Y_MIN),
           }
        } else {
            const emojiList = isFood ? currentEra.food : currentEra.obstacles;
            newObject = {
              id: Date.now(),
              x: Math.random() * (GAME_WIDTH - (isFood ? 8 : 10)),
              y: -10,
              type: isFood ? 'food' : 'obstacle',
              emoji: emojiList[Math.floor(Math.random() * emojiList.length)],
              width: isFood ? 8 : 10,
              height: isFood ? 8 : 10,
            };
        }
      }
      return [...prevObjects, newObject];
    });
  }, [currentEra]);

  const gameLoop = useCallback((timestamp: number) => {
    if (isPaused) {
        gameLoopRef.current = requestAnimationFrame(gameLoop);
        return;
    }

    if (lastEraChangeTimeRef.current === 0) lastEraChangeTimeRef.current = timestamp;
    if (lastSpawnTimeRef.current === 0) lastSpawnTimeRef.current = timestamp;

    if (activePowerUp && timestamp - activePowerUp.startTime > 5000) {
      setActivePowerUp(null);
    }
    
    if (timestamp - lastEraChangeTimeRef.current > currentEra.duration) {
      lastEraChangeTimeRef.current = timestamp;
      setCurrentEraIndex(prev => (prev + 1) % ERAS.length);
      setErasSurvived(prev => prev + 1);
    }
    
    const objectsToMarkForRemoval = new Set<number>();
    
    setPlayer(p => {
      let newVx = 0;
      const isMovingLeft = keysPressedRef.current['ArrowLeft'] || (touchStateRef.current.isHolding && touchStateRef.current.moveDirection === 'left');
      const isMovingRight = keysPressedRef.current['ArrowRight'] || (touchStateRef.current.isHolding && touchStateRef.current.moveDirection === 'right');

      if (isMovingLeft) {
        newVx = -PLAYER_SPEED;
      } else if (isMovingRight) {
        newVx = PLAYER_SPEED;
      }
      
      let newX = p.x + newVx;
      newX = Math.max(0, Math.min(GAME_WIDTH - p.width, newX));

      const finalPlayerState = { ...p, x: newX, vx: newVx };

      if (finalPlayerState.isInvincible || isHitProcessingRef.current) {
        return finalPlayerState;
      }

      const playerRect = { x: finalPlayerState.x, y: finalPlayerState.y, width: finalPlayerState.width, height: finalPlayerState.height };
      
      for (const obj of gameObjects) {
        if (obj.collectedTime || collidedObjectsRef.current.has(obj.id)) continue;
        
        const objRect = { x: obj.x, y: obj.y, width: obj.width, height: obj.height };
        
        const isColliding = playerRect.x < objRect.x + objRect.width &&
                            playerRect.x + playerRect.width > objRect.x &&
                            playerRect.y < objRect.y + objRect.height &&
                            playerRect.y + playerRect.height > objRect.y;

        if (isColliding) {
          collidedObjectsRef.current.add(obj.id);
          objectsToMarkForRemoval.add(obj.id);

          if (obj.type === 'food') {
            playSound(SOUNDS.COLLECT);
            setScore(s => s + (10 * multiplier));
            setSnacksCollected(s => s + 1);
            setCombo(c => c + 1);
          } else if (obj.type === 'powerup') {
            playSound(SOUNDS.POWERUP);
             if (obj.powerUpType === PowerUpType.MegaSnack) {
              setScore(s => s + 100);
            } else {
              setActivePowerUp({ type: obj.powerUpType!, startTime: timestamp });
            }
            if(obj.powerUpType === PowerUpType.Shield) {
              finalPlayerState.hasShield = true;
            }
          } else if (obj.type === 'obstacle' || obj.type === 'shooter') {
            playSound(SOUNDS.HIT);
            triggerShakeEffect();
            if (finalPlayerState.hasShield) {
              finalPlayerState.hasShield = false;
              finalPlayerState.isInvincible = true;
              isHitProcessingRef.current = true;
            } else {
              isHitProcessingRef.current = true;
              setLives(l => l - 1);
              setShowHitFlash(true);
              setTimeout(() => setShowHitFlash(false), 300);
              setCombo(0);
              finalPlayerState.isInvincible = true;
            }
            break; 
          }
        }
        
        if (obj.type === 'shooter' && obj.shooterState === 'attacking') {
            const laserWidth = 3;
            const laserX = obj.x + (obj.width / 2) - (laserWidth / 2);
            const laserRect = { x: laserX, y: obj.y + obj.height, width: laserWidth, height: GAME_HEIGHT };

            const isLaserColliding = playerRect.x < laserRect.x + laserRect.width &&
                                     playerRect.x + playerRect.width > laserRect.x &&
                                     playerRect.y < laserRect.y + laserRect.height &&
                                     playerRect.y + playerRect.height > laserRect.y;

            if (isLaserColliding) {
                playSound(SOUNDS.HIT);
                triggerShakeEffect();
                if (finalPlayerState.hasShield) {
                    finalPlayerState.hasShield = false;
                    finalPlayerState.isInvincible = true;
                    isHitProcessingRef.current = true;
                } else {
                    isHitProcessingRef.current = true;
                    setLives(l => l - 1);
                    setShowHitFlash(true);
                    setTimeout(() => setShowHitFlash(false), 300);
                    setCombo(0);
                    finalPlayerState.isInvincible = true;
                }
                break;
            }
        }
      }
      return finalPlayerState;
    });
    
    const ANIMATION_DURATION = 300;
    const isFrozen = activePowerUp?.type === PowerUpType.TimeFreeze;

    setGameObjects(prev => {
        const markedForRemoval = prev.map(obj => 
            objectsToMarkForRemoval.has(obj.id) && !obj.collectedTime
                ? { ...obj, collectedTime: timestamp } 
                : obj
        );

        const updatedObjects = markedForRemoval
            .map(obj => {
                if (isFrozen || obj.collectedTime) return obj;
                if (obj.type === 'shooter') {
                    if (obj.shooterState === 'falling') {
                        const newY = obj.y + gameSpeed;
                        if (newY >= obj.targetY!) {
                            return { ...obj, y: obj.targetY!, shooterState: 'charging', attackStartTime: timestamp };
                        }
                        return { ...obj, y: newY };
                    }
                    if (obj.shooterState === 'charging') {
                        if (timestamp - obj.attackStartTime! > SHOOTER_CHARGE_DURATION) {
                            return { ...obj, shooterState: 'attacking', attackStartTime: timestamp };
                        }
                        return obj;
                    }
                    if (obj.shooterState === 'attacking') {
                        if (timestamp - obj.attackStartTime! > SHOOTER_ATTACK_DURATION) {
                            return null;
                        }
                        return obj;
                    }
                }
                let newY = obj.y;
                if (obj.type !== 'shooter') { 
                    newY += gameSpeed;
                }
                return { ...obj, y: newY };
            })
            .filter((obj): obj is GameObject => {
                if (obj === null) return false;
                if (obj.collectedTime && (timestamp - obj.collectedTime > ANIMATION_DURATION)) {
                    return false;
                }
                if (obj.y > GAME_HEIGHT + 10) {
                  if (obj.type === 'obstacle' && !collidedObjectsRef.current.has(obj.id)) {
                    setObstaclesDodged(d => d + 1);
                  }
                  return false;
                }
                return true;
            });
        return updatedObjects;
    });


    if (timestamp - lastSpawnTimeRef.current > OBJECT_SPAWN_RATE / (gameSpeed / INITIAL_GAME_SPEED)) {
      if (!isFrozen) {
        spawnGameObject();
        lastSpawnTimeRef.current = timestamp;
      }
    }
    
    if (activePowerUp?.type === PowerUpType.Magnet) {
      setGameObjects(prevObjs => {
        return prevObjs.map(obj => {
          if (obj.type === 'food') {
            const playerCenterX = player.x + player.width / 2;
            const playerCenterY = player.y + player.height / 2;
            const dx = playerCenterX - obj.x;
            const dy = playerCenterY - obj.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            if (distance < 40) { 
              return { ...obj, x: obj.x + dx * 0.1, y: obj.y + dy * 0.1 };
            }
          }
          return obj;
        });
      });
    }

    gameLoopRef.current = requestAnimationFrame(gameLoop);
  }, [gameSpeed, spawnGameObject, currentEra, activePowerUp, gameObjects, player, multiplier, combo, screenShakeOn, isPaused]);
  
  useEffect(() => {
    const newGameSpeed = INITIAL_GAME_SPEED + Math.floor(snacksCollected / SNACKS_PER_SPEED_INCREMENT) * SPEED_INCREMENT;
    if (newGameSpeed > gameSpeed) {
        setGameSpeed(newGameSpeed);
        setShowSpeedUpIndicator(true);
        setTimeout(() => setShowSpeedUpIndicator(false), 700); 
    }
  }, [snacksCollected, gameSpeed]);
  
  useEffect(() => {
    if (player.isInvincible) {
      const timer = setTimeout(() => {
        setPlayer(p => ({ ...p, isInvincible: false }));
        isHitProcessingRef.current = false;
        collidedObjectsRef.current.clear();
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [player.isInvincible]);

  useEffect(() => {
    if (lives <= 0) {
      if(gameLoopRef.current) {
        cancelAnimationFrame(gameLoopRef.current);
        gameLoopRef.current = null;
      }
      onGameOver(runStatsRef.current);
    }
  }, [lives, onGameOver]);

  useEffect(() => {
    gameLoopRef.current = requestAnimationFrame(gameLoop);
    return () => {
      if(gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
      stopAllSounds();
    };
  }, [gameLoop]);

  const playerClasses = `absolute text-5xl flex items-center justify-center transition-opacity duration-200 ${player.isInvincible ? 'opacity-50' : 'opacity-100'}`;
  const gameContainerClasses = `w-full h-full relative overflow-hidden bg-gradient-to-b ${currentEra.backgroundClass}`;

  return (
    <div ref={gameContainerRef} className={gameContainerClasses}>
      <BackgroundAnimations eraName={currentEra.name} />
      {showHitFlash && (
        <div className="absolute top-0 left-0 w-full h-full bg-red-500 pointer-events-none z-50 animate-hit-flash" />
      )}
      <HUD 
        score={score} 
        lives={lives} 
        era={currentEra.name} 
        multiplier={multiplier} 
        speedIncreased={showSpeedUpIndicator}
        onPause={onPause}
      />
      <div 
        className={playerClasses + (shakeEffect ? ' animate-shake' : '')} 
        style={{ 
          left: `${player.x}%`, 
          top: `${player.y}%`, 
          width: `${PLAYER_WIDTH}%`, 
          height: `${PLAYER_HEIGHT}%` 
        }}
      >
        {player.hasShield && (
            <div className="absolute -inset-1 rounded-full animate-shield-pulse" />
        )}
        <span>{characterEmoji}</span>
        {activePowerUp?.type === PowerUpType.Magnet && (
          <div className="absolute inset-0 -m-4 pointer-events-none">
            <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
              <circle
                ref={magnetCircleRef}
                cx="50"
                cy="50"
                r="45"
                stroke="#a855f7" 
                strokeWidth="5"
                fill="transparent"
                strokeDasharray={2 * Math.PI * 45}
                strokeDashoffset="0"
                strokeLinecap="round"
                className="transition-all duration-100 linear"
              />
            </svg>
          </div>
        )}
      </div>

      {gameObjects.map(obj => {
        const isCharging = obj.type === 'shooter' && obj.shooterState === 'charging';
        const classes = `absolute flex items-center justify-center text-4xl ${obj.collectedTime ? 'animate-fade-out-shrink' : ''} ${isCharging ? 'animate-charge-up' : ''}`;
        return (
            <div
            key={obj.id}
            className={classes}
            style={{ left: `${obj.x}%`, top: `${obj.y}%`, width: `${obj.width}%`, height: `${obj.height}%` }}
            >
            {obj.emoji}
            </div>
        );
      })}
      
      {gameObjects.map(obj => 
        obj.type === 'shooter' && obj.shooterState === 'attacking' && (
          <div
            key={`${obj.id}-laser`}
            className={`absolute animate-laser-beam ${currentEra.shooter?.laserColor}`}
            style={{
              left: `${obj.x + (obj.width / 2) - 1.5}%`,
              top: `${obj.y + obj.height}%`,
              width: `3%`,
              height: `${GAME_HEIGHT - (obj.y + obj.height)}%`,
            }}
          />
        )
      )}


      <div className={`absolute bottom-0 left-0 w-full h-[15%] ${currentEra.floorClass}`} />
    </div>
  );
};

export default GameScreen;