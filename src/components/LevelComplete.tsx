import React, { useEffect, useState } from 'react';

interface LevelCompleteProps {
  level: number;
  onContinue: () => void;
}

const LevelComplete: React.FC<LevelCompleteProps> = ({ level, onContinue }) => {
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    // 延迟显示内容以创建动画效果
    const timer = setTimeout(() => setShowContent(true), 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 animate-fadeIn">
      <div className={`relative z-10 text-center transition-all duration-1000 ${showContent ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`}>
        {/* 大型奖杯 */}
        <div className="mb-8 animate-bounce">
          <div className="text-9xl mb-4">🏆</div>
          <div className="absolute -inset-4 bg-gradient-to-r from-yellow-500/20 via-orange-500/20 to-red-500/20 blur-3xl rounded-full animate-pulse" />
        </div>

        {/* 主标题 */}
        <div className="mb-6">
          <h2 className="text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 mb-4 animate-pulse tracking-wider">
            BOSS DEFEATED!
          </h2>
          <div className="h-2 w-96 mx-auto bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500 rounded-full shadow-lg shadow-orange-500/50" />
        </div>

        {/* 关卡信息 */}
        <div className="mb-10">
          <div className="inline-flex items-center gap-4 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 px-10 py-6 rounded-3xl border-2 border-yellow-500/50 shadow-2xl shadow-yellow-500/30">
            <span className="text-6xl">🚀</span>
            <div className="text-left">
              <p className="text-gray-400 text-lg mb-1">第 {level} 关</p>
              <p className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">
                已完成!
              </p>
            </div>
          </div>
        </div>

        {/* 奖励提示 */}
        <div className="mb-10 animate-pulse">
          <p className="text-gray-300 text-xl mb-4">
            🎁 获得奖励加成
          </p>
          <div className="flex justify-center gap-6 text-3xl">
            <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 p-4 rounded-2xl border border-green-500/30">
              <p>⚡</p>
              <p className="text-xs text-gray-400 mt-1">火力+</p>
            </div>
            <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 p-4 rounded-2xl border border-blue-500/30">
              <p>🛡</p>
              <p className="text-xs text-gray-400 mt-1">护盾</p>
            </div>
            <div className="bg-gradient-to-br from-red-500/20 to-pink-500/20 p-4 rounded-2xl border border-red-500/30">
              <p>❤️</p>
              <p className="text-xs text-gray-400 mt-1">生命</p>
            </div>
          </div>
        </div>

        {/* 继续提示 */}
        <div className="animate-pulse">
          <p className="text-gray-400 text-lg mb-4">
            🎮 准备进入下一关
          </p>
          <button
            onClick={onContinue}
            className="relative group px-12 py-4 bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 hover:from-green-500 hover:via-emerald-500 hover:to-teal-500 text-white text-xl font-bold rounded-2xl transition-all duration-500 transform hover:scale-110 shadow-xl shadow-green-500/50 overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-3">
              <span className="text-2xl">▶️</span>
              <span>继续游戏</span>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
          </button>
        </div>

        {/* 装饰性元素 */}
        <div className="absolute top-10 left-10 text-6xl animate-spin opacity-50">✨</div>
        <div className="absolute top-20 right-20 text-5xl animate-bounce opacity-50">🌟</div>
        <div className="absolute bottom-20 left-20 text-5xl animate-pulse opacity-50">💫</div>
        <div className="absolute bottom-10 right-10 text-6xl animate-spin opacity-50">⭐</div>
      </div>

      {/* 背景粒子效果 */}
      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-yellow-400 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default LevelComplete;
