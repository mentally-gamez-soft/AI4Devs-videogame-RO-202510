// Type definitions for game entities and data structures

export interface Position {
  x: number;
  y: number;
}

export interface ShipData {
  health: number;
  maxHealth: number;
  speed: number;
  fireRate: number;
}

export interface EnemyData extends ShipData {
  row: number;
  col: number;
  points: number;
}

export interface GameState {
  score: number;
  lives: number;
  wave: number;
  enemiesDestroyed: number;
  rowsDestroyed: number;
  npcUnlocked: boolean;
  bossActive: boolean;
}

export interface ProjectilePool {
  player: Phaser.GameObjects.Group;
  enemy: Phaser.GameObjects.Group;
  npc: Phaser.GameObjects.Group;
}

export enum EntityType {
  PLAYER = 'player',
  ENEMY = 'enemy',
  BOSS = 'boss',
  NPC = 'npc',
  PROJECTILE_PLAYER = 'projectile-player',
  PROJECTILE_ENEMY = 'projectile-enemy',
}
