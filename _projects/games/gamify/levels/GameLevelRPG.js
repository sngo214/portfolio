import GameControl from '@assets/js/GameEnginev1.1/essentials/GameControl.js';
import GameEnvBackground from '@assets/js/GameEnginev1.1/essentials/GameEnvBackground.js';
import Player from '@assets/js/GameEnginev1.1/essentials/Player.js';
import Npc from '@assets/js/GameEnginev1.1/essentials/Npc.js';
import SplineBarrier from '@assets/js/GameEnginev1.1/essentials/SplineBarrier.js';


class GameLevelBuilder {
  static displayName = "Winter RPG";

  constructor(gameEnv) {
    const path = gameEnv.path;
    const backgroundData = {
      name: "Snowy Mountainsmakek",
      src: "https://images.wallpapersden.com/image/download/forest-snowy-winter-mountains_bGdoZWuUmZqaraWkpJRobWllrWdma2U.jpg"
    };
    const playerData = {
      id: "player",
      src: path + "/images/projects/gamify/gamebuilder/sprites/kirby.png",
      SCALE_FACTOR: 6,
      STEP_FACTOR: 1000,
      ANIMATION_FPS: 8,
      INIT_POSITION: { x: 0.5, y: 0.8 },
      orientation: { rows: 1, columns: 13 },
      down: { row: 0, start: 0, columns: 3 },
      downRight: { row: 0, start: 0, columns: 3 },
      downLeft: { row: 0, start: 0, columns: 3 },
      right: { row: 0, start: 0, columns: 3 },
      left: { row: 0, start: 0, columns: 3 },
      up: { row: 0, start: 0, columns: 3 },
      upRight: { row: 0, start: 0, columns: 3 },
      upLeft: { row: 0, start: 0, columns: 3 },
      hitbox: { widthPercentage: 0.45, heightPercentage: 0.2 }
    };

    const npcData1 = {
      id: "npc-2_big_spinning_ship",
      greeting: "Ahh! Help! I can't stop spinning!",
      src: path + "/images/projects/gamify/gamebuilder/sprites/pew.png",
      SCALE_FACTOR: 5,
      ANIMATION_FPS: 8,
      INIT_POSITION: { x: 0.35, y: 0.65 },
      orientation: { rows: 4, columns: 4 },
      down: { row: 0, start: 0, columns: 3 },
      hitbox: { widthPercentage: 0.1, heightPercentage: 0.2 }
    };
    const npcData2 = {
      id: "npc-3_chill_guy",
      greeting: "I'm a chill guy.",
      src: path + "/images/projects/gamify/gamebuilder/sprites/chillguy.png",
      SCALE_FACTOR: 5,
      ANIMATION_FPS: 8,
      INIT_POSITION: { x: 0.5, y: 0.65 },
      orientation: { rows: 4, columns: 3 },
      down: { row: 0, start: 0, columns: 3 },
      hitbox: { widthPercentage: 0.1, heightPercentage: 0.2 }
    };
    const npcData3 = {
      id: "npc-4_astroman",
      greeting: "I've been stuck here for 4 years.",
      src: path + "/images/projects/gamify/gamebuilder/sprites/astro.png",
      SCALE_FACTOR: 5,
      ANIMATION_FPS: 8,
      INIT_POSITION: { x: 0.75, y: 0.85 },
      orientation: { rows: 4, columns: 4 },
      down: { row: 0, start: 0, columns: 3 },
      hitbox: { widthPercentage: 0.1, heightPercentage: 0.2 }
    };


    const barrierData1 = {
      id: "barrier-13",
      coordinateSpace: "normalized",
      visible: false,
      splinePoints: [{"x":0.0024,"y":0.7871},{"x":0.0324,"y":0.7922},{"x":0.0673,"y":0.8024},{"x":0.1053,"y":0.8126},{"x":0.141,"y":0.7999},{"x":0.171,"y":0.8101},{"x":0.205,"y":0.8075},{"x":0.2318,"y":0.8024},{"x":0.2464,"y":0.805},{"x":0.2512,"y":0.7616},{"x":0.2577,"y":0.7233},{"x":0.2853,"y":0.7106},{"x":0.3128,"y":0.7055},{"x":0.3436,"y":0.7055},{"x":0.3679,"y":0.6902},{"x":0.4068,"y":0.6902},{"x":0.4408,"y":0.7004},{"x":0.4878,"y":0.7157},{"x":0.5162,"y":0.7182},{"x":0.5446,"y":0.7259},{"x":0.5737,"y":0.731},{"x":0.5997,"y":0.731},{"x":0.59,"y":0.6953},{"x":0.6062,"y":0.6851},{"x":0.6305,"y":0.6876},{"x":0.6596,"y":0.7004},{"x":0.6823,"y":0.7106},{"x":0.6807,"y":0.7361},{"x":0.7212,"y":0.7412},{"x":0.7618,"y":0.754},{"x":0.8201,"y":0.7565},{"x":0.8809,"y":0.7616},{"x":0.8809,"y":0.7616},{"x":0.9335,"y":0.7667},{"x":0.9854,"y":0.782},{"x":0.9968,"y":0.782}]
    };
    const barrierData2 = {
      id: "barrier-14",
      coordinateSpace: "normalized",
      visible: false,
      splinePoints: [{"x":0.0016,"y":0.4963},{"x":0.0308,"y":0.4963},{"x":0.0656,"y":0.5269},{"x":0.0891,"y":0.5244},{"x":0.107,"y":0.5193},{"x":0.1297,"y":0.5575},{"x":0.1507,"y":0.5575},{"x":0.1637,"y":0.5167},{"x":0.1734,"y":0.5601},{"x":0.1994,"y":0.5422},{"x":0.235,"y":0.532},{"x":0.2609,"y":0.532},{"x":0.282,"y":0.532},{"x":0.299,"y":0.532},{"x":0.3225,"y":0.5269},{"x":0.3436,"y":0.5397},{"x":0.3712,"y":0.5422},{"x":0.3914,"y":0.5524},{"x":0.419,"y":0.5601},{"x":0.4473,"y":0.583},{"x":0.4854,"y":0.5728},{"x":0.5065,"y":0.5626},{"x":0.5438,"y":0.5856},{"x":0.5737,"y":0.583},{"x":0.6029,"y":0.5907},{"x":0.6086,"y":0.6417},{"x":0.6143,"y":0.6902},{"x":0.6191,"y":0.7157}]
    };


    this.classes = [
      { class: GameEnvBackground, data: backgroundData },
      { class: Player, data: playerData },
      { class: Npc, data: npcData1 },
      { class: Npc, data: npcData2 },
      { class: Npc, data: npcData3 },
      { class: SplineBarrier, data: barrierData1 },
      { class: SplineBarrier, data: barrierData2 }
    ];
  }
}

export default GameLevelBuilder;
