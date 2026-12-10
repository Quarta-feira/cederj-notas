# Regras de design

## Direção

Uma mesa de estudo digital: fundo claro, texto azul-escuro, verde no resultado e pequenos detalhes de cor. A calculadora deve ocupar o centro da experiência. Sem logotipos oficiais ou aparência de portal institucional.

## Cores e tipografia

Tokens em styles.css: fundo #f4f6f3; papel #ffffff; texto #172d35; texto secundário #53666b; destaque #245e50; borda #c4d0ca; erro #a02a24. Usar fontes do sistema, sem downloads. Títulos com peso 650–750; números de resultado grandes e tabulares. Cor sempre acompanhada de texto.

## Layout

Largura máxima de 1120px, margens fluidas e espaçamento em múltiplos de 4px. Desktop com formulário à esquerda e resumo à direita. Abaixo de 760px, uma coluna e resumo após o formulário. Campos em duas colunas, com rótulos visíveis. Sem rolagem horizontal em 360px.

## Componentes e estados

Botões com altura mínima de 44px e foco visível. Campos com altura mínima de 48px. Abas implementadas como grupo de opções nativas. Peso inicia em AD 20% + AP 80% por padrão, podendo ser alterado conforme o guia da disciplina. Resultado inicial usa travessão visual e instrução; ao editar uma nota, o resultado anterior é removido até recalcular. Erros aparecem em texto e levam o foco ao campo correspondente. Modo APE oculta campos sem aplicação, sem reaproveitar valores antigos após a troca.

## Conteúdo e acessibilidade

Português brasileiro. Mostrar primeiro a nota e a situação, depois a memória do cálculo. Usar “por nota” para não confundir resultado numérico com aprovação definitiva. Identificar AD, AP, AP3 e APE por extenso. HTML semântico, labels associados, fieldsets e legendas, região de resultado anunciada por leitor de tela, navegação por teclado e respeito à redução de movimento. Não usar animações decorativas, gráficos de progresso ou confetes.

## Precisão visual

Exibir notas com até quatro casas decimais. Avisar que a exibição é arredondada e as decisões usam o valor completo. Para a meta de AP3, arredondar para cima a duas casas, evitando recomendar uma nota insuficiente.
