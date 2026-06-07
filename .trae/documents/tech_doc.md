## 1. Architecture Design
```mermaid
flowchart LR
    A[Frontend] --> B[Game Canvas]
    A --> C[UI Layer]
    A --> D[Audio System]
    B --> E[Player]
    B --> F[Enemies]
    B --> G[Bullets]
    B --> H[Power-ups]
    B --> I[Boss]
    B --> J[Particles]
```

## 2. Technology Description
- Frontend: React@18 + TypeScript + Vite
- Game Engine: HTML5 Canvas 2D
- Audio: Web Audio API
- State Management: React useState/useReducer
- Styling: TailwindCSS@3

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | 主菜单页面 |
| /game | 游戏页面 |

## 4. Core Components
### 4.1 Game Components
| Component | Purpose | Location |
|-----------|---------|----------|
| GameCanvas | 渲染游戏主画布 | src/components/GameCanvas.tsx |
| Player | 玩家战机逻辑 | src/game/Player.ts |
| Enemy | 敌人类 | src/game/Enemy.ts |
| Boss | Boss类 | src/game/Boss.ts |
| Bullet | 子弹类 | src/game/Bullet.ts |
| PowerUp | 道具类 | src/game/PowerUp.ts |
| Particle | 粒子效果 | src/game/Particle.ts |
| AudioManager | 音效管理 | src/game/AudioManager.ts |
| GameEngine | 游戏主循环 | src/game/GameEngine.ts |

### 4.2 UI Components
| Component | Purpose | Location |
|-----------|---------|----------|
| MainMenu | 主菜单 | src/components/MainMenu.tsx |
| GameOver | 游戏结束界面 | src/components/GameOver.tsx |
| HUD | 游戏界面显示 | src/components/HUD.tsx |

## 5. Data Model
### 5.1 Game State
```typescript
interface GameState {
  score: number;
  lives: number;
  weaponLevel: number;
  shield: boolean;
  bombCount: number;
  isGameOver: boolean;
  isPaused: boolean;
  bossActive: boolean;
}
```

### 5.2 Player State
```typescript
interface Player {
  x: number;
  y: number;
  width: number;
  height: number;
  speed: number;
  invincible: boolean;
}
```

### 5.3 Enemy Types
| Type | Health | Speed | Score | Pattern |
|------|--------|-------|-------|---------|
| Small | 1 | 3 | 100 | Straight |
| Medium | 3 | 2 | 200 | Zigzag |
| Large | 5 | 1 | 300 | Circle |
| Boss | 50 | 1 | 2000 | Multi-directional |

### 5.4 Power-up Types
| Type | Effect | Duration |
|------|--------|----------|
| Weapon | 升级武器等级 | Permanent |
| Shield | 无敌护盾 | 5秒 |
| Health | 恢复1点生命 | Instant |
| Bomb | 清屏炸弹 | Instant |

## 6. File Structure
```
src/
├── components/
│   ├── GameCanvas.tsx    # 游戏画布组件
│   ├── MainMenu.tsx      # 主菜单
│   ├── GameOver.tsx      # 游戏结束界面
│   └── HUD.tsx           # 游戏HUD显示
├── game/
│   ├── Player.ts         # 玩家类
│   ├── Enemy.ts          # 敌人类
│   ├── Boss.ts           # Boss类
│   ├── Bullet.ts         # 子弹类
│   ├── PowerUp.ts        # 道具类
│   ├── Particle.ts       # 粒子效果
│   ├── AudioManager.ts   # 音效管理
│   └── GameEngine.ts     # 游戏引擎
├── hooks/
│   └── useGameLoop.ts    # 游戏循环Hook
├── App.tsx               # 主应用
└── main.tsx              # 入口文件
```

## 7. Game Loop Flow
```mermaid
flowchart TD
    A[Start] --> B[Initialize Game]
    B --> C[Handle Input]
    C --> D[Update Player]
    D --> E[Update Enemies]
    E --> F[Update Bullets]
    F --> G[Check Collisions]
    G --> H[Update Power-ups]
    H --> I[Update Particles]
    I --> J[Render Canvas]
    J --> K{Game Over?}
    K -->|No| C
    K -->|Yes| L[Show Game Over]
```

## 8. Audio Assets
- bgm.mp3 - 背景音乐
- shoot.wav - 射击音效
- hit.wav - 击中音效
- powerup.wav - 道具拾取音效
- explode.wav - 爆炸音效
- boss.wav - Boss出场音效

## 9. Performance Considerations
- 使用requestAnimationFrame进行游戏循环
- 对象池管理敌人和子弹
- 限制同时存在的敌人数量
- 使用离屏Canvas进行复杂渲染
