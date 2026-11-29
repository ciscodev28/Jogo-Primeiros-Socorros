// Caixa de Diálogo Dinâmica para Phaser 3
// Suporta quebra automática, paginação por altura (sem cortar texto),
// substituição de {NOME}, controle por Espaço/Enter/Clique e travamento de movimento.

import { estadoGlobal } from './estado.js';

export class CaixaDialogo {
  constructor(cena) {
    this.cena = cena;
    this.filaDialogos = [];
    this.indiceAtual = 0;
    this.paginasAtuais = [];
    this.indicePaginaAtual = 0;
    this.ativo = false;
    this.aoConcluir = null;
    this.sistemaMovimento = null;

    // Configurações visuais (resolução 1280x720)
    this.largura = 1120;
    this.altura = 180;
    this.posX = (1280 - this.largura) / 2; // 80
    this.posY = 500;
    this.linhasPorPagina = 3; // Limite seguro para não estourar a altura
    this.larguraQuebraTexto = 1060;

    this.criarElementosUI();
    this.configurarControles();
  }

  associarMovimento(sistemaMovimento) {
    this.sistemaMovimento = sistemaMovimento;
  }

  criarElementosUI() {
    this.container = this.cena.add.container(0, 0).setDepth(1000).setVisible(false);

    // Fundo semitransparente escuro da caixa
    this.fundo = this.cena.add.graphics();
    this.fundo.fillStyle(0x0e111a, 0.94);
    this.fundo.fillRoundedRect(this.posX, this.posY, this.largura, this.altura, 12);
    this.fundo.lineStyle(3, 0xe0a96d, 1);
    this.fundo.strokeRoundedRect(this.posX, this.posY, this.largura, this.altura, 12);

    // Borda interna decorativa
    this.fundo.lineStyle(1, 0x4a3b32, 0.8);
    this.fundo.strokeRoundedRect(this.posX + 4, this.posY + 4, this.largura - 8, this.altura - 8, 8);

    // Placa do Falante (canto superior esquerdo)
    this.placaFalante = this.cena.add.graphics();
    this.placaFalante.fillStyle(0x201a15, 1);
    this.placaFalante.fillRoundedRect(this.posX + 24, this.posY - 18, 280, 36, 8);
    this.placaFalante.lineStyle(2, 0xe0a96d, 1);
    this.placaFalante.strokeRoundedRect(this.posX + 24, this.posY - 18, 280, 36, 8);

    // Texto do Nome do Falante
    this.textoFalante = this.cena.add.text(this.posX + 40, this.posY - 12, '', {
      fontFamily: 'monospace',
      fontSize: '18px',
      color: '#f4a261',
      fontStyle: 'bold'
    });

    // Texto do Diálogo
    this.textoMensagem = this.cena.add.text(this.posX + 30, this.posY + 32, '', {
      fontFamily: 'monospace',
      fontSize: '20px',
      color: '#ffffff',
      wordWrap: { width: this.larguraQuebraTexto, useAdvancedWrap: true },
      lineSpacing: 8
    });

    // Indicador de continuação / paginação
    this.indicadorAvanco = this.cena.add.text(this.posX + this.largura - 260, this.posY + this.altura - 28, 'Espaço / Clique ▼', {
      fontFamily: 'monospace',
      fontSize: '14px',
      color: '#e0a96d'
    });

    // Animação suave do indicador
    this.cena.tweens.add({
      targets: this.indicadorAvanco,
      y: this.posY + this.altura - 32,
      duration: 600,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });

    this.container.add([
      this.fundo,
      this.placaFalante,
      this.textoFalante,
      this.textoMensagem,
      this.indicadorAvanco
    ]);

    // Zona de clique em toda a tela para avançar diálogo
    this.zonaClique = this.cena.add.zone(640, 360, 1280, 720)
      .setOrigin(0.5)
      .setDepth(999)
      .setInteractive({ useHandCursor: true })
      .setVisible(false);

    this.zonaClique.on('pointerdown', () => {
      if (this.ativo) {
        this.avancar();
      }
    });
  }

  configurarControles() {
    this.teclaEspaco = this.cena.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
    this.teclaEnter = this.cena.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.ENTER);

    this.teclaEspaco.on('down', () => {
      if (this.ativo) this.avancar();
    });

    this.teclaEnter.on('down', () => {
      if (this.ativo) this.avancar();
    });
  }

  /**
   * Divide o texto em páginas considerando o limite de linhas por altura
   * Garante que NUNCA haja corte de texto, preservando palavras inteiras.
   */
  paginarTexto(textoCompleto) {
    if (!textoCompleto) return [''];

    // Usamos um objeto de texto temporário para medir linhas com o mesmo estilo
    const medidor = this.cena.add.text(0, 0, '', {
      fontFamily: 'monospace',
      fontSize: '20px',
      wordWrap: { width: this.larguraQuebraTexto, useAdvancedWrap: true },
      lineSpacing: 8
    }).setVisible(false);

    medidor.setText(textoCompleto);
    const linhasFormatadas = medidor.getWrappedText(textoCompleto);
    medidor.destroy();

    if (linhasFormatadas.length === 0) return [''];

    const paginas = [];
    for (let i = 0; i < linhasFormatadas.length; i += this.linhasPorPagina) {
      const fatiaLinhas = linhasFormatadas.slice(i, i + this.linhasPorPagina);
      paginas.push(fatiaLinhas.join('\n'));
    }

    return paginas;
  }

  iniciarDialogo(listaDialogos, aoConcluir = null) {
    if (!listaDialogos || listaDialogos.length === 0) {
      if (aoConcluir) aoConcluir();
      return;
    }

    this.filaDialogos = listaDialogos;
    this.indiceAtual = 0;
    this.aoConcluir = aoConcluir;
    this.ativo = true;

    if (this.sistemaMovimento) {
      this.sistemaMovimento.bloquear();
    }

    this.container.setVisible(true);
    this.zonaClique.setVisible(true);
    this.exibirEntradaAtual();
  }

  exibirEntradaAtual() {
    if (this.indiceAtual >= this.filaDialogos.length) {
      this.fechar();
      return;
    }

    const entrada = this.filaDialogos[this.indiceAtual];
    const falanteProcessado = estadoGlobal.substituirNome(entrada.falante || 'Narrador');
    const textoProcessado = estadoGlobal.substituirNome(entrada.texto || '');

    this.textoFalante.setText(falanteProcessado);

    // Ajusta o tamanho da placa do falante para acomodar nomes longos (como 15 caracteres)
    const larguraNome = Math.max(220, this.textoFalante.width + 40);
    this.placaFalante.clear();
    this.placaFalante.fillStyle(0x201a15, 1);
    this.placaFalante.fillRoundedRect(this.posX + 24, this.posY - 18, larguraNome, 36, 8);
    this.placaFalante.lineStyle(2, 0xe0a96d, 1);
    this.placaFalante.strokeRoundedRect(this.posX + 24, this.posY - 18, larguraNome, 36, 8);

    this.paginasAtuais = this.paginarTexto(textoProcessado);
    this.indicePaginaAtual = 0;
    this.exibirPaginaAtual();
  }

  exibirPaginaAtual() {
    const paginaTexto = this.paginasAtuais[this.indicePaginaAtual] || '';
    this.textoMensagem.setText(paginaTexto);

    const totalPaginas = this.paginasAtuais.length;
    if (totalPaginas > 1) {
      this.indicadorAvanco.setText(`(${this.indicePaginaAtual + 1}/${totalPaginas}) Espaço / Clique ▼`);
    } else {
      this.indicadorAvanco.setText('Espaço / Clique ▼');
    }
  }

  avancar() {
    if (!this.ativo) return;

    // Se houver mais páginas do mesmo texto
    if (this.indicePaginaAtual + 1 < this.paginasAtuais.length) {
      this.indicePaginaAtual += 1;
      this.exibirPaginaAtual();
    } else {
      // Avança para a próxima fala da fila
      this.indiceAtual += 1;
      if (this.indiceAtual < this.filaDialogos.length) {
        this.exibirEntradaAtual();
      } else {
        this.fechar();
      }
    }
  }

  fechar() {
    this.ativo = false;
    this.container.setVisible(false);
    this.zonaClique.setVisible(false);

    if (this.sistemaMovimento) {
      this.sistemaMovimento.desbloquear();
    }

    if (this.aoConcluir) {
      const cb = this.aoConcluir;
      this.aoConcluir = null;
      cb();
    }
  }

  destruir() {
    if (this.teclaEspaco) this.teclaEspaco.removeAllListeners();
    if (this.teclaEnter) this.teclaEnter.removeAllListeners();
    if (this.zonaClique) this.zonaClique.destroy();
    if (this.container) this.container.destroy();
  }
}

export default CaixaDialogo;
