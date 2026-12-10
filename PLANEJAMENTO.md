# Planejamento

## Objetivo

Calcular a nota de uma disciplina do CEDERJ e mostrar cada etapa. O escopo substitui a proposta inicial de uma calculadora de CR.

## Regras acadêmicas

Fonte consultada em 06/09/2026: [Regimento Acadêmico 2026, artigos 9 a 13 e 20](https://www.cecierj.edu.br/wp-content/uploads/2026/03/Regimento-Academico-2026.pdf), páginas 5, 6 e 10 do PDF.

- O estudante escolhe o peso da AD: 20%, 30% ou 40%. A AP recebe o peso complementar. O guia da disciplina define a opção.
- N1 = AD1 × peso AD + AP1 × peso AP. N2 segue a mesma regra.
- NS = (N1 + N2) / 2. NS ≥ 6 indica aprovação por nota.
- Com NS < 6, NF = (AP3 + maior valor entre N1 e N2) / 2. NF ≥ 5 indica aprovação por nota.
- A nota mínima na AP3 é 10 − maior valor entre N1 e N2. Não arredondar antes da comparação.
- No modo APE: AD = (AD1 + AD2) / 2; NE1 = AD × peso AD + APE × peso AP; NE2 = APE; NFE = maior valor entre NE1 e NE2. NFE ≥ 5 indica aprovação por nota.
- A ferramenta não concede direito a AP3 ou APE. APE depende do procedimento institucional. Frequência, atividades obrigatórias e critérios específicos devem ser conferidos no guia.
- O artigo 10 também prevê AP3 em caso de ausência em AP1 ou AP2. A ferramenta aplica o fluxo numérico do artigo 12 e não decide elegibilidade nesses casos.

## Experiência

1. Escolher avaliação regular ou especial.
2. Conferir o peso informado no guia (AD 20% + AP 80% selecionado por padrão, alterável para 30/70 ou 40/60).
3. Preencher notas de 0 a 10, com ponto ou vírgula. Campo vazio não equivale a zero.
4. Calcular e conferir resultado, situação por nota e memória de cálculo.
5. Quando NS < 6, informar AP3 ou consultar a nota mínima necessária.

## Entrega

HTML, CSS e JavaScript sem bibliotecas de execução, fontes remotas, cadastro ou backend. Scripts clássicos permitem abrir o arquivo via file://. Caminhos relativos permitem publicar em subpastas do GitHub Pages. Dados ficam apenas na página durante a sessão.

## Validação

Testes automatizados para pesos, limites, AP3, APE, vírgulas, valores inválidos e ausência de arredondamento intermediário. Conferência no navegador em desktop e celular, incluindo teclado, mensagens de erro e limpeza. Publicação no GitHub fica para uma etapa futura.
