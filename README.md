# Elevva · landing page

Site institucional da Elevva, agência de marketing em João Pessoa (PB).
Feito com [Astro](https://astro.build) + TypeScript, animações com [GSAP](https://gsap.com) e rolagem suave com [Lenis](https://lenis.darkroom.engineering).

O resultado do build é um site **estático** (HTML, CSS, JS e mídia), que pode ser hospedado em qualquer lugar.

## Como rodar

Precisa do Node 22.23 ou mais novo.

```bash
npm install       # instala as dependências
npm run dev       # servidor local em http://localhost:4321
npm run build     # checa os tipos e gera o site em dist/
npm run preview   # serve a pasta dist/ para conferir o build
```

## Onde mudar cada coisa

| Quero mudar…                                   | Arquivo                                   |
| ---------------------------------------------- | ----------------------------------------- |
| WhatsApp, Instagram, e-mail, cidade, SEO       | `src/data/site.ts`                        |
| Textos das seções, serviços, trabalhos, método | `src/data/content.ts`                     |
| Fotos e vídeos (e os textos alternativos)      | `src/data/media.ts`                       |
| Cores, fontes, espaçamentos                    | `src/styles/tokens.css`                   |
| Layout de uma seção                            | `src/components/sections/<Seção>.astro`   |
| Comportamento (menu, formulário, animações)    | `src/scripts/`                            |

### Trocar ou adicionar uma foto

1. Coloque o arquivo em `src/assets/photos/` (JPG ou PNG, de preferência com 1400 px ou mais no lado maior).
2. Importe e registre em `src/data/media.ts`, com um texto alternativo.
3. Use no conteúdo em `src/data/content.ts`.

O Astro gera versões WebP em vários tamanhos no build; não precisa otimizar à mão.

### Trocar ou adicionar um vídeo

Vídeos ficam em `public/media/`, já em MP4 (H.264) e com uma imagem de capa `.jpg`.
Para converter um vídeo do iPhone (`.MOV`, HEVC):

```bash
ffmpeg -i IMG_0000.MOV -vf "scale=720:-2" -c:v libx264 -crf 26 -pix_fmt yuv420p \
  -c:a aac -b:a 96k -movflags +faststart public/media/nome-do-video.mp4
ffmpeg -ss 0.5 -i public/media/nome-do-video.mp4 -frames:v 1 public/media/nome-do-video.jpg
```

Use `-an` no lugar de `-c:a aac -b:a 96k` quando o vídeo for só de fundo (sem som).

## Estrutura

```
src/
├─ data/                 conteúdo e configurações (o que muda com mais frequência)
│  ├─ site.ts            contato, links, seções do menu, SEO
│  ├─ content.ts         textos de cada seção
│  ├─ media.ts           catálogo de fotos e vídeos
│  └─ brand.ts           vetores do logo e do símbolo (do brand kit)
├─ assets/photos/        fotos originais (otimizadas no build)
├─ layouts/BaseLayout.astro   <head>, fontes, estilos globais e o script principal
├─ pages/index.astro     monta a página com as seções
├─ components/
│  ├─ ui/                peças reutilizáveis: Icon, Tag, Media, Wordmark, IconSprite
│  ├─ chrome/            elementos fixos: Loader, TopBar, CornerCards, Dock, MediaModal, Cursor
│  └─ sections/          Hero, Studio, Marquee, Services, Works, Method, Contact, Footer
├─ scripts/
│  ├─ main.ts            ponto de entrada: liga cada módulo
│  ├─ lib/               utilitários (DOM, rolagem suave)
│  ├─ modules/           comportamentos: menu, relógio, vídeos, modal, formulário, cursor…
│  └─ animations/        animações GSAP: abertura, rolagem, letreiro, método, rodapé
└─ styles/
   ├─ tokens.css         cores e fontes da marca
   └─ global.css         base e utilitários compartilhados
public/
├─ favicon.svg
└─ media/                vídeos MP4 e capas
```

Cada componente `.astro` traz o próprio CSS (com escopo). O JavaScript usa atributos `data-*`
(por exemplo `data-dock`, `data-media`, `data-rise`) para achar os elementos, então dá para
mudar classes e estilos sem quebrar o comportamento.

### Atributos de animação que dá para reaproveitar

| Atributo            | Efeito                                                  |
| ------------------- | ------------------------------------------------------- |
| `data-rise`         | o bloco sobe e aparece uma vez ao entrar na tela        |
| `data-reveal`       | igual, para títulos                                     |
| `data-words`        | o texto acende palavra por palavra durante a rolagem    |
| `data-stagger`      | os filhos com `data-stagger-item` entram em sequência   |
| `data-tone="light"` | a barra do topo fica escura sobre essa área (e vice-versa) |
| `data-sec="Nome"`   | o nome aparece no menu flutuante quando a seção está ativa |

Quem tem "reduzir movimento" ligado no sistema vê o site completo, sem animações.

## Publicar

Qualquer hospedagem de site estático serve. Comando de build `npm run build`, pasta de saída `dist`.

- **Vercel** ou **Netlify**: importe o repositório; o Astro é detectado sozinho.
- **Cloudflare Pages**: preset "Astro".
- **Hospedagem comum (cPanel, FTP)**: rode `npm run build` e envie o conteúdo de `dist/`.

O site está na Vercel, ligado ao repositório do GitHub: cada push na branch `main` publica sozinho.
O domínio (`https://elevvaagency.com`) fica em `site`, no `astro.config.mjs`.
