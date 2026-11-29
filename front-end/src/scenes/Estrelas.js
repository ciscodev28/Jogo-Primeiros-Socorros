// Cena de Estrelas: Tela de Conclusão e Avaliação do Desafio C0.1

import { estadoGlobal } from '../systems/estado.js';
import { obterMensagemEstrelas } from '../systems/estrelas.js';
import { gerarTexturasProcedurais } from '../systems/texturas.js';

export class CenaEstrelas extends Phaser.Scene {
  constructor() {
    super('Estrelas');
  }

  create() {
    gerarTexturasProcedurais(this);

    this.cameras.main.setBackgroundColor('#0b132b');

    const totalErros = estadoGlobal.errosC01;
    const totalEstrelas = estadoGlobal.salvarEstrelas(totalErros);
    const dadosMensagem = obterMensagemEstrelas(totalEstrelas);

    this.construirTela(totalErros, totalEstrelas, dadosMensagem);
  }

  construirTela(totalErros, totalEstrelas, dadosMensagem) {
    // 1. Placa Central de Conquista
    const placa = this.add.graphics();
    placa.fillStyle(0x1c2541, 0.95);
    placa.fillRoundedRect(190, 60, 900, 600, 20);
    placa.lineStyle(4, 0xffbe0b, 1);
    placa.strokeRoundedRect(190, 60, 900, 600, 20);

    // Borda interna decorativa
    placa.lineStyle(1, 0x48cae4, 0.6);
    placa.strokeRoundedRect(200, 70, 880, 580, 14);

    // 2. Cabeçalho de Conclusão
    this.add.text(640, 110, '🏆 DESAFIO C0.1 CONCLUÍDO!', {
      fontFamily: 'monospace',
      fontSize: '28px',
      color: '#ffbe0b',
      fontStyle: 'bold'
    }).setOrigin(0.5);

    const nomeFormatado = estadoGlobal.getNome();
    this.add.text(640, 150, `Parabéns, ${nomeFormatado}! Você cuidou do cotovelo da Pipa!`, {
      fontFamily: 'monospace',
      fontSize: '20px',
      color: '#ffffff',
      fontStyle: 'bold'
    }).setOrigin(0.5);

    // 3. Exibição das 3 Estrelas com Animação
    const posXEstrelas = [540, 640, 740];
    const posYEstrelas = 220;

    for (let i = 0; i < 3; i++) {
      const temEstrela = i < totalEstrelas;
      const chaveTextura = temEstrela ? 'estrela_cheia' : 'estrela_vazia';

      const estrela = this.add.image(posXEstrelas[i], posYEstrelas, chaveTextura)
        .setScale(0)
        .setOrigin(0.5);

      if (temEstrela) {
        this.tweens.add({
          targets: estrela,
          scale: 1.8,
          duration: 600,
          delay: 200 + (i * 250),
          ease: 'Back.easeOut'
        });
      } else {
        estrela.setScale(1.4);
      }
    }

    // 4. Detalhes da Avaliação
    this.add.text(640, 280, dadosMensagem.titulo, {
      fontFamily: 'monospace',
      fontSize: '22px',
      color: '#48cae4',
      fontStyle: 'bold'
    }).setOrigin(0.5);

    this.add.text(640, 315, `Erros cometidos: ${totalErros} | Estrelas ganhas: ${totalEstrelas}/3`, {
      fontFamily: 'monospace',
      fontSize: '16px',
      color: '#ffccd5'
    }).setOrigin(0.5);

    this.add.text(640, 360, dadosMensagem.subtitulo, {
      fontFamily: 'monospace',
      fontSize: '16px',
      color: '#e0e1dd',
      align: 'center',
      wordWrap: { width: 780 }
    }).setOrigin(0.5);

    // 5. Bloco da Capitã Aurora
    const blocoCapita = this.add.graphics();
    blocoCapita.fillStyle(0x0d1b2a, 0.9);
    blocoCapita.fillRoundedRect(240, 405, 800, 110, 12);
    blocoCapita.lineStyle(2, 0xe0a96d, 0.8);
    blocoCapita.strokeRoundedRect(240, 405, 800, 110, 12);

    this.add.image(300, 460, 'capita').setScale(1.4);

    this.add.text(360, 460, dadosMensagem.feedbackCapita, {
      fontFamily: 'monospace',
      fontSize: '15px',
      color: '#ffbe0b',
      fontStyle: 'italic',
      wordWrap: { width: 640 }
    }).setOrigin(0, 0.5);

    // 6. Botões de Ação
    this.criarBotao(460, 580, '◀ Voltar ao Cais', 0x2a9d8f, () => {
      this.scene.start('Cais');
    });

    this.criarBotao(820, 580, 'Jogar Novamente C0.1 ↺', 0x457b9d, () => {
      estadoGlobal.resetarDesafioC01();
      this.scene.start('Desafio');
    });
  }

  criarBotao(x, y, texto, cor, acao) {
    const container = this.add.container(x, y);

    const bg = this.add.graphics();
    bg.fillStyle(cor, 1);
    bg.fillRoundedRect(-150, -25, 300, 50, 10);
    bg.lineStyle(2, 0xffffff, 0.9);
    bg.strokeRoundedRect(-150, -25, 300, 50, 10);
    container.add(bg);

    const txt = this.add.text(0, 0, texto, {
      fontFamily: 'monospace',
      fontSize: '16px',
      color: '#ffffff',
      fontStyle: 'bold'
    }).setOrigin(0.5);
    container.add(txt);

    const zona = this.add.zone(0, 0, 300, 50)
      .setInteractive({ useHandCursor: true });
    container.add(zona);

    zona.on('pointerover', () => {
      bg.clear();
      bg.fillStyle(cor, 0.8);
      bg.fillRoundedRect(-150, -25, 300, 50, 10);
      bg.lineStyle(3, 0xffbe0b, 1);
      bg.strokeRoundedRect(-150, -25, 300, 50, 10);
    });

    zona.on('pointerout', () => {
      bg.clear();
      bg.fillStyle(cor, 1);
      bg.fillRoundedRect(-150, -25, 300, 50, 10);
      bg.lineStyle(2, 0xffffff, 0.9);
      bg.strokeRoundedRect(-150, -25, 300, 50, 10);
    });

    zona.on('pointerdown', acao);
  }
}

export default CenaEstrelas;
