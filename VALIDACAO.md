# Validação

Verificação realizada em 06/09/2026.

## Resultado

- `npm test`: 36 testes aprovados, sem falhas.
- `node --check app.js`: sintaxe válida.
- Arquivos formatados com Prettier.
- Chromium via Playwright, em http://127.0.0.1:8000: formulário e cálculos funcionando.
- Fluxos conferidos: peso obrigatório, campo vazio com foco no erro, NS, meta da AP3, NF, remoção de resultado após edição, modo APE, limpeza e cálculo com Enter.
- Cenário regular: AD1 8, AP1 6, AD2 4, AP2 2, peso AD 30%. NS 4,6; AP3 necessária 3,4; NF 5 com AP3 3,4.
- Desktop 1440 × 1080 e tela móvel 360 × 800 inspecionados por screenshots. Nenhuma rolagem horizontal em 360px.
- Evidências locais em `output/playwright/desktop.png` e `output/playwright/mobile.png`. O roteiro executado está em `output/playwright/browser-checks.js`; a pasta de evidências não entra no Git.

## Limitações

A ferramenta de navegador bloqueou a navegação por file://. O teste funcional foi feito via servidor HTTP local. O projeto usa scripts clássicos, caminhos relativos e nenhum fetch ou módulo remoto para permitir abertura direta, mas a abertura por duplo clique ainda precisa ser conferida no navegador do usuário.

A publicação no GitHub Pages não foi realizada. Não houve teste em aparelho físico, Safari ou leitor de tela. A ferramenta aplica as fórmulas gerais e não valida regras particulares de cada disciplina.
