import React, { useState, useEffect } from 'react';

interface MainMenuProps {
  onStartGame: () => void;
}

const MainMenu: React.FC<MainMenuProps> = ({ onStartGame }) => {
  const [highScore, setHighScore] = useState(0);
  const [stars, setStars] = useState<Array<{ x: number; y: number; size: number; opacity: number }>>([]);

  useEffect(() => {
    const saved = localStorage.getItem('highScore');
    if (saved) {
      setHighScore(parseInt(saved));
    }

    // 生成装饰性星星
    const newStars = Array.from({ length: 50 }, () => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      opacity: Math.random() * 0.5 + 0.3,
    }));
    setStars(newStars);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-950 via-purple-950 to-gray-950 flex flex-col items-center justify-center relative overflow-hidden">
      {/* 装饰性星星背景 */}
      <div className="absolute inset-0 overflow-hidden">
        {stars.map((star, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white animate-pulse"
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              opacity: star.opacity,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      {/* 游戏标题 */}
      <div className="relative z-10 text-center mb-12">
        <div className="relative">
          <h1 className="text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-purple-400 to-pink-400 mb-4 tracking-wider animate-bounce"
              style={{ textShadow: '0 0 40px rgba(168, 85, 247, 0.5)' }}>
            沙罗曼陀
          </h1>
          <div className="absolute -inset-4 bg-gradient-to-r from-red-500/20 via-purple-500/20 to-pink-500/20 blur-xl -z-10 rounded-full" />
        </div>
        <p className="text-gray-400 text-xl mt-4 tracking-widest uppercase">横版飞行射击游戏</p>
      </div>

      {/* 主菜单卡片 */}
      <div className="relative z-10 bg-gray-900/80 backdrop-blur-xl rounded-3xl p-10 border border-purple-500/30 shadow-2xl shadow-purple-500/20 max-w-md w-full mx-4">
        {/* 最高分显示 */}
        <div className="mb-8 text-center">
          <div className="inline-flex items-center gap-3 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 px-6 py-3 rounded-2xl border border-yellow-500/30">
            <span className="text-4xl">🏆</span>
            <div>
              <p className="text-gray-400 text-sm uppercase tracking-wider">最高分</p>
              <p className="text-3xl font-bold text-yellow-400">
                {highScore.toLocaleString()}
              </p>
            </div>
          </div>
        </div>

        {/* 开始按钮 */}
        <button
          onClick={onStartGame}
          className="w-full relative group py-5 px-8 bg-gradient-to-r from-red-600 via-purple-600 to-pink-600 hover:from-red-500 hover:via-purple-500 hover:to-pink-500 text-white text-2xl font-bold rounded-2xl transition-all duration-500 transform hover:scale-105 shadow-xl shadow-purple-500/50 overflow-hidden"
        >
          <span className="relative z-10 flex items-center justify-center gap-3">
            <span className="text-3xl">🚀</span>
            <span>开始游戏</span>
          </span>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
        </button>

        {/* 操作说明 */}
        <div className="mt-10 text-left">
          <h3 className="text-gray-300 font-bold mb-4 flex items-center gap-2">
            <span className="text-xl">🎮</span>
            <span>操作说明</span>
          </h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-gray-400">
              <div className="flex gap-1">
                <kbd className="px-3 py-1.5 bg-gray-800 border border-gray-700 rounded-lg text-white font-mono text-sm shadow-inner">W</kbd>
                <kbd className="px-3 py-1.5 bg-gray-800 border border-gray-700 rounded-lg text-white font-mono text-sm shadow-inner">A</kbd>
                <kbd className="px-3 py-1.5 bg-gray-800 border border-gray-700 rounded-lg text-white font-mono text-sm shadow-inner">S</kbd>
                <kbd className="px-3 py-1.5 bg-gray-800 border border-gray-700 rounded-lg text-white font-mono text-sm shadow-inner">D</kbd>
              </div>
              <span className="text-sm">移动战机</span>
            </div>
            <div className="flex items-center gap-3 text-gray-400">
              <kbd className="px-4 py-1.5 bg-gray-800 border border-gray-700 rounded-lg text-white font-mono text-sm shadow-inner">SPACE</kbd>
              <span className="text-sm">射击</span>
            </div>
            <div className="flex items-center gap-3 text-gray-400">
              <kbd className="px-3 py-1.5 bg-gray-800 border border-gray-700 rounded-lg text-white font-mono text-sm shadow-inner">B</kbd>
              <span className="text-sm">使用炸弹</span>
            </div>
            <div className="flex items-center gap-3 text-gray-400">
              <kbd className="px-3 py-1.5 bg-gray-800 border border-gray-700 rounded-lg text-white font-mono text-sm shadow-inner">P</kbd>
              <span className="text-sm">暂停游戏</span>
            </div>
          </div>
        </div>
      </div>

      {/* 底部提示 */}
      <div className="relative z-10 mt-10 text-center">
        <div className="flex items-center gap-6 text-gray-500 text-sm">
          <div className="flex items-center gap-2">
            <span className="text-2xl">👾</span>
            <span>击败Boss获得高分</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-2xl">⭐</span>
            <span>收集道具增强能力</span>
          </div>
        </div>
      </div>

      {/* 装饰性边框 */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-gray-950 to-transparent" />
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-gray-950 to-transparent" />
    </div>
  );
};

export default MainMenu;
