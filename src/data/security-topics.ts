export type SecurityTopic = {
  slug: string;
  title: string;
  shortDescription: string;
  intro: string;
  sections: {
    title: string;
    content: string;
    bullets?: string[];
  }[];
  tips: string[];
};

export const securityTopics: SecurityTopic[] = [
  {
    slug: "identificar-violencia",
    title: "Como Identificar Situações de Violência",
    shortDescription:
      "A violência nem sempre deixa marcas visíveis. Saiba reconhecer sinais e formas de violência.",
    intro:
      "A violência nem sempre deixa marcas visíveis. Ela pode acontecer de diversas formas e afetar pessoas de qualquer idade, gênero ou classe social. Saber reconhecer os sinais é um passo importante para buscar ajuda, oferecer apoio e contribuir para uma sociedade mais segura.",
    sections: [
      {
        title: "Violência Física",
        content:
          "É a forma mais conhecida e acontece quando há agressões ao corpo da vítima.",
        bullets: [
          "Exemplos: empurrões, tapas, socos e chutes; queimaduras ou cortes provocados; estrangulamento; uso de objetos para machucar.",
          "Sinais de alerta: hematomas frequentes com explicações contraditórias; medo constante de uma pessoa específica; mudanças bruscas de comportamento após discussões.",
        ],
      },
      {
        title: "Violência Psicológica",
        content:
          "Ocorre quando alguém tenta controlar, humilhar ou diminuir outra pessoa, prejudicando sua autoestima e saúde mental.",
        bullets: [
          "Exemplos: humilhações e insultos constantes; chantagem emocional; ameaças; controle excessivo sobre amizades, roupas ou rotina; isolamento da família e dos amigos.",
          "Sinais de alerta: baixa autoestima; ansiedade ou medo constante; sensação de culpa por tudo; dificuldade em tomar decisões sem autorização.",
        ],
      },
      {
        title: "Violência Sexual",
        content:
          "É qualquer ato sexual realizado sem consentimento ou quando a pessoa é obrigada, coagida ou manipulada. O consentimento deve ser livre, consciente e pode ser retirado a qualquer momento. O silêncio ou o medo não significam consentimento.",
        bullets: [
          "Exemplos: toques sem permissão; pressão para manter relações sexuais; compartilhamento de imagens íntimas sem autorização; assédio sexual.",
        ],
      },
      {
        title: "Violência Patrimonial",
        content:
          "Acontece quando alguém controla ou destrói bens e recursos financeiros da vítima.",
        bullets: [
          "Exemplos: quebrar objetos pessoais; esconder documentos; impedir a pessoa de trabalhar; controlar totalmente o dinheiro da vítima.",
        ],
      },
      {
        title: "Violência Moral",
        content:
          "Consiste em atitudes que atacam a honra e a reputação da vítima.",
        bullets: [
          "Exemplos: calúnia; difamação; injúrias; espalhar boatos para humilhar alguém.",
        ],
      },
      {
        title: "Violência Digital",
        content:
          "Com o uso da internet, novas formas de violência surgiram.",
        bullets: [
          "Exemplos: cyberbullying; divulgação de fotos ou vídeos íntimos sem autorização; perseguição online (stalking); criação de perfis falsos para humilhar ou ameaçar alguém.",
        ],
      },
      {
        title: "Sinais gerais de que algo pode estar acontecendo",
        content:
          "Nem sempre a vítima conta o que está vivendo. Alguns sinais podem indicar que ela precisa de ajuda.",
        bullets: [
          "Medo excessivo de determinada pessoa.",
          "Isolamento social.",
          "Mudanças repentinas de humor.",
          "Queda no rendimento escolar ou no trabalho.",
          "Tristeza constante.",
          "Lesões frequentes.",
          "Controle excessivo por parte do parceiro, familiar ou responsável.",
        ],
      },
      {
        title: "Como ajudar",
        content:
          "Se você perceber que alguém pode estar sofrendo violência, aja com cuidado e respeito.",
        bullets: [
          "Ouça sem julgar ou culpabilizar a vítima.",
          "Respeite o tempo da pessoa para falar.",
          "Incentive a busca por ajuda de familiares, escola, profissionais de saúde ou autoridades competentes.",
          "Em situações de risco imediato, procure os serviços de emergência.",
        ],
      },
    ],
    tips: [
      "A violência nunca é culpa da vítima.",
      "Toda pessoa merece viver com respeito, segurança e dignidade.",
      "Reconhecer os sinais é o primeiro passo para interromper ciclos de abuso.",
    ],
  },
  {
    slug: "ajudar-com-seguranca",
    title: "Como Ajudar Alguém com Segurança",
    shortDescription:
      "Ver alguém em situação de violência pode gerar vontade de agir. Ajude protegendo a vítima e você também.",
    intro:
      "Ver uma pessoa passando por uma situação de violência pode gerar medo, preocupação e vontade de agir imediatamente. No entanto, ajudar com segurança é essencial para proteger tanto a vítima quanto quem oferece apoio.",
    sections: [
      {
        title: "Ouça sem julgar",
        content:
          "Se alguém decidir contar o que está acontecendo, escute com atenção e respeito. Evite fazer críticas, duvidar da história ou culpabilizar a vítima. Frases como \"Eu acredito em você\", \"Você não está sozinha(o)\" e \"Estou aqui para ajudar\" podem fazer a diferença.",
      },
      {
        title: "Respeite o tempo da pessoa",
        content:
          "Nem sempre a vítima consegue denunciar ou sair da situação imediatamente. Cada pessoa enfrenta desafios diferentes, como medo, dependência financeira ou preocupação com familiares. Ofereça apoio sem pressionar decisões que ela ainda não está preparada para tomar.",
      },
      {
        title: "Não exponha a pessoa",
        content:
          "Evite compartilhar a história em redes sociais, grupos da escola ou com pessoas que não precisam saber. Exposição indevida pode aumentar o risco e o sofrimento da vítima.",
      },
      {
        title: "Ajude a buscar redes de apoio",
        content:
          "Incentive a conversa com adultos de confiança, equipe da escola, serviços de saúde ou canais oficiais de denúncia. Ofereça companhia, se for seguro, para procurar atendimento.",
        bullets: [
          "Ligue 180 — Central de Atendimento à Mulher.",
          "Disque 100 — Direitos Humanos.",
          "190 — Polícia Militar, em emergência.",
          "Orientação escolar, CRAS, CREAS ou Conselho Tutelar.",
        ],
      },
      {
        title: "Em caso de risco imediato",
        content:
          "Se houver perigo concreto à integridade física, priorize a segurança: saia de locais de risco, busque um adulto responsável e acione a Polícia Militar (190) ou o SAMU (192), se necessário.",
      },
    ],
    tips: [
      "Ajudar não significa resolver tudo sozinho.",
      "O respeito ao tempo e à privacidade da vítima é parte do cuidado.",
      "Em emergência, priorize a segurança e acione autoridades.",
    ],
  },
  {
    slug: "direitos-das-vitimas",
    title: "Direitos das Vítimas",
    shortDescription:
      "Toda pessoa que sofre violência tem direito à proteção, ao respeito e ao acesso à Justiça.",
    intro:
      "Toda pessoa que sofre qualquer forma de violência tem direito à proteção, ao respeito e ao acesso à Justiça. Conhecer esses direitos é importante para que vítimas e pessoas próximas saibam que não estão sozinhas e que existem formas de buscar apoio.",
    sections: [
      {
        title: "Direito à proteção",
        content:
          "A vítima tem o direito de receber proteção quando estiver em situação de risco. Dependendo do caso, as autoridades podem adotar medidas para aumentar sua segurança e reduzir o contato com o agressor.",
      },
      {
        title: "Direito ao atendimento humanizado",
        content:
          "Quem sofre violência deve ser atendido com respeito, sigilo e sem julgamentos. Profissionais da saúde, da educação, da assistência social e da segurança pública devem oferecer acolhimento e orientação adequada.",
      },
      {
        title: "Direito à saúde",
        content:
          "A vítima pode procurar atendimento em unidades de saúde para receber cuidados médicos, apoio psicológico e outros serviços necessários para sua recuperação física e emocional.",
      },
      {
        title: "Direito de registrar a ocorrência",
        content:
          "Toda vítima tem o direito de denunciar a violência às autoridades competentes. O registro da ocorrência é uma forma de buscar proteção e dar início às medidas legais cabíveis.",
      },
      {
        title: "Direito à informação",
        content:
          "A vítima tem o direito de receber informações claras sobre seus direitos, os serviços disponíveis e o andamento dos procedimentos relacionados ao seu caso.",
      },
      {
        title: "Direito ao apoio psicológico e social",
        content:
          "Além do atendimento médico, muitas vítimas podem contar com acompanhamento psicológico e assistência social para ajudar na superação dos impactos causados pela violência.",
      },
      {
        title: "Direito à privacidade",
        content:
          "A identidade e as informações pessoais da vítima devem ser tratadas com confidencialidade, sempre que previsto em lei, evitando exposição desnecessária.",
      },
      {
        title: "Medidas de proteção",
        content:
          "Em casos previstos na legislação, especialmente em situações de violência doméstica e familiar, a Justiça pode determinar medidas para proteger a vítima, como restringir a aproximação ou o contato do agressor.",
      },
    ],
    tips: [
      "Você não está sozinha(o). Buscar ajuda é um ato de coragem.",
      "Proteção e respeito são direitos de todas as pessoas.",
      "Ninguém deve enfrentar a violência sozinho.",
    ],
  },
  {
    slug: "telefones-uteis",
    title: "Telefones Úteis",
    shortDescription:
      "Canais de emergência, denúncia e apoio disponíveis 24 horas ou no horário escolar.",
    intro:
      "Em situações de violência, risco ou dúvida, estes canais podem orientar, acolher e intervir. Em perigo imediato, priorize ligar para a emergência.",
    sections: [
      {
        title: "Emergência",
        content:
          "Use estes números quando houver risco imediato à vida ou à integridade física.",
        bullets: [
          "190 — Polícia Militar.",
          "192 — SAMU (urgência médica).",
        ],
      },
      {
        title: "Denúncia e direitos humanos",
        content:
          "Canais gratuitos e, em geral, disponíveis 24 horas.",
        bullets: [
          "Ligue 180 — Central de Atendimento à Mulher.",
          "Disque 100 — Denúncias de violações de direitos humanos.",
        ],
      },
      {
        title: "Rede escolar e social",
        content:
          "No dia a dia, a escola e os serviços públicos locais também fazem parte da rede de apoio.",
        bullets: [
          "Equipe pedagógica e orientação escolar — horário escolar.",
          "UBS — atenção básica à saúde.",
          "CRAS / CREAS — assistência social.",
          "Conselho Tutelar — proteção de crianças e adolescentes.",
        ],
      },
    ],
    tips: [
      "Em risco imediato, ligue 190.",
      "Anote ou salve estes números no celular, se for seguro.",
      "Você também pode pedir ajuda a um adulto de confiança.",
    ],
  },
  {
    slug: "passo-a-passo-apoio",
    title: "Passo a Passo para Buscar Apoio",
    shortDescription:
      "Pedir ajuda pode parecer difícil, mas ninguém precisa enfrentar a violência sozinho.",
    intro:
      "Pedir ajuda pode parecer difícil, mas ninguém precisa enfrentar uma situação de violência sozinho. Buscar apoio é um direito e pode ser o primeiro passo para recuperar a segurança e o bem-estar.",
    sections: [
      {
        title: "1. Reconheça a situação",
        content:
          "Se você está sofrendo agressões físicas, ameaças, humilhações, controle excessivo, assédio ou qualquer outra forma de violência, saiba que isso não é normal e não é culpa sua.",
      },
      {
        title: "2. Converse com alguém de confiança",
        content:
          "Procure uma pessoa em quem você confia. Falar sobre o que está acontecendo pode ajudar a encontrar soluções e diminuir o sentimento de isolamento.",
        bullets: [
          "Um familiar.",
          "Um amigo.",
          "Um professor ou orientador escolar.",
          "Um psicólogo.",
          "Outro adulto de confiança.",
        ],
      },
      {
        title: "3. Procure um serviço de apoio",
        content:
          "Existem profissionais preparados para oferecer acolhimento, orientação e proteção.",
        bullets: [
          "Unidade Básica de Saúde (UBS).",
          "Hospital ou pronto atendimento, se houver necessidade.",
          "CRAS ou CREAS.",
          "Conselho Tutelar (para crianças e adolescentes).",
          "Delegacia, especialmente em casos de violência ou ameaças.",
        ],
      },
      {
        title: "4. Registre o que aconteceu (quando for seguro)",
        content:
          "Se possível e sem colocar sua segurança em risco, anote datas, horários e acontecimentos importantes. Essas informações podem ser úteis caso você decida fazer uma denúncia.",
      },
      {
        title: "5. Em caso de perigo imediato",
        content:
          "Se houver risco à sua integridade física ou à de outra pessoa, procure um local seguro e acione os serviços de emergência pelo 190 (Polícia Militar) ou 192 (SAMU), se houver necessidade de atendimento médico.",
      },
      {
        title: "6. Continue buscando apoio",
        content:
          "A recuperação pode levar tempo. O acompanhamento psicológico, o apoio de familiares, amigos e profissionais podem ajudar a fortalecer a confiança e a reconstruir a sensação de segurança.",
      },
    ],
    tips: [
      "Você merece viver com respeito, segurança e dignidade.",
      "Pedir ajuda não é sinal de fraqueza, mas de coragem.",
      "Existem pessoas e serviços preparados para acolher, orientar e proteger.",
    ],
  },
];

export function getSecurityTopic(slug: string) {
  return securityTopics.find((topic) => topic.slug === slug);
}

export const securityBlocks = securityTopics.map((topic) => ({
  title: topic.title,
  text: topic.shortDescription,
  href: `/seguranca/${topic.slug}`,
}));
