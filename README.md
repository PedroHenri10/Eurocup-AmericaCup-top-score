# Artilheiros da Eurocopa e da Copa América

Aplicação web estática para consultar os artilheiros de diferentes edições da Eurocopa e da Copa América. A interface é responsiva, permite alternar entre português e inglês e exibe a campanha da seleção campeã.

## Acesso online

Acesse o site publicado: [pedrohenri10.github.io/Eurocup-AmericaCup-top-score](https://pedrohenri10.github.io/Eurocup-AmericaCup-top-score/).

## Como executar

O projeto não precisa de instalação de dependências nem de etapa de build. Como a aplicação carrega módulos JavaScript e arquivos JSON, execute-a por um servidor HTTP local em vez de abrir os arquivos diretamente.

No PowerShell, na pasta do projeto:

```powershell
python -m http.server 8000
```

Abra `http://localhost:8000` no navegador. A página inicial permite escolher uma competição. Para encerrar o servidor, pressione `Ctrl+C` no terminal.

Também é possível servir a pasta com a extensão Live Server do Visual Studio Code.

## Páginas

- `index.html`: seleção da competição.
- `cup.html`: dados da Eurocopa (2016, 2020 e 2024).
- `cupAmerica.html`: dados da Copa América (2016, 2019, 2021 e 2024).

## Dados e arquivos

- `TopScoresEuroCupAPI.Json`: artilheiros, clubes, posições, gols, assistências e jogos das competições.
- `campaign.json`: partidas da campanha das seleções campeãs, incluindo placares, estádios e cores.
- `src/icones/`: bandeiras e ícones.
- `src/img/` e `src/backgronds/`: logos, imagens dos campeões e fundos usados nas páginas.

Ao adicionar ou alterar uma edição, mantenha o ano correspondente nas opções da página, nos dados JSON e nos nomes dos recursos de imagem usados pelos scripts.

## Tecnologias

HTML, CSS e JavaScript com módulos ES. Google Fonts e a biblioteca de confetes são carregados de serviços externos; alguns recursos visuais dependem de conexão com a internet.

## Autor: Pedro Henrique

Projeto criado para portfólio e prática de desenvolvimento Front-end.

📧 Contato: [dinhonoliver@gmail.com]

🌐 Linkedin:  https://www.linkedin.com/in/p-henrique-nunes
