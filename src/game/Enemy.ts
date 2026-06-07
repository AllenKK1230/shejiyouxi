export type EnemyType = 'small' | 'medium' | 'large';

export interface Enemy {
  id: number;
  x: number;
  y: number;
  width: number;
  height: number;
  speed: number;
  health: number;
  maxHealth: number;
  type: EnemyType;
  pattern: 'straight' | 'zigzag' | 'circle';
  shootTimer: number;
  shootInterval: number;
  patternTimer: number;
  patternParam: number;
}

const enemyConfigs = {
  small: { width: 30, height: 30, speed: 3, health: 1, score: 100, shootInterval: 0 },
  medium: { width: 45, height: 45, speed: 2, health: 3, score: 200, shootInterval: 120 },
  large: { width: 60, height: 60, speed: 1.5, health: 5, score: 300, shootInterval: 90 },
};

let enemyIdCounter = 0;

export const createEnemy = (type: EnemyType, canvasWidth: number): Enemy => {
  const config = enemyConfigs[type];
  const patterns: Array<'straight' | 'zigzag' | 'circle'> = ['straight', 'zigzag', 'circle'];
  const pattern = type === 'small' ? 'straight' : patterns[Math.floor(Math.random() * patterns.length)];
  
  return {
    id: enemyIdCounter++,
    x: Math.random() * (canvasWidth - config.width),
    y: -config.height,
    width: config.width,
    height: config.height,
    speed: config.speed,
    health: config.health,
    maxHealth: config.health,
    type,
    pattern,
    shootTimer: 0,
    shootInterval: config.shootInterval,
    patternTimer: 0,
    patternParam: 0,
  };
};

export const updateEnemy = (enemy: Enemy, canvasWidth: number) => {
  enemy.shootTimer++;
  enemy.patternTimer++;

  switch (enemy.pattern) {
    case 'straight':
      enemy.y += enemy.speed;
      break;
    case 'zigzag':
      enemy.y += enemy.speed;
      enemy.x += Math.sin(enemy.patternTimer * 0.05) * 2;
      break;
    case 'circle':
      enemy.y += enemy.speed * 0.5;
      enemy.x += Math.sin(enemy.patternTimer * 0.03) * 1.5;
      break;
  }

  enemy.x = Math.max(0, Math.min(canvasWidth - enemy.width, enemy.x));
};

export const drawEnemy = (ctx: CanvasRenderingContext2D, enemy: Enemy) => {
  ctx.save();

  const cx = enemy.x + enemy.width / 2;
  const cy = enemy.y + enemy.height / 2;

  // 根据敌人类型选择配色和形状
  if (enemy.type === 'small') {
    // 小型敌人 - 快速移动的战斗机
    const gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, enemy.width);
    gradient.addColorStop(0, '#FF8888');
    gradient.addColorStop(0.5, '#FF4444');
    gradient.addColorStop(1, '#AA0000');
    
    ctx.shadowColor = '#FF0000';
    ctx.shadowBlur = 12;
    ctx.fillStyle = gradient;
    
    ctx.beginPath();
    ctx.moveTo(cx, enemy.y + enemy.height);
    ctx.lineTo(enemy.x + enemy.width, enemy.y + enemy.height / 3);
    ctx.lineTo(cx, enemy.y);
    ctx.lineTo(enemy.x, enemy.y + enemy.height / 3);
    ctx.closePath();
    ctx.fill();
    
    // 眼睛
    ctx.shadowBlur = 5;
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(cx - 5, cy, 3, 0, Math.PI * 2);
    ctx.arc(cx + 5, cy, 3, 0, Math.PI * 2);
    ctx.fill();
  } else if (enemy.type === 'medium') {
    // 中型敌人 - 重型战斗机
    const gradient = ctx.createLinearGradient(enemy.x, enemy.y, enemy.x, enemy.y + enemy.height);
    gradient.addColorStop(0, '#FFCC00');
    gradient.addColorStop(0.5, '#FF8800');
    gradient.addColorStop(1, '#CC6600');
    
    ctx.shadowColor = '#FF8800';
    ctx.shadowBlur = 15;
    ctx.fillStyle = gradient;
    
    ctx.beginPath();
    ctx.moveTo(cx, enemy.y + enemy.height);
    ctx.quadraticCurveTo(enemy.x + enemy.width, cy, enemy.x + enemy.width, enemy.y);
    ctx.lineTo(cx, enemy.y + 10);
    ctx.lineTo(enemy.x, enemy.y);
    ctx.quadraticCurveTo(enemy.x, cy, cx, enemy.y + enemy.height);
    ctx.closePath();
    ctx.fill();
    
    // 中央核心 - 发光效果
    ctx.shadowColor = '#FFFFFF';
    ctx.shadowBlur = 20;
    ctx.fillStyle = '#FFFF00';
    ctx.beginPath();
    ctx.arc(cx, cy, 6, 0, Math.PI * 2);
    ctx.fill();
  } else if (enemy.type === 'large') {
    // 大型敌人 - 母舰/护卫舰
    const gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, enemy.width);
    gradient.addColorStop(0, '#CC66FF');
    gradient.addColorStop(0.4, '#9933FF');
    gradient.addColorStop(1, '#4400AA');
    
    ctx.shadowColor = '#9933FF';
    ctx.shadowBlur = 20;
    ctx.fillStyle = gradient;
    
    // 圆形主体
    ctx.beginPath();
    ctx.ellipse(cx, cy, enemy.width / 2 - 2, enemy.height / 2 - 2, 0, 0, Math.PI * 2);
    ctx.fill();
    
    // 底部推进器
    const thrusterGradient = ctx.createLinearGradient(cx, enemy.y + enemy.height - 5, cx, enemy.y + enemy.height + 15);
    thrusterGradient.addColorStop(0, '#FF00FF');
    thrusterGradient.addColorStop(1, '#4400AA');
    ctx.fillStyle = thrusterGradient;
    ctx.shadowColor = '#FF00FF';
    ctx.shadowBlur = 15;
    
    ctx.beginPath();
    ctx.ellipse(cx, enemy.y + enemy.height, enemy.width / 3, 8, 0, 0, Math.PI);
    ctx.fill();
    
    // 装饰性细节
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 2;
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.ellipse(cx, cy, enemy.width / 3, enemy.height / 3, 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  if (enemy.health < enemy.maxHealth) {
    const healthPercent = enemy.health / enemy.maxHealth;
    const healthBarWidth = enemy.width;
    const healthBarHeight = 5;
    
    ctx.shadowBlur = 0;
    // 背景
    ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    ctx.fillRect(enemy.x, enemy.y - 10, healthBarWidth, healthBarHeight);
    
    // 血量条
    const healthColor = healthPercent > 0.6 ? '#00FF00' : healthPercent > 0.3 ? '#FFFF00' : '#FF0000';
    ctx.fillStyle = healthColor;
    ctx.shadowColor = healthColor;
    ctx.shadowBlur = 8;
    ctx.fillRect(enemy.x, enemy.y - 10, healthBarWidth * healthPercent, healthBarHeight);
  }

  ctx.restore();
};

export const getEnemyScore = (type: EnemyType): number => {
  return enemyConfigs[type].score;
};
