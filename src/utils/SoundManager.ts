import Phaser from 'phaser';

/**
 * Simple sound manager using Web Audio API
 * Generates procedural sound effects
 */
export class SoundManager {
  private context: AudioContext;

  constructor(scene: Phaser.Scene) {
    // Scene parameter kept for future use
    scene;
    this.context = new AudioContext();
  }

  /**
   * Play a shoot sound effect
   */
  playShoot(pitch: number = 1): void {
    try {
      const oscillator = this.context.createOscillator();
      const gainNode = this.context.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(this.context.destination);

      oscillator.frequency.value = 200 * pitch;
      oscillator.type = 'square';

      gainNode.gain.setValueAtTime(0.3, this.context.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, this.context.currentTime + 0.1);

      oscillator.start(this.context.currentTime);
      oscillator.stop(this.context.currentTime + 0.1);
    } catch (error) {
      // Silently fail if audio context issues
      console.warn('Audio playback failed:', error);
    }
  }

  /**
   * Play an explosion sound effect
   */
  playExplosion(): void {
    try {
      const oscillator = this.context.createOscillator();
      const gainNode = this.context.createGain();
      const filter = this.context.createBiquadFilter();

      oscillator.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(this.context.destination);

      oscillator.frequency.value = 100;
      oscillator.type = 'sawtooth';
      filter.type = 'lowpass';
      filter.frequency.value = 500;

      gainNode.gain.setValueAtTime(0.5, this.context.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, this.context.currentTime + 0.3);

      oscillator.start(this.context.currentTime);
      oscillator.stop(this.context.currentTime + 0.3);
    } catch (error) {
      console.warn('Audio playback failed:', error);
    }
  }

  /**
   * Play a boss warning sound
   */
  playBossWarning(): void {
    try {
      const oscillator = this.context.createOscillator();
      const gainNode = this.context.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(this.context.destination);

      oscillator.frequency.setValueAtTime(300, this.context.currentTime);
      oscillator.frequency.linearRampToValueAtTime(600, this.context.currentTime + 0.5);
      oscillator.type = 'sine';

      gainNode.gain.setValueAtTime(0.4, this.context.currentTime);
      gainNode.gain.setValueAtTime(0, this.context.currentTime + 0.5);

      oscillator.start(this.context.currentTime);
      oscillator.stop(this.context.currentTime + 0.5);
    } catch (error) {
      console.warn('Audio playback failed:', error);
    }
  }

  /**
   * Play a power-up or NPC unlock sound
   */
  playPowerUp(): void {
    try {
      const oscillator = this.context.createOscillator();
      const gainNode = this.context.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(this.context.destination);

      oscillator.frequency.setValueAtTime(400, this.context.currentTime);
      oscillator.frequency.linearRampToValueAtTime(800, this.context.currentTime + 0.3);
      oscillator.type = 'sine';

      gainNode.gain.setValueAtTime(0.3, this.context.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, this.context.currentTime + 0.3);

      oscillator.start(this.context.currentTime);
      oscillator.stop(this.context.currentTime + 0.3);
    } catch (error) {
      console.warn('Audio playback failed:', error);
    }
  }

  /**
   * Resume audio context (needed for user interaction)
   */
  resume(): void {
    if (this.context.state === 'suspended') {
      this.context.resume();
    }
  }
}
