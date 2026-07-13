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
