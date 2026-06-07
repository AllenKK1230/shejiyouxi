import React, { useEffect, useRef, useState, useCallback } from 'react';
import { GameEngine, GameState } from '../game/GameEngine';
import LevelComplete from './LevelComplete';

interface GameCanvasProps {
  onGameOver: (score: number) => void;
}

const GameCanvas: React.FC<GameCanvasProps> = ({ onGameOver }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gameRef = useRef<GameEngine | null>(null);
  const [gameState, setGameState] = useState<GameState | null>(null);
  const [showLevelComplete, setShowLevelComplete] = useState(false);
  const [currentLevel, setCurrentLevel] = useState(1);
  const stateIntervalRef = useRef<number | null>(null);
  const lastBossDefeated = useRef(0);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.code === 'Enter' && gameState?.isGameOver) {
      gameRef.current?.start();
    }
  }, [gameState?.isGameOver]);

  const handleLevelComplete = useCallback(() => {
    setShowLevelComplete(false);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    gameRef.current = new GameEngine(canvas, {
      canvasWidth: 800,
      canvasHeight: 600,
    });

    gameRef.current.start();

    stateIntervalRef.current = window.setInterval(() => {
      if (gameRef.current) {
        const state = gameRef.current.getState();
        setGameState(state);
        
        // 检测Boss被击败
        if (state.bossDefeated > lastBossDefeated.current) {
          lastBossDefeated.current = state.bossDefeated;
          setCurrentLevel(state.bossDefeated + 1);
          setShowLevelComplete(true);
        }
        
        if (state.isGameOver) {
          onGameOver(state.score);
        }
      }
    }, 100);

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      gameRef.current?.destroy();
      if (stateIntervalRef.current) {
        clearInterval(stateIntervalRef.current);
      }
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleKeyDown, onGameOver]);

  return (
    <div className="relative">
      <canvas
        ref={canvasRef}
        className="border-4 border-purple-500 rounded-lg shadow-2xl shadow-purple-500/30"
      />
      
      {/* HUD显示 */}
      {gameState && !showLevelComplete && (
        <>
          {/* 顶部HUD - 分数和关卡 */}
          <div className="absolute top-4 left-4 flex flex-col gap-2">
            <div className="bg-black/70 backdrop-blur-sm rounded-xl px-4 py-2 border border-purple-500/30">
              <div className="text-xs text-purple-400 uppercase tracking-wider mb-1">分数</div>
              <div className="text-2xl font-bold text-white">
                {gameState.score.toLocaleString()}
              </div>
            </div>
            <div className="bg-black/70 backdrop-blur-sm rounded-xl px-4 py-2 border border-purple-500/30">
              <div className="text-xs text-purple-400 uppercase tracking-wider mb-1">关卡</div>
              <div className="text-lg font-bold text-yellow-400">
                {gameState.bossDefeated + 1}
              </div>
            </div>
          </div>

          {/* 右上角 - 状态信息 */}
          <div className="absolute top-4 right-4 flex flex-col gap-2 text-right">
            {/* 生命值 */}
            <div className="bg-black/70 backdrop-blur-sm rounded-xl px-4 py-2 border border-red-500/30">
              <div className="text-xs text-red-400 uppercase tracking-wider mb-1">生命</div>
              <div className="flex items-center justify-end gap-1">
                {Array.from({ length: gameState.lives }).map((_, i) => (
                  <span key={i} className="text-xl">❤️</span>
                ))}
                {Array.from({ length: Math.max(0, 5 - gameState.lives) }).map((_, i) => (
                  <span key={i} className="text-xl opacity-30">🖤</span>
                ))}
              </div>
            </div>

            {/* 武器等级 */}
            <div className="bg-black/70 backdrop-blur-sm rounded-xl px-4 py-2 border border-orange-500/30">
              <div className="text-xs text-orange-400 uppercase tracking-wider mb-1">武器</div>
              <div className="flex items-center gap-2 justify-end">
                <span className="text-orange-400 font-bold">Lv.{gameState.weaponLevel}</span>
                <div className="flex gap-1">
                  {[1, 2, 3].map((level) => (
                    <div
                      key={level}
                      className={`w-3 h-3 rounded-full border-2 ${
                        level <= gameState.weaponLevel
                          ? 'bg-orange-400 border-orange-400'
                          : 'bg-transparent border-gray-600'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* 护盾状态 */}
            <div className={`bg-black/70 backdrop-blur-sm rounded-xl px-4 py-2 border ${
              gameState.shield ? 'border-blue-500/50' : 'border-gray-600/30'
            }`}>
              <div className="text-xs text-blue-400 uppercase tracking-wider mb-1">护盾</div>
              <div className="flex items-center gap-2 justify-end">
                <span className={`font-bold ${gameState.shield ? 'text-blue-400 animate-pulse' : 'text-gray-500'}`}>
                  {gameState.shield ? '激活' : '无'}
                </span>
                <span className="text-2xl">{gameState.shield ? '🛡' : '⬜'}</span>
              </div>
            </div>

            {/* 炸弹数量 */}
            <div className="bg-black/70 backdrop-blur-sm rounded-xl px-4 py-2 border border-yellow-500/30">
              <div className="text-xs text-yellow-400 uppercase tracking-wider mb-1">炸弹</div>
              <div className="flex items-center gap-2 justify-end">
                <span className="text-yellow-400 font-bold">{gameState.bombCount}</span>
                <span className="text-2xl">💣</span>
              </div>
            </div>
          </div>

          {/* Boss警告 */}
          {gameState.bossActive && (
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-pulse">
              <div className="bg-gradient-to-r from-red-600/90 to-orange-600/90 backdrop-blur-sm rounded-2xl px-8 py-4 border-2 border-red-500 shadow-2xl shadow-red-500/50">
                <div className="text-3xl font-extrabold text-white mb-1 animate-bounce">
                  ⚠️ BOSS来袭 ⚠️
                </div>
                <div className="text-sm text-red-200 text-center">
                  小心应对！
                </div>
              </div>
            </div>
          )}
        </>
      )}

      {/* 过关画面 */}
      {showLevelComplete && (
        <LevelComplete
          level={currentLevel}
          onContinue={handleLevelComplete}
        />
      )}
    </div>
  );
};

export default GameCanvas;
