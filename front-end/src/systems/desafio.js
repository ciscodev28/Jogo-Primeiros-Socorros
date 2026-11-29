// Motor de Lógica do Desafio C0.1
// Implementa Fisher-Yates, verificação estrita por ID, controle de dica e fluxo de ações.

import { estadoGlobal } from './estado.js';

/**
 * Algoritmo Fisher-Yates para embaralhamento imparcial
 * Retorna uma nova lista sem alterar a original
 */
export function embaralharFisherYates(array) {
  if (!Array.isArray(array)) return [];
  const copia = [...array];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

/**
 * Validação da resposta selecionada utilizando estritamente o id e propriedade 'correta'
 * NUNCA depende da letra ou posição (A, B, C)
 */
export function verificarOpcaoPorId(opcao) {
  if (!opcao || typeof opcao !== 'object') return false;
  return opcao.correta === true;
}

export class MotorDesafio {
  constructor(dadosDesafio, callbacks = {}) {
    this.dadosDesafio = dadosDesafio;
    this.callbacks = callbacks; // { onAtualizarAcao, onFeedback, onConcluir }
    this.indiceAcao = 0;
    this.opcoesEmbaralhadas = [];
    this.dicaLiberada = false;
    this.dicaUsada = false;

    estadoGlobal.resetarDesafioC01();
  }

  iniciar() {
    this.indiceAcao = 0;
    this.prepararAcaoAtual();
  }

  getAcaoAtual() {
    if (!this.dadosDesafio || !this.dadosDesafio.acoes) return null;
    return this.dadosDesafio.acoes[this.indiceAcao] || null;
  }

  prepararAcaoAtual() {
    const acao = this.getAcaoAtual();
    if (!acao) {
      this.finalizarDesafio();
      return;
    }

    // Embaralha as opções com Fisher-Yates
    this.opcoesEmbaralhadas = embaralharFisherYates(acao.opcoes);
    this.dicaLiberada = false;
    this.dicaUsada = false;
    estadoGlobal.resetarDicaParaNovaAcao();

    if (this.callbacks.onAtualizarAcao) {
      this.callbacks.onAtualizarAcao({
        numeroAcao: this.indiceAcao + 1,
        totalAcoes: this.dadosDesafio.acoes.length,
        enunciado: estadoGlobal.substituirNome(acao.enunciado),
        opcoes: this.opcoesEmbaralhadas,
        podeUsarDica: false
      });
    }
  }

  processarEscolha(opcao) {
    const acerto = verificarOpcaoPorId(opcao);

    if (acerto) {
      // Acerto: feedback positivo e avanço para a próxima ação
      if (this.callbacks.onFeedback) {
        this.callbacks.onFeedback({
          sucesso: true,
          mensagem: opcao.consequencia,
          aoContinuar: () => {
            this.indiceAcao += 1;
            if (this.indiceAcao < this.dadosDesafio.acoes.length) {
              this.prepararAcaoAtual();
            } else {
              this.finalizarDesafio();
            }
          }
        });
      }
    } else {
      // Erro: registra erro no estado global, exibe consequência e reembaralha sem Game Over
      estadoGlobal.registrarErroC01();
      this.dicaLiberada = true; // Libera a dica da Capitã após erro

      if (this.callbacks.onFeedback) {
        this.callbacks.onFeedback({
          sucesso: false,
          mensagem: opcao.consequencia,
          aoContinuar: () => {
            // Reembaralha as opções da MESMA ação para a nova tentativa
            const acao = this.getAcaoAtual();
            this.opcoesEmbaralhadas = embaralharFisherYates(acao.opcoes);

            if (this.callbacks.onAtualizarAcao) {
              this.callbacks.onAtualizarAcao({
                numeroAcao: this.indiceAcao + 1,
                totalAcoes: this.dadosDesafio.acoes.length,
                enunciado: estadoGlobal.substituirNome(acao.enunciado),
                opcoes: this.opcoesEmbaralhadas,
                podeUsarDica: this.dicaLiberada && !this.dicaUsada
              });
            }
          }
        });
      }
    }
  }

  obterDicaCapita() {
    const acao = this.getAcaoAtual();
    if (!acao || !this.dicaLiberada || this.dicaUsada) return null;

    this.dicaUsada = true;
    estadoGlobal.usarDica();

    return estadoGlobal.substituirNome(acao.dica || 'Preste atenção nas orientações de segurança!');
  }

  finalizarDesafio() {
    const estrelas = estadoGlobal.salvarEstrelas();
    if (this.callbacks.onConcluir) {
      this.callbacks.onConcluir({
        erros: estadoGlobal.errosC01,
        estrelas: estrelas
      });
    }
  }
}

export default MotorDesafio;
