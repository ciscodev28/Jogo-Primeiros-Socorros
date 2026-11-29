// Cena do Prólogo: Introdução narrativa

import { estadoGlobal } from '../systems/estado.js';
import { CaixaDialogo } from '../systems/caixaDialogo.js';
import { gerarTexturasProcedurais } from '../systems/texturas.js';

export class CenaPrologo extends Phaser.Scene {
  constructor() {
    super('Prologo');
  }

  preload() {
    // Carrega os dados JSON de conteúdo
    this.load.json('dialogos', 'conteudo/dialogos.json');
    this.load.json('c01', 'conteudo/c01.json');
  }

  create() {
    gerarTexturasProcedurais(this);

    this.cameras.main.setBackgroundColor('#1c2541');

    // Fundo ilustrativo do amanhecer no Cais
    this.criarCenarioFundo();

    // Inicializa a caixa de diálogo
    this.caixaDialogo = new CaixaDialogo(this);

    // Obtém falas do prólogo e pós-nome em sequência
    const dadosDialogos = this.cache.json.get('dialogos') || {};
    const falasPrologo = dadosDialogos.prologo || [];
    const falasPosNome = dadosDialogos.pos_nome || [];
    const todasFalas = [...falasPrologo, ...falasPosNome];

    // Inicia o diálogo completo já utilizando o nome escolhido no Login
    this.caixaDialogo.iniciarDialogo(todasFalas, () => {
      this.scene.start('Cais');
    });
  }

  criarCenarioFundo() {
    // Céu matutino em gradiente
    const gradiente = this.add.graphics();
    gradiente.fillGradientStyle(0x3a86ff, 0x3a86ff, 0xffbe0b, 0xfb5607, 1);
    gradiente.fillRect(0, 0, 1280, 480);

    // Mar ao fundo
    const mar = this.add.graphics();
    mar.fillStyle(0x1d3557, 1);
    mar.fillRect(0, 420, 1280, 300);

    // Pranchas de madeira do cais
    for (let x = 0; x < 1280; x += 32) {
      for (let y = 460; y < 720; y += 32) {
        this.add.image(x + 16, y + 16, 'tile_cais');
      }
    }

    // Castor Rosa deitado acordando
    this.castorSprite = this.add.image(640, 450, 'castor_rosa').setScale(1.6);
    this.tweens.add({
      targets: this.castorSprite,
      y: 444,
      duration: 1200,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });

    // Dona Jacira ao lado observando com carinho
    this.jaciraSprite = this.add.image(540, 430, 'jacira').setScale(1.6);

    // Título decorativo discreto
    this.add.text(640, 40, 'CASTOR ROSA: AS TRÊS ILHAS DO SOCORRO', {
      fontFamily: 'monospace',
      fontSize: '24px',
      color: '#ffffff',
      fontStyle: 'bold'
    }).setOrigin(0.5);

    this.add.text(640, 70, `Socorrista: ${estadoGlobal.getNome()} • Prólogo`, {
      fontFamily: 'monospace',
      fontSize: '16px',
      color: '#ffbe0b'
    }).setOrigin(0.5);
  }
}

export default CenaPrologo;