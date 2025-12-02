import Phaser from 'phaser';
import { PlayerConfig } from '../config';
import { SoundManager } from '../utils/SoundManager';

/**
 * Player ship class - handles player movement, shooting, and lives
 */
export class Player extends Phaser.Physics.Arcade.Sprite {
  private cursors: Phaser.Types.Input.Keyboard.CursorKeys | null = null;
  private fireKey: Phaser.Input.Keyboard.Key | null = null;
  private lastFired: number = 0;
  public lives: number;
  private soundManager: SoundManager;
  private isInvulnerable: boolean = false;

  constructor(scene: Phaser.Scene, x: number, y: number, soundManager: SoundManager) {
    super(scene, x, y, 'player');
    
    this.scene = scene;
    this.soundManager = soundManager;
    this.lives = PlayerConfig.lives;

    // Add to scene and enable physics
    scene.add.existing(this);
    scene.physics.add.existing(this);

    // Configure physics body
    this.setCollideWorldBounds(true);
    
    // Configure physics body with proper type casting
    if (this.body) {
      const body = this.body as Phaser.Physics.Arcade.Body;
      body.setSize(24, 24);
    } else {
      console.error('Player: Physics body was not created');
    }

    // Setup input
    this.setupInput();
  }

  /**
   * Setup keyboard input (safely handles touch-only devices)
   */
  private setupInput(): void {
    // Check if keyboard is available (won't exist on touch-only devices)
    if (this.scene.input.keyboard) {
      this.cursors = this.scene.input.keyboard.createCursorKeys();
      this.fireKey = this.scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
    } else {
      console.warn('Player: Keyboard not available (touch-only device detected)');
      // cursors and fireKey remain null - touch controls would be added here
    }
  }

  /**
   * Fire a projectile
   */
  public fire(): Phaser.Physics.Arcade.Sprite | null {
    const currentTime = this.scene.time.now;
    
    if (currentTime - this.lastFired < PlayerConfig.fireRate) {
      return null;
    }

    this.lastFired = currentTime;
    this.soundManager.playShoot(1.2);

    // Create projectile at player position
    const projectile = this.scene.physics.add.sprite(this.x, this.y - 20, 'projectile-player');
    projectile.setVelocityY(-PlayerConfig.projectileSpeed);
    
    return projectile;
  }

  /**
   * Take damage and lose a life
   */
  public hit(): boolean {
    if (this.isInvulnerable) return false;

    this.lives--;
    this.soundManager.playExplosion();

    if (this.lives > 0) {
      // Make invulnerable temporarily and flash
      this.isInvulnerable = true;
      this.createFlashEffect();
      
      this.scene.time.delayedCall(2000, () => {
        this.isInvulnerable = false;
        this.setAlpha(1);
      });
      
      return false;
    }

    return true; // Player is dead
  }

  /**
   * Create flashing effect when hit
   */
  private createFlashEffect(): void {
    this.scene.tweens.add({
      targets: this,
      alpha: 0.3,
      duration: 100,
      yoyo: true,
      repeat: 10,
    });
  }

  /**
   * Update player each frame
   */
  public update(): void {
    // Only process keyboard input if available
    if (this.cursors && this.fireKey) {
      // Handle horizontal movement
      if (this.cursors.left.isDown) {
        this.setVelocityX(-PlayerConfig.speed);
      } else if (this.cursors.right.isDown) {
        this.setVelocityX(PlayerConfig.speed);
      } else {
        this.setVelocityX(0);
      }

      // Handle shooting
      if (Phaser.Input.Keyboard.JustDown(this.fireKey)) {
        const projectile = this.fire();
        if (projectile) {
          // Emit event for game scene to handle projectile
          this.scene.events.emit('playerFire', projectile);
        }
      }
    }
    // TODO: Add touch/pointer controls for mobile devices
  }

  /**
   * Get remaining lives
   */
  public getLives(): number {
    return this.lives;
  }

  /**
   * Check if invulnerable
   */
  public isPlayerInvulnerable(): boolean {
    return this.isInvulnerable;
  }
}
