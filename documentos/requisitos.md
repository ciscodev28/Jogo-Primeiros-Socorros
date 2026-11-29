# Requisitos — Issue "Caixa de diálogo e desafio jogável C0.1"

## 1. Movimentação
- Controle por setas e teclas WASD.
- Limites de colisão com bordas e obstáculos.
- Transição suave entre cenários (Cais da Cidade <-> Lar Girassol).
- Travamento de movimento durante diálogos e desafios.

## 2. Caixa de Diálogo Dinâmica
- Exibição do nome do falante em placa destacada.
- Auto-wrap (quebra automática de linhas por largura).
- Paginação inteligente por limite de altura (nunca cortar texto).
- Avanço por tecla Espaço, Enter ou clique.
- Substituição dinâmica da variável `{NOME}` com suporte até 15 caracteres (padrão: "Castor").

## 3. Desafio C0.1 ("O cotovelo de Pipa")
- 3 ações sequenciais com 3 opções cada (A, B, C).
- Estrutura formal em JSON (`conteudo/c01.json`).
- Embaralhamento Fisher-Yates a cada tentativa (inclusive após erros).
- Correção estrita pelo `id` da opção, nunca pela posição/letra.
- Erro: exibe consequência pedagógica, retorna à mesma ação sem Game Over e desbloqueia "Dica da Capitã".
- Dica da Capitã: 1 uso por ação; bloqueia novamente na ação seguinte.
- Acerto: feedback positivo e avanço para a próxima ação.

## 4. Sistema de Estrelas
- 0 erros = 3 estrelas
- 1 erro = 2 estrelas
- 2 ou mais erros = 1 estrela
- Persistência no estado global e exibição na cena de conclusão.
