import Phaser from 'phaser';
import {
  SceneKeys,
  GameConfig,
  EnemyConfig,
  PlayerConfig,
  NPCConfig,
} from '../config';
import { Player } from '../entities/Player';
import { Enemy } from '../entities/Enemy';
import { Boss } from '../entities/Boss';
import { NPCShip } from '../entities/NPCShip';
import { GameState, EnemyData } from '../types';
import { SoundManager } from '../utils/SoundManager';

/**
 * Main Game Scene - handles all gameplay logic
 */
export default class GameScene extends Phaser.Scene {
  // Game entities
  private player!: Player;
  private enemies!: Phaser.GameObjects.Group;
  private boss?: Boss;
  private npc?: NPCShip;

  // Projectile groups
  private playerProjectiles!: Phaser.GameObjects.Group;
  private enemyProjectiles!: Phaser.GameObjects.Group;

  // UI elements
  private scoreText!: Phaser.GameObjects.Text;
  private livesText!: Phaser.GameObjects.Text;
  private waveText!: Phaser.GameObjects.Text;

  // Background
  private starfield!: Phaser.GameObjects.TileSprite;

  // Game state
  private gameState: GameState;
  private soundManager!: SoundManager;
  
  // Timers
  private enemyFireTimer!: Phaser.Time.TimerEvent;
  private npcFireTimer?: Phaser.Time.TimerEvent;

  // Difficulty
  private currentEnemyFireRate: number = EnemyConfig.fireRate;
  private currentEnemySpeed: number = EnemyConfig.projectileSpeed;

  constructor() {
    super({ key: SceneKeys.GAME });
    // gameState will be initialized in create() to ensure clean state on restarts
    this.gameState = {} as GameState;
  }

  /**
   * Reset game state for fresh start or restart
   */
  private resetGameState(): void {
    this.gameState = {
      score: 0,
      lives: PlayerConfig.lives,
      wave: 1,
      enemiesDestroyed: 0,
      rowsDestroyed: 0,
      npcUnlocked: false,
      bossActive: false,
    };
  }

  create(): void {
    // Reset game state for fresh start/restart
    this.resetGameState();

    // Initialize sound manager
    this.soundManager = new SoundManager(this);
    this.soundManager.resume();

    // Create scrolling background
    this.createBackground();

    // Create player
    this.player = new Player(
      this,
      GameConfig.width / 2,
      GameConfig.height - 60,
      this.soundManager
    );

    // Create enemy formation
    this.createEnemyFormation();

    // Initialize projectile groups
    this.playerProjectiles = this.add.group();
    this.enemyProjectiles = this.add.group();

    // Setup collisions
    this.setupCollisions();

    // Create UI
    this.createUI();

    // Setup event listeners
    this.setupEventListeners();

    // Start enemy firing
    this.startEnemyFiring();
  }

  /**
   * Create scrolling star field background
   */
  private createBackground(): void {
    this.starfield = this.add.tileSprite(0, 0, GameConfig.width, GameConfig.height, 'starfield');
    this.starfield.setOrigin(0, 0);
  }

  /**
   * Create enemy formation in rows and columns
   */
  private createEnemyFormation(): void {
    this.enemies = this.add.group();

    const startX = (GameConfig.width - (EnemyConfig.cols - 1) * EnemyConfig.spacing.x) / 2;

    for (let row = 0; row < EnemyConfig.rows; row++) {
      for (let col = 0; col < EnemyConfig.cols; col++) {
        const x = startX + col * EnemyConfig.spacing.x;
        const y = EnemyConfig.startY + row * EnemyConfig.spacing.y;

        const enemyData: EnemyData = {
          health: EnemyConfig.healthByRow[row],
          maxHealth: EnemyConfig.healthByRow[row],
          speed: this.currentEnemySpeed,
          fireRate: this.currentEnemyFireRate,
          row: row,
          col: col,
          points: EnemyConfig.pointsByRow[row],
        };

        const enemy = new Enemy(
          this,
          x,
          y,
          `enemy-${row}`,
          enemyData,
          this.soundManager
        );

        this.enemies.add(enemy);
      }
    }
  }

  /**
   * Setup collision detection
   */
  private setupCollisions(): void {
    // Player projectiles hit enemies
    this.physics.add.overlap(
      this.playerProjectiles,
      this.enemies,
      this.onPlayerProjectileHitEnemy,
      undefined,
      this
    );

    // Enemy projectiles hit player
    this.physics.add.overlap(
      this.enemyProjectiles,
      this.player,
      this.onEnemyProjectileHitPlayer,
      undefined,
      this
    );
  }

  /**
   * When player projectile hits an enemy
   */
  private onPlayerProjectileHitEnemy(
    projectileObj: any,
    enemyObj: any
  ): void {
    const projectile = projectileObj as Phaser.Physics.Arcade.Sprite;
    const enemy = enemyObj as Enemy;

    projectile.destroy();

    if (enemy.hit()) {
      // Enemy destroyed
      const points = enemy.getPoints();
      this.updateScore(points);
      this.gameState.enemiesDestroyed++;

      // Check if row completed
      this.checkRowCompletion(enemy.getData().row);

      enemy.destroy();

      // Check if all enemies destroyed
      if (this.enemies.getLength() === 0 && !this.gameState.bossActive) {
        this.spawnBoss();
      }
    }
  }

  /**
   * When enemy projectile hits player
   */
  private onEnemyProjectileHitPlayer(
    _playerObj: any,
    projectileObj: any
  ): void {
    if (this.player.isPlayerInvulnerable()) return;

    const projectile = projectileObj as Phaser.Physics.Arcade.Sprite;
    projectile.destroy();

    const isDead = this.player.hit();
    this.gameState.lives = this.player.getLives();
    this.updateLivesDisplay();

    if (isDead) {
      this.gameOver();
    }
  }

  /**
   * Check if an entire row has been destroyed
   */
  private checkRowCompletion(row: number): void {
    const remainingInRow = (this.enemies.getChildren() as Enemy[]).filter(
      (enemy) => enemy.getData().row === row
    );

    if (remainingInRow.length === 0) {
      this.gameState.rowsDestroyed++;

      // Unlock NPC after 2 rows destroyed
      if (this.gameState.rowsDestroyed >= NPCConfig.unlockThreshold && !this.gameState.npcUnlocked) {
        this.spawnNPC();
      }
    }
  }

  /**
   * Spawn NPC ally ship
   */
  private spawnNPC(): void {
    this.gameState.npcUnlocked = true;

    this.npc = new NPCShip(
      this,
      GameConfig.width / 2 + NPCConfig.offsetX,
      GameConfig.height - 60,
      this.soundManager
    );

    // Setup NPC collisions
    this.physics.add.overlap(
      this.enemyProjectiles,
      this.npc,
      (_npcObj: any, projectileObj: any) => {
        // NPC can also be hit (optional - make invulnerable if desired)
        const projectile = projectileObj as Phaser.Physics.Arcade.Sprite;
        projectile.destroy();
      },
      undefined,
      this
    );

    // NPC auto-fire timer
    this.npcFireTimer = this.time.addEvent({
      delay: NPCConfig.fireRate,
      callback: () => {
        if (this.npc) {
          this.npc.autoFire();
        }
      },
      loop: true,
    });
  }

  /**
   * Spawn boss ship
   */
  private spawnBoss(): void {
    this.gameState.bossActive = true;

    // Boss warning
    this.showBossWarning();

    this.time.delayedCall(2000, () => {
      this.boss = new Boss(this, GameConfig.width / 2, 100, this.soundManager);

      // Setup boss collisions
      this.physics.add.overlap(
        this.playerProjectiles,
        this.boss,
        this.onPlayerProjectileHitBoss,
        undefined,
        this
      );
    });
  }

  /**
   * Show boss warning effect
   */
  private showBossWarning(): void {
    this.soundManager.playBossWarning();

    const warningText = this.add.text(GameConfig.width / 2, GameConfig.height / 2, 'WARNING', {
      fontSize: '72px',
      color: '#ff0000',
      fontStyle: 'bold',
      fontFamily: 'Courier New',
    });
    warningText.setOrigin(0.5);

    const warningText2 = this.add.text(
      GameConfig.width / 2,
      GameConfig.height / 2 + 80,
      'BOSS APPROACHING',
      {
        fontSize: '32px',
        color: '#ffff00',
        fontStyle: 'bold',
        fontFamily: 'Courier New',
      }
    );
    warningText2.setOrigin(0.5);

    this.tweens.add({
      targets: [warningText, warningText2],
      alpha: 0.2,
      duration: 300,
      yoyo: true,
      repeat: 3,
      onComplete: () => {
        warningText.destroy();
        warningText2.destroy();
      },
    });
  }

  /**
   * When player projectile hits boss
   */
  private onPlayerProjectileHitBoss(
    projectileObj: any,
    bossObj: any
  ): void {
    const projectile = projectileObj as Phaser.Physics.Arcade.Sprite;
    const boss = bossObj as Boss;

    projectile.destroy();

    if (boss.hit()) {
      // Boss destroyed - game won!
      const points = boss.getPoints();
      this.updateScore(points);
      boss.destroy();
      this.gameWon();
    }
  }

  /**
   * Start enemy firing timer
   */
  private startEnemyFiring(): void {
    this.enemyFireTimer = this.time.addEvent({
      delay: 100, // Check frequently
      callback: () => {
        // Random enemy fires
        const enemyArray = this.enemies.getChildren() as Enemy[];
        if (enemyArray.length > 0) {
          const randomEnemy = Phaser.Utils.Array.GetRandom(enemyArray);
          const projectile = randomEnemy.fire(this.currentEnemyFireRate);
          if (projectile) {
            this.enemyProjectiles.add(projectile);
          }
        }

        // Boss fires
        if (this.boss && this.boss.active) {
          // Boss auto-fires in its update method
        }
      },
      loop: true,
    });
  }

  /**
   * Setup event listeners for projectile creation
   */
  private setupEventListeners(): void {
    this.events.on('playerFire', (projectile: Phaser.Physics.Arcade.Sprite) => {
      this.playerProjectiles.add(projectile);
    });

    this.events.on('npcFire', (projectile: Phaser.Physics.Arcade.Sprite) => {
      this.playerProjectiles.add(projectile);
    });

    this.events.on('bossFire', (projectiles: Phaser.Physics.Arcade.Sprite[]) => {
      projectiles.forEach((p) => this.enemyProjectiles.add(p));
    });
  }

  /**
   * Create UI elements
   */
  private createUI(): void {
    // Score
    this.scoreText = this.add.text(10, 10, `SCORE: ${this.gameState.score}`, {
      fontSize: '20px',
      color: '#ffffff',
      fontFamily: 'Courier New',
    });
    this.scoreText.setScrollFactor(0);

    // Lives
    this.livesText = this.add.text(10, 40, `LIVES: ${this.gameState.lives}`, {
      fontSize: '20px',
      color: '#00ff00',
      fontFamily: 'Courier New',
    });
    this.livesText.setScrollFactor(0);

    // Wave
    this.waveText = this.add.text(GameConfig.width - 10, 10, `WAVE: ${this.gameState.wave}`, {
      fontSize: '20px',
      color: '#ffff00',
      fontFamily: 'Courier New',
    });
    this.waveText.setOrigin(1, 0);
    this.waveText.setScrollFactor(0);
  }

  /**
   * Update score
   */
  private updateScore(points: number): void {
    this.gameState.score += points;
    this.scoreText.setText(`SCORE: ${this.gameState.score}`);
  }

  /**
   * Update lives display
   */
  private updateLivesDisplay(): void {
    this.livesText.setText(`LIVES: ${this.gameState.lives}`);
  }

  /**
   * Game over
   */
  private gameOver(): void {
    this.cleanupTimers();
    this.scene.start(SceneKeys.GAMEOVER, { score: this.gameState.score });
  }

  /**
   * Game won
   */
  private gameWon(): void {
    // Add bonus points for remaining lives
    const bonus = this.gameState.lives * 1000;
    this.updateScore(bonus);

    const winText = this.add.text(GameConfig.width / 2, GameConfig.height / 2, 'VICTORY!', {
      fontSize: '72px',
      color: '#00ff00',
      fontStyle: 'bold',
      fontFamily: 'Courier New',
    });
    winText.setOrigin(0.5);

    this.time.delayedCall(3000, () => {
      this.cleanupTimers();
      this.scene.start(SceneKeys.GAMEOVER, { score: this.gameState.score });
    });
  }

  /**
   * Cleanup timers
   */
  private cleanupTimers(): void {
    if (this.enemyFireTimer) {
      this.enemyFireTimer.destroy();
    }
    if (this.npcFireTimer) {
      this.npcFireTimer.destroy();
    }
  }

  /**
   * Clean up projectiles that are off-screen
   * Uses reverse iteration to safely destroy sprites without skipping elements
   */
  private cleanupProjectiles(): void {
    // Player projectiles - iterate in reverse to avoid skipping on removal
    const playerChildren = this.playerProjectiles.getChildren();
    for (let i = playerChildren.length - 1; i >= 0; i--) {
      const sprite = playerChildren[i] as Phaser.Physics.Arcade.Sprite;
      if (sprite.y < -20) {
        sprite.destroy();
      }
    }

    // Enemy projectiles - iterate in reverse to avoid skipping on removal
    const enemyChildren = this.enemyProjectiles.getChildren();
    for (let i = enemyChildren.length - 1; i >= 0; i--) {
      const sprite = enemyChildren[i] as Phaser.Physics.Arcade.Sprite;
      if (sprite.y > GameConfig.height + 20) {
        sprite.destroy();
      }
    }
  }

  /**
   * Update loop
   */
  update(): void {
    // Scroll background
    this.starfield.tilePositionY -= 1;

    // Update player
    this.player.update();

    // Update NPC
    if (this.npc && this.npc.active) {
      this.npc.followPlayer(this.player.x);
    }

    // Update boss
    if (this.boss && this.boss.active) {
      this.boss.update();
    }

    // Cleanup off-screen projectiles
    this.cleanupProjectiles();
  }
}
