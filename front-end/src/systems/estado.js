// Sistema de Estado Global do Jogo
// Armazena e gerencia o nome do jogador, erros, estrelas e progresso

class EstadoJogo {
  constructor() {
    this.padraoNome = 'Castor';
    this.nome = this.padraoNome;
    this.errosC01 = 0;
    this.estrelasC01 = 0;
    this.dicaUsadaNaAcaoAtual = false;
    this.cenarioAtual = 'Cais';
    this.desafioConcluido = false;
  }

  setNome(novoNome) {
    if (!novoNome || typeof novoNome !== 'string' || novoNome.trim() === '') {
      this.nome = this.padraoNome;
    } else {
      // Limita em até 15 caracteres conforme especificado
      this.nome = novoNome.trim().substring(0, 15);
    }
    return this.nome;
  }

  getNome() {
    return this.nome || this.padraoNome;
  }

  substituirNome(texto) {
    if (!texto) return '';
    const nomeAtual = this.getNome();
    return texto.replace(/{NOME}/g, nomeAtual);
  }

  resetarDesafioC01() {
    this.errosC01 = 0;
    this.estrelasC01 = 0;
    this.dicaUsadaNaAcaoAtual = false;
    this.desafioConcluido = false;
  }

  registrarErroC01() {
    this.errosC01 += 1;
    return this.errosC01;
  }

  usarDica() {
    this.dicaUsadaNaAcaoAtual = true;
  }

  resetarDicaParaNovaAcao() {
    this.dicaUsadaNaAcaoAtual = false;
  }

  podeUsarDica() {
    return !this.dicaUsadaNaAcaoAtual;
  }

  calcularEstrelas(totalErros = this.errosC01) {
    if (totalErros === 0) {
      return 3;
    } else if (totalErros === 1) {
      return 2;
    } else {
      return 1;
    }
  }

  salvarEstrelas(totalErros = this.errosC01) {
    this.estrelasC01 = this.calcularEstrelas(totalErros);
    this.desafioConcluido = true;
    return this.estrelasC01;
  }
}

// Instância singleton global para ser compartilhada entre cenas e módulos
export const estadoGlobal = new EstadoJogo();
export default estadoGlobal;
