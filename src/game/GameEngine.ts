import { Player, createPlayer, updatePlayer, drawPlayer } from './Player';
import { Bullet, createPlayerBullet, createEnemyBullet, updateBullet, drawBullet } from './Bullet';
import { Enemy, EnemyType, createEnemy, updateEnemy, drawEnemy, getEnemyScore } from './Enemy';
import { Boss, createBoss, updateBoss, drawBoss, shouldShoot, resetShootTimer } from './Boss';
import { PowerUp, createPowerUp, updatePowerUp, drawPowerUp } from './PowerUp';
import { Particle, createExplosion, updateParticle, drawParticle } from './Particle';
import { audioManager } from './AudioManager';

export interface GameState {
  score: number;
  lives: number;
  weaponLevel: number;
  shield: boolean;
  bombCount: number;
  isGameOver: boolean;
  isPaused: boolean;
  bossActive: boolean;
  bossDefeated: number;
}

export interface GameConfig {
  canvasWidth: number;
  canvasHeight: number;
}

export class GameEngine {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private player: Player;
  private bullets: Bullet[] = [];
  private enemies: Enemy[] = [];
  private boss: Boss | null = null;
  private powerUps: PowerUp[] = [];
  private particles: Particle[] = [];
  private keys: Set<string> = new Set();
  private lastShot = 0;
  private enemySpawnTimer = 0;
  private bossSpawnScore = 5000;
  private gameState: GameState;
  private animationId: number = 0;
  private stars: Array<{ x: number; y: number; size: number; speed: number; type: number; color: string }> = [];
  private bgOffset = 0;

  constructor(canvas: HTMLCanvasElement, config: GameConfig) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d')!;
    this.canvas.width = config.canvasWidth;
    this.canvas.height = config.canvasHeight;
    this.player = createPlayer(config.canvasWidth, config.canvasHeight);
    this.gameState = this.createInitialState();
    this.initStars();
    this.setupInput();
  }

  private createInitialState(): GameState {
    return {
      score: 0,
      lives: 3,
      weaponLevel: 1,
      shield: false,
      bombCount: 1,
      isGameOver: false,
      isPaused: false,
      bossActive: false,
      bossDefeated: 0,
    };
  }

  private initStars() {
    const starColors = ['#FFFFFF', '#CCFFFF', '#FFCCFF', '#FFFFCC', '#FFCCCC', '#CCFFCC'];
    
    for (let i = 0; i < 80; i++) {
      const type = Math.floor(Math.random() * 3);
      this.stars.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height,
        size: Math.random() * 2 + 0.5 + type,
        speed: 0.5 + Math.random() * 1.5 + type * 0.5,
        type: type,
        color: starColors[Math.floor(Math.random() * starColors.length)],
      });
    }
  }

  private setupInput() {
    window.addEventListener('keydown', (e) => {
      this.keys.add(e.code);
      if (e.code === 'Space') {
        e.preventDefault();
        this.shoot();
      }
      if (e.code === 'KeyB' && this.gameState.bombCount > 0) {
        this.useBomb();
      }
      if (e.code === 'KeyP') {
        this.togglePause();
      }
    });

    window.addEventListener('keyup', (e) => {
      this.keys.delete(e.code);
    });
  }

  private shoot() {
    const now = Date.now();
    if (now - this.lastShot < 150) return;
    this.lastShot = now;

    const bullets = createPlayerBullet(
      this.player.x + this.player.width / 2 - 2,
      this.player.y,
      this.gameState.weaponLevel
    );
    this.bullets.push(...bullets);
    audioManager.playShoot();
  }

  private useBomb() {
    this.gameState.bombCount--;
    this.enemies.forEach((enemy) => {
      this.particles.push(...createExplosion(enemy.x + enemy.width / 2, enemy.y + enemy.height / 2));
      this.gameState.score += getEnemyScore(enemy.type);
    });
    this.bullets = this.bullets.filter((b) => b.isPlayerBullet);
    this.enemies = [];
    audioManager.playExplosion();
  }

  private togglePause() {
    this.gameState.isPaused = !this.gameState.isPaused;
    if (!this.gameState.isPaused) {
      this.gameLoop();
    }
  }

  private spawnEnemy() {
    const types: EnemyType[] = ['small', 'medium', 'large'];
    const weights = [0.6, 0.3, 0.1];
    
    let random = Math.random();
    let type: EnemyType = 'small';
    
    for (let i = 0; i < types.length; i++) {
      random -= weights[i];
      if (random <= 0) {
        type = types[i];
        break;
      }
    }
    
    this.enemies.push(createEnemy(type, this.canvas.width));
  }

  private spawnBoss() {
    if (this.boss || this.gameState.bossActive) return;
    this.boss = createBoss(this.canvas.width);
    this.gameState.bossActive = true;
    this.enemies = [];
    audioManager.playBoss();
  }

  private checkCollisions() {
    this.bullets = this.bullets.filter((bullet) => {
      if (bullet.y < -bullet.height || bullet.y > this.canvas.height) {
        return false;
      }

      if (bullet.isPlayerBullet) {
        for (let i = this.enemies.length - 1; i >= 0; i--) {
          const enemy = this.enemies[i];
          if (
            bullet.x < enemy.x + enemy.width &&
            bullet.x + bullet.width > enemy.x &&
            bullet.y < enemy.y + enemy.height &&
            bullet.y + bullet.height > enemy.y
          ) {
            enemy.health -= bullet.damage;
            this.particles.push(...createExplosion(bullet.x, bullet.y, 5));
            
            if (enemy.health <= 0) {
              this.particles.push(...createExplosion(enemy.x + enemy.width / 2, enemy.y + enemy.height / 2));
              this.gameState.score += getEnemyScore(enemy.type);
              
              if (Math.random() < 0.3) {
                this.powerUps.push(createPowerUp(enemy.x + enemy.width / 2, enemy.y + enemy.height / 2));
              }
              
              this.enemies.splice(i, 1);
              audioManager.playExplosion();
            } else {
              audioManager.playHit();
            }
            
            return false;
          }
        }

        if (this.boss && !this.boss.spawned) {
          if (
            bullet.x < this.boss.x + this.boss.width &&
            bullet.x + bullet.width > this.boss.x &&
            bullet.y < this.boss.y + this.boss.height &&
            bullet.y + bullet.height > this.boss.y
          ) {
            this.boss.health -= bullet.damage;
            this.particles.push(...createExplosion(bullet.x, bullet.y, 5));
            
            if (this.boss.health <= 0) {
              this.particles.push(...createExplosion(this.boss.x + this.boss.width / 2, this.boss.y + this.boss.height / 2, 50));
              this.gameState.score += 2000;
              this.gameState.bossActive = false;
              this.gameState.bossDefeated++;
              this.boss = null;
              this.bossSpawnScore += 5000;
              audioManager.playExplosion();
            }
            
            return false;
          }
        }

        if (this.boss && this.boss.spawned) {
          if (
            bullet.x < this.boss.x + this.boss.width &&
            bullet.x + bullet.width > this.boss.x &&
            bullet.y < this.boss.y + this.boss.height &&
            bullet.y + bullet.height > this.boss.y
          ) {
            this.boss.health -= bullet.damage;
            this.particles.push(...createExplosion(bullet.x, bullet.y, 5));
            
            if (this.boss.health <= 0) {
              this.particles.push(...createExplosion(this.boss.x + this.boss.width / 2, this.boss.y + this.boss.height / 2, 50));
              this.gameState.score += 2000;
              this.gameState.bossActive = false;
              this.gameState.bossDefeated++;
              this.boss = null;
              this.bossSpawnScore += 5000;
              audioManager.playExplosion();
            }
            
            return false;
          }
        }
      } else {
        if (
          !this.player.invincible &&
          bullet.x < this.player.x + this.player.width &&
          bullet.x + bullet.width > this.player.x &&
          bullet.y < this.player.y + this.player.height &&
          bullet.y + bullet.height > this.player.y
        ) {
          this.damagePlayer();
          return false;
        }
      }

      return true;
    });

    this.enemies.forEach((enemy) => {
      if (!this.player.invincible && this.checkRectCollision(enemy, this.player)) {
        this.damagePlayer();
      }
    });

    this.powerUps = this.powerUps.filter((powerUp) => {
      if (powerUp.y > this.canvas.height) {
        return false;
      }

      if (this.checkRectCollision(powerUp, this.player)) {
        this.applyPowerUp(powerUp);
        return false;
      }

      return true;
    });
  }

  private checkRectCollision(a: { x: number; y: number; width: number; height: number }, b: { x: number; y: number; width: number; height: number }) {
    return (
      a.x < b.x + b.width &&
      a.x + a.width > b.x &&
      a.y < b.y + b.height &&
      a.y + a.height > b.y
    );
  }

  private damagePlayer() {
    if (this.gameState.shield) {
      this.gameState.shield = false;
      this.particles.push(...createExplosion(this.player.x + this.player.width / 2, this.player.y + this.player.height / 2, 30));
      audioManager.playHit();
    } else {
      this.gameState.lives--;
      this.player.invincible = true;
      this.player.invincibleTimer = 120;
      this.particles.push(...createExplosion(this.player.x + this.player.width / 2, this.player.y + this.player.height / 2, 30));
      audioManager.playExplosion();

      if (this.gameState.lives <= 0) {
        this.gameOver();
      }
    }
  }

  private applyPowerUp(powerUp: PowerUp) {
    switch (powerUp.type) {
      case 'weapon':
        this.gameState.weaponLevel = Math.min(3, this.gameState.weaponLevel + 1);
        break;
      case 'shield':
        this.gameState.shield = true;
        break;
      case 'health':
        this.gameState.lives = Math.min(5, this.gameState.lives + 1);
        break;
      case 'bomb':
        this.gameState.bombCount++;
        break;
    }
    audioManager.playPowerUp();
  }

  private gameOver() {
    this.gameState.isGameOver = true;
    audioManager.playGameOver();
    cancelAnimationFrame(this.animationId);
    
    const highScore = localStorage.getItem('highScore');
    if (!highScore || this.gameState.score > parseInt(highScore)) {
      localStorage.setItem('highScore', this.gameState.score.toString());
    }
  }

  private update() {
    if (this.gameState.isPaused || this.gameState.isGameOver) return;

    updatePlayer(this.player, this.keys, this.canvas.width, this.canvas.height);

    this.stars.forEach((star) => {
      star.y += star.speed;
      if (star.y > this.canvas.height) {
        star.y = 0;
        star.x = Math.random() * this.canvas.width;
      }
    });

    this.bullets.forEach(updateBullet);

    this.enemies.forEach((enemy) => {
      updateEnemy(enemy, this.canvas.width);
      
      if (enemy.shootInterval > 0 && enemy.shootTimer >= enemy.shootInterval) {
        this.bullets.push(createEnemyBullet(enemy.x + enemy.width / 2 - 3, enemy.y + enemy.height));
        enemy.shootTimer = 0;
      }
    });

    if (this.enemies.length > 0 && this.enemies[0].y > this.canvas.height) {
      this.enemies.shift();
    }

    if (this.boss) {
      updateBoss(this.boss, this.canvas.width, this.canvas.height);
      
      if (shouldShoot(this.boss)) {
        const centerX = this.boss.x + this.boss.width / 2;
        const centerY = this.boss.y + this.boss.height;
        
        if (this.boss.phase === 1) {
          this.bullets.push(createEnemyBullet(centerX - 3, centerY));
        } else if (this.boss.phase === 2) {
          this.bullets.push(createEnemyBullet(centerX - 3, centerY));
          this.bullets.push(createEnemyBullet(centerX - 20, centerY + 10));
          this.bullets.push(createEnemyBullet(centerX + 14, centerY + 10));
        } else {
          for (let i = 0; i < 5; i++) {
            const angle = (Math.PI / 2) + (i - 2) * 0.3;
            const bullet = createEnemyBullet(centerX - 3, centerY);
            bullet.x += Math.cos(angle) * 50;
            bullet.y += Math.sin(angle) * 30;
            this.bullets.push(bullet);
          }
        }
        
        resetShootTimer(this.boss);
      }
    }

    this.powerUps.forEach(updatePowerUp);
    this.particles.forEach(updateParticle);
    this.particles = this.particles.filter((p) => p.life > 0);

    this.checkCollisions();

    this.enemySpawnTimer++;
    const spawnInterval = Math.max(30, 120 - Math.floor(this.gameState.score / 1000) * 10);
    
    if (!this.gameState.bossActive && this.enemySpawnTimer >= spawnInterval) {
      this.spawnEnemy();
      this.enemySpawnTimer = 0;
    }

    if (!this.gameState.bossActive && this.gameState.score >= this.bossSpawnScore) {
      this.spawnBoss();
    }
  }

  private render() {
    // 动态背景颜色 - 根据Boss状态变化
    let bgColor1 = '#0a0a1a';
    let bgColor2 = '#1a0a3a';
    
    if (this.gameState.bossActive && this.boss) {
      if (this.boss.phase === 1) {
        bgColor2 = '#0a2a1a';
      } else if (this.boss.phase === 2) {
        bgColor2 = '#2a1a0a';
      } else {
        bgColor2 = '#2a0a0a';
      }
    }
    
    const bgGradient = this.ctx.createLinearGradient(0, 0, 0, this.canvas.height);
    bgGradient.addColorStop(0, bgColor1);
    bgGradient.addColorStop(1, bgColor2);
    
    this.ctx.fillStyle = bgGradient;
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    
    // 更新背景偏移
    this.bgOffset += 0.2;
    
    // 绘制星云/星尘效果
    const time = Date.now() * 0.001;
    for (let i = 0; i < 3; i++) {
      const nebulaX = (this.canvas.width * (0.2 + i * 0.3)) + Math.sin(time + i) * 20;
      const nebulaY = (this.canvas.height * 0.5) + Math.cos(time * 0.7 + i * 2) * 30;
      
      const nebulaGradient = this.ctx.createRadialGradient(nebulaX, nebulaY, 0, nebulaX, nebulaY, 120);
      const nebulaColors = ['rgba(100,50,150,', 'rgba(50,100,150,', 'rgba(150,50,100,'];
      nebulaGradient.addColorStop(0, nebulaColors[i] + '0.08)');
      nebulaGradient.addColorStop(0.5, nebulaColors[i] + '0.03)');
      nebulaGradient.addColorStop(1, nebulaColors[i] + '0)');
      
      this.ctx.fillStyle = nebulaGradient;
      this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    }

    // 绘制星星 - 分层渲染
    this.stars.forEach((star, i) => {
      const twinkle = 0.6 + Math.sin(time * 3 + i * 0.5) * 0.4;
      const alpha = twinkle * (0.4 + star.type * 0.2);
      
      this.ctx.globalAlpha = alpha;
      this.ctx.fillStyle = star.color;
      
      // 星星发光效果
      if (star.type >= 1) {
        this.ctx.shadowColor = star.color;
        this.ctx.shadowBlur = star.type * 4;
      }
      
      this.ctx.beginPath();
      this.ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
      this.ctx.fill();
      this.ctx.shadowBlur = 0;
    });
    this.ctx.globalAlpha = 1;

    this.bullets.forEach((bullet) => drawBullet(this.ctx, bullet));
    this.enemies.forEach((enemy) => drawEnemy(this.ctx, enemy));
    
    if (this.boss) {
      drawBoss(this.ctx, this.boss);
    }
    
    this.powerUps.forEach((powerUp) => drawPowerUp(this.ctx, powerUp));
    this.particles.forEach((particle) => drawParticle(this.ctx, particle));

    if (this.gameState.shield) {
      this.ctx.strokeStyle = '#00BFFF';
      this.ctx.lineWidth = 3;
      this.ctx.shadowColor = '#00BFFF';
      this.ctx.shadowBlur = 20;
      this.ctx.beginPath();
      this.ctx.arc(this.player.x + this.player.width / 2, this.player.y + this.player.height / 2, 35, 0, Math.PI * 2);
      this.ctx.stroke();
      this.ctx.shadowBlur = 0;
    }

    drawPlayer(this.ctx, this.player);

    if (this.gameState.isPaused) {
      this.ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
      this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
      this.ctx.fillStyle = '#ffffff';
      this.ctx.font = 'bold 48px Arial';
      this.ctx.textAlign = 'center';
      this.ctx.fillText('PAUSED', this.canvas.width / 2, this.canvas.height / 2);
      this.ctx.font = '24px Arial';
      this.ctx.fillText('Press P to resume', this.canvas.width / 2, this.canvas.height / 2 + 50);
    }

    if (this.gameState.isGameOver) {
      this.ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
      this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
      this.ctx.fillStyle = '#ff4444';
      this.ctx.font = 'bold 48px Arial';
      this.ctx.textAlign = 'center';
      this.ctx.fillText('GAME OVER', this.canvas.width / 2, this.canvas.height / 2 - 60);
      this.ctx.fillStyle = '#ffffff';
      this.ctx.font = '28px Arial';
      this.ctx.fillText(`Score: ${this.gameState.score}`, this.canvas.width / 2, this.canvas.height / 2);
      this.ctx.fillText(`Bosses Defeated: ${this.gameState.bossDefeated}`, this.canvas.width / 2, this.canvas.height / 2 + 40);
      this.ctx.font = '24px Arial';
      this.ctx.fillText('Press Enter to restart', this.canvas.width / 2, this.canvas.height / 2 + 90);
    }
  }

  private gameLoop() {
    this.update();
    this.render();
    
    if (!this.gameState.isPaused && !this.gameState.isGameOver) {
      this.animationId = requestAnimationFrame(() => this.gameLoop());
    }
  }

  start() {
    this.gameState = this.createInitialState();
    this.player = createPlayer(this.canvas.width, this.canvas.height);
    this.bullets = [];
    this.enemies = [];
    this.boss = null;
    this.powerUps = [];
    this.particles = [];
    this.enemySpawnTimer = 0;
    this.bossSpawnScore = 5000;
    audioManager.playBgm();
    this.gameLoop();
  }

  getState(): GameState {
    return { ...this.gameState };
  }

  destroy() {
    cancelAnimationFrame(this.animationId);
    window.removeEventListener('keydown', () => {});
    window.removeEventListener('keyup', () => {});
  }
}
