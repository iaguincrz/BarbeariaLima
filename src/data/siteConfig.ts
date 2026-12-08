/**
 * ARQUIVO DE CONFIGURAÇÃO DA BARBEARIA LIMA
 * -----------------------------------------------------------------------------
 * Edite este arquivo para atualizar facilmente:
 * 1. Fotografias reais da galeria de cortes
 * 2. Nomes e preços dos serviços
 * 3. Endereço completo e link/busca do Google Maps
 *
 * Dica: Para fotos locais, coloque suas imagens na pasta `public/galeria/`
 * e informe o caminho como `"/galeria/nome-da-foto.jpg"`.
 */

export interface ServiceItem {
  id: string;
  name: string;
  price: string; // Deixe vazio ou "Sob consulta" caso prefira informar via WhatsApp
  description?: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
}

export interface LocationInfo {
  streetAddress: string;
  neighborhood: string;
  cityState: string;
  reference: string;
  hours: string;
  mapsQuery: string; // Usado no mapa incorporado e no botão "COMO CHEGAR"
}

export const BRAND_INFO = {
  name: 'BARBEARIA LIMA',
  logoSrc: '/assets/aistudio/WhatsApp_Image_2026-12-06_at_11.42.25_a95a7352.jpeg',
  logoAlt: 'Logo oficial Barbearia Lima',
  barberName: 'Iago',
  profession: 'Barbeiro profissional',
  slogan: 'Nosso forte são os detalhes.',
  instagramHandle: '@_barbearialimaa',
  instagramUrl: 'https://www.instagram.com/_barbearialimaa/',
  whatsappDisplay: '(62) 99298-9385',
  whatsappNumber: '5562992989385',
  whatsappDefaultMessage: 'E aí, vim pelo Instagram!',
  whatsappUrl:
    'https://wa.me/5562992989385?text=E%20a%C3%AD%2C%20vim%20pelo%20Instagram%21',
} as const;

export const HERO_CONTENT = {
  headline: 'NOSSO FORTE SÃO OS DETALHES.',
  ctaLabel: 'AGENDAR MEU HORÁRIO',
} as const;

export const ABOUT_CONTENT = {
  title: 'Prazer, sou Iago.',
  description:
    'Sou barbeiro profissional e acredito que um bom corte vai além da aparência. Meu objetivo é oferecer um atendimento personalizado, valorizar cada detalhe e fazer com que cada cliente saia satisfeito com sua experiência.',
  imageSrc: '/assets/aistudio/WhatsApp_Image_2026-12-06_at_42.25_d41dd401.jpeg',
  imageAlt: 'Iago, barbeiro profissional da Barbearia Lima',
} as const;

/**
 * SERVIÇOS (Editável)
 * Substitua "Sob consulta" pelos valores oficiais quando desejar.
 */
export const INITIAL_SERVICES: ServiceItem[] = [
  {
    id: 'srv-1',
    name: 'Corte',
    price: 'Sob consulta',
    description: 'Corte personalizado de acordo com o perfil e estilo do cliente.',
  },
  {
    id: 'srv-2',
    name: 'Barba',
    price: 'Sob consulta',
    description: 'Alinhamento, desenho e acabamento detalhado.',
  },
  {
    id: 'srv-3',
    name: 'Corte + Barba',
    price: 'Sob consulta',
    description: 'Atendimento completo com atenção a cada detalhe.',
  },
  {
    id: 'srv-4',
    name: 'Acabamento / Pezinho',
    price: 'Sob consulta',
    description: 'Manutenção precisa dos contornos e alinhamento.',
  },
  {
    id: 'srv-5',
    name: 'Sobrancelha',
    price: 'Sob consulta',
    description: 'Limpeza e alinhamento detalhado para valorizar o olhar.',
  },
  {
    id: 'srv-6',
    name: 'Relaxamento',
    price: 'Sob consulta',
    description: 'Controle de volume e alinhamento dos fios com naturalidade.',
  },
  {
    id: 'srv-7',
    name: 'Hidratação',
    price: 'Sob consulta',
    description: 'Tratamento para maciez, brilho e saúde dos fios.',
  },
  {
    id: 'srv-8',
    name: 'Luzes',
    price: 'Sob consulta',
    description: 'Iluminação personalizada preservando a saúde capilar.',
  },
  {
    id: 'srv-9',
    name: 'Nevou',
    price: 'Sob consulta',
    description: 'Descoloração global com acabamento uniforme e cuidados específicos.',
  },
  {
    id: 'srv-10',
    name: 'Pigmentação',
    price: 'Sob consulta',
    description: 'Realce e definição dos contornos do corte ou da barba.',
  },
];

/**
 * GALERIA DE CORTES (Substituível)
 * Adicione aqui os caminhos das fotografias reais realizadas na Barbearia Lima.
 * Exemplo:
 * {
 *   id: 'foto-1',
 *   src: '/galeria/corte-01.jpg',
 *   alt: 'Trabalho real realizado na Barbearia Lima',
 *   caption: 'Degradê navalhado',
 * }
 */
export const INITIAL_GALLERY: GalleryItem[] = [
  {
    id: 'foto-low-fade',
    src: '/assets/aistudio/6e6d5899-a32e-4c5e-a407-505a627c68e0_8331f983.png',
    alt: 'Corte Low Fade realizado na Barbearia Lima',
    caption: 'Low Fade',
  },
  {
    id: 'foto-old-money',
    src: '/assets/aistudio/4d16b570-c357-44f3-a79e-9e31ca9140ea_f1feeeed.png',
    alt: 'Corte Old Money realizado na Barbearia Lima',
    caption: 'Old Money',
  },
  {
    id: 'foto-mullet',
    src: '/assets/aistudio/c144cceb-2866-4106-bcec-28d7cf890bd5_da2f9ccc.png',
    alt: 'Corte Mullet realizado na Barbearia Lima',
    caption: 'Mullet',
  },
  {
    id: 'foto-social-degrade',
    src: '/assets/aistudio/09627d0e-9fae-4c93-9429-27c7e9a660fb_2a6b6866.png',
    alt: 'Corte Social + Degradê realizado na Barbearia Lima',
    caption: 'Social + Degradê',
  },
];

/**
 * LOCALIZAÇÃO (Oficial)
 * Coordenadas exatas enviadas: 15°36'10.1"S 49°05'05.9"W
 */
export const INITIAL_LOCATION: LocationInfo = {
  streetAddress: '',
  neighborhood: 'Malhador',
  cityState: 'Pirenópolis - GO',
  reference: '15°36\'10.1"S 49°05\'05.9"W',
  hours: '',
  mapsQuery: '-15.6027927,-49.0849686',
};

export const STORAGE_KEYS = {
  services: 'barbearia_lima_services_v2',
  gallery: 'barbearia_lima_gallery_v3',
  location: 'barbearia_lima_location_v2',
} as const;

export function buildWhatsAppLink(customMessage?: string): string {
  if (!customMessage) {
    return BRAND_INFO.whatsappUrl;
  }
  return `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encodeURIComponent(customMessage)}`;
}

export function buildMapsSearchUrl(location: LocationInfo): string | null {
  const rawQuery =
    location.mapsQuery.trim() ||
    [location.streetAddress, location.neighborhood, location.cityState]
      .filter(Boolean)
      .join(', ')
      .trim();

  if (!rawQuery) {
    return null;
  }
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(rawQuery)}`;
}

export function buildMapsEmbedUrl(location: LocationInfo): string | null {
  const rawQuery =
    location.mapsQuery.trim() ||
    [location.streetAddress, location.neighborhood, location.cityState]
      .filter(Boolean)
      .join(', ')
      .trim();

  if (!rawQuery) {
    return null;
  }
  return `https://maps.google.com/maps?q=${encodeURIComponent(rawQuery)}&t=&z=16&ie=UTF8&iwloc=&output=embed`;
}
