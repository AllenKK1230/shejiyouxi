export interface Boss {
  x: number;
  y: number;
  width: number;
  height: number;
  health: number;
  maxHealth: number;
  phase: number;
  shootTimer: number;
  moveTimer: number;
  moveDirection: number;
  spawned: boolean;
}

export const createBoss = (canvasWidth: number): Boss => ({
  x: canvasWidth / 2 - 80,
  y: -160,
  width: 160,
  height: 120,
  health: 50,
  maxHealth: 50,
  phase: 1,
  shootTimer: 0,
  moveTimer: 0,
  moveDirection: 1,
  spawned: false,
});

export const updateBoss = (boss: Boss, canvasWidth: number, canvasHeight: number) => {
  if (!boss.spawned) {
    boss.y += 2;
    if (boss.y >= 50) {
      boss.y = 50;
      boss.spawned = true;
    }
    return;
  }

  boss.shootTimer++;
  boss.moveTimer++;

  if (boss.moveTimer > 120) {
    boss.moveDirection *= -1;
    boss.moveTimer = 0;
  }

  boss.x += boss.moveDirection * 2;
  boss.x = Math.max(20, Math.min(canvasWidth - boss.width - 20, boss.x));

  if (boss.health < boss.maxHealth * 0.3) {
    boss.phase = 3;
  } else if (boss.health < boss.maxHealth * 0.6) {
    boss.phase = 2;
  }
};

export const drawBoss = (ctx: CanvasRenderingContext2D, boss: Boss) => {
  ctx.save();

  const cx = boss.x + boss.width / 2;
  const cy = boss.y + boss.height / 2;

  // 根据阶段选择配色
  const phaseColors = {
    1: { primary: '#00FF88', secondary: '#00CC88', accent: '#00FFCC' },
    2: { primary: '#FFAA00', secondary: '#FF8800', accent: '#FFDD00' },
    3: { primary: '#FF0044', secondary: '#CC0033', accent: '#FF4488' },
  };

  const colors = phaseColors[boss.phase];
  const time = Date.now() * 0.005;

  // 外发光 - 脉冲效果
  const glowIntensity = 25 + Math.sin(time) * 10;
  ctx.shadowColor = colors.primary;
  ctx.shadowBlur = glowIntensity;

  // 主外壳渐变
  const bodyGradient = ctx.createLinearGradient(boss.x, boss.y, boss.x, boss.y + boss.height);
  bodyGradient.addColorStop(0, colors.primary);
  bodyGradient.addColorStop(0.5, colors.secondary);
  bodyGradient.addColorStop(1, colors.primary);

  ctx.fillStyle = bodyGradient;
  
  // 复杂的boss外形
  ctx.beginPath();
  ctx.moveTo(cx, boss.y);
  ctx.quadraticCurveTo(boss.x + boss.width + 10, boss.y + boss.height * 0.2, boss.x + boss.width, boss.y + boss.height * 0.4);
  ctx.quadraticCurveTo(boss.x + boss.width + 5, boss.y + boss.height * 0.7, boss.x + boss.width * 0.8, boss.y + boss.height);
  ctx.lineTo(boss.x + boss.width * 0.2, boss.y + boss.height);
  ctx.quadraticCurveTo(boss.x - 5, boss.y + boss.height * 0.7, boss.x, boss.y + boss.height * 0.4);
  ctx.quadraticCurveTo(boss.x - 10, boss.y + boss.height * 0.2, cx, boss.y);
  ctx.closePath();
  ctx.fill();

  // 内部装饰 - 机械质感
  const innerGradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, boss.width * 0.4);
  innerGradient.addColorStop(0, colors.accent);
  innerGradient.addColorStop(0.5, colors.primary);
  innerGradient.addColorStop(1, colors.secondary);

  ctx.shadowBlur = 15;
  ctx.fillStyle = innerGradient;
  ctx.beginPath();
  ctx.ellipse(cx, cy, boss.width * 0.25, boss.height * 0.3, 0, 0, Math.PI * 2);
  ctx.fill();

  // 核心 - 发光能量源
  const coreGlow = ctx.createRadialGradient(cx, cy, 0, cx, cy, 30);
  coreGlow.addColorStop(0, '#FFFFFF');
  coreGlow.addColorStop(0.3, colors.accent);
  coreGlow.addColorStop(0.7, colors.primary);
  coreGlow.addColorStop(1, 'rgba(0,0,0,0)');

  ctx.shadowColor = '#FFFFFF';
  ctx.shadowBlur = 30 + Math.sin(time * 2) * 10;
  ctx.fillStyle = coreGlow;
  ctx.beginPath();
  ctx.arc(cx, cy, 25, 0, Math.PI * 2);
  ctx.fill();

  // 眼睛/炮塔 - 会旋转和发光
  const eyePositions = [
    { x: boss.x + boss.width * 0.25, y: boss.y + boss.height * 0.4 },
    { x: boss.x + boss.width * 0.75, y: boss.y + boss.height * 0.4 },
    { x: boss.x + boss.width * 0.35, y: boss.y + boss.height * 0.7 },
    { x: boss.x + boss.width * 0.65, y: boss.y + boss.height * 0.7 },
  ];

  eyePositions.forEach((pos, i) => {
    const angle = time + i * Math.PI / 2;
    
    // 眼白
    ctx.shadowColor = '#FFFFFF';
    ctx.shadowBlur = 10;
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, 12, 0, Math.PI * 2);
    ctx.fill();
    
    // 瞳孔 - 红色/危险色
    ctx.shadowColor = '#FF0000';
    ctx.shadowBlur = 15;
    ctx.fillStyle = '#FF0000';
    ctx.beginPath();
    ctx.arc(pos.x + Math.cos(angle) * 4, pos.y + Math.sin(angle) * 4, 6, 0, Math.PI * 2);
    ctx.fill();
  });

  // 武器/推进器
  if (boss.spawned) {
    // 侧边武器
    const weaponGlow = ctx.createLinearGradient(boss.x, cy, boss.x - 30, cy);
    weaponGlow.addColorStop(0, colors.accent);
    weaponGlow.addColorStop(1, 'rgba(0,0,0,0)');
    
    ctx.fillStyle = weaponGlow;
    ctx.shadowColor = colors.accent;
    ctx.shadowBlur = 20;
    ctx.fillRect(boss.x - 20, cy - 5, 25, 10);
    
    const weaponGlow2 = ctx.createLinearGradient(boss.x + boss.width, cy, boss.x + boss.width + 30, cy);
    weaponGlow2.addColorStop(0, colors.accent);
    weaponGlow2.addColorStop(1, 'rgba(0,0,0,0)');
    
    ctx.fillStyle = weaponGlow2;
    ctx.fillRect(boss.x + boss.width - 5, cy - 5, 25, 10);
  }

  // 生命值条
  ctx.shadowBlur = 0;
  const healthBarY = boss.y - 25;
  const healthBarHeight = 8;
  
  // 背景
  ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
  ctx.fillRect(boss.x, healthBarY, boss.width, healthBarHeight);
  
  // 边框
  ctx.strokeStyle = colors.accent;
  ctx.lineWidth = 2;
  ctx.strokeRect(boss.x, healthBarY, boss.width, healthBarHeight);
  
  // 血量
  const healthPercent = boss.health / boss.maxHealth;
  const healthColor = healthPercent > 0.6 ? '#00FF00' : healthPercent > 0.3 ? '#FFAA00' : '#FF0000';
  
  const healthGradient = ctx.createLinearGradient(boss.x, healthBarY, boss.x, healthBarY + healthBarHeight);
  healthGradient.addColorStop(0, healthColor);
  healthGradient.addColorStop(0.5, colors.accent);
  healthGradient.addColorStop(1, healthColor);
  
  ctx.fillStyle = healthGradient;
  ctx.shadowColor = healthColor;
  ctx.shadowBlur = 10;
  ctx.fillRect(boss.x + 1, healthBarY + 1, (boss.width - 2) * healthPercent, healthBarHeight - 2);

  ctx.restore();
};

export const shouldShoot = (boss: Boss): boolean => {
  const intervals = [60, 40, 25];
  const interval = intervals[boss.phase - 1];
  return boss.spawned && boss.shootTimer >= interval;
};

export const resetShootTimer = (boss: Boss) => {
  boss.shootTimer = 0;
};
