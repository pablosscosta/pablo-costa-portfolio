// A demo recorded with fictional data: a muted preview on the card and the
// same video, larger, in the player.
export interface DemoVideo {
  src: string
  poster: string
  caption: string
}

// Shown instead of a video, for projects that do not have one yet.
export interface ProjectImage {
  src: string
  alt: string
}

export interface Project {
  id: string
  title: string
  description: string
  // Listed only on the main project's card.
  highlights?: string[]
  technologies: string[]
  featured: boolean
  video?: DemoVideo
  image?: ProjectImage
  // Without a link, the card says "em breve" instead.
  github?: string
  demo?: string
  demoNote?: string
}

// The first project with `featured: true` is the main one and gets the large
// card, with its highlights. The others go to the grid. Each card shows at most
// 4 technologies, so the list stays readable at a glance.
const projects: Project[] = [
  {
    id: 'jukebox-hub',
    title: 'Jukebox Hub',
    description:
      'Uma jukebox para festas: quem recebe toca a música no próprio streaming e os convidados escolhem a próxima pelo celular, sem precisar de conta. Funciona com Spotify, com fila justa entre os convidados e atualização ao vivo em todos os celulares.',
    highlights: [
      'Fila justa: limite por pessoa e ninguém toca 3 músicas seguidas se outra pessoa está esperando.',
      'Tempo real com SSE e PostgreSQL LISTEN/NOTIFY, sem Redis.',
      'CI com lint, testes (RSpec e Vitest) e checagens de segurança em todo PR.',
    ],
    technologies: ['Ruby on Rails 8.1', 'React 19', 'TypeScript', 'PostgreSQL'],
    featured: true,
    video: {
      src: '/projects/jukebox-hub-demo.mp4',
      poster: '/projects/jukebox-hub-demo.jpg',
      caption:
        'Demonstração simulada com dados fictícios: host no computador e convidado no celular. A música não toca de verdade.',
    },
    github: 'https://github.com/pablosscosta/jukebox-hub',
    demo: 'https://jukebox-hub-web.onrender.com',
    demoNote:
      'Hospedado no plano gratuito do Render: o primeiro acesso pode levar até 1 minuto. A página inicial mostra a demo e como pedir acesso para criar uma party; convidados entram pelo link, sem conta.',
  },
  {
    id: 'guia-promocoes',
    title: 'Guia de Promoções',
    description:
      'Template open source de guia de promoções locais: estabelecimentos publicam suas ofertas e o público encontra o que vale hoje. Cada instância atende uma cidade, que é configuração e dados, não código. A demonstração usa dados fictícios de Santarém (PA).',
    highlights: [
      'A cidade é configuração e dados: nome, moeda, idioma e fuso vêm de variáveis, e um comando carrega a região inteira a partir de um pacote JSON.',
      'Regras de negócio no modelo e no banco (constraints e clean()), com testes de regressão para as falhas de permissão encontradas na refatoração.',
      'Demo de custo zero no Render: a API recria o banco a partir do pacote a cada início, então se reseta sozinha.',
    ],
    technologies: [
      'Django 6',
      'Django REST Framework',
      'React 19',
      'TypeScript',
    ],
    featured: false,
    video: {
      src: '/projects/guia-promocoes-demo.mp4',
      poster: '/projects/guia-promocoes-demo.jpg',
      caption:
        'Demonstração com dados fictícios de Santarém: o estabelecimento publica uma promoção no computador e o visitante a encontra pelo celular.',
    },
    github: 'https://github.com/pablosscosta/guia-promocoes',
    demo: 'https://guia-promocoes-web.onrender.com',
    demoNote:
      'Hospedado no plano gratuito do Render: o primeiro acesso pode levar até 1 minuto. Para conhecer o painel, use a conta de demonstração da tela de login.',
  },
  {
    id: 'whatsapp-link-generator',
    title: 'WhatsApp Link Generator',
    description:
      'Gera um link e um QR code que abrem o WhatsApp com o número certo e uma mensagem pronta. Nasceu de um caso real: numa loja em que toda a equipe divide o mesmo WhatsApp, o cliente que vem pela divulgação de um atendente chega identificado.',
    highlights: [
      'Validação do número brasileiro (DDD, celular e fixo) e montagem do link em funções puras, com testes unitários.',
      'QR code em PNG e SVG, copiar o link e compartilhar direto do celular pela Web Share API.',
      'Começa sem backend de propósito: o Django só entra quando precisar contar cliques, decisão registrada em ADR.',
    ],
    technologies: ['React 19', 'TypeScript', 'Vite', 'Web Share API'],
    featured: false,
    video: {
      src: '/projects/whatsapp-link-generator-demo.mp4',
      poster: '/projects/whatsapp-link-generator-demo.jpg',
      caption:
        'Demonstração com dados fictícios: o mesmo link gerado no computador e no celular.',
    },
    github: 'https://github.com/pablosscosta/whatsapp-link-generator',
    demo: 'https://pablosscosta.github.io/whatsapp-link-generator/',
  },
]

export function getMainProject(
  projectList: Project[] = projects,
): Project | undefined {
  return projectList.find((project) => project.featured)
}

export default projects
