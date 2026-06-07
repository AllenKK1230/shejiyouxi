import React from 'react';

interface GameOverProps {
  score: number;
  isNewHighScore: boolean;
  onRestart: () => void;
  onMainMenu: () => void;
}

const GameOver: React.FC<GameOverProps> = ({ score, isNewHighScore, onRestart, onMainMenu }) => {
  return (
    <div className="fixed inset-0 bg-black/95 flex items-center justify-center z-50 animate-fadeIn">
      <div className="bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 backdrop-blur-xl rounded-3xl p-12 border-2 border-red-500/50 shadow-2xl shadow-red-500/30 text-center max-w-lg w-full mx-4 relative overflow-hidden">
        {/* 装饰性光效 */}
        <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 via-transparent to-purple-500/10" />
        
        {/* 爆炸效果装饰 */}
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="text-8xl animate-bounce">💥</div>
        </div>

        {/* 标题 */}
        <div className="relative z-10 mb-8">
          <h2 className="text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500 mb-2 animate-pulse">
            GAME OVER
          </h2>
          <div className="h-1 w-48 mx-auto bg-gradient-to-r from-transparent via-red-500 to-transparent rounded-full" />
        </div>

        {/* 新纪录提示 */}
        {isNewHighScore && (
          <div className="relative z-10 mb-6 animate-bounce">
            <div className="inline-flex items-center gap-3 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 px-6 py-3 rounded-2xl border-2 border-yellow-500/50">
              <span className="text-4xl animate-spin">🏆</span>
              <div className="text-left">
                <p className="text-yellow-400 font-bold text-lg">新纪录!</p>
                <p className="text-gray-400 text-sm">恭喜打破最高分</p>
              </div>
            </div>
          </div>
        )}

        {/* 分数显示 */}
        <div className="relative z-10 mb-8">
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
            <p className="text-gray-400 text-lg mb-2 uppercase tracking-wider">最终得分</p>
            <p className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-400 mb-2">
              {score.toLocaleString()}
            </p>
            <div className="flex justify-center gap-4 mt-4">
              <div className="text-center">
                <p className="text-2xl">🎯</p>
                <p className="text-gray-500 text-xs mt-1">加油!</p>
              </div>
              <div className="text-center">
                <p className="text-2xl">🚀</p>
                <p className="text-gray-500 text-xs mt-1">再接再厉</p>
              </div>
            </div>
          </div>
        </div>

        {/* 操作按钮 */}
        <div className="relative z-10 space-y-4">
          <button
            onClick={onRestart}
            className="w-full relative group py-4 px-8 bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 hover:from-green-500 hover:via-emerald-500 hover:to-teal-500 text-white text-xl font-bold rounded-2xl transition-all duration-500 transform hover:scale-105 shadow-xl shadow-green-500/50 overflow-hidden"
          >
            <span className="relative z-10 flex items-center justify-center gap-3">
              <span className="text-2xl">🔄</span>
              <span>再来一局</span>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
          </button>

          <button
            onClick={onMainMenu}
            className="w-full py-4 px-8 bg-gray-700/80 hover:bg-gray-600 text-white text-lg font-bold rounded-2xl transition-all duration-300 border border-gray-600 hover:border-gray-500 shadow-lg"
          >
            <span className="flex items-center justify-center gap-3">
              <span className="text-2xl">🏠</span>
              <span>返回主菜单</span>
            </span>
          </button>
        </div>

        {/* 提示文字 */}
        <div className="relative z-10 mt-8">
          <p className="text-gray-500 text-sm animate-pulse">
            💡 按 Enter 键快速重新开始
          </p>
        </div>

        {/* 底部装饰 */}
        <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-red-500 via-purple-500 to-pink-500" />
      </div>
    </div>
  );
};

export default GameOver;
