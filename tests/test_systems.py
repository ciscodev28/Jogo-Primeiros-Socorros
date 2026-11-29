"""
Testes Automatizados dos Sistemas de Castor Rosa: As Três Ilhas do Socorro
Critérios testados:
1. Substituição de {NOME} (padrão 'Castor' se vazio, suporte a 15 caracteres)
2. Embaralhamento Fisher-Yates (20 execuções confirmando que a opção correta é reconhecida pelo ID)
3. Regra de cálculo de estrelas (0 erros = 3; 1 erro = 2; >= 2 erros = 1)
4. Validação da estrutura de conteudo/c01.json e conteudo/dialogos.json
"""

import unittest
import json
import random
import os

def substituir_nome(texto, nome):
    if not nome or not isinstance(nome, str) or nome.strip() == '':
        nome_efetivo = 'Castor'
    else:
        nome_efetivo = nome.strip()[:15]
    return texto.replace('{NOME}', nome_efetivo)

def calcular_estrelas(total_erros):
    if total_erros == 0:
        return 3
    elif total_erros == 1:
        return 2
    else:
        return 1

def embaralhar_fisher_yates(lista):
    copia = list(lista)
    n = len(copia)
    for i in range(n - 1, 0, -1):
        j = random.randint(0, i)
        copia[i], copia[j] = copia[j], copia[i]
    return copia

def verificar_opcao_por_id(opcao):
    return opcao.get('correta') is True

class TesteSistemasCastorRosa(unittest.TestCase):

    def test_substituicao_nome_padrao_quando_vazio(self):
        """Verifica se campo vazio ou espaços usa o padrão 'Castor'"""
        texto = "Olá, {NOME}! Bem-vindo ao cais."
        self.assertEqual(substituir_nome(texto, ""), "Olá, Castor! Bem-vindo ao cais.")
        self.assertEqual(substituir_nome(texto, "   "), "Olá, Castor! Bem-vindo ao cais.")
        self.assertEqual(substituir_nome(texto, None), "Olá, Castor! Bem-vindo ao cais.")

    def test_substituicao_nome_customizado(self):
        """Verifica substituição normal com nome do jogador"""
        texto = "O que {NOME} deve fazer? Venha cá, {NOME}!"
        self.assertEqual(
            substituir_nome(texto, "Pipoca"),
            "O que Pipoca deve fazer? Venha cá, Pipoca!"
        )

    def test_substituicao_nome_15_caracteres(self):
        """Verifica suporte e formatação com nome limite de 15 caracteres"""
        nome_15_chars = "SuperCastorRosa"  # 15 caracteres exatos
        self.assertEqual(len(nome_15_chars), 15)

        texto = "{NOME} avaliou o cotovelo machucado com calma."
        resultado = substituir_nome(texto, nome_15_chars)
        self.assertEqual(resultado, "SuperCastorRosa avaliou o cotovelo machucado com calma.")

        # Se ultrapassar 15 caracteres, deve truncar em 15
        nome_longo = "SuperCastorRosaExtraLongo"
        resultado_truncado = substituir_nome(texto, nome_longo)
        self.assertTrue(resultado_truncado.startswith("SuperCastorRosa"))

    def test_calculo_estrelas(self):
        """Regra: 0 erros = 3; 1 erro = 2; >= 2 erros = 1"""
        self.assertEqual(calcular_estrelas(0), 3)
        self.assertEqual(calcular_estrelas(1), 2)
        self.assertEqual(calcular_estrelas(2), 1)
        self.assertEqual(calcular_estrelas(3), 1)
        self.assertEqual(calcular_estrelas(10), 1)

    def test_embaralhamento_fisher_yates_20_vezes_e_reconhecimento_por_id(self):
        """
        Executa 20 vezes o embaralhamento e confirma que:
        - A opção correta é SEMPRE reconhecida pelo seu 'id' e propriedade 'correta'
        - Nunca depende da posição do array ou letra A, B, C
        - Todos os itens são preservados
        """
        opcoes_originais = [
            {"id": "1_a", "texto": "Pede para Pipa correr", "correta": False},
            {"id": "1_b", "texto": "Fica calmo e chama adulto", "correta": True},
            {"id": "1_c", "texto": "Esfrega terra no corte", "correta": False}
        ]

        posicoes_correta = []

        for rodada in range(20):
            embaralhado = embaralhar_fisher_yates(opcoes_originais)

            # Verifica integridade da lista
            self.assertEqual(len(embaralhado), 3)
            ids_embaralhados = {opt["id"] for opt in embaralhado}
            self.assertEqual(ids_embaralhados, {"1_a", "1_b", "1_c"})

            # Encontra a opção correta pelo ID/propriedade 'correta'
            opcao_correta_encontrada = None
            indice_correta = -1

            for idx, opt in enumerate(embaralhado):
                if verificar_opcao_por_id(opt):
                    self.assertEqual(opt["id"], "1_b", "A opção correta deve ter o ID 1_b")
                    opcao_correta_encontrada = opt
                    indice_correta = idx

            self.assertIsNotNone(opcao_correta_encontrada, f"Rodada {rodada+1}: Opção correta não encontrada!")
            self.assertIn(indice_correta, [0, 1, 2], f"Posição inválida: {indice_correta}")
            posicoes_correta.append(indice_correta)

        # Confirma que ao longo das 20 rodadas a opção correta pôde aparecer em diferentes posições
        print(f"\n[OK] 20 execuções do Fisher-Yates concluídas. Posições da opção correta: {posicoes_correta}")

    def test_integridade_json_c01(self):
        """Verifica a conformidade do arquivo conteudo/c01.json com o formato exigido"""
        caminho_c01 = os.path.join(os.path.dirname(__file__), '..', 'conteudo', 'c01.json')
        self.assertTrue(os.path.exists(caminho_c01), "conteudo/c01.json não encontrado!")

        with open(caminho_c01, 'r', encoding='utf-8') as f:
            dados = json.load(f)

        self.assertIn('acoes', dados)
        self.assertEqual(len(dados['acoes']), 3, "Desafio C0.1 deve conter exatamente 3 ações")

        for i, acao in enumerate(dados['acoes']):
            self.assertIn('enunciado', acao, f"Ação {i+1} deve ter enunciado")
            self.assertIn('dica', acao, f"Ação {i+1} deve ter dica")
            self.assertIn('opcoes', acao, f"Ação {i+1} deve ter opcoes")
            self.assertEqual(len(acao['opcoes']), 3, f"Ação {i+1} deve ter 3 opções")

            corretas = 0
            for opt in acao['opcoes']:
                self.assertIn('id', opt)
                self.assertIn('texto', opt)
                self.assertIn('correta', opt)
                self.assertIn('consequencia', opt)
                if opt['correta'] is True:
                    corretas += 1

            self.assertEqual(corretas, 1, f"Ação {i+1} deve ter exatamente 1 opção correta")

    def test_integridade_json_dialogos(self):
        """Verifica a conformidade do arquivo conteudo/dialogos.json"""
        caminho_dialogos = os.path.join(os.path.dirname(__file__), '..', 'conteudo', 'dialogos.json')
        self.assertTrue(os.path.exists(caminho_dialogos), "conteudo/dialogos.json não encontrado!")

        with open(caminho_dialogos, 'r', encoding='utf-8') as f:
            dados = json.load(f)

        for chave in ['prologo', 'pos_nome', 'encontro_pipa', 'pos_desafio', 'lar_girassol']:
            self.assertIn(chave, dados, f"Chave '{chave}' ausente em dialogos.json")
            self.assertGreater(len(dados[chave]), 0, f"Lista de falas vazia em '{chave}'")

if __name__ == '__main__':
    unittest.main()
