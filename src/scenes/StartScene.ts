import Phaser from 'phaser';
import { SceneKeys, GameConfig, EnemyConfig } from '../config';
import { AssetGenerator } from '../utils/AssetGenerator';

/**
 * Start Scene - displays title and instructions
 */
export default class StartScene extends Phaser.Scene {
  constructor() {
    super({ key: SceneKeys.START });
  }

  create(): void {
    // Generate all game assets
    AssetGenerator.generateAllAssets(this, EnemyConfig.colorsByRow);

    // Title
    const title = this.add.text(GameConfig.width / 2, 150, 'GALAGA', {
      fontSize: '72px',
      color: '#00ffff',
      fontStyle: 'bold',
      fontFamily: 'Courier New',
    });
    title.setOrigin(0.5);

    // Subtitle
    const subtitle = this.add.text(GameConfig.width / 2, 220, 'SPACE SHOOTER', {
      fontSize: '24px',
      color: '#ffffff',
      fontFamily: 'Courier New',
    });
    subtitle.setOrigin(0.5);

    // Instructions
    const instructions = [
      'INSTRUCTIONS',
      '',
      'Arrow Keys - Move Ship',
      'Space Bar - Fire',
      '',
      'Destroy all enemy ships!',
      'NPC ally joins after 2 rows destroyed',
      'Defeat the boss to win!',
      '',
      'Press ANY KEY to Start',
    ];

    let yPos = 280;
    instructions.forEach((line, index) => {
      const text = this.add.text(GameConfig.width / 2, yPos, line, {
        fontSize: index === 0 ? '20px' : '16px',
        color: index === 0 ? '#ffff00' : '#ffffff',
        fontFamily: 'Courier New',
        fontStyle: index === 0 ? 'bold' : 'normal',
      });
      text.setOrigin(0.5);
      yPos += index === 0 ? 30 : 22;
    });

    // Flashing "Press any key" text
    const pressKeyText = this.add.text(GameConfig.width / 2, 550, 'PRESS ANY KEY', {
      fontSize: '20px',
      color: '#00ff00',
      fontFamily: 'Courier New',
      fontStyle: 'bold',
    });
    pressKeyText.setOrigin(0.5);

    this.tweens.add({
      targets: pressKeyText,
      alpha: 0.2,
      duration: 800,
      yoyo: true,
      repeat: -1,
    });

    // Start game on any key press (safely check for keyboard availability)
    if (this.input && this.input.keyboard) {
      this.input.keyboard.on('keydown', () => {
        this.scene.start(SceneKeys.GAME);
      });
    } else {
      console.warn('StartScene: Keyboard not available (touch-only device detected)');
      // Alternative: Add a click/tap handler for touch devices
      this.input.once('pointerdown', () => {
        this.scene.start(SceneKeys.GAME);
      });
    }
  }
}
