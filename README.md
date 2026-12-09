# Nota CEDERJ

Calculadora estática da nota de uma disciplina, com ADs, APs, AP3 e avaliação presencial especial (APE). Funciona offline abrindo index.html e pode ser publicada no GitHub Pages.

## Usar

Abra `index.html` no navegador. Escolha o modo e o peso da AD conforme o guia da disciplina, informe as notas e clique em **Calcular nota**. Aceita ponto e vírgula, de 0 a 10. Campo vazio não vale zero. AP3 é opcional enquanto você consulta a nota necessária.

O resultado mostra N1, N2 e NS ou a memória da APE. Se NS < 6, apresenta a nota mínima necessária na AP3 e, quando preenchida, a NF. Não calcula CR nem substitui o histórico acadêmico. Nenhuma nota é enviada ou salva: recarregar ou fechar a página apaga os campos.

## Critérios

- Pesos AD/AP: 20/80, 30/70 ou 40/60.
- N1 = AD1 × peso AD + AP1 × peso AP; N2 equivalente; NS = (N1 + N2) / 2.
- NS ≥ 6: aprovação por nota. NS < 6: AP3; NF = (AP3 + max(N1, N2)) / 2, com aprovação por nota a partir de 5.
- APE: AD = (AD1 + AD2) / 2; NFE = max(AD × peso AD + APE × peso AP, APE), com aprovação por nota a partir de 5.

[Regimento Acadêmico CEDERJ 2026](https://www.cecierj.edu.br/wp-content/uploads/2026/03/Regimento-Academico-2026.pdf), artigos 9–13 e 20, consultado em 06/09/2026. Confira frequência, elegibilidade para AP3/APE e critérios específicos no guia da disciplina. O cálculo não decide solicitações por ausência nem atende automaticamente matérias com fórmulas próprias.

As decisões usam os valores completos; a interface exibe até quatro casas. A meta de AP3 é arredondada para cima em centésimos.

## Publicar no GitHub Pages

1. Envie os arquivos para um repositório.
2. Em Settings → Pages, escolha Deploy from a branch.
3. Selecione a branch que contém os arquivos e a pasta / (root).
4. Salve e aguarde o endereço informado pelo GitHub.

Não há build, instalação de pacotes ou configuração de domínio obrigatória. Os caminhos são relativos. A publicação ainda não foi feita.

## Desenvolvimento e testes

Requer Node.js apenas para testes. Execute `npm test`. Para verificar o site via HTTP, opcionalmente execute `python -m http.server 8000` e abra http://localhost:8000.

- `index.html`: estrutura e formulário.
- `styles.css`: regras visuais.
- `responsive.css`: ajustes para celular e impressão.
- `grade-math.js`: validação e cálculo, sem acesso ao navegador.
- `app.js`: formulário e resultado.
- `tests/grade-math.test.cjs`: testes do cálculo.
- `PLANEJAMENTO.md`: escopo e critérios.
- `DESIGN.md`: regras de design.

Sem dependências de execução e sem chamadas externas. O link para o regimento precisa de internet. Testes de navegador e suas limitações estão registrados em `VALIDACAO.md`.
