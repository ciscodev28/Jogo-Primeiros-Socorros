// Cena do Lar Girassol: Abrigo acolhedor, exploração, Dona Jacira e retorno ao Cais

import { estadoGlobal } from '../systems/estado.js';
import { SistemaMovimento } from '../systems/movimento.js';
import { CaixaDialogo } from '../systems/caixaDialogo.js';
import { gerarTexturasProcedurais } from '../systems/texturas.js';

export class CenaLarGirassol extends Phaser.Scene {
  constructor() {
    super('LarGirassol');
  }

  init(dados) {
    this.veioDe = dados.veioDe || null;
  }

  create() {
    gerarTexturasProcedurais(this);

    this.cameras.main.setBackgroundColor('#283618');

    this.construirCenario();
    this.criarPersonagens();
    this.configurarColisoes();

    // Sistema de movimento
    this.sistemaMovimento = new SistemaMovimento(this, this.jogador);

    // Caixa de diálogo
    this.caixaDialogo = new CaixaDialogo(this);
    this.caixaDialogo.associarMovimento(this.sistemaMovimento);

    this.criarHUD();
  }

  construirCenario() {
    // 1. Gramado externo
    const fundo = this.add.graphics();
    fundo.fillStyle(0x606c38, 1);
    fundo.fillRect(0, 0, 1280, 720);

    // 2. Piso do interior da casa (x: 200 a 1150, y: 140 a 580)
    for (let x = 200; x <= 1128; x += 32) {
      for (let y = 160; y <= 576; y += 32) {
        this.add.image(x + 16, y + 16, 'piso_lar');
      }
    }

    // 3. Parede amarela do Lar Girassol
    this.paredes = this.physics.add.staticGroup();
    for (let x = 200; x <= 1128; x += 32) {
      const p = this.paredes.create(x + 16, 144, 'parede_lar');
      p.refreshBody();
    }

    // 4. Paredes laterais e divisórias
    for (let y = 160; y <= 576; y += 32) {
      if (y < 320 || y > 400) {
        // Deixa passagem na esquerda para a porta
        const pEsq = this.paredes.create(200, y + 16, 'parede_lar');
        pEsq.refreshBody();
      }
      const pDir = this.paredes.create(1150, y + 16, 'parede_lar');
      pDir.refreshBody();
    }

    // Rodapé inferior
    for (let x = 200; x <= 1128; x += 32) {
      const pInf = this.paredes.create(x + 16, 600, 'parede_lar');
      pInf.refreshBody();
    }

    // 5. Girassóis gigantes no quintal
    this.add.image(100, 180, 'girassol').setScale(1.5);
    this.add.image(120, 520, 'girassol').setScale(1.5);
    this.add.image(1050, 240, 'girassol').setScale(1.4);

    // 6. Portal de retorno ao Cais
    this.portalCais = this.physics.add.staticImage(120, 360, 'portal').setScale(1.2);
    this.add.text(120, 310, '◀ Voltar ao Cais', {
      fontFamily: 'monospace',
      fontSize: '14px',
      color: '#ffbe0b',
      fontStyle: 'bold'
    }).setOrigin(0.5);

    // Placa decorativa
    this.add.text(640, 100, '🌻 LAR GIRASSOL — O ABRIGO ACOLHEDOR', {
      fontFamily: 'monospace',
      fontSize: '22px',
      color: '#dda15e',
      fontStyle: 'bold'
    }).setOrigin(0.5);
  }

  criarPersonagens() {
    this.jogador = this.physics.add.sprite(280, 360, 'castor_rosa');
    this.jogador.setCollideWorldBounds(true);
    this.jogador.setSize(30, 36);
    this.jogador.setOffset(9, 6);

    this.textoNomeJogador = this.add.text(280, 326, estadoGlobal.getNome(), {
      fontFamily: 'monospace',
      fontSize: '14px',
      color: '#ffccd5',
      fontStyle: 'bold',
      backgroundColor: 'rgba(0,0,0,0.6)',
      padding: { x: 4, y: 2 }
    }).setOrigin(0.5);

    // Dona Jacira perto da mesa da cozinha
    this.jacira = this.physics.add.staticSprite(680, 280, 'jacira').setScale(1.2);
    this.add.text(680, 240, 'Dona Jacira [Aproxime-se]', {
      fontFamily: 'monospace',
      fontSize: '12px',
      color: '#e0a96d',
      backgroundColor: 'rgba(0,0,0,0.5)',
      padding: { x: 4, y: 2 }
    }).setOrigin(0.5);
  }

  configurarColisoes() {
    this.physics.add.collider(this.jogador, this.paredes);
    this.physics.add.collider(this.jogador, this.jacira);

    // Transição de volta para o Cais
    this.physics.add.overlap(this.jogador, this.portalCais, () => {
      this.scene.start('Cais', { veioDe: 'LarGirassol' });
    });

    // Conversa com Dona Jacira
    this.physics.add.overlap(this.jogador, this.jacira, () => {
      if (!this.caixaDialogo.ativo) {
        const dadosDialogos = this.cache.json.get('dialogos') || {};
        const falasLar = dadosDialogos.lar_girassol || [
          {
            falante: 'Dona Jacira',
            texto: 'Sinta-se em casa no Lar Girassol, {NOME}! Todos nós cuidamos uns dos outros aqui.'
          }
        ];
        this.caixaDialogo.iniciarDialogo(falasLar);
      }
    });
  }

  criarHUD() {
    const hud = this.add.graphics();
    hud.fillStyle(0x000000, 0.7);
    hud.fillRoundedRect(20, 15, 620, 40, 8);

    this.add.text(35, 25, 'Lar Girassol | Movimento: Setas / WASD | Portal à esquerda volta ao Cais', {
      fontFamily: 'monospace',
      fontSize: '13px',
      color: '#ffffff'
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

export default CenaLarGirassol;
