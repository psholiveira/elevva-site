<div align="center">

# Elevva

**Landing page da Elevva, agência de marketing em João Pessoa (PB).**
Estratégia, conteúdo, redes sociais e tráfego pago.

[elevvagency.com](https://www.elevvagency.com)

![Astro](https://img.shields.io/badge/Astro-7-BC52EE?logo=astro&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-3-0AE448?logo=greensock&logoColor=black)
![Node](https://img.shields.io/badge/Node-%E2%89%A522.23-5FA04E?logo=nodedotjs&logoColor=white)
![Vercel](https://img.shields.io/badge/deploy-Vercel-000000?logo=vercel&logoColor=white)

</div>

---

## Sumário

- [Visão geral](#visão-geral)
- [Stack](#stack)
- [Começando](#começando)
- [Scripts](#scripts)
- [Estrutura do projeto](#estrutura-do-projeto)
- [Editando o conteúdo](#editando-o-conteúdo)
- [Animações](#animações)
- [Deploy](#deploy)

## Visão geral

Página única, gerada como site **100% estático** (HTML, CSS, JS e mídia). Não há servidor, banco de
dados nem variáveis de ambiente. O formulário de contato monta a mensagem e abre uma conversa no
WhatsApp, sem enviar dados para nenhum serviço de terceiros.

Destaques:

- **Desempenho:** as imagens são convertidas para WebP em vários tamanhos durante o build, as fontes são servidas pelo próprio site e o JavaScript é um único bundle enxuto.
- **Acessibilidade:** HTML semântico, textos alternativos em todas as mídias e respeito à preferência do sistema por *reduzir movimento* (o site aparece completo, sem animações).
- **SEO:** título, descrição e URL canônica centralizados em um único arquivo.
- **Conteúdo separado do layout:** textos, contatos e mídias ficam em `src/data/`. Dá para editar sem mexer nos componentes.

## Stack

| Camada           | Tecnologia                                                                  |
| ---------------- | --------------------------------------------------------------------------- |
| Framework        | [Astro](https://astro.build) 7 (saída estática)                             |
| Linguagem        | TypeScript                                                                  |
| Animações        | [GSAP](https://gsap.com) 3 + ScrollTrigger                                  |
| Rolagem suave    | [Lenis](https://lenis.darkroom.engineering)                                 |
| Tipografia       | Outfit e Manrope (variáveis, via Fontsource)                                |
| Imagens          | `astro:assets` (WebP responsivo gerado no build)                            |
| Hospedagem       | [Vercel](https://vercel.com), com deploy contínuo a partir da branch `main` |

## Começando

**Pré-requisitos:** Node.js 22.23 ou mais novo (há um `.nvmrc` na raiz) e npm.

```bash
git clone https://github.com/psholiveira/elevva-site.git
cd elevva-site
npm install
npm run dev
```

O site abre em <http://localhost:4321>, com recarga automática a cada alteração.

## Scripts

| Comando           | O que faz                                                  |
| ----------------- | ---------------------------------------------------------- |
| `npm run dev`     | Servidor de desenvolvimento em `localhost:4321`            |
| `npm run check`   | Checagem de tipos (`astro check`)                          |
| `npm run build`   | Checa os tipos e gera o site de produção em `dist/`        |
| `npm run preview` | Serve a pasta `dist/` localmente, para conferir o build    |

## Estrutura do projeto

```
.
├─ public/
│  ├─ favicon.svg
│  └─ media/                 vídeos MP4 (H.264) e suas imagens de capa
└─ src/
   ├─ data/                  conteúdo e configurações
   │  ├─ site.ts             contato, links, seções do menu, SEO
   │  ├─ content.ts          textos de cada seção
   │  ├─ media.ts            catálogo de fotos e vídeos (com textos alternativos)
   │  └─ brand.ts            vetores do logo e do símbolo
   ├─ assets/photos/         fotos originais, otimizadas no build
   ├─ layouts/
   │  └─ BaseLayout.astro    <head>, fontes, estilos globais e script principal
   ├─ pages/
   │  └─ index.astro         monta a página a partir das seções
   ├─ components/
   │  ├─ ui/                 peças reutilizáveis: Icon, Tag, Media, Wordmark…
   │  ├─ chrome/             elementos fixos: Loader, TopBar, Dock, MediaModal, Cursor…
   │  └─ sections/           Hero, Studio, Marquee, Services, Works, Method, Contact, Footer
   ├─ scripts/
   │  ├─ main.ts             ponto de entrada: inicializa cada módulo
   │  ├─ lib/                utilitários (DOM, rolagem suave)
   │  ├─ modules/            comportamentos: menu, relógio, vídeos, modal, formulário…
   │  └─ animations/         animações GSAP: abertura, rolagem, letreiro, método, rodapé
   └─ styles/
      ├─ tokens.css          cores, fontes e espaçamentos da marca
      └─ global.css          base e utilitários compartilhados
```

Cada componente `.astro` traz o próprio CSS, com escopo. O JavaScript localiza os elementos por
atributos `data-*`, não por classes, então dá para mudar classes e estilos sem quebrar o comportamento.

## Editando o conteúdo

| Para mudar…                                    | Edite                                     |
| ---------------------------------------------- | ----------------------------------------- |
| WhatsApp, Instagram, e-mail, cidade, SEO       | `src/data/site.ts`                        |
| Textos das seções, serviços, trabalhos, método | `src/data/content.ts`                     |
| Fotos e vídeos (e os textos alternativos)      | `src/data/media.ts`                       |
| Cores, fontes, espaçamentos                    | `src/styles/tokens.css`                   |
| Layout de uma seção                            | `src/components/sections/<Seção>.astro`   |
| Comportamento (menu, formulário, animações)    | `src/scripts/`                            |
| Domínio usado nas URLs canônicas               | `site` em `astro.config.mjs`              |

### Adicionar uma foto

1. Coloque o arquivo em `src/assets/photos/` (JPG ou PNG, de preferência com 1400 px ou mais no lado maior).
2. Importe e registre a foto em `src/data/media.ts`, com um texto alternativo.
3. Use a foto no conteúdo, em `src/data/content.ts`.

Não é preciso otimizar à mão: o build gera as versões WebP em vários tamanhos.

### Adicionar um vídeo

Os vídeos ficam em `public/media/`, em MP4 (H.264), cada um com uma imagem de capa `.jpg`.
Para converter um vídeo do iPhone (`.MOV`, HEVC) com [FFmpeg](https://ffmpeg.org):

```bash
ffmpeg -i IMG_0000.MOV -vf "scale=720:-2" -c:v libx264 -crf 26 -pix_fmt yuv420p \
  -c:a aac -b:a 96k -movflags +faststart public/media/nome-do-video.mp4
ffmpeg -ss 0.5 -i public/media/nome-do-video.mp4 -frames:v 1 public/media/nome-do-video.jpg
```

Se o vídeo for só de fundo (sem som), troque `-c:a aac -b:a 96k` por `-an`.

## Animações

As animações são ligadas por atributos no HTML e podem ser reaproveitadas em qualquer seção:

| Atributo            | Efeito                                                           |
| ------------------- | ---------------------------------------------------------------- |
| `data-rise`         | o bloco sobe e aparece uma vez ao entrar na tela                 |
| `data-reveal`       | igual ao anterior, para títulos                                  |
| `data-words`        | o texto acende palavra por palavra durante a rolagem             |
| `data-stagger`      | os filhos com `data-stagger-item` entram em sequência            |
| `data-tone="light"` | a barra do topo fica escura sobre essa área (e vice-versa)       |
| `data-sec="Nome"`   | o nome aparece no menu flutuante enquanto a seção está ativa     |

Quem ativa *reduzir movimento* no sistema vê o conteúdo completo, sem animações.

## Deploy

O site é publicado na **Vercel** com deploy contínuo:

- cada push na branch `main` gera um deploy de produção em [elevvagency.com](https://www.elevvagency.com);
- pull requests e outras branches ganham uma URL de pré-visualização própria.

A Vercel detecta o Astro sozinha (comando de build `npm run build`, pasta de saída `dist`).
Como a saída é estática, o site também roda em Netlify, Cloudflare Pages ou numa hospedagem
comum: basta rodar `npm run build` e enviar o conteúdo de `dist/`.

---

<div align="center">

© 2026 Elevva · Planeje. Conquiste. Eleve.
Todos os direitos reservados.

</div>
