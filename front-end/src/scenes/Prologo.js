// Cena do Prólogo: Introdução narrativa e Escolha de Nome do Castor

import { estadoGlobal } from '../systems/estado.js';
import { CaixaDialogo } from '../systems/caixaDialogo.js';
import { gerarTexturasProcedurais } from '../systems/texturas.js';

export class CenaPrologo extends Phaser.Scene {
  constructor() {
    super('Prologo');
  }

  preload() {
    // Carrega os dados JSON de conteúdo (com verificação de caminho)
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

    // Obtém falas do prólogo
    const dadosDialogos = this.cache.json.get('dialogos') || {};
    this.falasPrologo = dadosDialogos.prologo || [];
    this.falasPosNome = dadosDialogos.pos_nome || [];

    // Inicia a primeira parte do diálogo até a escolha do nome
    this.caixaDialogo.iniciarDialogo(this.falasPrologo, () => {
      this.abrirModalEscolhaNome();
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

    this.add.text(640, 70, 'Prólogo: O Despertar no Cais da Cidade', {
      fontFamily: 'monospace',
      fontSize: '16px',
      color: '#ffbe0b'
    }).setOrigin(0.5);
  }

  abrirModalEscolhaNome() {
    this.nomeDigitado = '';

    this.modalNome = this.add.container(640, 320).setDepth(2000);

    // Fundo escuro do modal
    const overlay = this.add.graphics();
    overlay.fillStyle(0x000000, 0.7);
    overlay.fillRect(-640, -320, 1280, 720);
    this.modalNome.add(overlay);

    // Placa da caixa de entrada
    const caixa = this.add.graphics();
    caixa.fillStyle(0x1b263b, 1);
    caixa.fillRoundedRect(-320, -140, 640, 280, 16);
    caixa.lineStyle(4, 0xe0a96d, 1);
    caixa.strokeRoundedRect(-320, -140, 640, 280, 16);
    this.modalNome.add(caixa);

    const titulo = this.add.text(0, -90, 'COMO VOCÊ QUER CHAMAR O NOSSO HERÓI?', {
      fontFamily: 'monospace',
      fontSize: '20px',
      color: '#ffbe0b',
      fontStyle: 'bold'
    }).setOrigin(0.5);
    this.modalNome.add(titulo);

    const sub = this.add.text(0, -60, '(Digite de 2 a 15 letras. Deixe vazio para "Castor")', {
      fontFamily: 'monospace',
      fontSize: '14px',
      color: '#e0e1dd'
    }).setOrigin(0.5);
    this.modalNome.add(sub);

    // Campo de texto de input
    const campoInput = this.add.graphics();
    campoInput.fillStyle(0x0d1b2a, 1);
    campoInput.fillRoundedRect(-220, -25, 440, 50, 8);
    campoInput.lineStyle(2, 0x415a77, 1);
    campoInput.strokeRoundedRect(-220, -25, 440, 50, 8);
    this.modalNome.add(campoInput);

    this.displayTextoNome = this.add.text(0, 0, 'Castor', {
      fontFamily: 'monospace',
      fontSize: '24px',
      color: '#ffffff',
      fontStyle: 'bold'
    }).setOrigin(0.5);
    this.modalNome.add(this.displayTextoNome);

    // Botão Confirmar
    const botao = this.add.graphics();
    botao.fillStyle(0x2a9d8f, 1);
    botao.fillRoundedRect(-120, 50, 240, 48, 10);
    botao.lineStyle(2, 0xe0a96d, 1);
    botao.strokeRoundedRect(-120, 50, 240, 48, 10);
    this.modalNome.add(botao);

    const textoBotao = this.add.text(0, 74, 'CONFIRMAR [Enter]', {
      fontFamily: 'monospace',
      fontSize: '16px',
      color: '#ffffff',
      fontStyle: 'bold'
    }).setOrigin(0.5);
    this.modalNome.add(textoBotao);

    // Interatividade do botão
    const zonaBotao = this.add.zone(0, 74, 240, 48)
      .setInteractive({ useHandCursor: true });
    this.modalNome.add(zonaBotao);

    zonaBotao.on('pointerdown', () => this.confirmarNome());

    // Captura de teclado para o nome (suporta até 15 caracteres)
    this.tecladoListener = (event) => {
      if (event.key === 'Enter') {
        this.confirmarNome();
      } else if (event.key === 'Backspace') {
        this.nomeDigitado = this.nomeDigitado.slice(0, -1);
        this.atualizarDisplayNome();
      } else if (event.key.length === 1 && /[a-zA-Z0-9À-ÿ\s]/.test(event.key)) {
        if (this.nomeDigitado.length < 15) {
          this.nomeDigitado += event.key;
          this.atualizarDisplayNome();
        }
      }
    };

    window.addEventListener('keydown', this.tecladoListener);
  }

  atualizarDisplayNome() {
    if (this.nomeDigitado.length === 0) {
      this.displayTextoNome.setText('Castor (padrão)');
      this.displayTextoNome.setColor('#8d99ae');
    } else {
      this.displayTextoNome.setText(this.nomeDigitado);
      this.displayTextoNome.setColor('#ffffff');
    }
  }

  confirmarNome() {
    window.removeEventListener('keydown', this.tecladoListener);

    const nomeFinal = this.nomeDigitado.trim() === '' ? 'Castor' : this.nomeDigitado.trim();
    estadoGlobal.setNome(nomeFinal);

    this.modalNome.destroy();

    // Prossegue com o diálogo pós-nome de Dona Jacira
    this.caixaDialogo.iniciarDialogo(this.falasPosNome, () => {
      this.scene.start('Cais');
    });
  }

  shutdown() {
    if (this.tecladoListener) {
      window.removeEventListener('keydown', this.tecladoListener);
    }
  }
}

export default CenaPrologo;
