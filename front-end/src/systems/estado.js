// Sistema de Estado Global do Jogo
// Armazena, persiste (localStorage) e gerencia o nome do jogador, erros, estrelas e progresso

class EstadoJogo {
  constructor() {
    this.padraoNome = 'Rosa';
    this.nome = this.padraoNome;
    this.errosC01 = 0;
    this.estrelasC01 = 0;
    this.dicaUsadaNaAcaoAtual = false;
    this.cenarioAtual = 'Cais';
    this.desafioConcluido = false;

    // Carrega dados salvos assim que o jogo inicializa
    this.carregarProgresso();
  }

  carregarProgresso() {
    try {
      const nomeSalvo = localStorage.getItem('player_name');
      const estrelasSalvas = localStorage.getItem('stars_C0_1');

      if (nomeSalvo && nomeSalvo.trim() !== '') {
        this.nome = nomeSalvo.trim().substring(0, 12);
      } else {
        this.nome = this.padraoNome;
      }

      if (estrelasSalvas !== null && !isNaN(parseInt(estrelasSalvas, 10))) {
        this.estrelasC01 = parseInt(estrelasSalvas, 10);
        if (this.estrelasC01 > 0) {
          this.desafioConcluido = true;
        }
      }
    } catch (e) {
      console.warn('Não foi possível acessar o localStorage:', e);
    }
  }

  salvarProgresso() {
    try {
      localStorage.setItem('player_name', this.nome);
      localStorage.setItem('stars_C0_1', String(this.estrelasC01));
    } catch (e) {
      console.warn('Não foi possível salvar no localStorage:', e);
    }
  }

  setNome(novoNome) {
    if (!novoNome || typeof novoNome !== 'string' || novoNome.trim() === '') {
      this.nome = this.padraoNome;
    } else {
      // Limita entre 2 e 12 caracteres
      this.nome = novoNome.trim().substring(0, 12);
    }
    this.salvarProgresso();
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
    // Mantém o recorde de estrelas salvo ou reseta apenas a tentativa atual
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
    const novasEstrelas = this.calcularEstrelas(totalErros);
    // Salva a maior pontuação alcançada pelo jogador (ou substitui pelo resultado atual)
    this.estrelasC01 = Math.max(this.estrelasC01, novasEstrelas);
    this.desafioConcluido = true;
    this.salvarProgresso();
    return novasEstrelas;
  }
}

// Instância singleton global para ser compartilhada entre cenas e módulos
export const estadoGlobal = new EstadoJogo();
export default estadoGlobal;