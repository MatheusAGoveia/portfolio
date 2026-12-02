# Portfólio — Index

Portfólio pessoal editorial e interativo: papel e tinta, um único vermelho
elétrico e muitas transições. Sem 3D. Inspirado em referências editoriais
(retratos em P&B, tipografia gigante, cartas em leque), sem copiar nenhuma.

Feito com HTML + CSS + JavaScript (ES modules), [GSAP](https://gsap.com) e
[Lenis](https://lenis.darkroom.engineering) via CDN. O desenvolvimento local
dispensa compilação e instalação de dependências.

## Rodando

```powershell
npm run dev
```

Abra <http://localhost:5173>. (Precisa do servidor: abrir o `index.html` direto do
disco não funciona por causa dos módulos JavaScript.)

## Editando o conteúdo

**Edite o conteúdo em [`js/content.js`](js/content.js).** Para alterar o título
ou a descrição, atualize também os metadados em [`index.html`](index.html).

| Bloco        | O que controla                                                          |
| ------------ | ----------------------------------------------------------------------- |
| `meta`       | Título da aba e descrição para buscadores                               |
| `profile`    | Nome, iniciais, cargo, cidade, fuso do relógio, disponibilidade e foto  |
| `hero`       | Textos da abertura e do selo circular                                   |
| `manifesto`  | O parágrafo grande que acende com o scroll                              |
| `projects`   | Os projetos do baralho e dos estudos de caso (4 a 8 recomendado)        |
| `archive`    | A lista "Índice" (pode ter projetos que não estão no baralho)           |
| `services`   | Os cartões que se empilham                                              |
| `skills`     | O letreiro que acelera com o scroll                                     |
| `about`      | Título, textos, números animados e clientes                             |
| `contact`    | E-mail, telefone, chamada e redes sociais                               |
| `ui`         | Rótulos de botões e da navegação                                        |
| `theme`      | As três cores do site (papel, tinta e destaque)                         |

Marcações especiais nos textos longos:

- `*palavra*` → itálico serifado (ex.: `Vamos criar algo *inesquecível*?`)
- `[poster:2]` → miniatura do projeto nº 2 no meio da frase (a contagem começa em 0)

### Sua foto

Troque [`assets/retrato.svg`](assets/retrato.svg) (um busto provisório) pela sua foto:

1. De preferência **PNG com fundo transparente** (pessoa recortada), em preto e
   branco, enquadrada do peito para cima, proporção 3:4.
2. Salve em `assets/` e aponte `profile.portrait` para ela (ex.: `'assets/retrato.png'`).

O recorte é o que faz o nome gigante passar **atrás** de você, com o contorno das
letras aparecendo **por cima**.

### Imagens dos projetos

Cada projeto tem uma arte gerada automaticamente (campo `poster`: `orbit`, `eye`,
`grid`, `block`, `stripes` ou `type`). Para usar imagens próprias:

- `cover: 'assets/projetos/aurora.jpg'` → capa da carta e do estudo de caso
- `gallery: ['assets/projetos/aurora-1.jpg', '...']` → imagens do estudo de caso

## O que tem no site

- **Abertura** com contador e cortina; **hero** com nome cinético (as letras
  estreitam e engordam perto do cursor), retrato entre camadas, selo girando.
- **Manifesto** que acende palavra por palavra com miniaturas no texto.
- **Baralho em roda**: role, arraste ou use as setas ←→; a carta do topo abre o
  **estudo de caso** com transição de elemento compartilhado; "Próximo projeto"
  passa pela cortina vermelha.
- **Índice** com prévia que segue o cursor e inclina com o movimento.
- **Serviços** em cartões empilhados, **letreiro** que reage à velocidade do scroll.
- **Sobre** com letras vazadas gigantes e números animados.
- **Contato** com botão magnético, e-mail que copia com um clique e relógio ao vivo.
- **Modo escuro** com transição circular a partir do clique (lembrado na próxima visita).
- Navegação longa passa por uma **cortina vermelha** com o nome da seção.

## Estrutura

```
index.html             estrutura fixa (loader, menu, estudo de caso, cursor…)
css/                   base.css · sections.css · components.css
js/content.js          ← conteúdo editável
js/main.js             liga tudo (carrega GSAP/Lenis; sem CDN, vira site estático)
js/core/               lógica pura e testada (scroll do baralho, marcação, validação…)
js/ui/                 HTML gerado, pôsteres SVG e cada interação em seu arquivo
assets/                imagens (troque o retrato provisório)
```

## Testes

```powershell
npm test
```

## Publicando

O comando `npm run build` reúne os arquivos públicos em `dist/`. A Vercel usa
esse comando e publica a pasta indicada em `vercel.json`.

## Acessibilidade e desempenho

- "Reduzir movimento" do sistema desliga scroll suave, cortinas e efeitos.
- Teclado: setas no baralho, `Enter` abre, `Esc` fecha estudo de caso e menu.
- Celular: sem cursor personalizado e sem prévia no hover; deslize para girar o baralho.
