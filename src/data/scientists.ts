export type Scientist = {
  slug: string;
  name: string;
  area: string;
  image: string;
  shortText: string;
  intro: string;
  sections: {
    title: string;
    content: string;
    bullets?: string[];
  }[];
  tips: string[];
};

export const scientists: Scientist[] = [
  {
    slug: "jaqueline-goes-de-jesus",
    name: "Jaqueline Goes de Jesus",
    area: "Biomedicina e genética",
    image: "/scientists/jaqueline-goes.png",
    shortText:
      "Participou do sequenciamento do genoma do coronavírus no Brasil, fortalecendo a resposta científica nacional.",
    intro:
      "Jaqueline Goes de Jesus é biomédica, doutora em Patologia Humana e pesquisadora brasileira. Seu trabalho envolve áreas como genética, epidemiologia, biologia molecular e vigilância de doenças infecciosas. Ela ganhou destaque nacional e internacional em 2020 ao participar do grupo de cientistas que realizou o sequenciamento genético do novo coronavírus no Brasil em tempo recorde, poucos dias após a confirmação do primeiro caso no país.",
    sections: [
      {
        title: "Sua contribuição para a ciência",
        content:
          "O sequenciamento genético permite identificar as características de um vírus e acompanhar suas mudanças ao longo do tempo. O trabalho de Jaqueline ajudou pesquisadores e autoridades de saúde.",
        bullets: [
          "Entender melhor a circulação do vírus no Brasil.",
          "Acompanhar novas variantes.",
          "Auxiliar no desenvolvimento de estratégias de prevenção e controle.",
          "Fortalecer a importância da pesquisa científica brasileira.",
        ],
      },
      {
        title: "Relação com a Biomedicina",
        content:
          "A trajetória de Jaqueline mostra como a Biomedicina une diferentes áreas.",
        bullets: [
          "Genética: estudo do DNA e das informações biológicas dos organismos.",
          "Biologia molecular: análise de processos dentro das células.",
          "Diagnóstico laboratorial: identificação de doenças.",
          "Pesquisa científica: desenvolvimento de conhecimentos para melhorar a saúde.",
        ],
      },
      {
        title: "Representatividade feminina na ciência",
        content:
          "Jaqueline também representa a presença das mulheres brasileiras na ciência, mostrando a importância da diversidade nos espaços de pesquisa. Sua carreira incentiva jovens, especialmente meninas, a conhecerem áreas científicas e perceberem que também podem ocupar lugares de destaque em laboratórios e universidades.",
      },
      {
        title: "Curiosidade",
        content:
          "Antes de se tornar conhecida pelo trabalho com a COVID-19, Jaqueline já atuava em pesquisas sobre vírus, doenças infecciosas e vigilância genômica, contribuindo para a compreensão de como os agentes causadores de doenças se espalham e evoluem.",
      },
    ],
    tips: [
      "Ciência também é resposta rápida em momentos de crise.",
      "A pesquisa brasileira faz diferença para a saúde pública.",
      "Diversidade nos laboratórios fortalece descobertas e inspira novas gerações.",
    ],
  },
  {
    slug: "sonia-guimaraes",
    name: "Sônia Guimarães",
    area: "Física",
    image: "/scientists/sonia-guimaraes.png",
    shortText:
      "Primeira mulher negra brasileira doutora em Física, referência em educação científica e representatividade.",
    intro:
      "Sônia Guimarães é física, pesquisadora e professora brasileira. Ela foi a primeira mulher negra a conquistar um doutorado em Física no Brasil e também a primeira mulher negra professora do Instituto Tecnológico de Aeronáutica (ITA). Sua carreira é marcada pela busca por conhecimento e pela superação de barreiras sociais e acadêmicas que dificultavam a presença de mulheres negras nas áreas de ciência e tecnologia.",
    sections: [
      {
        title: "Sua contribuição para a Física",
        content:
          "Sônia é especialista em materiais eletrônicos e semicondutores, área da Física que estuda materiais com propriedades importantes para o desenvolvimento de tecnologias modernas, como componentes eletrônicos utilizados em diversos equipamentos. Suas pesquisas contribuíram para avanços tecnológicos e para o desenvolvimento científico brasileiro, aproximando a Física de aplicações práticas na indústria e na tecnologia.",
      },
      {
        title: "Representatividade feminina e negra na ciência",
        content:
          "Além de cientista, Sônia Guimarães se tornou um símbolo de representatividade, mostrando que mulheres negras podem ocupar espaços de destaque em áreas historicamente dominadas por homens. Sua trajetória ajuda a combater ideias preconceituosas de que determinadas áreas, como Matemática, Física e Engenharia, seriam menos acessíveis para mulheres.",
      },
      {
        title: "Importância para novas gerações",
        content:
          "Sônia utiliza sua história para incentivar jovens, principalmente meninas, a seguirem carreiras científicas e acreditarem no próprio potencial. Sua vida demonstra como a ciência precisa de diversidade para criar novas descobertas e soluções.",
      },
    ],
    tips: [
      "Representatividade abre caminhos para quem vem depois.",
      "Física e tecnologia também são espaços para mulheres negras.",
      "Acreditar no próprio potencial é parte da formação científica.",
    ],
  },
  {
    slug: "nise-da-silveira",
    name: "Nise da Silveira",
    area: "Psiquiatria",
    image: "/scientists/nise-silveira.png",
    shortText:
      "Transformou o cuidado em saúde mental ao defender acolhimento, arte e respeito à dignidade humana.",
    intro:
      "Nise da Silveira foi médica psiquiatra e pesquisadora brasileira, nascida em Maceió (AL). Ela se destacou por questionar os métodos tradicionais de tratamento psiquiátrico de sua época e defender uma visão mais acolhedora dos pacientes.",
    sections: [
      {
        title: "Sua contribuição para a Psiquiatria",
        content:
          "Durante sua atuação no Centro Psiquiátrico Pedro II, no Rio de Janeiro, Nise desenvolveu uma abordagem baseada na Terapia Ocupacional, utilizando atividades como pintura, desenho e modelagem como formas de expressão e tratamento. Ela acreditava que a arte poderia ajudar a compreender o mundo interno dos pacientes, valorizando suas emoções, criatividade e individualidade, em vez de tratá-los apenas como diagnósticos.",
      },
      {
        title: "Museu de Imagens do Inconsciente",
        content:
          "Em 1952, Nise fundou o Museu de Imagens do Inconsciente, criado a partir das obras produzidas pelos pacientes nos ateliês terapêuticos. O espaço se tornou um importante centro de pesquisa sobre arte, psiquiatria e expressão humana.",
      },
      {
        title: "Humanização da saúde mental",
        content:
          "Sua trajetória ajudou a mudar a visão sobre pessoas com sofrimento psíquico, defendendo que elas deveriam ser tratadas com dignidade, cuidado e respeito. Seu trabalho contribuiu para novas formas de pensar a assistência psiquiátrica no Brasil.",
      },
      {
        title: "Representatividade feminina na ciência",
        content:
          "Além de sua contribuição científica, Nise representa a importância das mulheres na Medicina e na pesquisa brasileira. Em uma época em que poucas mulheres ocupavam espaços acadêmicos e científicos, ela construiu uma carreira marcada pela inovação e pela defesa dos direitos dos pacientes.",
      },
      {
        title: "Importância para novas gerações",
        content:
          "Nise da Silveira mostrou que a ciência também envolve empatia, criatividade e compreensão humana. Sua história inspira profissionais da saúde a buscar tratamentos mais respeitosos e inclusivos.",
      },
    ],
    tips: [
      "Ciência e empatia podem caminhar juntas.",
      "Cuidado em saúde mental exige dignidade e respeito.",
      "Arte e expressão também fazem parte do cuidado.",
    ],
  },
];

export function getScientist(slug: string) {
  return scientists.find((scientist) => scientist.slug === slug);
}
