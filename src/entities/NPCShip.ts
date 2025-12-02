import Phaser from 'phaser';
import { NPCConfig } from '../config';
import { SoundManager } from '../utils/SoundManager';

/**
 * NPC ally ship - joins player after destroying 2 rows of enemies
 */
export class NPCShip extends Phaser.Physics.Arcade.Sprite {
  private lastFired: number = 0;
  private soundManager: SoundManager;
  private targetX: number;

  constructor(scene: Phaser.Scene, x: number, y: number, soundManager: SoundManager) {
    super(scene, x, y, 'npc');

    this.scene = scene;
    this.soundManager = soundManager;
    this.targetX = x;

    // Add to scene and enable physics
    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.setCollideWorldBounds(true);
    
    // Configure physics body with proper type casting
    if (this.body) {
      const body = this.body as Phaser.Physics.Arcade.Body;
      body.setSize(24, 24);
    } else {
      console.error('NPCShip: Physics body was not created');
    }

    // Entrance animation
    this.alpha = 0;
    this.y = 650;
    
    this.scene.tweens.add({
      targets: this,
      y: y,
      alpha: 1,
      duration: 1000,
      ease: 'Power2',
    });

    this.soundManager.playPowerUp();
  }

  /**
   * Follow the player with an offset
   */
  public followPlayer(playerX: number): void {
    this.targetX = playerX + NPCConfig.offsetX;
    
    // Smooth movement towards target
    const diff = this.targetX - this.x;
    this.setVelocityX(diff * 5);
  }

  /**
   * Fire a projectile
   */
  public fire(): Phaser.Physics.Arcade.Sprite | null {
    const currentTime = this.scene.time.now;
    
    if (currentTime - this.lastFired < NPCConfig.fireRate) {
      return null;
    }

    this.lastFired = currentTime;
    this.soundManager.playShoot(1.0);

    const projectile = this.scene.physics.add.sprite(this.x, this.y - 20, 'projectile-player');
    projectile.setVelocityY(-NPCConfig.projectileSpeed);
    
    return projectile;
  }

  /**
   * Auto-fire
   */
  public autoFire(): void {
    const projectile = this.fire();
    if (projectile) {
      this.scene.events.emit('npcFire', projectile);
    }
  }
}
