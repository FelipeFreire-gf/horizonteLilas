export type HealthTopic = {
  slug: string;
  title: string;
  shortDescription: string;
  faqQuestion: string;
  faqAnswer: string;
  intro: string;
  sections: {
    title: string;
    content: string;
    bullets?: string[];
  }[];
  faqs: { question: string; answer: string }[];
  tips: string[];
};

export const healthTopics: HealthTopic[] = [
  {
    slug: "ists",
    title: "ISTs",
    shortDescription:
      "Entenda formas de prevenção, testagem e tratamento com informação confiável.",
    faqQuestion: "Quando procurar atendimento?",
    faqAnswer:
      "Sempre que houver dúvida, exposição de risco ou sintomas.",
    intro:
      "Infecções Sexualmente Transmissíveis (ISTs) são doenças que podem ser transmitidas por contato sexual. Informação correta ajuda na prevenção, no diagnóstico precoce e no tratamento sem vergonha ou medo.",
    sections: [
      {
        title: "O que são ISTs?",
        content:
          "ISTs incluem infecções como HIV, sífilis, hepatites, HPV, clamídia e gonorreia. Muitas podem não apresentar sintomas no início, por isso testagem e prevenção são fundamentais.",
        bullets: [
          "Algumas ISTs são curáveis com tratamento adequado.",
          "Outras exigem acompanhamento contínuo, mas permitem vida saudável.",
          "Ter IST não é motivo de julgamento ou exclusão.",
        ],
      },
      {
        title: "Como prevenir",
        content:
          "A prevenção combina informação, cuidado com o corpo e escolhas conscientes. Nenhum método é 100% isolado, mas juntos reduzem muito os riscos.",
        bullets: [
          "Uso correto e consistente de preservativos.",
          "Testagem periódica, especialmente ao iniciar novos relacionamentos.",
          "Vacinação quando disponível, como a do HPV e hepatite B.",
          "Diálogo aberto com parceiros sobre saúde sexual.",
        ],
      },
      {
        title: "Testagem e tratamento",
        content:
          "Buscar serviços de saúde é um ato de cuidado. UBS, CAPS, serviços de saúde escolar e clínicas especializadas oferecem atendimento gratuito pelo SUS em muitos casos.",
        bullets: [
          "Testes rápidos e laboratoriais estão disponíveis no SUS.",
          "Tratamento precoce evita complicações e novas transmissões.",
          "Profissionais de saúde têm dever de sigilo e respeito.",
        ],
      },
    ],
    faqs: [
      {
        question: "Preciso de sintomas para fazer o teste?",
        answer:
          "Não. Muitas ISTs são silenciosas. Se houve exposição de risco, o ideal é procurar orientação mesmo sem sintomas.",
      },
      {
        question: "Posso conversar com alguém na escola?",
        answer:
          "Sim. Professores, orientadores e equipe de saúde podem indicar caminhos seguros para buscar apoio.",
      },
    ],
    tips: [
      "Informação confiável protege você e quem está ao seu redor.",
      "Prevenção não é tabu — é autocuidado.",
      "Tratamento funciona melhor quanto mais cedo começar.",
    ],
  },
  {
    slug: "metodos-contraceptivos",
    title: "Métodos contraceptivos",
    shortDescription:
      "Conheça opções, eficácia e a importância de orientação profissional.",
    faqQuestion: "Existe método perfeito?",
    faqAnswer:
      "O melhor método depende da pessoa e deve ser escolhido com apoio de saúde.",
    intro:
      "Métodos contraceptivos ajudam a planejar a vida sexual com mais segurança e autonomia. Cada corpo é diferente, e a escolha deve considerar saúde, rotina e preferências pessoais.",
    sections: [
      {
        title: "Tipos de métodos",
        content:
          "Existem métodos de barreira, hormonais, comportamentais e de longa duração. Conhecer as opções facilita uma escolha informada.",
        bullets: [
          "Preservativo: protege contra ISTs e gravidez.",
          "Pílula, injetável, adesivo e anel: métodos hormonais com orientação médica.",
          "DIU e implante: métodos de longa duração.",
          "Métodos comportamentais exigem maior disciplina e conhecimento do ciclo.",
        ],
      },
      {
        title: "Eficácia e uso correto",
        content:
          "A eficácia depende do uso correto e contínuo. Orientação profissional evita erros e efeitos indesejados.",
        bullets: [
          "Nenhum método funciona sozinho se usado de forma irregular.",
          "Preservativo combinado com outro método aumenta a proteção.",
          "Efeitos colaterais devem ser acompanhados com profissional de saúde.",
        ],
      },
      {
        title: "Direitos e acesso",
        content:
          "Adolescentes têm direito a orientação em saúde sexual no SUS, com respeito à privacidade conforme a legislação e protocolos locais.",
        bullets: [
          "UBS e serviços de saúde escolar podem orientar sobre opções.",
          "Planejamento reprodutivo é parte do cuidado com a saúde.",
          "Dúvidas devem ser tiradas com profissionais, não só com redes sociais.",
        ],
      },
    ],
    faqs: [
      {
        question: "Adolescente pode usar anticoncepcional?",
        answer:
          "Sim, com avaliação de um profissional de saúde que considera o contexto clínico e orienta o método mais adequado.",
      },
      {
        question: "Preservativo sozinho é suficiente?",
        answer:
          "É muito eficaz quando usado corretamente em todas as relações e também é o único que protege contra muitas ISTs.",
      },
    ],
    tips: [
      "Escolha o método com apoio de saúde, não por pressão de outras pessoas.",
      "Combine métodos quando fizer sentido para sua proteção.",
      "Autonomia sobre o corpo começa com informação de qualidade.",
    ],
  },
  {
    slug: "consentimento",
    title: "Consentimento",
    shortDescription:
      "Consentimento precisa ser livre, claro, informado e pode ser retirado a qualquer momento.",
    faqQuestion: "Silêncio é consentimento?",
    faqAnswer:
      "Não. Consentimento precisa ser comunicado com respeito.",
    intro:
      "Consentimento é a base de qualquer relação íntima saudável. Significa concordar de forma livre, consciente e informada — e poder mudar de ideia a qualquer momento, sem culpa.",
    sections: [
      {
        title: "O que é consentimento?",
        content:
          "Consentimento é dizer sim porque quer, e não por medo, pressão, constrangimento ou obrigação. Ele precisa ser claro, entendido por todas as partes e renovado continuamente.",
        bullets: [
          "Livre: sem chantagem, ameaça ou manipulação.",
          "Informado: com compreensão do que está sendo aceito.",
          "Entusiástico: um sim genuíno, não apenas ausência de não.",
          "Revogável: pode ser retirado a qualquer momento.",
        ],
      },
      {
        title: "O que não é consentimento",
        content:
          "Algumas situações parecem ambíguas, mas não configuram consentimento válido.",
        bullets: [
          "Silêncio, hesitação ou medo.",
          "Pressão emocional ou insistência após um não.",
          "Estado de vulnerabilidade, sono ou intoxicação.",
          "Relações com desequilíbrio de poder que impedem escolha livre.",
        ],
      },
      {
        title: "Comunicação e limites",
        content:
          "Falar sobre limites fortalece relações e previne violências. Consentimento também vale para beijos, toques, fotos e conversas íntimas.",
        bullets: [
          "Perguntar é sinal de respeito, não de estranheza.",
          "Ouvir um não e aceitar imediatamente é fundamental.",
          "Limites podem mudar — e isso é normal.",
        ],
      },
    ],
    faqs: [
      {
        question: "E se a pessoa já concordou antes?",
        answer:
          "Consentimento passado não garante consentimento presente. Cada momento exige respeito e comunicação.",
      },
      {
        question: "Como recusar sem culpa?",
        answer:
          "Você não precisa justificar limites. Um não claro é suficiente e deve ser respeitado.",
      },
    ],
    tips: [
      "Respeitar limites protege você e a outra pessoa.",
      "Consentimento vale em qualquer idade e contexto.",
      "Violência nunca é culpa de quem sofre.",
    ],
  },
  {
    slug: "relacionamentos-saudaveis",
    title: "Relacionamentos saudáveis",
    shortDescription:
      "Relações seguras têm diálogo, limites, confiança e ausência de controle ou medo.",
    faqQuestion: "Ciúme é prova de amor?",
    faqAnswer:
      "Não quando vira controle, ameaça ou isolamento.",
    intro:
      "Relacionamentos saudáveis — afetivos, amorosos ou de amizade íntima — devem trazer respeito, segurança emocional e liberdade. Amor não machuca, não controla e não isola.",
    sections: [
      {
        title: "Sinais de relação saudável",
        content:
          "Uma relação positiva permite crescimento, diálogo e apoio mútuo.",
        bullets: [
          "Comunicação honesta e respeitosa.",
          "Confiança sem vigilância constante.",
          "Apoio às escolhas, estudos e amizades.",
          "Resolução de conflitos sem violência.",
        ],
      },
      {
        title: "Sinais de alerta",
        content:
          "Alguns comportamentos indicam risco e merecem atenção imediata.",
        bullets: [
          "Ciúme excessivo e controle de redes sociais.",
          "Isolamento de amigos e família.",
          "Humilhação, ameaças ou chantagem.",
          "Pressão para atos sexuais ou envio de imagens.",
        ],
      },
      {
        title: "Como buscar apoio",
        content:
          "Reconhecer sinais de violência é o primeiro passo. Você não precisa enfrentar isso sozinho.",
        bullets: [
          "Converse com alguém de confiança na escola ou em casa.",
          "Procure serviços como Ligue 180 e Disque 100.",
          "Violência em relacionamento não é normal e não é sua culpa.",
        ],
      },
    ],
    faqs: [
      {
        question: "Brigas frequentes são normais?",
        answer:
          "Desentendimentos podem acontecer, mas humilhação, medo e violência não fazem parte de um relacionamento saudável.",
      },
      {
        question: "Como ajudar um amigo em situação de risco?",
        answer:
          "Escute sem julgar, não exponha a pessoa e ajude a buscar apoio de adultos ou serviços especializados.",
      },
    ],
    tips: [
      "Relacionamento saudável não tira sua liberdade.",
      "Amor verdadeiro respeita limites.",
      "Pedir ajuda é um ato de coragem.",
    ],
  },
  {
    slug: "corpo-feminino",
    title: "Corpo Feminino",
    shortDescription:
      "Por que ainda estamos descobrindo coisas sobre o corpo feminino? Ciência, menstruação, mitos e verdades.",
    faqQuestion: "Cólica muito forte é sempre normal?",
    faqAnswer:
      "Não. Cólicas intensas podem indicar doenças, como a endometriose, e devem ser avaliadas por um profissional de saúde.",
    intro:
      "Durante muitos anos, grande parte das pesquisas médicas foi realizada principalmente com homens. Isso fez com que diversas características do corpo feminino fossem pouco estudadas, atrasando descobertas importantes sobre saúde, reprodução e anatomia. Hoje, a ciência está ampliando esses estudos para oferecer diagnósticos mais precisos, tratamentos melhores e mais qualidade de vida para as mulheres.",
    sections: [
      {
        title: "Novas descobertas sobre os nervos do sistema reprodutor",
        content:
          "Pesquisas recentes têm aprofundado o conhecimento sobre a rede de nervos da região pélvica e dos órgãos reprodutivos femininos. Um dos maiores avanços foi compreender melhor a anatomia do clitóris, que é muito maior do que sua parte visível e possui milhares de terminações nervosas. Esse conhecimento é importante para melhorar cirurgias ginecológicas, o tratamento de dores pélvicas e os estudos sobre saúde sexual feminina. Essas descobertas mostram que ainda há muito a aprender sobre o corpo da mulher.",
      },
      {
        title: "Entendendo a menstruação",
        content:
          "A menstruação acontece quando não ocorre uma gravidez. Durante o ciclo menstrual, o útero se prepara para receber um possível embrião. Se a fecundação não acontece, o revestimento interno do útero (endométrio) é eliminado junto com sangue, formando a menstruação. Cada mulher possui um ciclo diferente, normalmente entre 21 e 35 dias, e pequenas variações podem ser completamente normais.",
      },
      {
        title: "Mitos e verdades",
        content:
          "Muita informação circula sobre o ciclo menstrual. Separar mito e verdade ajuda a cuidar melhor da saúde e a buscar ajuda quando necessário.",
        bullets: [
          "Mito: \"Menstruação é sangue sujo.\" — Não. O fluxo menstrual é composto por sangue, tecido do endométrio e secreções naturais do organismo.",
          "Mito: \"Toda mulher menstrua de 28 em 28 dias.\" — Cada organismo funciona de forma diferente. Ciclos entre 21 e 35 dias são considerados normais.",
          "Mito: \"Cólica muito forte é sempre normal.\" — Cólicas intensas podem indicar doenças, como a endometriose, e devem ser avaliadas por um profissional de saúde.",
          "Verdade: É possível engravidar durante a menstruação. Embora seja menos comum, isso pode acontecer dependendo da duração do ciclo e do momento da ovulação.",
          "Verdade: O estresse pode alterar o ciclo menstrual. Mudanças emocionais podem influenciar os hormônios e causar atrasos ou adiantamentos.",
        ],
      },
      {
        title: "Conhecimento também é cuidado",
        content:
          "Conhecer o próprio corpo é um passo importante para a saúde, o bem-estar e a prevenção de doenças. Quanto mais a ciência avança nos estudos sobre o corpo feminino, mais mulheres podem receber diagnósticos precoces, tratamentos adequados e informações baseadas em evidências, ajudando a combater mitos e promover uma saúde mais completa e respeitosa.",
      },
    ],
    faqs: [
      {
        question: "Por que o corpo feminino foi menos estudado?",
        answer:
          "Por muito tempo, pesquisas médicas priorizaram corpos masculinos. Hoje a ciência amplia estudos sobre anatomia, reprodução e saúde da mulher para melhorar diagnósticos e tratamentos.",
      },
      {
        question: "Ciclos entre 21 e 35 dias são normais?",
        answer:
          "Sim. Cada organismo funciona de forma diferente, e pequenas variações podem ser completamente normais. Dúvidas deve ser conversadas com um profissional de saúde.",
      },
    ],
    tips: [
      "Conhecer o próprio corpo fortalece saúde e prevenção.",
      "Informação baseada em evidências combate mitos.",
      "Cólicas intensas merecem avaliação profissional.",
    ],
  },
  {
    slug: "ser-mulher-ato-politico",
    title: "Ser Mulher é um Ato Político",
    shortDescription:
      "Entenda o que significa a expressão e os conceitos de machismo, misoginia e feminismo.",
    faqQuestion: "Feminismo quer dizer que mulheres são superiores?",
    faqAnswer:
      "Não. O feminismo busca igualdade de direitos e oportunidades entre mulheres e homens.",
    intro:
      "A frase \"Ser mulher é um ato político\" não significa que toda mulher precise participar da política ou ter um partido. Ela representa a ideia de que, ao longo da história, as mulheres precisaram lutar para conquistar direitos básicos, como estudar, trabalhar, votar, ocupar espaços de liderança e decidir sobre suas próprias vidas. Ainda hoje, muitas mulheres enfrentam desafios relacionados à desigualdade de gênero, o que faz com que a busca por respeito, segurança e igualdade continue sendo um tema importante para a sociedade.",
    sections: [
      {
        title: "O que é machismo?",
        content:
          "O machismo é um conjunto de comportamentos, crenças e atitudes que colocam os homens em posição de superioridade em relação às mulheres. Ele afeta homens e mulheres, pois reforça estereótipos que limitam a liberdade de todos.",
        bullets: [
          "Desvalorizar a opinião de uma mulher.",
          "Dividir tarefas dizendo que \"isso é coisa de homem\" ou \"isso é coisa de mulher\".",
          "Julgar mulheres por suas roupas ou comportamento.",
          "Dificultar oportunidades de estudo, trabalho ou liderança.",
        ],
      },
      {
        title: "O que é misoginia?",
        content:
          "A misoginia é o preconceito, desprezo, aversão ou ódio direcionado às mulheres por serem mulheres. É considerada uma forma de discriminação de gênero e pode contribuir para diferentes tipos de violência contra as mulheres.",
        bullets: [
          "Ofensas e humilhações.",
          "Violência física, psicológica ou sexual.",
          "Assédio.",
          "Discriminação no ambiente de trabalho ou na escola.",
          "Ataques e discursos de ódio nas redes sociais.",
        ],
      },
      {
        title: "O que é feminismo?",
        content:
          "O feminismo é um movimento social que busca a igualdade de direitos e oportunidades entre mulheres e homens. Seu objetivo é promover uma sociedade mais justa, onde todas as pessoas tenham os mesmos direitos e oportunidades, independentemente do gênero.",
        bullets: [
          "Combate à violência contra as mulheres.",
          "Igualdade de oportunidades na educação e no trabalho.",
          "Respeito à autonomia e às escolhas das mulheres.",
          "Direitos políticos, sociais e econômicos.",
          "Redução das desigualdades de gênero.",
        ],
      },
      {
        title: "Como esses temas se relacionam?",
        content:
          "Machismo e misoginia contribuem para manter desigualdades e situações de violência contra as mulheres. O feminismo surge como um movimento que busca enfrentar essas desigualdades por meio da conscientização, da defesa dos direitos humanos e da promoção da igualdade. Compreender esses conceitos ajuda a identificar preconceitos, combater informações falsas e construir relações baseadas no respeito e na equidade.",
      },
      {
        title: "Respeito transforma a sociedade",
        content:
          "Promover a igualdade de gênero não significa retirar direitos de ninguém. Significa garantir que todas as pessoas possam viver com dignidade, segurança, liberdade e respeito. Conhecimento, diálogo e empatia são ferramentas fundamentais para combater preconceitos e construir uma sociedade mais justa para todos.",
      },
    ],
    faqs: [
      {
        question: "\"Ser mulher é um ato político\" significa entrar em um partido?",
        answer:
          "Não. A expressão fala sobre a luta histórica por direitos básicos — estudar, trabalhar, votar, liderar e decidir sobre a própria vida — e a continuidade dessa busca por respeito e igualdade.",
      },
      {
        question: "Machismo só prejudica mulheres?",
        answer:
          "Não. O machismo reforça estereótipos que limitam a liberdade de homens e mulheres, afetando relações, oportunidades e o bem-estar de todos.",
      },
    ],
    tips: [
      "Respeito e igualdade não tiram direitos de ninguém.",
      "Conhecer os conceitos ajuda a combater preconceitos.",
      "Diálogo e empatia constroem uma sociedade mais justa.",
    ],
  },
];

export function getHealthTopic(slug: string) {
  return healthTopics.find((topic) => topic.slug === slug);
}

export const healthBlocks = healthTopics.map((topic) => ({
  title: topic.title,
  text: topic.shortDescription,
  faq: `${topic.faqQuestion} ${topic.faqAnswer}`,
  href: `/saude/${topic.slug}`,
}));
