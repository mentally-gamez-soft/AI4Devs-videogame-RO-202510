import Phaser from 'phaser';
import { SceneKeys, GameConfig } from '../config';

/**
 * Game Over Scene - displays final score and restart option
 */
export default class GameOverScene extends Phaser.Scene {
  private score: number = 0;

  constructor() {
    super({ key: SceneKeys.GAMEOVER });
  }

  init(data: { score: number }): void {
    this.score = data.score || 0;
  }

  create(): void {
    // Game Over title
    const gameOverText = this.add.text(GameConfig.width / 2, 150, 'GAME OVER', {
      fontSize: '64px',
      color: '#ff0000',
      fontStyle: 'bold',
      fontFamily: 'Courier New',
    });
    gameOverText.setOrigin(0.5);

    // Flash effect
    this.tweens.add({
      targets: gameOverText,
      alpha: 0.5,
      duration: 500,
      yoyo: true,
      repeat: -1,
    });

    // Final score
    const scoreText = this.add.text(GameConfig.width / 2, 250, `FINAL SCORE: ${this.score}`, {
      fontSize: '32px',
      color: '#ffff00',
      fontFamily: 'Courier New',
    });
    scoreText.setOrigin(0.5);

    // Rank based on score
    let rank = 'CADET';
    if (this.score > 5000) rank = 'COMMANDER';
    else if (this.score > 3000) rank = 'CAPTAIN';
    else if (this.score > 1500) rank = 'LIEUTENANT';

    const rankText = this.add.text(GameConfig.width / 2, 310, `RANK: ${rank}`, {
      fontSize: '24px',
      color: '#00ffff',
      fontFamily: 'Courier New',
    });
    rankText.setOrigin(0.5);

    // Restart instructions
    const restartText = this.add.text(GameConfig.width / 2, 420, 'Press SPACE to Restart', {
      fontSize: '24px',
      color: '#00ff00',
      fontFamily: 'Courier New',
      fontStyle: 'bold',
    });
    restartText.setOrigin(0.5);

    this.tweens.add({
      targets: restartText,
      alpha: 0.3,
      duration: 700,
      yoyo: true,
      repeat: -1,
    });

    // Main menu option
    const menuText = this.add.text(GameConfig.width / 2, 480, 'Press ESC for Main Menu', {
      fontSize: '18px',
      color: '#ffffff',
      fontFamily: 'Courier New',
    });
    menuText.setOrigin(0.5);

    // Handle input (safely check for keyboard availability)
    if (this.input && this.input.keyboard) {
      const spaceKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
      const escKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.ESC);

      spaceKey.on('down', () => {
        this.scene.start(SceneKeys.GAME);
      });

      escKey.on('down', () => {
        this.scene.start(SceneKeys.START);
      });
    } else {
      console.warn('GameOverScene: Keyboard not available (touch-only device detected)');
      // On touch devices, the scene can still be navigated via other means if needed
    }
  }
}
