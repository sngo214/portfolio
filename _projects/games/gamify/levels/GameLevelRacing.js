import GameControl from '@assets/js/GameEnginev1.1/essentials/GameControl.js';
import GameEnvBackground from '@assets/js/GameEnginev1.1/essentials/GameEnvBackground.js';
import PlayerDriver from '@assets/js/GameEnginev1.1/essentials/PlayerDriver.js';
import LapRace from '@assets/js/GameEnginev1.1/essentials/LapRace.js';
import SplineBarrier from '@assets/js/GameEnginev1.1/essentials/SplineBarrier.js';

class GameLevelRacing {
  static displayName = "Racing Game";

  constructor(gameEnv) {
    const path = gameEnv.path;
    this.classes = [
      {
        class: GameEnvBackground,
        data: {
          name: "Secret Track",
          src: path + "/images/projects/gamify/racing/Secret_Track.png"
        }
      },
      {
        class: PlayerDriver,
        data: {
          id: "car-1",
          name: "Blue Car",
          src: path + "/images/projects/gamify/racing/Directions_blue_car.png",
          SCALE_FACTOR: 10,
          STEP_FACTOR: 1100,
          heading: Math.PI / 2,
          rotateWithHeading: true,
          INIT_POSITION: { x: 0.48, y: 0.877 },
          pixels: { width: 1536, height: 1024 },
          orientation: { rows: 4, columns: 4 },
          up: { row: 3, start: 0, columns: 1 },
          hitbox: { widthPercentage: 0.55, heightPercentage: 0.55 },
          keypress: { up: 87, left: 65, down: 83, right: 68 },
          driverPhysics: { maxSpeed: 6, acceleration: 1 }
        }
      },
      {
        class: PlayerDriver,
        data: {
          id: "car-2",
          name: "Red Car",
          src: path + "/images/projects/gamify/racing/Directions_red_car.png",
          SCALE_FACTOR: 10,
          STEP_FACTOR: 1100,
          heading: Math.PI / 2,
          rotateWithHeading: true,
          INIT_POSITION: { x: 0.48, y: 0.927 },
          pixels: { width: 1536, height: 1024 },
          orientation: { rows: 4, columns: 4 },
          up: { row: 3, start: 0, columns: 1 },
          hitbox: { widthPercentage: 0.55, heightPercentage: 0.55 },
          keypress: { up: 38, left: 37, down: 40, right: 39 },
          driverPhysics: { maxSpeed: 6, acceleration: 1 }
        }
      },
      {
        class: SplineBarrier,
        data: {
          id: "barrier-4",
          coordinateSpace: "normalized",
          visible: false,
          splinePoints: [
            { x: 0.2528, y: 0.5099 },
            { x: 0.2439, y: 0.441 },
            { x: 0.2156, y: 0.3926 },
            { x: 0.1831, y: 0.3722 },
            { x: 0.1499, y: 0.3722 },
            { x: 0.1167, y: 0.3722 },
            { x: 0.0762, y: 0.3773 },
            { x: 0.0632, y: 0.3543 },
            { x: 0.064, y: 0.3007 },
            { x: 0.094, y: 0.2803 },
            { x: 0.1118, y: 0.2548 },
            { x: 0.1305, y: 0.2114 },
            { x: 0.1491, y: 0.1783 },
            { x: 0.1783, y: 0.1681 },
            { x: 0.2091, y: 0.1604 },
            { x: 0.2301, y: 0.1757 },
            { x: 0.2553, y: 0.1961 },
            { x: 0.2723, y: 0.2089 },
            { x: 0.3128, y: 0.2242 },
            { x: 0.342, y: 0.2216 },
            { x: 0.3744, y: 0.2114 },
            { x: 0.4036, y: 0.2038 },
            { x: 0.6143, y: 0.2089 },
            { x: 0.6596, y: 0.2319 },
            { x: 0.6929, y: 0.2089 },
            { x: 0.7229, y: 0.1885 },
            { x: 0.7553, y: 0.1681 },
            { x: 0.8136, y: 0.163 },
            { x: 0.8712, y: 0.1681 },
            { x: 0.9092, y: 0.1987 },
            { x: 0.9263, y: 0.2497 },
            { x: 0.8963, y: 0.2599 },
            { x: 0.8525, y: 0.2625 },
            { x: 0.7804, y: 0.2625 },
            { x: 0.748, y: 0.2905 },
            { x: 0.7269, y: 0.3492 },
            { x: 0.7293, y: 0.4334 },
            { x: 0.765, y: 0.4742 },
            { x: 0.8193, y: 0.4819 },
            { x: 0.8825, y: 0.4767 },
            { x: 0.9263, y: 0.4997 },
            { x: 0.9392, y: 0.5558 },
            { x: 0.9319, y: 0.6043 },
            { x: 0.9076, y: 0.6324 },
            { x: 0.8922, y: 0.6579 },
            { x: 0.8736, y: 0.6885 },
            { x: 0.8655, y: 0.7446 },
            { x: 0.8574, y: 0.8007 },
            { x: 0.8347, y: 0.8415 },
            { x: 0.799, y: 0.856 },
            { x: 0.7512, y: 0.8534 },
            { x: 0.2958, y: 0.8586 },
            { x: 0.248, y: 0.8458 },
            { x: 0.2188, y: 0.833 },
            { x: 0.1912, y: 0.833 },
            { x: 0.141, y: 0.8381 },
            { x: 0.0762, y: 0.8152 },
            { x: 0.06, y: 0.7565 },
            { x: 0.0632, y: 0.7106 },
            { x: 0.0746, y: 0.6647 },
            { x: 0.0818, y: 0.6443 },
            { x: 0.111, y: 0.6366 },
            { x: 0.141, y: 0.6264 },
            { x: 0.1783, y: 0.6341 },
            { x: 0.2164, y: 0.6086 },
            { x: 0.2342, y: 0.5779 },
            { x: 0.2488, y: 0.5422 },
            { x: 0.2553, y: 0.5116 }
          ]
        }
      },
      {
        class: SplineBarrier,
        data: {
          id: "barrier-5",
          coordinateSpace: "normalized",
          visible: false,
          splinePoints: [
            { x: 0.4198, y: 0.93 },
            { x: 0.2788, y: 0.9376 },
            { x: 0.2545, y: 0.9198 },
            { x: 0.2334, y: 0.9096 },
            { x: 0.2107, y: 0.907 },
            { x: 0.1086, y: 0.907 },
            { x: 0.0592, y: 0.9019 },
            { x: 0.034, y: 0.8534 },
            { x: 0.0089, y: 0.7846 },
            { x: 0.0065, y: 0.7004 },
            { x: 0.0154, y: 0.6417 },
            { x: 0.0373, y: 0.5856 },
            { x: 0.0624, y: 0.5626 },
            { x: 0.0956, y: 0.5652 },
            { x: 0.1264, y: 0.5575 },
            { x: 0.1645, y: 0.555 },
            { x: 0.1912, y: 0.5397 },
            { x: 0.1937, y: 0.4861 },
            { x: 0.1815, y: 0.4555 },
            { x: 0.1556, y: 0.4376 },
            { x: 0.1329, y: 0.4351 },
            { x: 0.1062, y: 0.4606 },
            { x: 0.0754, y: 0.4478 },
            { x: 0.0357, y: 0.4274 },
            { x: 0.0138, y: 0.3713 },
            { x: 0.0097, y: 0.3152 },
            { x: 0.0235, y: 0.2667 },
            { x: 0.0462, y: 0.231 },
            { x: 0.0705, y: 0.208 },
            { x: 0.0867, y: 0.1698 },
            { x: 0.1094, y: 0.1366 },
            { x: 0.1378, y: 0.1162 },
            { x: 0.1645, y: 0.0983 },
            { x: 0.2026, y: 0.0983 },
            { x: 0.2439, y: 0.106 },
            { x: 0.2796, y: 0.1392 },
            { x: 0.3079, y: 0.1545 },
            { x: 0.3387, y: 0.157 },
            { x: 0.3744, y: 0.1417 },
            { x: 0.423, y: 0.1417 },
            { x: 0.4514, y: 0.1468 }
          ]
        }
      },
      {
        class: SplineBarrier,
        data: {
          id: "barrier-6",
          coordinateSpace: "normalized",
          visible: false,
          splinePoints: [
            { x: 0.5324, y: 0.129 },
            { x: 0.6013, y: 0.1392 },
            { x: 0.6345, y: 0.1366 },
            { x: 0.6677, y: 0.1468 },
            { x: 0.6969, y: 0.129 },
            { x: 0.7245, y: 0.1086 },
            { x: 0.752, y: 0.0907 },
            { x: 0.8679, y: 0.0932 },
            { x: 0.8971, y: 0.106 },
            { x: 0.9311, y: 0.1392 },
            { x: 0.9506, y: 0.157 },
            { x: 0.9733, y: 0.1902 },
            { x: 0.9757, y: 0.231 },
            { x: 0.9741, y: 0.2973 },
            { x: 0.9603, y: 0.3254 },
            { x: 0.9344, y: 0.3254 },
            { x: 0.8047, y: 0.3279 },
            { x: 0.7836, y: 0.3381 },
            { x: 0.7771, y: 0.3688 },
            { x: 0.7893, y: 0.4019 },
            { x: 0.8112, y: 0.4121 },
            { x: 0.8898, y: 0.4045 },
            { x: 0.9141, y: 0.4121 },
            { x: 0.9408, y: 0.4351 },
            { x: 0.9692, y: 0.4606 },
            { x: 0.983, y: 0.5142 },
            { x: 0.9895, y: 0.5652 },
            { x: 0.9806, y: 0.6264 },
            { x: 0.9562, y: 0.6723 },
            { x: 0.9327, y: 0.708 },
            { x: 0.9198, y: 0.7463 },
            { x: 0.9133, y: 0.8101 },
            { x: 0.9092, y: 0.8534 },
            { x: 0.8914, y: 0.9019 },
            { x: 0.8582, y: 0.9249 },
            { x: 0.5746, y: 0.9325 }
          ]
        }
      },
      {
        class: LapRace,
        data: {
          totalLaps: 4,
          finishLine: { x: 0.568, top: 0.841, bottom: 0.939 },
          checkpoint: { x: 0.568, top: 0.1, bottom: 0.22 }
        }
      }
    ];
  }
}

export default GameLevelRacing;
