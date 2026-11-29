// Cena do Cais da Cidade: Exploração, colisões, transição para o Lar Girassol e evento da Pipa

import { estadoGlobal } from '../systems/estado.js';
import { SistemaMovimento } from '../systems/movimento.js';
import { CaixaDialogo } from '../systems/caixaDialogo.js';
import { gerarTexturasProcedurais } from '../systems/texturas.js';

export class CenaCais extends Phaser.Scene {
  constructor() {
    super('Cais');
  }

  init(dados) {
    this.veioDe = dados.veioDe || null;
  }

  create() {
    gerarTexturasProcedurais(this);

    this.desafioAcionado = false;
    this.cameras.main.setBackgroundColor('#1d3557');

    this.construirCenario();
    this.criarPersonagens();
    this.configurarColisoes();

    // Sistema de movimento
    this.sistemaMovimento = new SistemaMovimento(this, this.jogador);

    // Sistema de diálogo
    this.caixaDialogo = new CaixaDialogo(this);
    this.caixaDialogo.associarMovimento(this.sistemaMovimento);

    // Instruções no topo da tela
    this.criarHUD();
  }

  construirCenario() {
    // 1. Água do mar preenchendo o fundo
    for (let x = 0; x < 1280; x += 32) {
      for (let y = 0; y < 720; y += 32) {
        this.add.image(x + 16, y + 16, 'tile_agua');
      }
    }

    // 2. Tablado de madeira do Cais (área transitável: x de 120 a 1220, y de 120 a 600)
    for (let x = 128; x <= 1216; x += 32) {
      for (let y = 128; y <= 576; y += 32) {
        this.add.image(x + 16, y + 16, 'tile_cais');
      }
    }

    // 3. Tábua molhada escorregadia (onde Pipa corre e cai)
    this.tabuaMolhada = this.add.image(740, 360, 'tabua_molhada').setScale(1.2);
    this.add.text(740, 395, '⚠ Tábua Molhada', {
      fontFamily: 'monospace',
      fontSize: '12px',
      color: '#a8dadc',
      fontStyle: 'bold'
    }).setOrigin(0.5);

    // 4. Portal para o Lar Girassol (à direita)
    this.portalLar = this.physics.add.staticImage(1200, 360, 'portal').setScale(1.2);
    this.add.text(1200, 310, 'Lar Girassol ▶', {
      fontFamily: 'monospace',
      fontSize: '14px',
      color: '#ffbe0b',
      fontStyle: 'bold'
    }).setOrigin(0.5);

    // 5. Obstáculos (Barris e Limites do Cais)
    this.obstaculos = this.physics.add.staticGroup();

    // Borda superior e inferior do cais (proteção contra queda no mar)
    for (let x = 128; x <= 1216; x += 64) {
      const bCima = this.obstaculos.create(x + 16, 112, 'barril');
      const bBaixo = this.obstaculos.create(x + 16, 610, 'barril');
      bCima.refreshBody();
      bBaixo.refreshBody();
    }

    // Borda esquerda
    for (let y = 160; y <= 560; y += 64) {
      const bEsq = this.obstaculos.create(112, y + 16, 'barril');
      bEsq.refreshBody();
    }

    // Alguns barris decorativos no cais
    const b1 = this.obstaculos.create(400, 220, 'barril');
    const b2 = this.obstaculos.create(400, 252, 'barril');
    const b3 = this.obstaculos.create(960, 480, 'barril');
    b1.refreshBody();
    b2.refreshBody();
    b3.refreshBody();
  }

  criarPersonagens() {
    // Posição inicial do jogador
    let posX = 240;
    let posY = 360;

    if (this.veioDe === 'LarGirassol') {
      posX = 1120;
      posY = 360;
    }

    this.jogador = this.physics.add.sprite(posX, posY, 'castor_rosa');
    this.jogador.setCollideWorldBounds(true);
    this.jogador.setSize(30, 36);
    this.jogador.setOffset(9, 6);

    // Nome flutuante sobre o jogador
    this.textoNomeJogador = this.add.text(posX, posY - 32, estadoGlobal.getNome(), {
      fontFamily: 'monospace',
      fontSize: '14px',
      color: '#ffccd5',
      fontStyle: 'bold',
      backgroundColor: 'rgba(0,0,0,0.6)',
      padding: { x: 4, y: 2 }
    }).setOrigin(0.5);

    // Dona Jacira perto da entrada esquerda
    this.jacira = this.physics.add.staticSprite(260, 240, 'jacira');
    this.add.text(260, 205, 'Dona Jacira', {
      fontFamily: 'monospace',
      fontSize: '12px',
      color: '#e0a96d',
      backgroundColor: 'rgba(0,0,0,0.5)',
      padding: { x: 4, y: 2 }
    }).setOrigin(0.5);

    // Pipa no meio do cais, próxima da tábua molhada
    this.pipa = this.physics.add.sprite(780, 350, 'pipa');
    this.pipa.setImmovable(true);
    this.add.text(780, 315, 'Pipa', {
      fontFamily: 'monospace',
      fontSize: '12px',
      color: '#3a86ff',
      backgroundColor: 'rgba(0,0,0,0.5)',
      padding: { x: 4, y: 2 }
    }).setOrigin(0.5);

    // Efeito de pulinho de Pipa
    this.tweens.add({
      targets: this.pipa,
      y: 345,
      duration: 500,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });

    // Capitã Aurora observando na parte superior
    this.capita = this.physics.add.staticSprite(660, 200, 'capita');
    this.add.text(660, 165, 'Capitã Aurora', {
      fontFamily: 'monospace',
      fontSize: '12px',
      color: '#fca311',
      backgroundColor: 'rgba(0,0,0,0.5)',
      padding: { x: 4, y: 2 }
    }).setOrigin(0.5);
  }

  configurarColisoes() {
    this.physics.add.collider(this.jogador, this.obstaculos);
    this.physics.add.collider(this.jogador, this.jacira);

    // Transição para o Lar Girassol
    this.physics.add.overlap(this.jogador, this.portalLar, () => {
      this.scene.start('LarGirassol', { veioDe: 'Cais' });
    });

    // Gatilho do Desafio C0.1 ao se aproximar de Pipa
    this.physics.add.overlap(this.jogador, this.pipa, () => {
      this.acionarIncidentePipa();
    });
  }

  criarHUD() {
    const hud = this.add.graphics();
    hud.fillStyle(0x000000, 0.7);
    hud.fillRoundedRect(20, 15, 620, 40, 8);

    this.add.text(35, 25, 'Cais da Cidade | Movimento: Setas / WASD | Aproxime-se de Pipa', {
      fontFamily: 'monospace',
      fontSize: '14px',
      color: '#ffffff'
    });
  }

  acionarIncidentePipa() {
    if (this.desafioAcionado) return;

    if (estadoGlobal.desafioConcluido) {
      // Já realizou o desafio nesta sessão
      this.caixaDialogo.iniciarDialogo([
        {
          falante: 'Pipa',
          texto: 'Meu cotovelo já está limpinho e protegido pelo curativo, {NOME}! Muito obrigada!'
        },
        {
          falante: 'Capitã Aurora',
          texto: 'Excelente postura de socorrista mirim! Vá explorar o Lar Girassol ou continue praticando.'
        }
      ]);
      return;
    }

    this.desafioAcionado = true;
    this.sistemaMovimento.bloquear();

    // Animação de escorregão de Pipa
    this.tweens.add({
      targets: this.pipa,
      x: 740,
      y: 370,
      angle: 25,
      duration: 300,
      ease: 'Bounce.easeOut',
      onComplete: () => {
        const dadosDialogos = this.cache.json.get('dialogos') || {};
        const falasEncontro = dadosDialogos.encontro_pipa || [];

        this.caixaDialogo.iniciarDialogo(falasEncontro, () => {
          this.scene.start('Desafio');
        });
      }
    });
  }

  update() {
    if (this.sistemaMovimento) {
      this.sistemaMovimento.atualizar();
    }

    if (this.textoNomeJogador && this.jogador) {
      this.textoNomeJogador.setPosition(this.jogador.x, this.jogador.y - 34);
    }
  }
}

export default CenaCais;
