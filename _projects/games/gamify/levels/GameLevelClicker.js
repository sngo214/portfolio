import GameControl from '@assets/js/GameEnginev1.1/essentials/GameControl.js';
import GameEnvBackground from '@assets/js/GameEnginev1.1/essentials/GameEnvBackground.js';
import ClickerGame from '@assets/js/GameEnginev1.1/essentials/ClickerGame.js';

class GameLevelClicker {
  static displayName = "Holiday Clicker";

  constructor(gameEnv) {
    const path = gameEnv.path;
    this.classes = [
      {
        class: GameEnvBackground,
        data: { name: "Background", src: path + "/hacks/cookie-clicker/assets/background.jpg" }
      },
      {
        class: ClickerGame,
        data: {
          target: { name: "Grandma", src: path + "/hacks/cookie-clicker/assets/grandma.png" },
          targetCount: 1,
          targetSpeed: 1,
          goalScore: 1000,
          winMessage: "You saved Christmas!",
          powerUps: [
            {
              name: "Faster Baking",
              src: path + "/hacks/cookie-clicker/assets/grandma.png",
              cost: 10,
              costGrowth: 1.3,
              effect: "auto-click",
              amount: 1
            },
            {
              name: "More Ornaments",
              src: path + "/hacks/cookie-clicker/assets/baseCookie.png",
              cost: 10,
              costGrowth: 2,
              effect: "per-click",
              amount: 1
            }
          ]
        }
      }
    ];
  }
}
export default GameLevelClicker;