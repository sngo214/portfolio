import GameControl from '@assets/js/GameEnginev1.1/essentials/GameControl.js';
import GameEnvBackground from '@assets/js/GameEnginev1.1/essentials/GameEnvBackground.js';
import Barrier from '@assets/js/GameEnginev1.1/essentials/Barrier.js';
import PlayerPlatformer from '@assets/js/GameEnginev1.1/essentials/PlayerPlatformer.js';
import PlatformChallenge from '@assets/js/GameEnginev1.1/essentials/PlatformChallenge.js';

class GameLevelPlatform {
  static displayName = "Snowy Platformer";

  constructor(gameEnv) {
    const path = gameEnv.path;
    this.classes = [
      {
        class: GameEnvBackground,
        data: { name: "Planet", src: path + "/images/projects/gamify/platformer/backgrounds/winter.png" }
      },
      {
        class: Barrier,
        data: { id: "floor", x: 0, y: 0.92, width: 1, height: 0.08, color: "rgba(23, 102, 198, 0.9)", borderColor: "rgba(12, 51, 99, 1)", visible: true }
      },
      {
        class: Barrier,
        data: {
          id: "platform-1",
          x: 0.12,
          y: 0.8,
          width: 0.22,
          height: 0.13,
          color: "rgba(23, 102, 198, 0.9)",
          borderColor: "rgba(12, 51, 99, 1)",
          visible: true
        }
      },
      {
        class: Barrier,
        data: {
          id: "platform-2",
          x: 0.34,
          y: 0.57,
          width: 0.04,
          height: 0.36,
          color: "rgba(23, 102, 198, 0.9)",
          borderColor: "rgba(12, 51, 99, 1)",
          visible: true
        }
      },
      {
        class: Barrier,
        data: {
          id: "platform-3",
          x: 0.45,
          y: 0.57,
          width: 0.1,
          height: 0.03,
          color: "rgba(23, 102, 198, 0.9)",
          borderColor: "rgba(12, 51, 99, 1)",
          visible: true
        }
      },
      {
        class: Barrier,
        data: {
          id: "platform-4",
          x: 0.45,
          y: 0.79,
          width: 0.1,
          height: 0.02,
          color: "rgba(23, 102, 198, 0.9)",
          borderColor: "rgba(12, 51, 99, 1)",
          visible: true
        }
      },
      {
        class: Barrier,
        data: {
          id: "platform-5",
          x: 0.15,
          y: 0.49,
          width: 0.12,
          height: 0.02,
          color: "rgba(23, 102, 198, 0.9)",
          borderColor: "rgba(12, 51, 99, 1)",
          visible: true
        }
      },
      {
        class: Barrier,
        data: {
          id: "platform-6",
          x: 0,
          y: 0.4,
          width: 0.1,
          height: 0.04,
          color: "rgba(23, 102, 198, 0.9)",
          borderColor: "rgba(12, 51, 99, 1)",
          visible: true
        }
      },
      {
        class: Barrier,
        data: {
          id: "platform-7",
          x: 0.14,
          y: 0.21,
          width: 0.15,
          height: 0.03,
          color: "rgba(23, 102, 198, 0.9)",
          borderColor: "rgba(12, 51, 99, 1)",
          visible: true
        }
      },
      {
        class: Barrier,
        data: {
          id: "platform-8",
          x: 0.38,
          y: 0.2,
          width: 0.14,
          height: 0.04,
          color: "rgba(23, 102, 198, 0.9)",
          borderColor: "rgba(12, 51, 99, 1)",
          visible: true
        }
      },
      {
        class: Barrier,
        data: {
          id: "platform-9",
          x: 0.59,
          y: 0.21,
          width: 0.06,
          height: 0.03,
          color: "rgba(23, 102, 198, 0.9)",
          borderColor: "rgba(12, 51, 99, 1)",
          visible: true
        }
      },
      {
        class: Barrier,
        data: {
          id: "platform-10",
          x: 0.65,
          y: 0.21,
          width: 0.05,
          height: 0.79,
          color: "rgba(23, 102, 198, 0.9)",
          borderColor: "rgba(12, 51, 99, 1)",
          visible: true
        }
      },
      {
        class: Barrier,
        data: {
          id: "platform-11",
          x: 0.8,
          y: 0.41,
          width: 0.09,
          height: 0.04,
          color: "rgba(23, 102, 198, 0.9)",
          borderColor: "rgba(12, 51, 99, 1)",
          visible: true
        }
      },
      {
        class: Barrier,
        data: {
          id: "platform-12",
          x: 0.8,
          y: 0.41,
          width: 0.02,
          height: 0.25,
          color: "rgba(23, 102, 198, 0.9)",
          borderColor: "rgba(12, 51, 99, 1)",
          visible: true
        }
      },
      {
        class: Barrier,
        data: {
          id: "platform-13",
          x: 0.88,
          y: 0.41,
          width: 0.02,
          height: 0.26,
          color: "rgba(23, 102, 198, 0.9)",
          borderColor: "rgba(12, 51, 99, 1)",
          visible: true
        }
      },
      {
        class: Barrier,
        data: {
          id: "platform-14",
          x: 0.8,
          y: 0.66,
          width: 0.03,
          height: 0.05,
          color: "rgba(23, 102, 198, 0.9)",
          borderColor: "rgba(12, 51, 99, 1)",
          visible: true
        }
      },
      {
        class: Barrier,
        data: {
          id: "platform-15",
          x: 0.87,
          y: 0.67,
          width: 0.03,
          height: 0.05,
          color: "rgba(23, 102, 198, 0.9)",
          borderColor: "rgba(12, 51, 99, 1)",
          visible: true
        }
      },
      {
        class: Barrier,
        data: {
          id: "platform-16",
          x: 0.84,
          y: 0.88,
          width: 0.05,
          height: 0.12,
          color: "rgba(23, 102, 198, 0.9)",
          borderColor: "rgba(12, 51, 99, 1)",
          visible: true
        }
      },
      {
        class: Barrier,
        data: {
          id: "platform-17",
          x: 0.9,
          y: 0.56,
          width: 0.1,
          height: 0.04,
          color: "rgba(23, 102, 198, 0.9)",
          borderColor: "rgba(12, 51, 99, 1)",
          visible: true
        }
      },
      {
        class: Barrier,
        data: {
          id: "platform-18",
          x: 0.32,
          y: 0.2,
          width: 0.01,
          height: 0.04,
          color: "rgba(23, 102, 198, 0.9)",
          borderColor: "rgba(12, 51, 99, 1)",
          visible: true
        }
      },
      {
        class: Barrier,
        data: {
          id: "platform-19",
          x: 0.55,
          y: 0.21,
          width: 0.01,
          height: 0.03,
          color: "rgba(23, 102, 198, 0.9)",
          borderColor: "rgba(12, 51, 99, 1)",
          visible: true
        }
      },
      {
        class: Barrier,
        data: {
          id: "platform-20",
          x: 0.7,
          y: 0.72,
          width: 0.05,
          height: 0.04,
          color: "rgba(23, 102, 198, 0.9)",
          borderColor: "rgba(12, 51, 99, 1)",
          visible: true
        }
      },
      {
        class: Barrier,
        data: {
          id: "platform-21",
          x: 0.7,
          y: 0.49,
          width: 0.03,
          height: 0.05,
          color: "rgba(23, 102, 198, 0.9)",
          borderColor: "rgba(12, 51, 99, 1)",
          visible: true
        }
      },
      {
        class: PlayerPlatformer,
        data: {
          id: "player",
          name: "Player",
          src: path + "/images/projects/gamify/platformer/astro.png",
          SCALE_FACTOR: 8,
          STEP_FACTOR: 1200,
          ANIMATION_RATE: 20,
          INIT_POSITION: { x: 0.1, y: 0.95 },
          pixels: { width: 513, height: 770 },
          orientation: { rows: 4, columns: 4 },
          down: { row: 0, start: 0, columns: 3 },
          left: { row: 1, start: 0, columns: 3 },
          right: { row: 2, start: 0, columns: 3 },
          hitbox: { widthPercentage: 0.2, heightPercentage: 0.2 },
          keypress: { up: 87, left: 65, down: 83, right: 68 },
          gravityAcceleration: 0.5,
          jumpVelocity: 12
        }
      },
      {
        class: PlatformChallenge,
        data: {
          coins: [
            {
              src: path + "/images/projects/gamify/platformer/obstacles/dimonds.png",
              x: 0.23,
              y: 0.77,
              pixels: { width: 225, height: 225 },
              size: 0.06
            },
            {
              src: path + "/images/projects/gamify/platformer/obstacles/dimonds.png",
              x: 0.39,
              y: 0.53,
              pixels: { width: 225, height: 225 },
              size: 0.06
            },
            {
              src: path + "/images/projects/gamify/platformer/obstacles/dimonds.png",
              x: 0.5,
              y: 0.53,
              pixels: { width: 225, height: 225 },
              size: 0.06
            },
            {
              src: path + "/images/projects/gamify/platformer/obstacles/dimonds.png",
              x: 0.2,
              y: 0.45,
              pixels: { width: 225, height: 225 },
              size: 0.06
            },
            {
              src: path + "/images/projects/gamify/platformer/obstacles/dimonds.png",
              x: 0.05,
              y: 0.36,
              pixels: { width: 225, height: 225 },
              size: 0.06
            },
            {
              src: path + "/images/projects/gamify/platformer/obstacles/dimonds.png",
              x: 0.2,
              y: 0.17,
              pixels: { width: 225, height: 225 },
              size: 0.06
            },
            {
              src: path + "/images/projects/gamify/platformer/obstacles/dimonds.png",
              x: 0.45,
              y: 0.16,
              pixels: { width: 225, height: 225 },
              size: 0.06
            },
            {
              src: path + "/images/projects/gamify/platformer/obstacles/dimonds.png",
              x: 0.62,
              y: 0.17,
              pixels: { width: 225, height: 225 },
              size: 0.06
            },
            {
              src: path + "/images/projects/gamify/platformer/obstacles/dimonds.png",
              x: 0.84,
              y: 0.37,
              pixels: { width: 225, height: 225 },
              size: 0.06
            },
            {
              src: path + "/images/projects/gamify/platformer/obstacles/dimonds.png",
              x: 0.94,
              y: 0.52,
              pixels: { width: 225, height: 225 },
              size: 0.06
            },
            {
              src: path + "/images/projects/gamify/platformer/obstacles/dimonds.png",
              x: 0.78,
              y: 0.68,
              pixels: { width: 225, height: 225 },
              size: 0.06
            }
          ],
          enemies: [
            {
              src: path + "/images/projects/gamify/platformer/sprites/penguin.png",
              x: 0.25,
              y: 0.76,
              pixels: { width: 444, height: 640 },
              name: "Enemy",
              size: 0.12,
              patrol: 0.08
            },
            {
              src: path + "/images/projects/gamify/platformer/sprites/penguin.png",
              x: 0.48,
              y: 0.54,
              pixels: { width: 444, height: 640 },
              name: "Enemy",
              size: 0.12,
              patrol: 0.08
            },
            {
              src: path + "/images/projects/gamify/platformer/sprites/snowman.png",
              x: 0.05,
              y: 0.37,
              pixels: { width: 444, height: 640 },
              name: "Enemy",
              size: 0.12,
              patrol: 0.08
            },
            {
              src: path + "/images/projects/gamify/platformer/sprites/snowman.png",
              x: 0.22,
              y: 0.18,
              pixels: { width: 444, height: 640 },
              name: "Enemy",
              size: 0.12,
              patrol: 0.08
            },
            {
              src: path + "/images/projects/gamify/platformer/sprites/penguin .png",
              x: 0.46,
              y: 0.18,
              pixels: { width: 444, height: 640 },
              name: "Enemy",
              size: 0.12,
              patrol: 0.08
            },
            {
              src: path + "/images/projects/gamify/platformer/sprites/snowman.png",
              x: 0.83,
              y: 0.38,
              pixels: { width: 444, height: 640 },
              name: "Enemy",
              size: 0.12,
              patrol: 0.08
            },
            {
              src: path + "/images/projects/gamify/platformer/sprites/snowman.png",
              x: 0.94,
              y: 0.53,
              pixels: { width: 444, height: 640 },
              name: "Enemy",
              size: 0.12,
              patrol: 0.08
            }
          ]
        }
      }
    ];
  }
}

export default GameLevelPlatform;