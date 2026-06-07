
export interface Bullet {
  x: number;
  y: number;
  width: number;
  height: number;
  speed: number;
  isPlayerBullet: boolean;
  damage: number;
}

export const createPlayerBullet = (x: number, y: number, weaponLevel: number): Bullet[] => {
  const bullets: Bullet[] = [];
  const baseSpeed = 10;
  
  if (weaponLevel === 1) {
    bullets.push({
      x: x,
      y: y,
      width: 4,
      height: 15,
      speed: baseSpeed,
      isPlayerBullet: true,
      damage: 1,
    });
  } else if (weaponLevel === 2) {
    bullets.push({
      x: x - 8,
      y: y,
      width: 4,
      height: 15,
      speed: baseSpeed,
      isPlayerBullet: true,
      damage: 1,
    });
    bullets.push({
      x: x + 8,
      y: y,
      width: 4,
      height: 15,
      speed: baseSpeed,
      isPlayerBullet: true,
      damage: 1,
    });
  } else {
    bullets.push({
      x: x - 12,
      y: y + 5,
      width: 4,
      height: 15,
      speed: baseSpeed,
      isPlayerBullet: true,
      damage: 1,
    });
    bullets.push({
      x: x,
      y: y,
      width: 4,
      height: 20,
      speed: baseSpeed + 2,
      isPlayerBullet: true,
      damage: 2,
    });
    bullets.push({
      x: x + 12,
      y: y + 5,
      width: 4,
      height: 15,
      speed: baseSpeed,
      isPlayerBullet: true,
      damage: 1,
    });
  }
  
  return bullets;
};

export const createEnemyBullet = (x: number, y: number, angle: number = Math.PI / 2): Bullet => ({
  x: x,
  y: y,
  width: 6,
  height: 6,
  speed: 5,
  isPlayerBullet: false,
  damage: 1,
});

export const updateBullet = (bullet: Bullet) => {
  if (bullet.isPlayerBullet) {
    bullet.y -= bullet.speed;
  } else {
    bullet.y += bullet.speed;
  }
};

export const drawBullet = (ctx: CanvasRenderingContext2D, bullet: Bullet) => {
  ctx.save();
  const cx = bullet.x + bullet.width / 2;
  const cy = bullet.y + bullet.height / 2;
  
  if (bullet.isPlayerBullet) {
    // 玩家子弹 - 蓝色能量弹
    const gradient = ctx.createRadialGradient(cx, cy - 2, 0, cx, cy + 5, bullet.height / 2);
    gradient.addColorStop(0, '#00FFFF');
    gradient.addColorStop(0.5, '#0088FF');
    gradient.addColorStop(1, '#0044AA');
    
    ctx.fillStyle = gradient;
    ctx.shadowColor = '#00FFFF';
    ctx.shadowBlur = 15;
    
    ctx.beginPath();
    ctx.moveTo(cx, bullet.y - 5);
    ctx.quadraticCurveTo(cx + bullet.width / 2, cy, cx, bullet.y + bullet.height + 5);
    ctx.quadraticCurveTo(cx - bullet.width / 2, cy, cx, bullet.y - 5);
    ctx.fill();
    
    // 核心光芒
    ctx.fillStyle = '#FFFFFF';
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.arc(cx, cy, 2, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // 敌人子弹 - 红色火球
    const time = Date.now() * 0.01;
    const gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, bullet.width / 2 + 3);
    gradient.addColorStop(0, '#FFFF00');
    gradient.addColorStop(0.3, '#FF8800');
    gradient.addColorStop(0.7, '#FF4400');
    gradient.addColorStop(1, 'rgba(255,0,0,0)');
    
    ctx.fillStyle = gradient;
    ctx.shadowColor = '#FF4400';
    ctx.shadowBlur = 12;
    
    // 脉动效果
    const pulseScale = 1 + Math.sin(time) * 0.1;
    const radius = (bullet.width / 2) * pulseScale;
    
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.fill();
    
    // 内部火焰核心
    ctx.fillStyle = '#FFFFFF';
    ctx.shadowBlur = 8;
    ctx.beginPath();
    ctx.arc(cx, cy, radius * 0.3, 0, Math.PI * 2);
    ctx.fill();
  }
  
  ctx.restore();
};
