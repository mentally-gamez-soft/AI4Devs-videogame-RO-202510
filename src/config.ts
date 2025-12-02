// Game configuration constants
export const GameConfig = {
  width: 800,
  height: 600,
  backgroundColor: '#000000',
  pixelArt: true,
};

// Player configuration
export const PlayerConfig = {
  speed: 300,
  lives: 3,
  fireRate: 250, // milliseconds between shots
  projectileSpeed: 400,
};

// Enemy configuration
export const EnemyConfig = {
  rows: 6,
  cols: 5,
  spacing: { x: 80, y: 60 },
  startY: 80,
  fireRate: 2000, // base fire rate in milliseconds
  projectileSpeed: 200,
  // Health by row (row 0 = top, row 5 = bottom)
  healthByRow: [1, 1, 2, 2, 3, 3],
  // Points by row
  pointsByRow: [100, 100, 150, 150, 200, 200],
  // Colors by row (for sprite generation)
  colorsByRow: ['#ff0000', '#ff6600', '#ffff00', '#00ff00', '#0000ff', '#ff00ff'],
};

// Boss configuration
export const BossConfig = {
  health: 50,
  speed: 150,
  fireRate: 1000,
  projectileSpeed: 250,
  points: 5000,
};

// NPC configuration
export const NPCConfig = {
  offsetX: 50, // horizontal offset from player
  fireRate: 300,
  projectileSpeed: 400,
  unlockThreshold: 2, // rows destroyed to unlock NPC
};

// Difficulty scaling
export const DifficultyConfig = {
  enemyFireRateDecrease: 100, // decrease per wave
  projectileSpeedIncrease: 20, // increase per wave
  minEnemyFireRate: 500,
  maxProjectileSpeed: 400,
};

// Scene keys
export const SceneKeys = {
  START: 'StartScene',
  GAME: 'GameScene',
  GAMEOVER: 'GameOverScene',
};
