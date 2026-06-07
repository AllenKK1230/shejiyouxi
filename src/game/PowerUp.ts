export type PowerUpType = 'weapon' | 'shield' | 'health' | 'bomb';

export interface PowerUp {
  x: number;
  y: number;
  width: number;
  height: number;
  speed: number;
  type: PowerUpType;
}

export const createPowerUp = (x: number, y: number): PowerUp => {
  const types: PowerUpType[] = ['weapon', 'shield', 'health', 'bomb'];
  const weights = [0.35, 0.25, 0.25, 0.15];
  
  let random = Math.random();
  let type: PowerUpType = 'weapon';
  
  for (let i = 0; i < types.length; i++) {
    random -= weights[i];
    if (random <= 0) {
      type = types[i];
      break;
    }
  }
  
  return {
    x: x,
    y: y,
    width: 30,
    height: 30,
    speed: 2,
    type,
  };
};

export const updatePowerUp = (powerUp: PowerUp) => {
  powerUp.y += powerUp.speed;
};

export const drawPowerUp = (ctx: CanvasRenderingContext2D, powerUp: PowerUp) => {
  ctx.save();

  const time = Date.now() * 0.005;
  const cx = powerUp.x + powerUp.width / 2;
  const cy = powerUp.y + powerUp.height / 2;

  const configs = {
    weapon: { 
      primary: '#FFAA00', 
      secondary: '#FF8800', 
      accent: '#FFDD00', 
      symbol: '⚡',
      glow: '#FFAA00'
    },
    shield: { 
      primary: '#00CCFF', 
      secondary: '#0088CC', 
      accent: '#00FFFF', 
      symbol: '🛡',
      glow: '#00CCFF'
    },
    health: { 
      primary: '#00FF44', 
      secondary: '#00CC22', 
      accent: '#88FF88', 
      symbol: '❤',
      glow: '#00FF44'
    },
    bomb: { 
      primary: '#FF4444', 
      secondary: '#CC2222', 
      accent: '#FF8888', 
      symbol: '💣',
      glow: '#FF4444'
    },
  };

  const config = configs[powerUp.type];
  
  // 脉动缩放效果
  const pulseScale = 1 + Math.sin(time * 2) * 0.08;
  const scaledWidth = powerUp.width * pulseScale;
  const scaledHeight = powerUp.height * pulseScale;
  const scaledX = cx - scaledWidth / 2;
  const scaledY = cy - scaledHeight / 2;

  // 外发光
  ctx.shadowColor = config.glow;
  ctx.shadowBlur = 25 + Math.sin(time * 3) * 10;

  // 渐变背景
  const gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, scaledWidth / 2);
  gradient.addColorStop(0, config.accent);
  gradient.addColorStop(0.5, config.primary);
  gradient.addColorStop(1, config.secondary);

  ctx.fillStyle = gradient;
  
  // 圆角六边形/星形
  ctx.beginPath();
  const points = 6;
  const outerRadius = scaledWidth / 2;
  const innerRadius = outerRadius * 0.6;
  
  for (let i = 0; i < points * 2; i++) {
    const radius = i % 2 === 0 ? outerRadius : innerRadius;
    const angle = (i * Math.PI) / points - Math.PI / 2;
    const x = cx + Math.cos(angle) * radius;
    const y = cy + Math.sin(angle) * radius;
    if (i === 0) {
      ctx.moveTo(x, y);
    } else {
      ctx.lineTo(x, y);
    }
  }
  ctx.closePath();
  ctx.fill();

  // 边框
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 2;
  ctx.shadowBlur = 10;
  ctx.stroke();

  // 内部装饰 - 发光符号
  ctx.shadowColor = config.accent;
  ctx.shadowBlur = 15;
  ctx.font = 'bold 20px Arial';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText(config.symbol, cx, cy);

  ctx.restore();
};
