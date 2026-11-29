// Cena do Desafio C0.1: O Cotovelo de Pipa
// Implementa Fisher-Yates, correção por ID, 1 dica por ação após erro, sem Game Over

import { estadoGlobal } from '../systems/estado.js';
import { MotorDesafio } from '../systems/desafio.js';
import { CaixaDialogo } from '../systems/caixaDialogo.js';
import { gerarTexturasProcedurais } from '../systems/texturas.js';

export class CenaDesafio extends Phaser.Scene {
  constructor() {
    super('Desafio');
  }

  create() {
    gerarTexturasProcedurais(this);

    this.cameras.main.setBackgroundColor('#0b132b');

    this.botoesOpcoes = [];
    this.modalFeedback = null;
    this.modalDica = null;

    // Caixa de diálogo para o encerramento do desafio
    this.caixaDialogo = new CaixaDialogo(this);

    // Carrega os dados JSON do C0.1
    const dadosC01 = this.cache.json.get('c01') || {};
    this.dadosDesafio = dadosC01;

    this.construirInterface();
    this.iniciarMotor();
  }

  construirInterface() {
    // 1. Barra superior
    const barraTopo = this.add.graphics();
    barraTopo.fillStyle(0x1c2541, 1);
    barraTopo.fillRect(0, 0, 1280, 80);
    barraTopo.lineStyle(2, 0xe0a96d, 1);
    barraTopo.strokeLineShape(new Phaser.Geom.Line(0, 80, 1280, 80));

    this.add.text(640, 26, 'DESAFIO C0.1 — O COTOVELO DE PIPA', {
      fontFamily: 'monospace',
      fontSize: '22px',
      color: '#ffbe0b',
      fontStyle: 'bold'
    }).setOrigin(0.5);

    this.add.text(640, 54, 'Primeiros Socorros no Cais | Ensine com segurança e sem machucar', {
      fontFamily: 'monospace',
      fontSize: '14px',
      color: '#e0e1dd'
    }).setOrigin(0.5);

    // Indicador de erros em tempo real
    this.textoErros = this.add.text(1230, 40, 'Erros: 0', {
      fontFamily: 'monospace',
      fontSize: '16px',
      color: '#e63946',
      fontStyle: 'bold'
    }).setOrigin(1, 0.5);

    // 2. Painel dos personagens
    // Pipa machucada à esquerda
    this.add.image(140, 180, 'pipa').setScale(2.2);
    this.add.text(140, 240, 'Pipa\n(Cotovelo ralado)', {
      fontFamily: 'monospace',
      fontSize: '14px',
      color: '#ffccd5',
      align: 'center'
    }).setOrigin(0.5);

    // Capitã Aurora à direita
    this.add.image(1140, 180, 'capita').setScale(2.2);
    this.add.text(1140, 240, 'Capitã Aurora\n(Instrutora Bombeira)', {
      fontFamily: 'monospace',
      fontSize: '14px',
      color: '#fca311',
      align: 'center'
    }).setOrigin(0.5);

    // 3. Caixa do Enunciado Central
    const caixaEnunciado = this.add.graphics();
    caixaEnunciado.fillStyle(0x1c2541, 0.95);
    caixaEnunciado.fillRoundedRect(240, 110, 800, 140, 12);
    caixaEnunciado.lineStyle(2, 0x48cae4, 1);
    caixaEnunciado.strokeRoundedRect(240, 110, 800, 140, 12);

    this.textoNumeroAcao = this.add.text(640, 135, 'AÇÃO 1 DE 3', {
      fontFamily: 'monospace',
      fontSize: '15px',
      color: '#48cae4',
      fontStyle: 'bold'
    }).setOrigin(0.5);

    this.textoEnunciado = this.add.text(640, 185, '', {
      fontFamily: 'monospace',
      fontSize: '20px',
      color: '#ffffff',
      fontStyle: 'bold',
      align: 'center',
      wordWrap: { width: 750, useAdvancedWrap: true }
    }).setOrigin(0.5);

    // 4. Área das 3 Opções de Resposta (A, B, C)
    this.containerOpcoes = this.add.container(0, 0);

    // 5. Botão "Dica da Capitã" (canto inferior direito)
    this.criarBotaoDica();
  }

  criarBotaoDica() {
    this.containerBotaoDica = this.add.container(640, 650);

    this.graficoDica = this.add.graphics();
    this.containerBotaoDica.add(this.graficoDica);

    this.textoBotaoDica = this.add.text(0, 0, '💡 Dica da Capitã (Bloqueada)', {
      fontFamily: 'monospace',
      fontSize: '16px',
      color: '#6c757d',
      fontStyle: 'bold'
    }).setOrigin(0.5);
    this.containerBotaoDica.add(this.textoBotaoDica);

    this.zonaDica = this.add.zone(0, 0, 360, 48)
      .setInteractive({ useHandCursor: true });
    this.containerBotaoDica.add(this.zonaDica);

    this.zonaDica.on('pointerdown', () => {
      if (this.podeClicarDica) {
        this.exibirModalDica();
      }
    });

    this.atualizarEstadoBotaoDica(false);
  }

  atualizarEstadoBotaoDica(habilitado) {
    this.podeClicarDica = habilitado;
    this.graficoDica.clear();

    if (habilitado) {
      this.graficoDica.fillStyle(0xfca311, 1);
      this.graficoDica.fillRoundedRect(-180, -24, 360, 48, 10);
      this.graficoDica.lineStyle(2, 0xffffff, 1);
      this.graficoDica.strokeRoundedRect(-180, -24, 360, 48, 10);

      this.textoBotaoDica.setText('💡 DICA DA CAPITÃ AURORA [Disponível]');
      this.textoBotaoDica.setColor('#14213d');
    } else {
      this.graficoDica.fillStyle(0x343a40, 1);
      this.graficoDica.fillRoundedRect(-180, -24, 360, 48, 10);
      this.graficoDica.lineStyle(1, 0x495057, 1);
      this.graficoDica.strokeRoundedRect(-180, -24, 360, 48, 10);

      if (this.motor && this.motor.dicaUsada) {
        this.textoBotaoDica.setText('💡 Dica da Capitã (Já Utilizada nesta Ação)');
      } else {
        this.textoBotaoDica.setText('💡 Dica da Capitã (Liberada após um erro)');
      }
      this.textoBotaoDica.setColor('#6c757d');
    }
  }

  iniciarMotor() {
    this.motor = new MotorDesafio(this.dadosDesafio, {
      onAtualizarAcao: (info) => this.renderizarAcao(info),
      onFeedback: (dadosFeedback) => this.exibirModalFeedback(dadosFeedback),
      onConcluir: (resultado) => this.aoFinalizarDesafio(resultado)
    });

    this.motor.iniciar();
  }

  renderizarAcao(info) {
    this.textoNumeroAcao.setText(`AÇÃO ${info.numeroAcao} DE ${info.totalAcoes}`);
    this.textoEnunciado.setText(info.enunciado);
    this.textoErros.setText(`Erros: ${estadoGlobal.errosC01}`);

    this.atualizarEstadoBotaoDica(info.podeUsarDica);

    // Limpa botões antigos
    this.containerOpcoes.removeAll(true);
    this.botoesOpcoes = [];

    const posYInicial = 280;
    const espacamento = 105;
    const letras = ['A', 'B', 'C'];

    info.opcoes.forEach((opcao, index) => {
      const y = posYInicial + (index * espacamento);
      const botaoContainer = this.add.container(640, y);

      const fundoBotao = this.add.graphics();
      fundoBotao.fillStyle(0x14213d, 0.95);
      fundoBotao.fillRoundedRect(-450, -40, 900, 80, 12);
      fundoBotao.lineStyle(2, 0x48cae4, 0.8);
      fundoBotao.strokeRoundedRect(-450, -40, 900, 80, 12);

      // Ícone da letra (A, B ou C)
      const fundoLetra = this.add.graphics();
      fundoLetra.fillStyle(0x0077b6, 1);
      fundoLetra.fillCircle(-400, 0, 24);

      const textoLetra = this.add.text(-400, 0, letras[index], {
        fontFamily: 'monospace',
        fontSize: '22px',
        color: '#ffffff',
        fontStyle: 'bold'
      }).setOrigin(0.5);

      // Texto da opção
      const textoOpcao = this.add.text(-360, 0, estadoGlobal.substituirNome(opcao.texto), {
        fontFamily: 'monospace',
        fontSize: '17px',
        color: '#ffffff',
        wordWrap: { width: 780, useAdvancedWrap: true }
      }).setOrigin(0, 0.5);

      // Zona interativa
      const zona = this.add.zone(0, 0, 900, 80)
        .setInteractive({ useHandCursor: true });

      zona.on('pointerover', () => {
        fundoBotao.clear();
        fundoBotao.fillStyle(0x1d3557, 1);
        fundoBotao.fillRoundedRect(-450, -40, 900, 80, 12);
        fundoBotao.lineStyle(3, 0xffbe0b, 1);
        fundoBotao.strokeRoundedRect(-450, -40, 900, 80, 12);
      });

      zona.on('pointerout', () => {
        fundoBotao.clear();
        fundoBotao.fillStyle(0x14213d, 0.95);
        fundoBotao.fillRoundedRect(-450, -40, 900, 80, 12);
        fundoBotao.lineStyle(2, 0x48cae4, 0.8);
        fundoBotao.strokeRoundedRect(-450, -40, 900, 80, 12);
      });

      zona.on('pointerdown', () => {
        if (!this.modalFeedback && !this.modalDica) {
          // Processa estritamente por objeto/id
          this.motor.processarEscolha(opcao);
        }
      });

      botaoContainer.add([fundoBotao, fundoLetra, textoLetra, textoOpcao, zona]);
      this.containerOpcoes.add(botaoContainer);
      this.botoesOpcoes.push(botaoContainer);
    });
  }

  exibirModalDica() {
    const textoDica = this.motor.obterDicaCapita();
    if (!textoDica) return;

    this.atualizarEstadoBotaoDica(false);

    this.modalDica = this.add.container(640, 360).setDepth(3000);

    const overlay = this.add.graphics();
    overlay.fillStyle(0x000000, 0.75);
    overlay.fillRect(-640, -360, 1280, 720);
    this.modalDica.add(overlay);

    const card = this.add.graphics();
    card.fillStyle(0x1b263b, 1);
    card.fillRoundedRect(-350, -150, 700, 300, 16);
    card.lineStyle(3, 0xfca311, 1);
    card.strokeRoundedRect(-350, -150, 700, 300, 16);
    this.modalDica.add(card);

    const titulo = this.add.text(0, -100, '💡 DICA DA CAPITÃ AURORA', {
      fontFamily: 'monospace',
      fontSize: '20px',
      color: '#ffbe0b',
      fontStyle: 'bold'
    }).setOrigin(0.5);
    this.modalDica.add(titulo);

    const corpo = this.add.text(0, -15, textoDica, {
      fontFamily: 'monospace',
      fontSize: '18px',
      color: '#ffffff',
      align: 'center',
      wordWrap: { width: 620, useAdvancedWrap: true },
      lineSpacing: 6
    }).setOrigin(0.5);
    this.modalDica.add(corpo);

    // Botão Fechar
    const btnFechar = this.add.graphics();
    btnFechar.fillStyle(0x2a9d8f, 1);
    btnFechar.fillRoundedRect(-120, 75, 240, 46, 8);
    this.modalDica.add(btnFechar);

    const txtBtn = this.add.text(0, 98, 'ENTENDI [Fechar]', {
      fontFamily: 'monospace',
      fontSize: '16px',
      color: '#ffffff',
      fontStyle: 'bold'
    }).setOrigin(0.5);
    this.modalDica.add(txtBtn);

    const zonaFechar = this.add.zone(0, 98, 240, 46)
      .setInteractive({ useHandCursor: true });
    this.modalDica.add(zonaFechar);

    zonaFechar.on('pointerdown', () => {
      this.modalDica.destroy();
      this.modalDica = null;
    });
  }

  exibirModalFeedback(dados) {
    this.modalFeedback = this.add.container(640, 360).setDepth(3000);

    const overlay = this.add.graphics();
    overlay.fillStyle(0x000000, 0.78);
    overlay.fillRect(-640, -360, 1280, 720);
    this.modalFeedback.add(overlay);

    const card = this.add.graphics();
    const corBorda = dados.sucesso ? 0x2a9d8f : 0xe63946;
    card.fillStyle(0x14213d, 1);
    card.fillRoundedRect(-380, -160, 760, 320, 16);
    card.lineStyle(4, corBorda, 1);
    card.strokeRoundedRect(-380, -160, 760, 320, 16);
    this.modalFeedback.add(card);

    const tituloTexto = dados.sucesso ? '✔ AÇÃO CORRETA!' : '✖ ATENÇÃO — CONSEQUÊNCIA DO ERRO';
    const corTitulo = dados.sucesso ? '#2a9d8f' : '#e63946';

    const titulo = this.add.text(0, -110, tituloTexto, {
      fontFamily: 'monospace',
      fontSize: '22px',
      color: corTitulo,
      fontStyle: 'bold'
    }).setOrigin(0.5);
    this.modalFeedback.add(titulo);

    const mensagem = this.add.text(0, -20, estadoGlobal.substituirNome(dados.mensagem), {
      fontFamily: 'monospace',
      fontSize: '18px',
      color: '#ffffff',
      align: 'center',
      wordWrap: { width: 680, useAdvancedWrap: true },
      lineSpacing: 8
    }).setOrigin(0.5);
    this.modalFeedback.add(mensagem);

    // Botão de avanço / repetição
    const rotuloBotao = dados.sucesso ? 'PRÓXIMA AÇÃO ▶' : 'TENTAR NOVAMENTE (Sem Game Over)';
    const corBotao = dados.sucesso ? 0x2a9d8f : 0xe76f51;

    const btn = this.add.graphics();
    btn.fillStyle(corBotao, 1);
    btn.fillRoundedRect(-190, 80, 380, 50, 10);
    this.modalFeedback.add(btn);

    const txtBtn = this.add.text(0, 105, rotuloBotao, {
      fontFamily: 'monospace',
      fontSize: '16px',
      color: '#ffffff',
      fontStyle: 'bold'
    }).setOrigin(0.5);
    this.modalFeedback.add(txtBtn);

    const zonaContinuar = this.add.zone(0, 105, 380, 50)
      .setInteractive({ useHandCursor: true });
    this.modalFeedback.add(zonaContinuar);

    zonaContinuar.on('pointerdown', () => {
      this.modalFeedback.destroy();
      this.modalFeedback = null;
      if (dados.aoContinuar) dados.aoContinuar();
    });
  }

  aoFinalizarDesafio(resultado) {
    const dadosDialogos = this.cache.json.get('dialogos') || {};
    const falasPosDesafio = dadosDialogos.pos_desafio || [];

    // Toca diálogo de encerramento e reconhecimento da Capitã Aurora
    this.caixaDialogo.iniciarDialogo(falasPosDesafio, () => {
      this.scene.start('Estrelas');
    });
  }
}

export default CenaDesafio;
