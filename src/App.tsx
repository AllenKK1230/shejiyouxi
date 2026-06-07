import { useState, useCallback } from 'react';
import MainMenu from './components/MainMenu';
import GameCanvas from './components/GameCanvas';
import GameOver from './components/GameOver';

type GameScreen = 'menu' | 'game' | 'gameOver';

function App() {
  const [screen, setScreen] = useState<GameScreen>('menu');
  const [finalScore, setFinalScore] = useState(0);
  const [isNewHighScore, setIsNewHighScore] = useState(false);

  const handleStartGame = useCallback(() => {
    setScreen('game');
  }, []);

  const handleGameOver = useCallback((score: number) => {
    setFinalScore(score);
    
    const highScore = localStorage.getItem('highScore');
    if (!highScore || score > parseInt(highScore)) {
      setIsNewHighScore(true);
      localStorage.setItem('highScore', score.toString());
    } else {
      setIsNewHighScore(false);
    }
    
    setTimeout(() => {
      setScreen('gameOver');
    }, 500);
  }, []);

  const handleRestart = useCallback(() => {
    setScreen('game');
  }, []);

  const handleMainMenu = useCallback(() => {
    setScreen('menu');
  }, []);

  return (
    <div className="min-h-screen bg-gray-900">
      {screen === 'menu' && (
        <MainMenu onStartGame={handleStartGame} />
      )}
      
      {screen === 'game' && (
        <div className="min-h-screen bg-gray-900 flex items-center justify-center">
          <GameCanvas onGameOver={handleGameOver} />
        </div>
      )}
      
      {screen === 'gameOver' && (
        <>
          <div className="min-h-screen bg-gray-900 flex items-center justify-center">
            <GameCanvas onGameOver={handleGameOver} />
          </div>
          <GameOver
            score={finalScore}
            isNewHighScore={isNewHighScore}
            onRestart={handleRestart}
            onMainMenu={handleMainMenu}
          />
        </>
      )}
    </div>
  );
}

export default App;
