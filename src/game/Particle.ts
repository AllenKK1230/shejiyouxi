export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
}

export const createExplosion = (x: number, y: number, count: number = 20, intensity: number = 1): Particle[] => {
  const particles: Particle[] = [];
  const colors = ['#FF4444', '#FF8800', '#FFAA00', '#FFDD00', '#FFFFFF'];
  
  for (let i = 0; i < count * intensity; i++) {
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.5;
    const speed = (2 + Math.random() * 4) * intensity;
    
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: (30 + Math.random() * 20) * intensity,
      maxLife: 50 * intensity,
      color: colors[Math.floor(Math.random() * colors.length)],
      size: (3 + Math.random() * 5) * intensity,
    });
  }
  
  return particles;
};

export const updateParticle = (particle: Particle) => {
  particle.x += particle.vx;
  particle.y += particle.vy;
  particle.vy += 0.1;
  particle.vx *= 0.98;
  particle.life--;
};

export const drawParticle = (ctx: CanvasRenderingContext2D, particle: Particle) => {
  if (particle.life <= 0) return;
  
  ctx.save();
  
  const alpha = Math.max(0, particle.life / particle.maxLife);
  const radius = Math.max(0, particle.size * alpha);
  
  // 创建发光效果的渐变
  const gradient = ctx.createRadialGradient(
    particle.x, particle.y, 0,
    particle.x, particle.y, radius * 2
  );
  
  gradient.addColorStop(0, particle.color);
  gradient.addColorStop(0.5, particle.color + 'AA');
  gradient.addColorStop(1, particle.color + '00');
  
  ctx.globalAlpha = alpha;
  ctx.fillStyle = gradient;
  ctx.shadowColor = particle.color;
  ctx.shadowBlur = 15;
  
  ctx.beginPath();
  ctx.arc(particle.x, particle.y, radius * 1.5, 0, Math.PI * 2);
  ctx.fill();
  
  // 核心亮点
  ctx.shadowBlur = 5;
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(particle.x, particle.y, radius * 0.4, 0, Math.PI * 2);
  ctx.fill();
  
  ctx.restore();
};
