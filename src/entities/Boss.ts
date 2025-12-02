import Phaser from 'phaser';
import { BossConfig } from '../config';
import { SoundManager } from '../utils/SoundManager';

/**
 * Boss ship class - appears after all enemies are destroyed
 */
export class Boss extends Phaser.Physics.Arcade.Sprite {
  private health: number;
  private maxHealth: number;
  private lastFired: number = 0;
  private soundManager: SoundManager;
  private healthBar!: Phaser.GameObjects.Graphics;
  private healthBarBg!: Phaser.GameObjects.Graphics;
  private healthLabel!: Phaser.GameObjects.Text;
  private direction: number = 1;

  constructor(scene: Phaser.Scene, x: number, y: number, soundManager: SoundManager) {
    super(scene, x, y, 'boss');

    this.scene = scene;
    this.soundManager = soundManager;
    this.health = BossConfig.health;
    this.maxHealth = BossConfig.health;

    // Add to scene and enable physics
    scene.add.existing(this);
    scene.physics.add.existing(this);

    // Configure physics body with proper type casting
    if (this.body) {
      const body = this.body as Phaser.Physics.Arcade.Body;
      body.setSize(56, 56);
    } else {
      console.error('Boss: Physics body was not created');
    }
    
    this.setVelocityX(BossConfig.speed);

    // Create health bar
    this.createHealthBar();
  }

  /**
   * Create health bar at top of screen
   */
  private createHealthBar(): void {
    const barWidth = 400;
    const barHeight = 20;
    const x = 200;
    const y = 20;

    // Background
    this.healthBarBg = this.scene.add.graphics();
    this.healthBarBg.fillStyle(0x333333, 1);
    this.healthBarBg.fillRect(x, y, barWidth, barHeight);
    this.healthBarBg.lineStyle(2, 0xffffff, 1);
    this.healthBarBg.strokeRect(x, y, barWidth, barHeight);
    this.healthBarBg.setScrollFactor(0);
    this.healthBarBg.setDepth(100);

    // Health bar
    this.healthBar = this.scene.add.graphics();
    this.healthBar.setScrollFactor(0);
    this.healthBar.setDepth(101);
    this.updateHealthBar();

    // Boss label
    this.healthLabel = this.scene.add.text(x + barWidth / 2, y - 15, 'BOSS', {
      fontSize: '16px',
      color: '#ff0000',
      fontStyle: 'bold',
    });
    this.healthLabel.setOrigin(0.5);
    this.healthLabel.setScrollFactor(0);
    this.healthLabel.setDepth(100);
  }

  /**
   * Update health bar display
   */
  private updateHealthBar(): void {
    const barWidth = 400;
    const barHeight = 20;
    const x = 200;
    const y = 20;

    this.healthBar.clear();
    
    const healthPercent = this.health / this.maxHealth;
    const currentWidth = barWidth * healthPercent;

    // Color changes based on health
    let color = 0x00ff00;
    if (healthPercent < 0.3) {
      color = 0xff0000;
    } else if (healthPercent < 0.6) {
      color = 0xffff00;
    }

    this.healthBar.fillStyle(color, 1);
    this.healthBar.fillRect(x, y, currentWidth, barHeight);
  }

  /**
   * Fire projectiles
   */
  public fire(): Phaser.Physics.Arcade.Sprite[] {
    const currentTime = this.scene.time.now;
    
    if (currentTime - this.lastFired < BossConfig.fireRate) {
      return [];
    }

    this.lastFired = currentTime;
    this.soundManager.playShoot(0.7);

    const projectiles: Phaser.Physics.Arcade.Sprite[] = [];

    // Boss fires 3 projectiles in a spread pattern
    for (let i = -1; i <= 1; i++) {
      const projectile = this.scene.physics.add.sprite(
        this.x + i * 20,
        this.y + 30,
        'projectile-enemy'
      );
      projectile.setVelocityY(BossConfig.projectileSpeed);
      projectile.setVelocityX(i * 50);
      projectiles.push(projectile);
    }

    return projectiles;
  }

  /**
   * Take damage
   */
  public hit(): boolean {
    this.health--;
    this.updateHealthBar();

    // Flash effect
    this.setTint(0xff0000);
    this.scene.time.delayedCall(100, () => {
      this.clearTint();
    });

    if (this.health <= 0) {
      this.soundManager.playExplosion();
      this.createExplosion();
      this.destroyHealthBar();
      return true; // Boss destroyed
    }

    return false;
  }

  /**
   * Create large explosion effect
   */
  private createExplosion(): void {
    const particles = this.scene.add.particles(this.x, this.y, 'explosion-particle', {
      speed: { min: 100, max: 300 },
      angle: { min: 0, max: 360 },
      scale: { start: 2, end: 0 },
      lifespan: 1000,
      quantity: 30,
      blendMode: 'ADD',
    });

    this.scene.time.delayedCall(1000, () => {
      particles.destroy();
    });
  }

  /**
   * Destroy health bar
   */
  private destroyHealthBar(): void {
    if (this.healthBar) {
      this.healthBar.destroy();
    }
    if (this.healthBarBg) {
      this.healthBarBg.destroy();
    }
    if (this.healthLabel) {
      this.healthLabel.destroy();
    }
  }

  /**
   * Update boss movement
   */
  public update(): void {
    // Bounce off screen edges
    if (this.x <= 50 && this.direction === -1) {
      this.direction = 1;
      this.setVelocityX(BossConfig.speed);
    } else if (this.x >= 750 && this.direction === 1) {
      this.direction = -1;
      this.setVelocityX(-BossConfig.speed);
    }

    // Auto-fire
    const projectiles = this.fire();
    if (projectiles.length > 0) {
      this.scene.events.emit('bossFire', projectiles);
    }
  }

  /**
   * Get points value
   */
  public getPoints(): number {
    return BossConfig.points;
  }
}
