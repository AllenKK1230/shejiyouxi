class AudioManager {
  private audioContext: AudioContext | null = null;
  private bgmNode: AudioBufferSourceNode | null = null;
  private isMuted = false;

  private initContext() {
    if (!this.audioContext) {
      this.audioContext = new AudioContext();
    }
    return this.audioContext;
  }

  playShoot() {
    if (this.isMuted) return;
    const ctx = this.initContext();
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    oscillator.type = 'square';
    oscillator.frequency.setValueAtTime(880, ctx.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(440, ctx.currentTime + 0.05);
    
    gainNode.gain.setValueAtTime(0.3, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.05);
    
    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + 0.05);
  }

  playHit() {
    if (this.isMuted) return;
    const ctx = this.initContext();
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    oscillator.type = 'sawtooth';
    oscillator.frequency.setValueAtTime(200, ctx.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + 0.1);
    
    gainNode.gain.setValueAtTime(0.2, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);
    
    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + 0.1);
  }

  playExplosion() {
    if (this.isMuted) return;
    const ctx = this.initContext();
    
    for (let i = 0; i < 3; i++) {
      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);
      
      oscillator.type = 'sawtooth';
      oscillator.frequency.setValueAtTime(400 - i * 100, ctx.currentTime + i * 0.02);
      oscillator.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + 0.15);
      
      gainNode.gain.setValueAtTime(0.2 - i * 0.05, ctx.currentTime + i * 0.02);
      gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.15);
      
      oscillator.start(ctx.currentTime + i * 0.02);
      oscillator.stop(ctx.currentTime + 0.15);
    }
  }

  playPowerUp() {
    if (this.isMuted) return;
    const ctx = this.initContext();
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(523, ctx.currentTime);
    oscillator.frequency.setValueAtTime(659, ctx.currentTime + 0.1);
    oscillator.frequency.setValueAtTime(784, ctx.currentTime + 0.2);
    
    gainNode.gain.setValueAtTime(0.2, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
    
    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + 0.3);
  }

  playBoss() {
    if (this.isMuted) return;
    const ctx = this.initContext();
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    oscillator.type = 'triangle';
    oscillator.frequency.setValueAtTime(100, ctx.currentTime);
    oscillator.frequency.setValueAtTime(80, ctx.currentTime + 0.5);
    oscillator.frequency.setValueAtTime(100, ctx.currentTime + 1);
    
    gainNode.gain.setValueAtTime(0.1, ctx.currentTime);
    gainNode.gain.linearRampToValueAtTime(0.2, ctx.currentTime + 0.2);
    gainNode.gain.linearRampToValueAtTime(0.1, ctx.currentTime + 1);
    
    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + 1);
  }

  playGameOver() {
    if (this.isMuted) return;
    const ctx = this.initContext();
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(330, ctx.currentTime);
    oscillator.frequency.setValueAtTime(294, ctx.currentTime + 0.3);
    oscillator.frequency.setValueAtTime(262, ctx.currentTime + 0.6);
    
    gainNode.gain.setValueAtTime(0.3, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 1);
    
    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + 1);
  }

  playBgm() {
    if (this.isMuted) return;
    const ctx = this.initContext();
    
    const playNote = (freq: number, time: number, duration: number, volume: number) => {
      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);
      
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(freq, time);
      
      gainNode.gain.setValueAtTime(0, time);
      gainNode.gain.linearRampToValueAtTime(volume, time + 0.05);
      gainNode.gain.linearRampToValueAtTime(0, time + duration);
      
      oscillator.start(time);
      oscillator.stop(time + duration);
    };

    const notes = [262, 294, 330, 349, 392, 440, 494, 523];
    let time = ctx.currentTime;
    
    const loop = () => {
      if (this.isMuted) return;
      
      playNote(notes[0], time, 0.5, 0.08);
      playNote(notes[2], time + 0.5, 0.5, 0.08);
      playNote(notes[4], time + 1, 0.5, 0.08);
      playNote(notes[6], time + 1.5, 0.5, 0.08);
      playNote(notes[4], time + 2, 0.5, 0.08);
      playNote(notes[2], time + 2.5, 0.5, 0.08);
      playNote(notes[0], time + 3, 0.5, 0.08);
      
      time += 3.5;
      setTimeout(loop, 3500);
    };
    
    loop();
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
    return this.isMuted;
  }

  getMuted() {
    return this.isMuted;
  }
}

export const audioManager = new AudioManager();
