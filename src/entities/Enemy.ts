import Phaser from 'phaser';
import { EnemyData } from '../types';
import { SoundManager } from '../utils/SoundManager';

/**
 * Enemy ship class - handles individual enemy behavior
 */
export class Enemy extends Phaser.Physics.Arcade.Sprite {
  private enemyData: EnemyData;
  private soundManager: SoundManager;
  private lastFired: number = 0;

  constructor(
    scene: Phaser.Scene,
    x: number,
    y: number,
    texture: string,
    data: EnemyData,
    soundManager: SoundManager
  ) {
    super(scene, x, y, texture);

    this.scene = scene;
    this.enemyData = { ...data };
    this.soundManager = soundManager;

    // Add to scene and enable physics
    scene.add.existing(this);
    scene.physics.add.existing(this);

    // Configure physics body with proper type casting
    if (this.body) {
      const body = this.body as Phaser.Physics.Arcade.Body;
      body.setSize(24, 24);
    } else {
      console.error('Enemy: Physics body was not created');
    }
  }

  /**
   * Fire a projectile downwards
   */
  public fire(fireRate: number): Phaser.Physics.Arcade.Sprite | null {
    const currentTime = this.scene.time.now;
    
    if (currentTime - this.lastFired < fireRate) {
      return null;
    }

    // Random chance to fire
    if (Math.random() > 0.02) {
      return null;
    }

    this.lastFired = currentTime;
    this.soundManager.playShoot(0.8);

    const projectile = this.scene.physics.add.sprite(this.x, this.y + 20, 'projectile-enemy');
    projectile.setVelocityY(this.enemyData.speed);
    
    return projectile;
  }

  /**
   * Take damage and return if destroyed
   */
  public hit(): boolean {
    this.enemyData.health--;

    // Flash effect
    this.setTint(0xffffff);
    this.scene.time.delayedCall(100, () => {
      this.clearTint();
    });

    if (this.enemyData.health <= 0) {
      this.soundManager.playExplosion();
      this.createExplosion();
      return true; // Enemy destroyed
    }

    return false;
  }

  /**
   * Create explosion effect
   */
  private createExplosion(): void {
    const particles = this.scene.add.particles(this.x, this.y, 'explosion-particle', {
      speed: { min: 50, max: 150 },
      angle: { min: 0, max: 360 },
      scale: { start: 1, end: 0 },
      lifespan: 500,
      quantity: 10,
      blendMode: 'ADD',
    });

    this.scene.time.delayedCall(500, () => {
      particles.destroy();
    });
  }

  /**
   * Get enemy data
   */
  public getData(): EnemyData {
    return this.enemyData;
  }

  /**
   * Get points value
   */
  public getPoints(): number {
    return this.enemyData.points;
  }
}
