/**
 * Textos das seções.
 */
import { photos, videos, type MediaItem } from './media';

export const studio = {
  statement:
    'Somos uma agência de marketing de João Pessoa que transforma estratégia em presença: conteúdo com intenção, redes que conversam e anúncios pensados para dar retorno.',
  paragraphs: [
    'A Elevva nasceu para quem cansou de postar por postar. Juntamos planejamento, criação e leitura de dados num processo só, para que cada post, vídeo e campanha tenha um porquê.',
    'Trabalhamos lado a lado com cada cliente, do diagnóstico à reunião de resultados. Sem fórmula pronta: cada marca sobe do seu jeito, mas todas sobem com método.',
  ],
  facts: [
    { term: 'Tipo', value: 'Agência de marketing e criação' },
    { term: 'Origem', value: 'João Pessoa, Paraíba' },
    { term: 'Foco', value: 'Conteúdo, redes e tráfego' },
    { term: 'Nível', value: 'Acima' },
  ],
  media: photos.bastidoresCamera,
  caption: 'Bastidores de captação em evento.',
};

export interface Service {
  name: string;
  description: string;
  /** Imagem que aparece ao passar o mouse na linha (só no computador). */
  preview: MediaItem;
}

export const services = {
  title: 'Tudo o que sua marca precisa para crescer, num lugar só.',
  lead: 'Montamos o time certo para cada fase, do posicionamento à campanha no ar. Você escolhe por onde começar e a gente cuida do caminho.',
  items: [
    {
      name: 'Estratégia e posicionamento',
      description: 'Diagnóstico de marca, público e concorrência, com um plano claro de onde chegar.',
      preview: videos.reuniaoResultados,
    },
    {
      name: 'Gestão de redes sociais',
      description: 'Calendário editorial, copy, design e relacionamento com a sua comunidade.',
      preview: videos.reelsImobiliaria,
    },
    {
      name: 'Produção de conteúdo',
      description: 'Foto, vídeo e reels captados em campo, com roteiro e edição da casa.',
      preview: photos.bastidoresCamera,
    },
    {
      name: 'Tráfego pago e dados',
      description: 'Campanhas no Meta Ads e no Google Ads, acompanhadas em painéis fáceis de ler.',
      preview: photos.painelTrafego,
    },
    {
      name: 'Cobertura de eventos',
      description: 'Fotos, vídeos e instantâneas impressas na hora para celebrações e eventos.',
      preview: photos.batizadoFamilia,
    },
  ] satisfies Service[],
};

export interface Work {
  title: string;
  tags: string;
  year: number;
  description: string;
  media: MediaItem;
}

export const works = {
  title: 'Conteúdo feito em campo, do roteiro ao relatório.',
  lead: 'Uma amostra do que sai daqui: bastidores, coberturas, reels e os números que mostram o caminho.',
  items: [
    {
      title: 'Reunião de resultados',
      tags: 'Estratégia, Dados',
      year: 2026,
      description: 'Leitura dos indicadores junto com o cliente: o que cresceu, o que travou e qual é o próximo passo.',
      media: videos.reuniaoResultados,
    },
    {
      title: 'Filmaker',
      tags: 'Cobertura de evento, Fotografia',
      year: 2026,
      description: 'Registro do dia inteiro, da cerimônia à festa, com olhar de quem também pensa em conteúdo.',
      media: photos.batizadoFamilia,
    },
    {
      title: 'Criação de conteúdo',
      tags: 'Roteiro, Captação, Edição',
      year: 2026,
      description: 'Vídeos curtos em preto e branco que apresentam a equipe e o serviço de um jeito humano.',
      media: videos.reelsImobiliaria,
    },
    {
      title: 'Instantâneas no evento',
      tags: 'Experiência, Fotografia instantânea',
      year: 2026,
      description: 'Fotos impressas na hora para os convidados levarem uma lembrança do dia para casa.',
      media: photos.instantaneasMesa,
    },
    {
      title: 'Identidade Elevva',
      tags: 'Branding, Motion',
      year: 2026,
      description: 'Nossa própria marca: o símbolo que sobe, o roxo de assinatura e uma linguagem feita para o digital.',
      media: videos.manifestoElevva,
    },
    {
      title: 'Gestão de tráfego',
      tags: 'Tráfego pago, Relatórios',
      year: 2026,
      description: 'Campanhas acompanhadas de perto, com os números certos num painel que qualquer pessoa entende.',
      media: photos.painelTrafego,
    },
    {
      title: 'Depoimento de clientes',
      tags: 'Roteiro, Gravação, Legendas',
      year: 2026,
      description: 'Quem viveu a história conta com as próprias palavras, num cenário montado para a ocasião.',
      media: videos.depoimentoCasal,
    },
    {
      title: 'Conteúdo para profissionais',
      tags: 'Autoridade, Vídeo, Legendas',
      year: 2026,
      description: 'Gravação no seu ambiente de trabalho, com histórias reais da rotina e legendas para assistir até sem som.',
      media: videos.videoConsultorio,
    },
    {
      title: 'Bastidores de gravação',
      tags: 'Produção, Bastidores',
      year: 2026,
      description: 'Por trás da câmera: luz, tripé, celular e a equipe ajustando cada detalhe antes do take.',
      media: videos.bastidoresGravacao,
    },
  ] satisfies Work[],
};

export interface Step {
  word: string;
  text: string;
  deliverables: { name: string; detail: string }[];
  theme: 'blue' | 'purple' | 'lavender';
}

export const method = {
  title: 'Três verbos, uma direção: para cima.',
  lead: 'Todo projeto passa pelas mesmas três etapas. É assim que a estratégia vira resultado e o resultado vira o próximo plano.',
  steps: [
    {
      word: 'Planeje.',
      text: 'Diagnóstico da marca, do público e da concorrência. Definimos posicionamento, metas e um calendário que faz sentido para o seu negócio.',
      deliverables: [
        { name: 'Diagnóstico', detail: 'Marca e mercado' },
        { name: 'Posicionamento', detail: 'Público e tom' },
        { name: 'Plano de conteúdo', detail: 'Calendário' },
        { name: 'Metas', detail: 'Indicadores' },
      ],
      theme: 'blue',
    },
    {
      word: 'Conquiste.',
      text: 'O plano vai para a rua: conteúdo com a cara da marca, captação em campo, anúncios bem segmentados e atendimento que transforma seguidor em cliente.',
      deliverables: [
        { name: 'Foto e vídeo', detail: 'Captação' },
        { name: 'Redes sociais', detail: 'Gestão' },
        { name: 'Tráfego pago', detail: 'Meta e Google' },
        { name: 'Copy e roteiros', detail: 'Texto' },
      ],
      theme: 'purple',
    },
    {
      word: 'Eleve.',
      text: 'Medimos tudo, mostramos com clareza e ajustamos a rota. Crescimento é processo, não sorte.',
      deliverables: [
        { name: 'Painéis', detail: 'Em tempo real' },
        { name: 'Relatórios', detail: 'Mensais' },
        { name: 'Testes', detail: 'Otimização' },
        { name: 'Reunião de resultados', detail: 'Próximos passos' },
      ],
      theme: 'lavender',
    },
  ] satisfies Step[],
};

export const contactSection = {
  title: 'Atenção se compra. Confiança se constrói. Vamos construir a da sua marca?',
  interests: [
    { id: 'i-est', value: 'Estratégia', label: 'Estratégia' },
    { id: 'i-red', value: 'Redes sociais', label: 'Redes sociais' },
    { id: 'i-con', value: 'Produção de conteúdo', label: 'Conteúdo' },
    { id: 'i-tra', value: 'Tráfego pago', label: 'Tráfego pago' },
    { id: 'i-eve', value: 'Cobertura de evento', label: 'Eventos' },
  ],
  media: photos.batizadoMaeBebe,
};

export const footer = {
  about:
    'Agência de marketing e criação em João Pessoa, PB. Conteúdo, redes e tráfego para marcas que querem subir de nível.',
};
