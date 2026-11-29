# Castor Rosa: As Três Ilhas do Socorro

Jogo educativo de RPG 2D (Pixel Art, resolução 1280x720) voltado ao ensino de primeiros socorros, prevenção de acidentes e segurança para crianças e jovens.

---

## 🚀 Como Rodar o Jogo

Como o ambiente não possui Node.js instalado, o jogo utiliza **Phaser 3 local** servido via HTTP simples com Python:

1. Abra o terminal na pasta raiz do projeto:
   ```bash
   cd front-end
   python -m http.server 8000
   ```
2. Abra o seu navegador e acesse:
   ```
   http://localhost:8000
   ```
   *(Também é possível rodar `python -m http.server 8000` a partir da raiz do repositório e acessar `http://localhost:8000/front-end/`)*.

---

## 🧪 Como Executar os Testes Automatizados

O projeto conta com suíte de testes unitários para as regras de negócio críticas (substituição de nome, integridade do Fisher-Yates, cálculo de estrelas e validação dos JSONs):

```bash
python tests/test_systems.py
```

---

## ✅ Checklist dos Critérios de Aceite (Issue C0.1)

- [x] **Organização de Código:** Separado em `scenes/` (Prologo, Cais, LarGirassol, Desafio, Estrelas) e `systems/` (movimento, caixaDialogo, desafio, estrelas, estado).
- [x] **Conteúdo Desacoplado:** Textos e desafios carregados de `conteudo/dialogos.json` e `conteudo/c01.json` (sem textos fixos no código).
- [x] **Movimentação do Castor:** Suporte a setas e WASD, colisões com limites/barris e transição funcional entre o Cais e o Lar Girassol.
- [x] **Travamento de Movimento:** Movimentação travada automaticamente durante diálogos e desafios.
- [x] **Caixa de Diálogo Dinâmica:**
  - [x] Nome do falante destacado em placa estilizada.
  - [x] Quebra automática de linha (auto word-wrap) pela largura da caixa.
  - [x] Paginação automática por limite de altura (texto nunca é cortado).
  - [x] Avanço por tecla Espaço, Enter ou clique na tela/caixa.
  - [x] Substituição dinâmica da variável `{NOME}` pelo nome escolhido (padrão "Castor" se vazio; testado com 15 caracteres).
- [x] **Desafio C0.1 "O cotovelo de Pipa":**
  - [x] Formato padronizado `{ acoes: [ { enunciado, dica, opcoes: [ {id, texto, correta, consequencia} x3 ] } x3 ] }`.
  - [x] Embaralhamento Fisher-Yates a cada tentativa (inclusive após erro).
  - [x] Correção usando estritamente o `id` da opção (independente da letra/posição).
  - [x] Erro: exibe consequência educativa, retorna à mesma ação sem Game Over e desbloqueia a "Dica da Capitã".
  - [x] Dica da Capitã: 1 uso por ação, bloqueada novamente na ação seguinte.
  - [x] Acerto: feedback positivo e avanço para a próxima ação.
- [x] **Cálculo de Estrelas:**
  - [x] 0 erros = 3 estrelas.
  - [x] 1 erro = 2 estrelas.
  - [x] 2 ou mais erros = 1 estrela.
  - [x] Salvo no estado global e exibido na cena final (`Estrelas.js`) com animação.
- [x] **Fluxo Completo Integrado:** Prólogo (despertar + escolha de nome) ➔ Cais da Cidade / Lar Girassol ➔ Encontro com Pipa (escorregão) ➔ Desafio C0.1 ➔ Tela de Estrelas.
- [x] **Testes Automatizados:** Testes em `tests/test_systems.py` cobrindo `{NOME}`, 20 rodadas do Fisher-Yates e regra de estrelas.

---

## 📖 Sobre o Projeto e Documentação

- `documentos/gdd.md`: Game Design Document resumido com princípios pedagógicos de primeiros socorros.
- `documentos/narrativa.md`: Enredo completo do Prólogo e personagens.
- `documentos/requisitos.md`: Especificação detalhada dos sistemas.

> **Aviso educativo:** O jogo possui finalidade exclusivamente educativa e não substitui orientações de profissionais de saúde, bombeiros ou atendimento especializado. Em situações reais de emergência, ligue para o **192** (SAMU) ou **193** (Bombeiros) e chame um adulto responsável.
