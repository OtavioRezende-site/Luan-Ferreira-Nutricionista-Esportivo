// Media strategy: the GitHub connector pushes text files only, so this repo
// is text-only. Generic section photos and the hero videos are the user's own
// already-published template assets, referenced by their live GitHub Pages
// URLs. The lead's real portrait is embedded below as a data URI (her photo
// is unique to this site and has no other public URL).
//
// Site de prévia do Luan Ferreira (@luanutri93), lead 34 do teste
// de rotação de copies. Ver BUILD-LOG.md para dúvidas e pendências.
const TEMPLATE_ASSETS =
  'https://otaviorezende-site.github.io/Modelo-LP-Nutricionista/assets';
const areaClinicaImg = `${TEMPLATE_ASSETS}/area_nutricao_clinica_1796674476866-Z3qBmztC.jpg`;
const areaEsportivaImg = `${TEMPLATE_ASSETS}/area_nutricao_esportiva_1796674476977-CAUmZcuH.jpg`;
const areaOrganizacaoImg = `${TEMPLATE_ASSETS}/hero_nutrition_editorial_1796668997777-CU9jjGyx.jpg`;
const diferenciaisImg = `${TEMPLATE_ASSETS}/sports_nutrition_flatlay_1796668999341-s6x3p4Um.jpg`;
const modalidadePresencialImg = `${TEMPLATE_ASSETS}/consultation_space_detail_1796668998855-C9hIhfU4.jpg`;
const modalidadeOnlineImg = `${TEMPLATE_ASSETS}/modalidade_online_editorial_1796674477885-BKAjsmrv.jpg`;
const localizacaoAmbienteImg = `${TEMPLATE_ASSETS}/localizacao_ambiente_ilustrativo_1796674478036-dV4pHaBt.jpg`;
// ✅ RETRATO REAL (09/12/2026): foto real do @luanutri93
// obtida da og:image / profile_pic_url OFICIAL do Instagram
// dele (instagram.com/luanutri93/, pagina SSR
// com UA Googlebot — ig-gb.html), URL scontent cdninstagram.com,
// baixada para portrait-luan-ferreira-real.jpg e embutida
// abaixo como data URI. Foto conferida visualmente antes do
// build, confirmada pelos thumbs da pagina SSR: carrossel
// "6 opções de pré-treino" (thumb-d1.jpg) e foto de treino
// na academia (thumb-d3.jpg): o MESMO homem, de boné e barba.
// Sem divergencia entre fontes.
import retratoLuanImg from './assets/images/retrato-luan-ferreira-site.jpg';
const portraitLeadImg = retratoLuanImg;

export type SectionKey =
  | 'presentation'
  | 'areas'
  | 'steps'
  | 'differentials'
  | 'modalities'
  | 'plans'
  | 'testimonials'
  | 'preContact'
  | 'faq'
  | 'location'
  | 'finalCta';

export interface NavItemConfig {
  label: string;
  href: string;
  sectionKey?: SectionKey;
}

export interface HeroVideoSource {
  mp4Url?: string;
  webmUrl?: string;
  aspectRatio: '16:9' | '9:16';
}

export interface SiteConfig {
  professional: {
    name: string;
    shortName: string;
    title: string;
    registration?: string;
    cityTag: string;
    bio: {
      eyebrow: string;
      heading: string;
      lead: string;
      paragraphs: string[];
      pillars: Array<{
        label: string;
        description: string;
      }>;
    };
    portrait: {
      src: string;
      alt: string;
      objectPosition: string;
      caption: string;
    };
  };
  brand: {
    logo: {
      wordmark: string;
      monogram: string;
      descriptor: string;
    };
    colors: {
      warmWhite: string;
      deepGreen: string;
      supportSand: string;
      darkText: string;
      lightGreen: string;
    };
    fonts: {
      serif: string;
      sans: string;
    };
  };
  hero: {
    identification: string;
    headline: string;
    subheadline: string;
    primaryCta: {
      label: string;
      href: string;
    };
    secondaryCta: {
      label: string;
      href: string;
    };
    videos: {
      enabled: boolean;
      concept: string;
      desktop: HeroVideoSource;
      mobile: HeroVideoSource;
    };
    covers: {
      desktopSrc: string;
      desktopAlt: string;
      mobileSrc: string;
      mobileAlt: string;
    };
    framing: {
      desktopObjectPosition: string;
      mobileObjectPosition: string;
    };
  };
  content: {
    areas: {
      eyebrow: string;
      title: string;
      subtitle: string;
      items: Array<{
        id: string;
        number: string;
        title: string;
        shortDescription: string;
        details: string;
        focusPoints: string[];
        image: {
          src: string;
          alt: string;
          objectPosition: string;
        };
      }>;
    };
    steps: {
      eyebrow: string;
      title: string;
      subtitle: string;
      items: Array<{
        step: string;
        title: string;
        description: string;
      }>;
    };
    differentials: {
      eyebrow: string;
      title: string;
      subtitle: string;
      image: {
        src: string;
        alt: string;
        objectPosition: string;
      };
      items: Array<{
        number: string;
        title: string;
        description: string;
      }>;
    };
    modalities: {
      eyebrow: string;
      title: string;
      subtitle: string;
      items: Array<{
        id: 'presencial' | 'online';
        enabled: boolean;
        label: string;
        title: string;
        description: string;
        ctaLabel: string;
        image: {
          src: string;
          alt: string;
          objectPosition: string;
        };
      }>;
    };
    plans: {
      eyebrow: string;
      title: string;
      subtitle: string;
      illustrativeNote: string;
      featureCatalog: Array<{
        id: string;
        label: string;
      }>;
      items: Array<{
        id: string;
        name: string;
        purpose: string;
        price: string;
        priceNote: string;
        description: string;
        highlight?: boolean;
        includedFeatureIds: string[];
        ctaLabel: string;
      }>;
    };
    testimonials: {
      eyebrow: string;
      title: string;
      subtitle: string;
      items: Array<{
        id: string;
        author: string;
        context: string;
        quote: string;
      }>;
    };
    preContact: {
      eyebrow: string;
      title: string;
      subtitle: string;
      stepTitles: [string, string, string];
      objectives: string[];
      modalityOptions: string[];
      periodOptions: string[];
      demoNotice: string;
      labels: {
        back: string;
        next: string;
        finish: string;
        edit: string;
        copy: string;
        copied: string;
        whatsapp: string;
        nameLabel: string;
        namePlaceholder: string;
        notesLabel: string;
        notesPlaceholder: string;
        planPrefix: string;
      };
    };
    faq: {
      eyebrow: string;
      title: string;
      subtitle: string;
      items: Array<{
        question: string;
        answer: string;
      }>;
    };
    finalCta: {
      eyebrow: string;
      title: string;
      subtitle: string;
      ctaLabel: string;
      href: string;
    };
  };
  contact: {
    whatsapp: {
      number: string;
      display: string;
      defaultMessage: string;
      baseUrl: string;
    };
    instagram: {
      handle: string;
      url: string;
    };
    email: {
      address: string;
      mailto: string;
    };
    hours: string;
  };
  location: {
    eyebrow: string;
    title: string;
    subtitle: string;
    addressConfirmed: boolean;
    demoTitle: string;
    demoSubtitle: string;
    demoMapLabel: string;
    clinicName: string;
    address: {
      street: string;
      complement: string;
      cityState: string;
      zipCode: string;
    };
    reference: string;
    image: {
      src: string;
      alt: string;
      caption: string;
    };
    map: {
      center: { lat: number; lng: number } | null;
      zoom: number;
      demoCenter: { lat: number; lng: number };
      demoZoom: number;
      mapId: string;
    };
    routeLinks: Array<{
      id: 'google-maps' | 'waze';
      label: string;
      url: string;
    }>;
  };
  settings: {
    demoMode: boolean;
    demoNotice: string;
    demoActionNotices: {
      whatsapp: string;
      instagram: string;
      maps: string;
    };
    headerCtaLabel: string;
    navigation: NavItemConfig[];
    sections: Record<SectionKey, boolean>;
  };
}

export function buildWhatsAppUrl(rawNumber: string, message?: string): string {
  const digits = rawNumber.replace(/\D/g, '');
  if (!digits) return '';
  const base = `https://wa.me/${digits}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

// A lead may have no public phone number — only a wa.me/message link from her
// Instagram bio. When baseUrl is set, ALL WhatsApp buttons use it directly
// (with the message as ?text=); buildWhatsAppUrl(number) is only a fallback.
export function getWhatsAppUrl(message?: string): string {
  if (siteConfig.settings.demoMode) return '';
  const baseUrl = siteConfig.contact.whatsapp.baseUrl.trim();
  if (baseUrl) {
    if (!message) return baseUrl;
    // A baseUrl pode já trazer query string (ex.: api.whatsapp.com/send?phone=...);
    // nesse caso o texto vai com &text=, não com ?text=.
    const separator = baseUrl.includes('?') ? '&' : '?';
    return `${baseUrl}${separator}text=${encodeURIComponent(message)}`;
  }
  return buildWhatsAppUrl(siteConfig.contact.whatsapp.number, message);
}

export const siteConfig: SiteConfig = {
  professional: {
    name: 'Luan Ferreira',
    shortName: 'Luan',
    title: 'Nutricionista · Nutrição Esportiva',
    registration: '',
    cityTag: 'Nutrição Esportiva · Emagrecimento e Performance',
    bio: {
      eyebrow: 'Apresentação',
      heading: 'Conheça Luan Ferreira',
      lead: 'Nutricionista de nutrição esportiva, emagrecimento e performance. Criador de conteúdo digital, com agendamentos pelo WhatsApp.',
      paragraphs: [
        'Luan Ferreira é nutricionista de nutrição esportiva e o trabalho é emagrecimento e performance, com plano pensado para a sua rotina. Criador de conteúdo digital, fala de nutrição, emagrecimento e performance no Instagram, com dicas de pré treino, porções e rotina alimentar.',
        'Os agendamentos são feitos pelo WhatsApp, chame no botão desta página. Os detalhes da consultoria, os horários e os valores são combinados direto com ele.',
      ],
      pillars: [
        {
          label: 'Emagrecimento',
          description: 'Emagrecimento com estratégia, com plano pensado para a sua rotina.',
        },
        {
          label: 'Performance',
          description: 'Alimentação para render mais no treino e se recuperar melhor.',
        },
        {
          label: 'Pré treino',
          description: 'O que comer antes de treinar, com porções e calorias.',
        },
      ],
    },
    portrait: {
      src: portraitLeadImg,
      alt: 'Retrato de Luan Ferreira, nutricionista.',
      objectPosition: '50% 20%',
      caption: 'Luan Ferreira · Nutricionista',
    },
  },
  brand: {
    logo: {
      wordmark: 'Luan Ferreira',
      monogram: 'LF',
      descriptor: 'Nutricionista · Nutrição Esportiva',
    },
    colors: {
      warmWhite: '#F7EFE2',
      deepGreen: '#2E2118',
      supportSand: '#B28F6F',
      darkText: '#241A12',
      lightGreen: '#E9D2B2',
    },
    fonts: {
      serif: '"Cormorant Garamond", Georgia, serif',
      sans: '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif',
    },
  },
  hero: {
    identification: 'Luan Ferreira • Nutricionista · Nutrição Esportiva',
    headline: 'Nutrição, emagrecimento e performance.',
    subheadline: 'Emagrecimento e performance com plano pensado para a sua rotina, pré treino, porções e rotina alimentar. Agendamento direto pelo WhatsApp.',
    primaryCta: {
      label: 'Quero agendar uma consulta',
      href: '#pre-contato',
    },
    secondaryCta: {
      label: 'Conheça a consultoria',
      href: '#etapas',
    },
    videos: {
      enabled: true,
      concept:
        'Vídeo de preparo de alimentos e nutrição, sem rostos, como fundo em tela cheia da hero.',
      desktop: {
        mp4Url: 'https://otaviorezende-site.github.io/Modelo-LP-Nutricionista/assets/aistudio/V_deo_Tecnologia_Desktop_16_9_-_30s_5884b30e.mp4',
        webmUrl: '',
        aspectRatio: '16:9',
      },
      mobile: {
        mp4Url: 'https://otaviorezende-site.github.io/Modelo-LP-Nutricionista/assets/aistudio/V_deo_Tecnologia_Mobile_9_16_-_30s_be8c06fd.mp4',
        webmUrl: '',
        aspectRatio: '9:16',
      },
    },
    covers: {
      desktopSrc: areaOrganizacaoImg,
      desktopAlt:
        'Ingredientes frescos em tigelas de cerâmica com ervas aromáticas sobre mesa iluminada.',
      mobileSrc: areaOrganizacaoImg,
      mobileAlt:
        'Ingredientes frescos em tigelas de cerâmica com ervas aromáticas sobre mesa iluminada.',
    },
    framing: {
      desktopObjectPosition: '50% 45%',
      mobileObjectPosition: '50% 35%',
    },
  },
  content: {
    areas: {
      eyebrow: 'Áreas de atuação',
      title: 'Áreas de atuação.',
      subtitle: 'Selecione uma área para conhecer o foco da consultoria e como o plano se adapta à sua rotina.',
      items: [
        {
          id: 'emagrecimento',
          number: '01',
          title: 'Emagrecimento',
          shortDescription: 'Emagrecimento, perder a barriga com estratégia e plano alimentar pensado para a sua rotina, com porções certas.',
          details: 'Emagrecimento, perder a barriga com estratégia e plano alimentar pensado para a sua rotina, com porções certas e sem radicalismo. Combine os detalhes direto com o Luan pelo WhatsApp.',
          focusPoints: [
              'Perda de gordura abdominal',
              'Porções certas no dia a dia',
              'Plano pensado para você',
          ],
          image: {
            src: areaClinicaImg,
            alt: 'Caderno de anotações, xícara de chá e ramos de oliveira sobre mesa clara sob luz da manhã.',
            objectPosition: '50% 50%',
          },
        },
        {
          id: 'performance',
          number: '02',
          title: 'Performance',
          shortDescription: 'Performance, alimentação para render mais no treino e energia para treinar e se recuperar melhor.',
          details: 'Performance, alimentação para render mais no treino e energia para treinar e se recuperar melhor, com plano pensado para você, na sua rotina.',
          focusPoints: [
              'Energia para treinar',
              'Recuperação',
              'Plano pensado para você',
          ],
          image: {
            src: areaEsportivaImg,
            alt: 'Tigela de iogurte com mirtilos, banana e amêndoas sobre mesa de pedra junto à janela.',
            objectPosition: '50% 50%',
          },
        },
        {
          id: 'pre-treino',
          number: '03',
          title: 'Pré treino',
          shortDescription: 'Pré treino, o que comer antes de treinar e opções para musculação, com calorias e porções.',
          details: 'Pré treino, o que comer antes de treinar e opções para musculação, com calorias e porções, com plano pensado para você, na sua rotina. Combine os detalhes direto com o Luan pelo WhatsApp.',
          focusPoints: [
              'Opções para musculação',
              '1h antes do treino',
              'Acompanhamento contínuo',
          ],
          image: {
            src: diferenciaisImg,
            alt: 'Refeição natural colorida servida em prato de cerâmica sobre pedra clara sob luz suave.',
            objectPosition: '50% 50%',
          },
        },
        {
          id: 'rotina-alimentar',
          number: '04',
          title: 'Rotina Alimentar',
          shortDescription: 'Rotina alimentar, a porção certa no dia a dia e doce, refeições e lanches sem complicação.',
          details: 'Rotina alimentar, a porção certa no dia a dia e doce, refeições e lanches sem complicação, com plano pensado para você, na sua rotina. Combine os detalhes direto com o Luan pelo WhatsApp.',
          focusPoints: [
              'A porção certa',
              'Doce sem culpa',
              'Acompanhamento contínuo',
          ],
          image: {
            src: areaOrganizacaoImg,
            alt: 'Ingredientes frescos em tigelas de cerâmica com ervas aromáticas sobre mesa iluminada.',
            objectPosition: '50% 50%',
          },
        },
      ],
    },
    steps: {
      eyebrow: 'Como funciona',
      title: 'Quatro etapas até a consultoria começar.',
      subtitle:
        'Um processo direto, conduzido com calma para que você entenda o porquê de cada escolha desde o início.',
      items: [
        {
          step: '01',
          title: 'Primeiro contato',
          description:
            'Alinhamento inicial pelo pré contato ou pelo WhatsApp para entender o seu momento, a sua rotina e o seu objetivo.',
        },
        {
          step: '02',
          title: 'Conversa sobre rotina, saúde e objetivo',
          description:
            'Conversa atenta sobre a sua alimentação, a sua rotina e o objetivo do acompanhamento.',
        },
        {
          step: '03',
          title: 'Plano individualizado',
          description:
            'Elaboração de um plano pensado para você, no seu ritmo e na sua rotina.',
        },
        {
          step: '04',
          title: 'Acompanhamento e ajustes',
          description:
            'Revisão periódica para avaliar como o plano funcionou na prática e recalibrar o que for necessário.',
        },
      ],
    },
    differentials: {
      eyebrow: 'Diferenciais',
      title: 'Resultado com consultoria de verdade.',
      subtitle: 'Cada decisão da consultoria prioriza você, a sua história e a sua rotina.',
      image: {
        src: diferenciaisImg,
        alt: 'Refeição natural colorida servida em prato de cerâmica sobre pedra clara sob luz suave.',
        objectPosition: '50% 50%',
      },
      items: [
        {
          number: '01',
          title: 'Nutrição esportiva e performance',
          description: 'Foco em emagrecimento e performance, com pré treino e rotina alimentar.',
        },
        {
          number: '02',
          title: 'Consultoria pelo WhatsApp',
          description: 'Agendamento direto pelo WhatsApp, sem burocracia, chame e combine com ele.',
        },
        {
          number: '03',
          title: 'Conteúdo que você já conhece',
          description: 'Criador de conteúdo digital, o trabalho dele está no Instagram, com dicas de pré treino, porções e emagrecimento.',
        },
      ],
    },
    modalities: {
      eyebrow: 'Atendimento',
      title: 'Modalidade de atendimento.',
      subtitle: 'O Luan não informou a modalidade de atendimento, combine os detalhes direto com ele pelo WhatsApp.',
      items: [
        {
          id: 'presencial',
          enabled: false,
          label: 'Atendimento presencial',
          title: 'Atendimento presencial',
          description: 'O Luan não informou atendimento presencial, os agendamentos são pelo WhatsApp. Combine os detalhes direto com ele.',
          ctaLabel: 'Tenho interesse no presencial',
          image: {
            src: modalidadePresencialImg,
            alt: 'Sala preparada para atendimento nutricional.',
            objectPosition: '50% 45%',
          },
        },
        {
          id: 'online',
          enabled: false,
          label: 'Acompanhamento online',
          title: 'Acompanhamento individualizado',
          description: 'O Luan não informou a modalidade de atendimento, os agendamentos são pelo WhatsApp. Combine os detalhes direto com ele.',
          ctaLabel: 'Tenho interesse no online',
          image: {
            src: modalidadeOnlineImg,
            alt: 'Mesa organizada com notebook e caderno para atendimento nutricional online.',
            objectPosition: '50% 45%',
          },
        },
      ],
    },
    plans: {
      eyebrow: 'Planos de acompanhamento',
      title: 'Três formatos para o seu momento de cuidado.',
      subtitle:
        'Compare o que está incluído em cada etapa, do planejamento inicial ao suporte continuado.',
      illustrativeNote: '',
      featureCatalog: [],
      items: [],
    },
    testimonials: {
      eyebrow: 'Depoimentos',
      title: 'Relatos de pacientes',
      subtitle:
        'Espaço reservado para depoimentos reais e devidamente autorizados.',
      items: [],
    },
    preContact: {
      eyebrow: 'Pré contato',
      title: 'Prepare seu pedido de agendamento em três passos.',
      subtitle:
        'Responda às três perguntas rápidas para organizar sua mensagem antes de conversar.',
      stepTitles: [
        'Qual é o principal objetivo do contato?',
        'Você já sabe como prefere ser atendido?',
        'Qual é o melhor período para retorno?',
      ],
      objectives: [
        'Emagrecimento',
        'Performance',
        'Pré treino',
        'Rotina alimentar',
        'Outro objetivo',
      ],
      modalityOptions: [
        'Ainda estou avaliando',
      ],
      periodOptions: ['Manhã', 'Tarde', 'Início da noite'],
      demoNotice:
        '',
      labels: {
        back: 'Voltar',
        next: 'Avançar',
        finish: 'Ver mensagem organizada',
        edit: 'Alterar escolhas',
        copy: 'Copiar prévia',
        copied: 'Prévia copiada',
        whatsapp: 'Abrir no WhatsApp',
        nameLabel: 'Seu nome (opcional)',
        namePlaceholder: 'Como gostaria de ser chamado(a)',
        notesLabel: 'Algo breve que queira acrescentar (opcional)',
        notesPlaceholder: 'Exemplo, preferência por determinado dia da semana.',
        planPrefix: 'Modalidade consultada',
      },
    },
    faq: {
      eyebrow: 'Dúvidas frequentes',
      title: 'Perguntas sobre o atendimento.',
      subtitle: 'Esclarecimentos diretos sobre o funcionamento da consulta, o formato e a organização inicial.',
      items: [
        {
          question: 'Como funciona o primeiro contato?',
          answer: 'Você organiza seu objetivo e o melhor período neste pré contato e a mensagem fica pronta para copiar, depois é só chamar o Luan no WhatsApp ou no Instagram @luanutri93.',
        },
        {
          question: 'Como é o formato da consultoria?',
          answer: 'O Luan não informou a modalidade de atendimento, os detalhes do formato são combinados direto com ele pelo WhatsApp.',
        },
        {
          question: 'O que é a consultoria do Luan?',
          answer: 'É o acompanhamento de nutrição esportiva do Luan, com foco em emagrecimento e performance, pré treino, porções e rotina alimentar. Combine os detalhes direto com ele pelo WhatsApp.',
        },
        {
          question: 'Como agendo uma consulta?',
          answer: 'Pelo botão de WhatsApp neste site ou pelo link na bio do Instagram @luanutri93.',
        },
      ],
    },
    finalCta: {
      eyebrow: 'Próximo passo',
      title: 'Nutrição, emagrecimento e performance.',
      subtitle: 'Organize seu contato inicial e converse direto com o Luan pelo WhatsApp ou pelo Instagram.',
      ctaLabel: 'Quero agendar uma consulta',
      href: '#pre-contato',
    },
  },
  contact: {
    whatsapp: {
      number: '5511961824441',
      display: 'Chamar no WhatsApp',
      defaultMessage: 'Olá, Luan! Vi o site e quero saber mais sobre a consultoria.',
      baseUrl: '',
    },
    instagram: {
      handle: '@luanutri93',
      url: 'https://instagram.com/luanutri93',
    },
    email: {
      address: '',
      mailto: '',
    },
    hours: 'Agendamento pelo WhatsApp',
  },
  location: {
    eyebrow: 'Localização',
    title: 'Espaço de atendimento.',
    subtitle:
      'Agende um horário pelo WhatsApp.',
    addressConfirmed: false,
    demoTitle: '',
    demoSubtitle:
      '',
    demoMapLabel:
      '',
    clinicName: '',
    address: {
      street: '',
      complement: '',
      cityState: '',
      zipCode: '',
    },
    reference: '',
    image: {
      src: localizacaoAmbienteImg,
      alt: 'Recepção tranquila com parede escura, madeira clara e iluminação natural.',
      caption: '',
    },
    map: {
      center: null,
      zoom: 16,
      demoCenter: { lat: -14.235, lng: -51.9253 },
      demoZoom: 4,
      mapId: '',
    },
    routeLinks: [],
  },
  settings: {
    demoMode: false,
    demoNotice: '',
    demoActionNotices: {
      whatsapp: '',
      instagram: '',
      maps: '',
    },
    headerCtaLabel: 'Quero agendar uma consulta',
    navigation: [
      { label: 'Sobre', href: '#apresentacao', sectionKey: 'presentation' },
      { label: 'Acompanhamento', href: '#etapas', sectionKey: 'steps' },
      { label: 'Contato', href: '#pre-contato', sectionKey: 'preContact' },
    ],
    sections: {
      presentation: true,
      areas: true,
      steps: true,
      differentials: true,
      modalities: false,
      plans: false,
      testimonials: false,
      preContact: true,
      faq: true,
      location: false,
      finalCta: true,
    },
  },
};
