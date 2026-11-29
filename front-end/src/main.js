// Castor Rosa: As Três Ilhas do Socorro
// Ponto de entrada do jogo (Phaser 3 - 1280x720 | Pixel Art)

import { CenaLogin } from './scenes/Login.js';
import { CenaPrologo } from './scenes/Prologo.js';
import { CenaCais } from './scenes/Cais.js';
import { CenaLarGirassol } from './scenes/LarGirassol.js';
import { CenaDesafio } from './scenes/Desafio.js';
import { CenaEstrelas } from './scenes/Estrelas.js';

const config = {
  type: Phaser.AUTO,
  width: 1280,
  height: 720,
  parent: 'game-container',
  pixelArt: true,
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH
  },
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { y: 0 },
      debug: false
    }
  },
  scene: [
    CenaLogin,
    CenaPrologo,
    CenaCais,
    CenaLarGirassol,
    CenaDesafio,
    CenaEstrelas
  ]
};

const game = new Phaser.Game(config);
export default game;