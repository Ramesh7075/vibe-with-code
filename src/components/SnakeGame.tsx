import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Point, Direction, GameState } from '../types';
import { GRID_SIZE, CANVAS_SIZE, INITIAL_SPEED, SPEED_INCREMENT } from '../constants';

const SnakeGame: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [gameState, setGameState] = useState<GameState>({
    snake: [{ x: 10, y: 10 }, { x: 10, y: 11 }, { x: 10, y: 12 }],
    food: { x: 5, y: 5 },
    direction: 'UP',
    score: 0,
    isGameOver: false,
    isPaused: true,
  });

  const [highScore, setHighScore] = useState(0);

  const generateFood = useCallback((snake: Point[]): Point => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * (CANVAS_SIZE / GRID_SIZE)),
        y: Math.floor(Math.random() * (CANVAS_SIZE / GRID_SIZE)),
      };
      if (!snake.some(p => p.x === newFood.x && p.y === newFood.y)) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setGameState({
      snake: [{ x: 10, y: 10 }, { x: 10, y: 11 }, { x: 10, y: 12 }],
      food: generateFood([{ x: 10, y: 10 }, { x: 10, y: 11 }, { x: 10, y: 12 }]),
      direction: 'UP',
      score: 0,
      isGameOver: false,
      isPaused: false,
    });
  };

  const moveSnake = useCallback(() => {
    if (gameState.isPaused || gameState.isGameOver) return;

    setGameState(prev => {
      const head = prev.snake[0];
      const newHead = { ...head };

      switch (prev.direction) {
        case 'UP': newHead.y -= 1; break;
        case 'DOWN': newHead.y += 1; break;
        case 'LEFT': newHead.x -= 1; break;
        case 'RIGHT': newHead.x += 1; break;
      }

      // Check collisions
      if (
        newHead.x < 0 || 
        newHead.x >= CANVAS_SIZE / GRID_SIZE || 
        newHead.y < 0 || 
        newHead.y >= CANVAS_SIZE / GRID_SIZE ||
        prev.snake.some(p => p.x === newHead.x && p.y === newHead.y)
      ) {
        if (prev.score > highScore) setHighScore(prev.score);
        return { ...prev, isGameOver: true };
      }

      const newSnake = [newHead, ...prev.snake];
      let newFood = prev.food;
      let newScore = prev.score;

      if (newHead.x === prev.food.x && newHead.y === prev.food.y) {
        newFood = generateFood(newSnake);
        newScore += 1;
      } else {
        newSnake.pop();
      }

      return { ...prev, snake: newSnake, food: newFood, score: newScore };
    });
  }, [gameState.isPaused, gameState.isGameOver, generateFood, highScore]);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (gameState.direction !== 'DOWN') setGameState(s => ({ ...s, direction: 'UP' })); break;
        case 'ArrowDown': if (gameState.direction !== 'UP') setGameState(s => ({ ...s, direction: 'DOWN' })); break;
        case 'ArrowLeft': if (gameState.direction !== 'RIGHT') setGameState(s => ({ ...s, direction: 'LEFT' })); break;
        case 'ArrowRight': if (gameState.direction !== 'LEFT') setGameState(s => ({ ...s, direction: 'RIGHT' })); break;
        case ' ': setGameState(s => ({ ...s, isPaused: !s.isPaused })); break;
        case 'r':
        case 'R': if (gameState.isGameOver) resetGame(); break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [gameState.direction, gameState.isGameOver]);

  useEffect(() => {
    const speed = Math.max(50, INITIAL_SPEED - (gameState.score * SPEED_INCREMENT));
    const interval = setInterval(moveSnake, speed);
    return () => clearInterval(interval);
  }, [moveSnake, gameState.score]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.fillStyle = '#050505';
    ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

    // Draw grid lines (harsh)
    ctx.strokeStyle = '#1a1a1a';
    ctx.lineWidth = 1;
    for (let i = 0; i <= CANVAS_SIZE; i += GRID_SIZE) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, CANVAS_SIZE);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(CANVAS_SIZE, i);
      ctx.stroke();
    }

    // Draw snake (Cyan)
    gameState.snake.forEach((p, i) => {
      ctx.fillStyle = i === 0 ? '#ffffff' : '#00ffff';
      ctx.fillRect(p.x * GRID_SIZE, p.y * GRID_SIZE, GRID_SIZE, GRID_SIZE);
      // Inner block for raw pixel look
      ctx.fillStyle = '#050505';
      ctx.fillRect(p.x * GRID_SIZE + 4, p.y * GRID_SIZE + 4, GRID_SIZE - 8, GRID_SIZE - 8);
    });

    // Draw food (Magenta)
    ctx.fillStyle = '#ff00ff';
    ctx.fillRect(gameState.food.x * GRID_SIZE, gameState.food.y * GRID_SIZE, GRID_SIZE, GRID_SIZE);
    
    // Glitch effect on food
    if (Math.random() > 0.8) {
      ctx.fillStyle = '#00ffff';
      ctx.fillRect(gameState.food.x * GRID_SIZE + (Math.random() * 4 - 2), gameState.food.y * GRID_SIZE + (Math.random() * 4 - 2), GRID_SIZE, GRID_SIZE);
    }

  }, [gameState]);

  return (
    <div className="flex flex-col items-center gap-6 w-full">
      <div className="flex justify-between w-full px-2 font-display text-xs md:text-sm mb-4">
        <div className="flex flex-col gap-2">
          <span className="text-magenta">ENTITIES_CONSUMED</span>
          <span 
            className="text-cyan text-3xl md:text-4xl glitch-text"
            data-text={gameState.score.toString().padStart(4, '0')}
          >
            {gameState.score.toString().padStart(4, '0')}
          </span>
        </div>
        <div className="flex flex-col gap-2 text-right">
          <span className="text-magenta">MAX_CAPACITY</span>
          <span 
            className="text-cyan text-3xl md:text-4xl glitch-text"
            data-text={highScore.toString().padStart(4, '0')}
          >
            {highScore.toString().padStart(4, '0')}
          </span>
        </div>
      </div>

      <div className="relative group">
        <canvas
          ref={canvasRef}
          width={CANVAS_SIZE}
          height={CANVAS_SIZE}
          className="border-4 border-cyan bg-black cursor-none"
        />
        
        {(gameState.isPaused || gameState.isGameOver) && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 border-4 border-magenta">
            {gameState.isGameOver ? (
              <div className="text-center screen-tear">
                <h2 className="text-2xl md:text-3xl font-display text-magenta mb-6 glitch-text" data-text="FATAL_ERROR">FATAL_ERROR</h2>
                <button
                  onClick={resetGame}
                  className="px-6 py-4 border-4 border-cyan text-cyan font-display text-sm glitch-hover uppercase"
                >
                  [ INITIATE_REBOOT ]
                </button>
              </div>
            ) : (
              <div className="text-center screen-tear">
                <h2 className="text-2xl md:text-3xl font-display text-cyan mb-6 glitch-text" data-text="SYS_HALTED">SYS_HALTED</h2>
                <button
                  onClick={() => setGameState(s => ({ ...s, isPaused: false }))}
                  className="px-6 py-4 border-4 border-magenta text-magenta font-display text-sm glitch-hover uppercase"
                >
                  [ RESUME_EXECUTION ]
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default SnakeGame;
