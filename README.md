# 🐎 corre cavalo corre!

Um jogo de corrida de cavalos com apostas, feito só com HTML, CSS e JavaScript — sem dependências e sem build.

![Screenshot do jogo](screenshot.png)

## Rodar

Abra o `index.html` no navegador. Só isso.

Ou jogue pelo GitHub Pages: https://j0taeme.github.io/CorreCavaloCorre/

## Como jogar

1. **Abrir Portões** — os 12 cavalos entram na pista.
2. **Apostas** — você começa com **$1000** e tem **15s** para apostar em quem quiser (botões `+` / `-`).
3. **Iniciar Corrida** — a corrida acontece.
4. No fim aparece o vencedor e o resultado das suas apostas. Acertar o 1º paga conforme as odds do bolo de apostas; 2º e 3º pagam uma fração.

## Como funciona

A corrida é **determinística**: um PRNG com semente fixa (`raceSeed` em `script.js`) decide tudo. Mesma semente = mesma corrida. Cada cavalo tem uma estratégia (líder / sentinela / stalker) e stats (velocidade máxima, stamina, aceleração, momentum) sorteados a partir da semente.

## Estrutura

| Arquivo | O quê |
|---|---|
| `index.html` | marcação da tela (camadas, HUD, painéis) |
| `style.css` | estilo, parallax, sprites |
| `script.js` | toda a lógica: física, câmera, apostas, minimapa |
| `sprites/` | spritesheets dos cavalos e imagens de fundo |

## Ajustes rápidos (`script.js`)

- `raceSeed` — troca a corrida
- `corridaConfig` — nº de voltas, distância, velocidade da câmera
- `spriteConfig.spriteEscala` — tamanho dos cavalos
- `cavalos[]` — nomes, cores e estratégias
