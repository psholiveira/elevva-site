// @ts-check
import { defineConfig } from 'astro/config';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // Domínio final (usado em URLs canônicas).
  site: 'https://www.elevvagency.com',
  // "class" permite passar a classe com escopo do pai para componentes filhos (ex.: <Icon class="..."/>).
  scopedStyleStrategy: 'class',
  build: {
    inlineStylesheets: 'auto',
    // Pasta dos arquivos gerados (CSS, JS, imagens otimizadas, fontes).
    assets: 'assets',
  },
});
