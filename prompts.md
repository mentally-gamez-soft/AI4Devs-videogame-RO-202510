You are a video game software developer. You will use the following framework to create a spacing chooter game like Galaga from Namco:
 - Phaser
 - Vite
 - TypeScript


1. **Game Overview:**
   - The game consist of a player space ship at the bottom of the screen that can move left and right and shoot projectiles upwards to destroy alien ships located in the upper part of the screen.
   - The objective is to destroy as many alien ships as possible while avoiding enemy fire.
   - The enemies stay static in formation and shoot projectiles downwards at intervals.
   - The enemy formation should be of at least 6 rows and 5 columns of alien ships.   - The player ship can move left and right using the arrow keys and shoot projectiles using the space bar.
   - The number of hits to destroy alien ship depends of its row position (the lower the row, the more hits required).
   - Aliens ships from different rows have different designs and colors to distinguish them.
   - The projectiles from both the player and enemies should be able to collide with ships, destroying them upon impact.
   - The game ends when the player's ship is hit by an enemy projectile or the boss ship is destroyed.
   - Once all the ennemy ships are destroyed, a boss ship appears that requires multiple hits to be destroyed. The life bar of the boss ship should be displayed at the top of the screen.
   - The player earns points for each alien ship destroyed, with higher points awarded for the boss ship.
   - A score counter should be displayed on the screen.
   - A "Game Over" message should be displayed when the game ends, along with the final score.
   - A restart option should be available after the game ends.

2. **Technical Requirements:**
   - Use Phaser framework for game development.
   - Implement the game logic and rendering using TypeScript within a Vite project structure.
   - Ensure compatibility with major browsers (Chrome, Firefox, Safari).

3. **Game Components:**
   - A player spaceship that can move left and right and shoot projectiles with space bar key.
   - Alien ships arranged in a formation of at least 6 rows and 5 columns.
   - A boss ship that appears after all alien ships are destroyed.
   - Projectiles for both the player and enemy ships.
   - A score counter displaying the player's score.
   - A life bar for the boss ship.
   - A game over screen with the final score and restart option.
   - A background representing space with stars that should scroll.
   - explosions or visual effects when ships are destroyed.
   - Sound effects for shooting, explosions.
   - Flashing effect or visual cue when the player ship is hit or the boss ship takes damage.
   - A warning visual effect when the boss ship is about to appear.
   - A starting screen with game title and instructions before the game begins. The game starts when the player presses a key.
   - A non player character (NPC) space ship will join the player ship after fully having destroyed two rows of alien ships, providing additional firepower. This NPC ship will mimic the player's movements and shoot projectiles simultaneously.

4. **Functionality:**
   - Arrow keys control the player ship's left and right movement.
   - Space bar shoots projectiles from the player ship.
   - Enemy ships shoot projectiles downwards at regular intervals.
   - Collision detection between projectiles and ships, destroying them upon impact.
   - Score updates with each alien ship destroyed.
   - Display a "Game Over" message when the game ends, along with the final score and restart option.
   - Boss ship appears after all alien ships are destroyed, with a life bar displayed at the top of the screen.
   - The NPC ship joins the player after two rows of alien ships are destroyed, mimicking player movements and shooting.
   - The background scrolls to simulate movement through space.
   - Sound effects play for shooting and explosions.
   - Visual effects for explosions, hits, and boss warnings are implemented.
   - A starting screen with game title and instructions is displayed before the game begins.
   - The game restarts when the player selects the restart option after a game over.
   - The game should progressively increase in difficulty as the player destroys more alien ships, such as increasing the speed of enemy projectiles or the frequency of their shots.
   - The player ship and NPC ship should have a limited number of lives, displayed on the screen. The game ends when the player ship loses all its lives.
   

5. **Styling:**
   - Style the game area and elements with a space theme. Use contrasting colors for the player ship, alien ships, projectiles, and background.
   - Ensure the game is visually clear and plays well on a range of screen sizes.
   - Use pixel art style for ships and projectiles to give a retro arcade feel.
   - Take example inspiration from classic arcade games for design and color schemes and from the image assets provided in the repository rsc/namco-galaga.jpg.

6. **Optimization & Testing:**
   - Code should be well-organized and commented for readability.
   - Test the game for bugs across different browsers to ensure consistent gameplay.
   - Optimize performance to ensure smooth gameplay, even with multiple projectiles and ships on screen.
   - Ensure sound effects and visual effects do not hinder game performance.
   - Balance the game difficulty to provide a challenging yet enjoyable experience for players of varying skill levels.
   - Ensure that the NPC ship's behavior is well-integrated and does not disrupt the game's balance.
   - Ensure that the starting screen and game over screen are functional and visually appealing.
   - Ensure that the boss ship's mechanics, including its life bar and damage feedback, are clear and engaging for the player.
   - Ensure that the game's controls are responsive and intuitive for players.
   - Ensure that the game's scoring system is accurate and reflects the player's performance effectively.
   - Ensure that the game's visual and sound effects enhance the overall gaming experience without causing distractions.
   - Ensure that the game's layout and design are consistent across different screen sizes and resolutions.
   - Ensure that the game's codebase is maintainable and scalable for future updates or additions.
   - Ensure that the game's assets (images, sounds) are optimized for web use to minimize loading times.
   - 

Deliverable: A Vite project folder containing all necessary TypeScript, HTML, CSS, and asset files for the space shooter game. Include inline comments to explain key parts of the game's code and logic. Please prioritize functionality, readability of code, and adherence to the game specifications outlined above. This project serves as a comprehensive exercise in Phaser, TypeScript, and Vite integration, aiming to showcase proficiency in creating interactive web-based games. - Ensure that the game's build process is set up correctly to produce a production-ready version of the game.
