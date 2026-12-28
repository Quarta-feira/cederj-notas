# Nota CEDERJ

Calculadora estática da nota de uma disciplina, com ADs, APs, AP3 e avaliação presencial especial (APE).

## Usar

**[Abra a calculadora de notas](https://quarta-feira.github.io/cederj-notas/)** ou abra `index.html` no navegador para usar offline.

Escolha o modo e o peso da AD conforme o guia da disciplina, informe as notas e clique em **Calcular nota**. Aceita ponto e vírgula, de 0 a 10. Campo vazio não vale zero. AP3 é opcional enquanto você consulta a nota necessária.

O resultado mostra N1, N2 e NS ou a memória da APE. Se NS < 6, apresenta a nota mínima necessária na AP3 e, quando preenchida, a NF. Não calcula CR nem substitui o histórico acadêmico. A calculadora não envia nem salva as notas. Use **Limpar** para apagar os campos e o resultado.

Leia os [Termos de uso](https://quarta-feira.github.io/cederj-notas/termos.html) para entender os limites da simulação e como conferir o resultado.

Consulte a [Política de privacidade](https://quarta-feira.github.io/cederj-notas/privacidade.html) para saber como funciona o cálculo local e quais dados o GitHub Pages registra ao acessar o site.

## Critérios

- Pesos AD/AP: 20/80, 30/70 ou 40/60.
- N1 = AD1 × peso AD + AP1 × peso AP; N2 equivalente; NS = (N1 + N2) / 2.
- NS ≥ 6: aprovação por nota. NS < 6: AP3; NF = (AP3 + max(N1, N2)) / 2, com aprovação por nota a partir de 5.
- APE: AD = (AD1 + AD2) / 2; NFE = max(AD × peso AD + APE × peso AP, APE), com aprovação por nota a partir de 5.

[Regimento Acadêmico CEDERJ 2026](https://www.cecierj.edu.br/wp-content/uploads/2026/03/Regimento-Academico-2026.pdf), artigos 9–13 e 20, consultado em 06/09/2026. Confira frequência, elegibilidade para AP3/APE e critérios específicos no guia da disciplina. O cálculo não decide solicitações por ausência nem atende automaticamente matérias com fórmulas próprias.

As decisões usam os valores completos; a interface exibe até quatro casas. A meta de AP3 é arredondada para cima em centésimos.

## GitHub Pages

O site está publicado no GitHub Pages. Os arquivos usam caminhos relativos e funcionam em qualquer hospedagem estática sem etapa de build ou instalação de pacotes.

## Desenvolvimento e testes

Requer Node.js apenas para testes. Execute `npm test`. Para verificar o site via HTTP, opcionalmente execute `python -m http.server 8000` e abra http://localhost:8000.

- `index.html`: estrutura e formulário.
- `styles.css`: regras visuais.
- `responsive.css`: ajustes para celular e impressão.
- `grade-math.js`: validação e cálculo, sem acesso ao navegador.
- `app.js`: formulário e resultado.
- `tests/grade-math.test.cjs`: testes do cálculo.
- `tests/privacy-scan.test.cjs`: varredura automatizada de segredos e informações privadas.
- `PLANEJAMENTO.md`: escopo e critérios.
- `DESIGN.md`: regras de design.

Sem dependências de execução e sem chamadas externas. O link para o regimento precisa de internet. Testes de navegador e suas limitações estão registrados em `VALIDACAO.md`.

## Licença

[MIT](LICENSE)
