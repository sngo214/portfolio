import GameControl from '@assets/js/GameEnginev1.1/essentials/GameControl.js';
import GameEnvBackground from '@assets/js/GameEnginev1.1/essentials/GameEnvBackground.js';
import Player from '@assets/js/GameEnginev1.1/essentials/Player.js';
import Npc from '@assets/js/GameEnginev1.1/essentials/Npc.js';
import SplineBarrier from '@assets/js/GameEnginev1.1/essentials/SplineBarrier.js';


class GameLevelBuilder {
  static displayName = "Space RPG";

  constructor(gameEnv) {
    const path = gameEnv.path;
    const backgroundData = {
      name: "Alien Planet",
      src: path + "/images/projects/gamify/gamebuilder/bg/alien_planet.jpg"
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
      INIT_POSITION: { x: 0.55, y: 0.65 },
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
      INIT_POSITION: { x: 0.51, y: 0.27 },
      orientation: { rows: 4, columns: 4 },
      down: { row: 0, start: 0, columns: 3 },
      hitbox: { widthPercentage: 0.1, heightPercentage: 0.2 }
    };


    const barrierData1 = {
      id: "barrier-9",
      coordinateSpace: "normalized",
      splinePoints: [{"x":0.3079,"y":0.6902},{"x":0.3079,"y":0.8152},{"x":0.3493,"y":0.9325},{"x":0.4352,"y":0.9325},{"x":0.5211,"y":0.93},{"x":0.5981,"y":0.8534},{"x":0.6078,"y":0.731},{"x":0.607,"y":0.6392}]
    };
    const barrierData2 = {
      id: "barrier-10",
      coordinateSpace: "normalized",
      splinePoints: [{"x":0.3096,"y":0.4113},{"x":0.3185,"y":0.2939},{"x":0.3452,"y":0.1868},{"x":0.4019,"y":0.1485},{"x":0.4708,"y":0.1511},{"x":0.5357,"y":0.1638},{"x":0.5746,"y":0.2378},{"x":0.5956,"y":0.3679},{"x":0.6013,"y":0.4342}]
    };
    const barrierData3 = {
      id: "barrier-11",
      coordinateSpace: "normalized",
      splinePoints: [{"x":0.3079,"y":0.6893},{"x":0.3039,"y":0.9904},{"x":0.6094,"y":0.9929},{"x":0.6078,"y":0.6358}]
    };
    const barrierData4 = {
      id: "barrier-12",
      coordinateSpace: "normalized",
      splinePoints: [{"x":0.3096,"y":0.4062},{"x":0.3079,"y":0.0082},{"x":0.5972,"y":0.0082},{"x":0.6013,"y":0.4317}]
    };


    this.classes = [
      { class: GameEnvBackground, data: backgroundData },
      { class: Player, data: playerData },
      { class: Npc, data: npcData1 },
      { class: Npc, data: npcData2 },
      { class: Npc, data: npcData3 },
      { class: SplineBarrier, data: barrierData1 },
      { class: SplineBarrier, data: barrierData2 },
      { class: SplineBarrier, data: barrierData3 },
      { class: SplineBarrier, data: barrierData4 }
    ];
  }
}

export default GameLevelBuilder;