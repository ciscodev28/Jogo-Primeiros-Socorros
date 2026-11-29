// Sistema de Movimentação do Jogador
// Gerencia entrada por Setas e WASD, velocidade, animação e travas de movimento

export class SistemaMovimento {
  constructor(cena, jogador, velocidade = 220) {
    this.cena = cena;
    this.jogador = jogador;
    this.velocidade = velocidade;
    this.bloqueado = false;

    // Teclas de cursor (Setas)
    this.cursors = cena.input.keyboard.createCursorKeys();

    // Teclas WASD
    this.teclasWASD = cena.input.keyboard.addKeys({
      cima: Phaser.Input.Keyboard.KeyCodes.W,
      baixo: Phaser.Input.Keyboard.KeyCodes.S,
      esquerda: Phaser.Input.Keyboard.KeyCodes.A,
      direita: Phaser.Input.Keyboard.KeyCodes.D
    });
  }

  bloquear() {
    this.bloqueado = true;
    if (this.jogador && this.jogador.body) {
      this.jogador.setVelocity(0, 0);
    }
  }

  desbloquear() {
    this.bloqueado = false;
  }

  isBloqueado() {
    return this.bloqueado;
  }

  atualizar() {
    if (!this.jogador || !this.jogador.body) return;

    if (this.bloqueado) {
      this.jogador.setVelocity(0, 0);
      return;
    }

    let vx = 0;
    let vy = 0;

    const esquerda = this.cursors.left.isDown || this.teclasWASD.esquerda.isDown;
    const direita = this.cursors.right.isDown || this.teclasWASD.direita.isDown;
    const cima = this.cursors.up.isDown || this.teclasWASD.cima.isDown;
    const baixo = this.cursors.down.isDown || this.teclasWASD.baixo.isDown;

    if (esquerda) {
      vx -= this.velocidade;
      this.jogador.setFlipX(true);
    } else if (direita) {
      vx += this.velocidade;
      this.jogador.setFlipX(false);
    }

    if (cima) {
      vy -= this.velocidade;
    } else if (baixo) {
      vy += this.velocidade;
    }

    // Normalização para movimentação diagonal uniforme
    if (vx !== 0 && vy !== 0) {
      const fator = Math.SQRT1_2;
      vx *= fator;
      vy *= fator;
    }

    this.jogador.setVelocity(vx, vy);
  }
}

export default SistemaMovimento;
