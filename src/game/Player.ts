export interface Player {
  x: number;
  y: number;
  width: number;
  height: number;
  speed: number;
  invincible: boolean;
  invincibleTimer: number;
}

export const createPlayer = (canvasWidth: number, canvasHeight: number): Player => ({
  x: canvasWidth / 2 - 20,
  y: canvasHeight - 80,
  width: 40,
  height: 50,
  speed: 6,
  invincible: false,
  invincibleTimer: 0,
});

export const updatePlayer = (player: Player, keys: Set<string>, canvasWidth: number, canvasHeight: number) => {
  if (keys.has('ArrowLeft') || keys.has('KeyA')) {
    player.x = Math.max(0, player.x - player.speed);
  }
  if (keys.has('ArrowRight') || keys.has('KeyD')) {
    player.x = Math.min(canvasWidth - player.width, player.x + player.speed);
  }
  if (keys.has('ArrowUp') || keys.has('KeyW')) {
    player.y = Math.max(0, player.y - player.speed);
  }
  if (keys.has('ArrowDown') || keys.has('KeyS')) {
    player.y = Math.min(canvasHeight - player.height, player.y + player.speed);
  }

  if (player.invincible) {
    player.invincibleTimer--;
    if (player.invincibleTimer <= 0) {
      player.invincible = false;
    }
  }
};

export const drawPlayer = (ctx: CanvasRenderingContext2D, player: Player) => {
  ctx.save();
  
  if (player.invincible && Math.floor(Date.now() / 100) % 2 === 0) {
    ctx.globalAlpha = 0.5;
  }

  const cx = player.x + player.width / 2;
  const cy = player.y + player.height / 2;

  // 主要机身渐变
  const gradient = ctx.createLinearGradient(player.x, player.y, player.x + player.width, player.y + player.height);
  gradient.addColorStop(0, '#FF3333');
  gradient.addColorStop(0.5, '#FF6666');
  gradient.addColorStop(1, '#FF0000');

  // 外发光
  ctx.shadowColor = '#FF3333';
  ctx.shadowBlur = 15;

  // 绘制主体 - 更流线型的战机
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.moveTo(cx, player.y);
  ctx.quadraticCurveTo(player.x + player.width, cy - 10, player.x + player.width - 5, player.y + player.height - 10);
  ctx.lineTo(cx, player.y + player.height - 5);
  ctx.lineTo(player.x + 5, player.y + player.height - 10);
  ctx.quadraticCurveTo(player.x, cy - 10, cx, player.y);
  ctx.closePath();
  ctx.fill();

  // 内部装饰 - 金属质感
  const innerGradient = ctx.createLinearGradient(player.x + 10, player.y + 10, player.x + player.width - 10, player.y + player.height - 10);
  innerGradient.addColorStop(0, '#FFAAAA');
  innerGradient.addColorStop(0.5, '#FFCCCC');
  innerGradient.addColorStop(1, '#FFAAAA');

  ctx.shadowBlur = 5;
  ctx.fillStyle = innerGradient;
  ctx.beginPath();
  ctx.moveTo(cx, player.y + 8);
  ctx.quadraticCurveTo(player.x + player.width - 10, cy, player.x + player.width - 12, player.y + player.height - 20);
  ctx.lineTo(cx, player.y + player.height - 15);
  ctx.lineTo(player.x + 12, player.y + player.height - 20);
  ctx.quadraticCurveTo(player.x + 10, cy, cx, player.y + 8);
  ctx.closePath();
  ctx.fill();

  // 驾驶舱 - 蓝色发光效果
  const cockpitGradient = ctx.createRadialGradient(cx, cy - 5, 0, cx, cy - 5, 10);
  cockpitGradient.addColorStop(0, '#00FFFF');
  cockpitGradient.addColorStop(0.5, '#0088FF');
  cockpitGradient.addColorStop(1, '#0044AA');

  ctx.shadowColor = '#00FFFF';
  ctx.shadowBlur = 20;
  ctx.fillStyle = cockpitGradient;
  ctx.beginPath();
  ctx.ellipse(cx, player.y + 22, 7, 10, 0, 0, Math.PI * 2);
  ctx.fill();

  // 引擎火焰
  ctx.shadowColor = '#FF6600';
  ctx.shadowBlur = 25;
  const flameGradient = ctx.createLinearGradient(cx, player.y + player.height, cx, player.y + player.height + 20);
  flameGradient.addColorStop(0, '#FF0000');
  flameGradient.addColorStop(0.3, '#FF6600');
  flameGradient.addColorStop(0.6, '#FFFF00');
  flameGradient.addColorStop(1, '#FFFFFF');

  ctx.fillStyle = flameGradient;
  ctx.beginPath();
  ctx.moveTo(cx - 8, player.y + player.height - 5);
  ctx.quadraticCurveTo(cx - 6, player.y + player.height + 15 + Math.random() * 5, cx, player.y + player.height + 20 + Math.random() * 8);
  ctx.quadraticCurveTo(cx + 6, player.y + player.height + 15 + Math.random() * 5, cx + 8, player.y + player.height - 5);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
};
