import Phaser from 'phaser';

/**
 * Utility class for creating procedural pixel art sprites
 * Since we don't have actual sprite assets, we'll generate them programmatically
 */
export class AssetGenerator {
  
  /**
   * Creates a pixel art player ship sprite
   */
  static createPlayerShip(scene: Phaser.Scene): void {
    const graphics = scene.add.graphics();
    const width = 32;
    const height = 32;
    
    // Create render texture
    const rt = scene.add.renderTexture(0, 0, width, height);
    
    // Draw player ship (triangular spaceship)
    graphics.fillStyle(0x00aaff, 1);
    graphics.fillTriangle(width/2, 4, 4, height-4, width-4, height-4);
    
    // Cockpit
    graphics.fillStyle(0xffffff, 1);
    graphics.fillCircle(width/2, 14, 4);
    
    // Wings detail
    graphics.fillStyle(0x0066cc, 1);
    graphics.fillRect(8, height-8, 4, 4);
    graphics.fillRect(width-12, height-8, 4, 4);
    
    rt.draw(graphics, 0, 0);
    rt.saveTexture('player');
    
    graphics.destroy();
    rt.destroy();
  }

  /**
   * Creates enemy ship sprites for different rows
   */
  static createEnemyShips(scene: Phaser.Scene, colors: string[]): void {
    colors.forEach((color, index) => {
      const graphics = scene.add.graphics();
      const width = 32;
      const height = 32;
      
      const rt = scene.add.renderTexture(0, 0, width, height);
      
      // Different designs based on row
      const colorNum = Phaser.Display.Color.HexStringToColor(color).color;
      graphics.fillStyle(colorNum, 1);
      
      if (index < 2) {
        // Top rows: Simple bug-like shape
        graphics.fillEllipse(width/2, height/2, 24, 16);
        graphics.fillRect(6, height/2-2, 4, 8);
        graphics.fillRect(width-10, height/2-2, 4, 8);
      } else if (index < 4) {
        // Middle rows: More angular
        graphics.fillRect(8, 8, 16, 16);
        graphics.fillTriangle(8, 8, 4, 12, 8, 16);
        graphics.fillTriangle(24, 8, 28, 12, 24, 16);
      } else {
        // Bottom rows: Larger and more complex
        graphics.fillRect(6, 6, 20, 20);
        graphics.fillStyle(0xffffff, 1);
        graphics.fillRect(12, 12, 8, 8);
      }
      
      rt.draw(graphics, 0, 0);
      rt.saveTexture(`enemy-${index}`);
      
      graphics.destroy();
      rt.destroy();
    });
  }

  /**
   * Creates boss ship sprite
   */
  static createBossShip(scene: Phaser.Scene): void {
    const graphics = scene.add.graphics();
    const width = 64;
    const height = 64;
    
    const rt = scene.add.renderTexture(0, 0, width, height);
    
    // Large menacing boss ship
    graphics.fillStyle(0xff0000, 1);
    graphics.fillRect(8, 20, 48, 24);
    
    // Wings
    graphics.fillTriangle(0, 32, 8, 20, 8, 44);
    graphics.fillTriangle(64, 32, 56, 20, 56, 44);
    
    // Cockpit
    graphics.fillStyle(0x660000, 1);
    graphics.fillCircle(32, 32, 12);
    
    // Details
    graphics.fillStyle(0xffff00, 1);
    graphics.fillRect(16, 28, 4, 8);
    graphics.fillRect(44, 28, 4, 8);
    
    rt.draw(graphics, 0, 0);
    rt.saveTexture('boss');
    
    graphics.destroy();
    rt.destroy();
  }

  /**
   * Creates NPC ally ship sprite
   */
  static createNPCShip(scene: Phaser.Scene): void {
    const graphics = scene.add.graphics();
    const width = 32;
    const height = 32;
    
    const rt = scene.add.renderTexture(0, 0, width, height);
    
    // Similar to player but different color (green)
    graphics.fillStyle(0x00ff00, 1);
    graphics.fillTriangle(width/2, 4, 4, height-4, width-4, height-4);
    
    graphics.fillStyle(0xffffff, 1);
    graphics.fillCircle(width/2, 14, 4);
    
    graphics.fillStyle(0x00aa00, 1);
    graphics.fillRect(8, height-8, 4, 4);
    graphics.fillRect(width-12, height-8, 4, 4);
    
    rt.draw(graphics, 0, 0);
    rt.saveTexture('npc');
    
    graphics.destroy();
    rt.destroy();
  }

  /**
   * Creates projectile sprites
   */
  static createProjectiles(scene: Phaser.Scene): void {
    // Player projectile
    const graphics1 = scene.add.graphics();
    const rt1 = scene.add.renderTexture(0, 0, 8, 16);
    graphics1.fillStyle(0x00ffff, 1);
    graphics1.fillRect(2, 0, 4, 16);
    rt1.draw(graphics1, 0, 0);
    rt1.saveTexture('projectile-player');
    graphics1.destroy();
    rt1.destroy();

    // Enemy projectile
    const graphics2 = scene.add.graphics();
    const rt2 = scene.add.renderTexture(0, 0, 8, 16);
    graphics2.fillStyle(0xff00ff, 1);
    graphics2.fillRect(2, 0, 4, 16);
    rt2.draw(graphics2, 0, 0);
    rt2.saveTexture('projectile-enemy');
    graphics2.destroy();
    rt2.destroy();
  }

  /**
   * Creates explosion particle sprite
   */
  static createExplosion(scene: Phaser.Scene): void {
    const graphics = scene.add.graphics();
    const rt = scene.add.renderTexture(0, 0, 8, 8);
    graphics.fillStyle(0xffaa00, 1);
    graphics.fillCircle(4, 4, 4);
    rt.draw(graphics, 0, 0);
    rt.saveTexture('explosion-particle');
    graphics.destroy();
    rt.destroy();
  }

  /**
   * Creates a scrolling star field background
   */
  static createStarField(scene: Phaser.Scene): void {
    const graphics = scene.add.graphics();
    const width = 800;
    const height = 1200; // Taller for scrolling
    
    const rt = scene.add.renderTexture(0, 0, width, height);
    
    // Generate random stars
    for (let i = 0; i < 200; i++) {
      const x = Math.random() * width;
      const y = Math.random() * height;
      const brightness = Math.random();
      const size = Math.random() * 2 + 1;
      
      graphics.fillStyle(Phaser.Display.Color.GetColor(
        255 * brightness,
        255 * brightness,
        255 * brightness
      ), 1);
      graphics.fillCircle(x, y, size);
    }
    
    rt.draw(graphics, 0, 0);
    rt.saveTexture('starfield');
    
    graphics.destroy();
    rt.destroy();
  }

  /**
   * Generate all game assets
   */
  static generateAllAssets(scene: Phaser.Scene, enemyColors: string[]): void {
    this.createPlayerShip(scene);
    this.createEnemyShips(scene, enemyColors);
    this.createBossShip(scene);
    this.createNPCShip(scene);
    this.createProjectiles(scene);
    this.createExplosion(scene);
    this.createStarField(scene);
  }
}
