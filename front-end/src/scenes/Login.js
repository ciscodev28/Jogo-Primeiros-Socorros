// Tela Inicial de Login e Escolha de Nome do Castor

import { estadoGlobal } from '../systems/estado.js';
import { gerarTexturasProcedurais } from '../systems/texturas.js';

export class CenaLogin extends Phaser.Scene {
  constructor() {
    super('Login');
  }

  create() {
    gerarTexturasProcedurais(this);

    // Recupera progresso salvo caso o jogador já tenha jogado antes
    estadoGlobal.carregarProgresso();
    const jaTemSave = localStorage.getItem('player_name') !== null;

    this.nomeDigitado = jaTemSave ? estadoGlobal.getNome() : '';

    // Fundo temático (Céu + Mar + Cais)
    const gradiente = this.add.graphics();
    gradiente.fillGradientStyle(0x1d3557, 0x1d3557, 0x457b9d, 0x2a9d8f, 1);
    gradiente.fillRect(0, 0, 1280, 720);

    // Painel central de Login
    const painel = this.add.graphics();
    painel.fillStyle(0x1b263b, 0.95);
    painel.fillRoundedRect(340, 110, 600, 500, 20);
    painel.lineStyle(4, 0xe0a96d, 1);
    painel.strokeRoundedRect(340, 110, 600, 500, 20);

    // Título do Jogo
    this.add.text(640, 165, 'CASTOR ROSA', {
      fontFamily: 'monospace',
      fontSize: '36px',
      color: '#ffbe0b',
      fontStyle: 'bold'
    }).setOrigin(0.5);

    this.add.text(640, 205, 'As Três Ilhas do Socorro', {
      fontFamily: 'monospace',
      fontSize: '18px',
      color: '#e0e1dd'
    }).setOrigin(0.5);

    // Sprite do Castor
    const castor = this.add.image(640, 275, 'castor_rosa').setScale(1.8);
    this.tweens.add({
      targets: castor,
      y: 268,
      duration: 1000,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });

    // Instrução
    this.add.text(640, 345, 'Escolha o nome do nosso castor socorrista:', {
      fontFamily: 'monospace',
      fontSize: '17px',
      color: '#ffffff',
      fontStyle: 'bold'
    }).setOrigin(0.5);

    this.add.text(640, 372, '(2 a 12 letras • Deixe vazio para "Rosa")', {
      fontFamily: 'monospace',
      fontSize: '14px',
      color: '#a8dadc'
    }).setOrigin(0.5);

    // Caixa visual do Input
    const campoInput = this.add.graphics();
    campoInput.fillStyle(0x0d1b2a, 1);
    campoInput.fillRoundedRect(420, 395, 440, 52, 10);
    campoInput.lineStyle(2, 0x415a77, 1);
    campoInput.strokeRoundedRect(420, 395, 440, 52, 10);

    // Texto exibido dentro do Input
    this.displayTextoNome = this.add.text(640, 421, '', {
      fontFamily: 'monospace',
      fontSize: '24px',
      color: '#ffffff',
      fontStyle: 'bold'
    }).setOrigin(0.5);

    // Aviso amigável de validação
    this.textoAviso = this.add.text(640, 468, '', {
      fontFamily: 'monospace',
      fontSize: '14px',
      color: '#ff6b6b',
      fontStyle: 'bold'
    }).setOrigin(0.5);

    // Exibe estrelas salvas caso já exista progresso
    if (jaTemSave && estadoGlobal.estrelasC01 > 0) {
      this.add.text(640, 495, `Progresso salvo: ${estadoGlobal.estrelasC01} ⭐ no Capítulo 0-1`, {
        fontFamily: 'monospace',
        fontSize: '14px',
        color: '#ffd166'
      }).setOrigin(0.5);
    }

    // Botão Jogar / Continuar
    const btnBg = this.add.graphics();
    btnBg.fillStyle(0x2a9d8f, 1);
    btnBg.fillRoundedRect(500, 525, 280, 52, 12);
    btnBg.lineStyle(2, 0xe0a96d, 1);
    btnBg.strokeRoundedRect(500, 525, 280, 52, 12);

    this.add.text(640, 551, 'ENTRAR NO JOGO [Enter]', {
      fontFamily: 'monospace',
      fontSize: '17px',
      color: '#ffffff',
      fontStyle: 'bold'
    }).setOrigin(0.5);

    const zonaBotao = this.add.zone(640, 551, 280, 52)
      .setInteractive({ useHandCursor: true });

    zonaBotao.on('pointerdown', () => this.validarEEntrar());

    this.atualizarDisplayNome();

    // Captura de digitação pelo teclado
    this.tecladoListener = (event) => {
      if (event.key === 'Enter') {
        this.validarEEntrar();
      } else if (event.key === 'Backspace') {
        this.nomeDigitado = this.nomeDigitado.slice(0, -1);
        this.textoAviso.setText('');
        this.atualizarDisplayNome();
      } else if (event.key.length === 1) {
        // Permite digitar para o jogador ver o aviso amigável se passar de 12 ou usar símbolos
        if (this.nomeDigitado.length < 18) {
          this.nomeDigitado += event.key;
          this.textoAviso.setText('');
          this.atualizarDisplayNome();
        }
      }
    };

    window.addEventListener('keydown', this.tecladoListener);
  }

  atualizarDisplayNome() {
    if (this.nomeDigitado.length === 0) {
      this.displayTextoNome.setText('Rosa (padrão)');
      this.displayTextoNome.setColor('#8d99ae');
    } else {
      this.displayTextoNome.setText(this.nomeDigitado);
      this.displayTextoNome.setColor('#ffffff');
    }
  }

  validarEEntrar() {
    const textoLimpo = this.nomeDigitado.trim();

    // Regra 1: Vazio -> assume "Rosa"
    if (textoLimpo === '') {
      estadoGlobal.setNome('Rosa');
      this.avancarParaHistoria();
      return;
    }

    // Regra 2: Apenas letras (aceita acentos, bloqueia números e símbolos)
    const apenasLetras = /^[A-Za-zÀ-ÖØ-öø-ÿ]+$/;
    if (!apenasLetras.test(textoLimpo)) {
      this.textoAviso.setText('Ops! Use apenas letras para o nome do castor.');
      return;
    }

    // Regra 3: Entre 2 e 12 letras
    if (textoLimpo.length < 2 || textoLimpo.length > 12) {
      this.textoAviso.setText('Quase lá! O nome precisa ter entre 2 e 12 letras.');
      return;
    }

    // Nome válido
    estadoGlobal.setNome(textoLimpo);
    this.avancarParaHistoria();
  }

  avancarParaHistoria() {
    window.removeEventListener('keydown', this.tecladoListener);
    this.scene.start('Prologo');
  }

  shutdown() {
    if (this.tecladoListener) {
      window.removeEventListener('keydown', this.tecladoListener);
    }
  }
}

export default CenaLogin;