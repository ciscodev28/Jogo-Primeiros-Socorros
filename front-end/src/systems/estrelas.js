// Sistema de Cálculo e Exibição de Estrelas
// Regra:
// 0 erros  -> 3 estrelas (Perfeito!)
// 1 erro   -> 2 estrelas (Muito bom!)
// 2+ erros -> 1 estrela  (Completado com aprendizado)

import { estadoGlobal } from './estado.js';

export function calcularEstrelas(totalErros) {
  if (totalErros === 0) return 3;
  if (totalErros === 1) return 2;
  return 1;
}

export function obterMensagemEstrelas(estrelas) {
  switch (estrelas) {
    case 3:
      return {
        titulo: 'Excepcional! 3 Estrelas de Ouro!',
        subtitulo: 'Você não cometeu nenhum erro! Demonstrou raciocínio rápido e muita calma.',
        feedbackCapita: '“Você tem o instinto de um verdadeiro socorrista! Parabéns!” — Capitã Aurora'
      };
    case 2:
      return {
        titulo: 'Muito Bem! 2 Estrelas!',
        subtitulo: 'Você cometeu apenas 1 erro, mas aprendeu com a consequência e acertou em seguida.',
        feedbackCapita: '“Errar faz parte do aprendizado. O importante é saber corrigir com segurança!” — Capitã Aurora'
      };
    default:
      return {
        titulo: 'Bom Trabalho! 1 Estrela de Aprendiz!',
        subtitulo: 'Você concluiu o desafio! O mais importante é aprender que a segurança das crianças vem em primeiro lugar.',
        feedbackCapita: '“O primeiro passo de um aprendiz é a perseverança. Continue praticando!” — Capitã Aurora'
      };
  }
}

export default {
  calcularEstrelas,
  obterMensagemEstrelas
};
