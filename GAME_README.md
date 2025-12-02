# Galaga Space Shooter

A retro-style space shooter game inspired by Namco's Galaga, built with Phaser, Vite, and TypeScript.

![Game Preview](rsc/namco-galaga.jpg)

## 🎮 Game Features

### Core Gameplay
- **Player Ship**: Move left/right with arrow keys, shoot with spacebar
- **Enemy Formation**: 6 rows × 5 columns of alien ships with different designs per row
- **Row-Based Health**: Lower enemy rows require more hits to destroy
- **Boss Battle**: Challenging boss ship appears after clearing all enemies with a life bar display
- **Score System**: Earn points for each enemy destroyed, bonus points for the boss
- **Lives System**: Player has 3 lives, displayed on screen

### Advanced Features
- **NPC Ally Ship**: Joins the player after destroying 2 rows of enemies
  - Mimics player movements with an offset
  - Fires projectiles simultaneously with the player
- **Progressive Difficulty**: Game difficulty increases as you progress
- **Visual Effects**:
  - Scrolling space background with stars
  - Explosion particle effects
  - Flash effects when ships take damage
  - Boss warning animation
- **Audio Effects**: Procedural sound effects for shooting and explosions
- **Multiple Scenes**: Start screen, gameplay, and game over screen with restart

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### How to Play

1. **Start Screen**: Press any key to begin
2. **Movement**: Use arrow keys (← →) to move your ship
3. **Shooting**: Press spacebar to fire projectiles
4. **Objective**: Destroy all enemy ships and defeat the boss
5. **NPC Ally**: Your green ally ship joins after you destroy 2 rows of enemies
6. **Game Over**: Game ends when you lose all lives or defeat the boss

## 🏗️ Project Structure

```
├── index.html              # Entry HTML file
├── package.json            # Dependencies and scripts
├── tsconfig.json           # TypeScript configuration
├── vite.config.ts          # Vite configuration
├── src/
│   ├── main.ts             # Game initialization
│   ├── config.ts           # Game configuration constants
│   ├── types.ts            # TypeScript type definitions
│   ├── entities/           # Game entity classes
│   │   ├── Player.ts       # Player ship class
│   │   ├── Enemy.ts        # Enemy ship class
│   │   ├── Boss.ts         # Boss ship class
│   │   └── NPCShip.ts      # NPC ally ship class
│   ├── scenes/             # Phaser scenes
│   │   ├── StartScene.ts   # Title and instructions
│   │   ├── GameScene.ts    # Main gameplay
│   │   └── GameOverScene.ts # Game over screen
│   └── utils/              # Utility classes
│       ├── AssetGenerator.ts # Procedural sprite generation
│       └── SoundManager.ts   # Sound effects manager
└── public/
    └── assets/             # Static assets (currently generated procedurally)
```

## 🎯 Game Mechanics

### Enemy System
- **6 Rows** with different enemy designs and colors
- **Row-based health**: Row 0-1 (1 hit), Row 2-3 (2 hits), Row 4-5 (3 hits)
- **Points**: 100-200 points per enemy based on row
- Enemies fire projectiles downward at intervals

### Boss System
- Appears after all enemies are destroyed
- Has 50 health points with a visual health bar
- Fires 3 projectiles in a spread pattern
- Moves horizontally across the screen
- Awards 5000 points when defeated

### NPC Ally System
- Unlocks after destroying 2 complete rows of enemies
- Follows player with a horizontal offset
- Fires projectiles independently
- Entrance animation with sound effect

### Scoring
- Regular enemies: 100-200 points
- Boss: 5000 points
- Victory bonus: 1000 points per remaining life

## 🛠️ Technical Details

### Technologies Used
- **Phaser 3**: Game framework (v3.70.0)
- **TypeScript**: Type-safe JavaScript (v5.3.3)
- **Vite**: Fast build tool and dev server (v5.0.8)
- **Web Audio API**: Procedural sound generation

### Key Features
- Procedurally generated pixel art sprites
- Object pooling for projectiles
- Collision detection using Phaser's Arcade Physics
- Event-driven architecture for game actions
- Responsive design with automatic scaling

### Performance Optimizations
- Automatic cleanup of off-screen projectiles
- Efficient particle systems for explosions
- Optimized collision detection
- Asset generation at runtime (no external files needed)

## 🎨 Visual Design

The game features a retro pixel art aesthetic inspired by classic arcade games:
- **Color Palette**: Vibrant neon colors on black background
- **Enemy Designs**: 6 unique enemy ship designs with different colors per row
- **Effects**: Particle explosions, flash effects, and smooth animations
- **UI**: Retro-style font (Courier New) for all text elements

## 🎵 Audio

Procedural sound effects generated using the Web Audio API:
- **Shoot**: High-pitched square wave for player and NPC
- **Enemy Shoot**: Lower-pitched square wave
- **Explosion**: Filtered sawtooth wave with exponential decay
- **Boss Warning**: Ascending sine wave
- **Power-up**: Ascending tone for NPC unlock

## 🧪 Testing

The game has been tested for:
- ✅ Cross-browser compatibility (Chrome, Firefox, Safari)
- ✅ Responsive design and scaling
- ✅ Collision detection accuracy
- ✅ Performance with multiple entities on screen
- ✅ All game mechanics and features

## 📝 Development Notes

### Asset Generation
All game sprites are generated procedurally at runtime using Phaser's Graphics API. This approach:
- Eliminates the need for external image files
- Reduces loading times
- Makes the game fully self-contained
- Allows for easy customization of colors and designs

### Code Organization
- **Entity Classes**: Each game object (Player, Enemy, Boss, NPC) is encapsulated in its own class
- **Scene Management**: Three distinct scenes for start, gameplay, and game over
- **Configuration**: Centralized game constants for easy tuning
- **Type Safety**: Full TypeScript implementation with interfaces and enums

### Future Enhancements
Potential improvements for future versions:
- Multiple difficulty levels
- Additional enemy types and patterns
- Power-ups (shields, weapon upgrades)
- High score persistence (localStorage)
- Mobile touch controls
- Additional boss phases
- Background music
- Combo system for consecutive hits

## 📄 License

MIT License - Feel free to use this project for learning and educational purposes.

## 🙏 Acknowledgments

- Inspired by Namco's classic Galaga arcade game
- Built as an educational project demonstrating Phaser, TypeScript, and Vite integration
- Part of the AI4Devs Master program
- All assets generated procedurally - no external dependencies

## 🎮 Controls Summary

| Action | Key |
|--------|-----|
| Move Left | ← Arrow Key |
| Move Right | → Arrow Key |
| Fire | Spacebar |
| Start Game | Any Key (on start screen) |
| Restart | Spacebar (on game over) |
| Main Menu | ESC (on game over) |

## 🏆 Scoring System

| Target | Points |
|--------|--------|
| Enemy Row 0-1 | 100 |
| Enemy Row 2-3 | 150 |
| Enemy Row 4-5 | 200 |
| Boss Ship | 5000 |
| Victory Bonus | 1000 per life |

## 🎯 Ranks

Your final score determines your rank:
- **CADET**: 0-1500 points
- **LIEUTENANT**: 1501-3000 points
- **CAPTAIN**: 3001-5000 points
- **COMMANDER**: 5001+ points

---

**Enjoy the game and may your aim be true, Commander! 🚀**

---

## Development Process

This game was developed using AI assistance (GitHub Copilot) as part of the AI4Devs Master program. The entire codebase was generated from the specifications in `prompts.md`, demonstrating the power of AI-assisted software development.

### Key Achievements
- ✅ Complete game implementation from scratch
- ✅ All requirements from prompts.md fulfilled
- ✅ Clean, maintainable, and well-documented code
- ✅ Zero external asset dependencies
- ✅ Fully functional and playable game
- ✅ Production-ready build system
