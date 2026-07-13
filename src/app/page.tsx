"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { healthBlocks } from "@/data/health-topics";

const navItems = [
  { label: "Mulheres na Ciência", shortLabel: "Ciência", href: "#ciencia" },
  { label: "Saúde Sexual", shortLabel: "Saúde Sexual", href: "#saude" },
  { label: "Segurança", shortLabel: "Segurança", href: "#seguranca" },
  {
    label: "Conscientização Masculina",
    shortLabel: "Consc. Masculina",
    href: "#conscientizacao",
  },
  { label: "Rede de Apoio", shortLabel: "Apoio", href: "#apoio" },
];

const pillars = [
  {
    title: "Respeito",
    icon: "❤",
    before: "Promovendo o respeito às diferenças e a cultura da ",
    bold: "empatia",
    after: ".",
  },
  {
    title: "Igualdade",
    icon: "=",
    before: "Todos têm os mesmos direitos. Igualdade é construir juntos.",
    bold: "",
    after: "",
  },
  {
    title: "Saúde",
    icon: "♥",
    before: "Cuidar da mente e do corpo é essencial. Você importa!",
    bold: "",
    after: "",
  },
  {
    title: "Segurança",
    icon: "🛡",
    before: "Informação e prevenção para um ambiente seguro para todos.",
    bold: "",
    after: "",
  },
  {
    title: "Cidadania",
    icon: "👥",
    before: "Participar, informar-se e transformar a realidade ",
    bold: "ao seu redor",
    after: ".",
  },
];

const areas = [
  {
    icon: "🔬",
    title: "Mulheres na Ciência",
    text: "Histórias de cientistas brasileiras e suas contribuições.",
    href: "#ciencia",
  },
  {
    icon: "❤️",
    title: "Saúde Sexual",
    text: "Informação objetiva sobre cuidado, consentimento e prevenção.",
    href: "#saude",
  },
  {
    icon: "🛡️",
    title: "Segurança",
    text: "Orientações para identificar riscos e buscar ajuda.",
    href: "#seguranca",
  },
  {
    icon: "🚹",
    title: "Conscientização Masculina",
    text: "Diálogos sobre respeito, igualdade e masculinidade saudável.",
    href: "#conscientizacao",
  },
  {
    icon: "📍",
    title: "Rede de Apoio",
    text: "Contatos, serviços e canais de denúncia.",
    href: "#apoio",
  },
];

const scientists = [
  {
    name: "Jaqueline Goes de Jesus",
    area: "Biomedicina e genética",
    image: "/scientists/jaqueline-goes.png",
    text: "Participou do sequenciamento do genoma do coronavírus no Brasil, fortalecendo a resposta científica nacional.",
  },
  {
    name: "Sônia Guimarães",
    area: "Física",
    image: "/scientists/sonia-guimaraes.png",
    text: "Primeira mulher negra brasileira doutora em Física, referência em educação científica e representatividade.",
  },
  {
    name: "Nise da Silveira",
    area: "Psiquiatria",
    image: "/scientists/nise-silveira.png",
    text: "Transformou o cuidado em saúde mental ao defender acolhimento, arte e respeito à dignidade humana.",
  },
];

const supportCards = [
  "Como identificar situações de violência",
  "Como ajudar alguém com segurança",
  "Direitos das vítimas",
  "Telefones úteis",
  "Passo a passo para buscar apoio",
];

const awarenessQuestions = [
  {
    question: "O que é igualdade de gênero?",
    answer:
      "É garantir respeito, oportunidades e direitos sem limitar pessoas por estereótipos.",
  },
  {
    question: "Como agir diante de uma situação de violência?",
    answer:
      "Não incentive exposição da vítima, ofereça apoio, busque um adulto ou serviço responsável e acione canais de ajuda.",
  },
  {
    question: "O que é masculinidade saudável?",
    answer:
      "É viver emoções, amizades e conflitos sem violência, controle ou pressão para provar força.",
  },
];

const supportServices = [
  ["Ligue 180", "Central de Atendimento à Mulher", "24 horas"],
  ["Disque 100", "Direitos humanos e violações", "24 horas"],
  ["190", "Polícia Militar em emergência", "24 horas"],
  ["Escola", "Equipe pedagógica e orientação", "Horário escolar"],
];

const quizzes = [
  {
    question:
      "Qual cientista brasileira ajudou no sequenciamento do coronavírus?",
    options: ["Nise da Silveira", "Jaqueline Goes de Jesus", "Sônia Guimarães"],
    correctIndex: 1,
    correctMsg: "Resposta correta! Ciência também é representatividade.",
    wrongMsg: "Quase! A resposta correta é Jaqueline Goes de Jesus.",
  },
  {
    question: "Quem foi a primeira mulher negra brasileira doutora em Física?",
    options: ["Jaqueline Goes de Jesus", "Sônia Guimarães", "Nise da Silveira"],
    correctIndex: 1,
    correctMsg: "Isso mesmo! Sônia Guimarães é referência em ciência e educação.",
    wrongMsg: "Quase! A resposta correta é Sônia Guimarães.",
  },
  {
    question:
      "Qual cientista transformou o cuidado em saúde mental com arte e acolhimento?",
    options: ["Nise da Silveira", "Sônia Guimarães", "Jaqueline Goes de Jesus"],
    correctIndex: 0,
    correctMsg: "Correto! Nise da Silveira revolucionou a psiquiatria no Brasil.",
    wrongMsg: "Quase! A resposta correta é Nise da Silveira.",
  },
  {
    question: "O que significa consentimento em um relacionamento?",
    options: [
      "Concordar uma vez e nunca mais mudar de ideia",
      "Decidir livremente, com clareza e sem pressão",
      "Ficar em silêncio para não causar constrangimento",
    ],
    correctIndex: 1,
    correctMsg: "Perfeito! Consentimento é livre, informado e pode ser retirado.",
    wrongMsg: "Quase! Consentimento precisa ser livre, claro e sem pressão.",
  },
  {
    question: "Qual atitude ajuda a construir um ambiente escolar mais seguro?",
    options: [
      "Ignorar situações de violência para não criar conflito",
      "Escutar, acolher e buscar ajuda de adultos responsáveis",
      "Expor a vítima publicamente para chamar atenção",
    ],
    correctIndex: 1,
    correctMsg: "Exato! Acolher e buscar apoio faz toda a diferença.",
    wrongMsg: "Quase! O ideal é escutar, acolher e buscar ajuda responsável.",
  },
];

export default function Home() {
  const [darkMode, setDarkMode] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizAnswer, setQuizAnswer] = useState<number | null>(null);

  const currentQuiz = quizzes[quizIndex];

  const changeQuiz = (direction: "prev" | "next") => {
    setQuizAnswer(null);
    setQuizIndex((index) => {
      if (direction === "prev") {
        return index === 0 ? quizzes.length - 1 : index - 1;
      }

      return index === quizzes.length - 1 ? 0 : index + 1;
    });
  };

  const filteredAreas = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) {
      return areas;
    }

    return areas.filter((area) =>
      `${area.title} ${area.text}`.toLowerCase().includes(query),
    );
  }, [search]);

  return (
    <main
      className={`min-h-screen transition-colors duration-300 ${
        darkMode
          ? "dark bg-[#12081c] text-[#f9f5ff]"
          : "bg-white text-[#1a0a2e]"
      }`}
    >
      <header
        className={`sticky top-0 z-50 border-b backdrop-blur-xl ${
          darkMode
            ? "border-white/10 bg-[#12081c]/90"
            : "border-purple-100 bg-white/95"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 py-3">
          <div className="flex items-center justify-between gap-3 lg:gap-4">
            <a
              href="#inicio"
              onClick={() => setMenuOpen(false)}
              className={`font-heading shrink-0 text-base font-bold sm:text-lg ${
                darkMode ? "text-white" : "text-[#2d0f4a]"
              }`}
            >
              Horizonte Lilás
            </a>

            <nav className="hidden min-w-0 flex-1 flex-nowrap items-center justify-center gap-0.5 text-[11px] font-semibold lg:flex md:text-xs xl:gap-1 xl:text-sm 2xl:gap-1.5 2xl:text-sm">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={`shrink-0 whitespace-nowrap rounded-full px-2 py-1.5 transition xl:px-2.5 ${
                    darkMode
                      ? "text-purple-100 hover:bg-white/10 hover:text-white"
                      : "text-slate-800 hover:bg-purple-100 hover:text-[#7B2CBF]"
                  }`}
                >
                  <span className="2xl:hidden">{item.shortLabel}</span>
                  <span className="hidden 2xl:inline">{item.label}</span>
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <label className="relative hidden lg:block lg:w-28 xl:w-44">
                <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm">
                  🔎
                </span>
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Pesquisar"
                  className={`w-full rounded-full border px-9 py-2 text-sm outline-none transition focus:border-[#7B2CBF] focus:ring-4 focus:ring-purple-100 ${
                    darkMode
                      ? "border-white/20 bg-white/10 text-white placeholder:text-purple-200"
                      : "border-purple-100 bg-white text-slate-900 placeholder:text-slate-400"
                  }`}
                />
              </label>
              <button
                type="button"
                onClick={() => setDarkMode((mode) => !mode)}
                className={`grid size-10 place-items-center rounded-full text-lg transition ${
                  darkMode
                    ? "bg-white/10 hover:bg-white/20"
                    : "bg-purple-100 hover:bg-[#C77DFF]"
                }`}
                aria-label="Alternar modo claro e escuro"
              >
                {darkMode ? "☀️" : "🌙"}
              </button>
              <button
                type="button"
                onClick={() => setMenuOpen((open) => !open)}
                className={`grid size-10 place-items-center rounded-full text-xl font-bold transition lg:hidden ${
                  darkMode
                    ? "bg-white/10 hover:bg-white/20"
                    : "bg-purple-100 text-[#7B2CBF] hover:bg-[#C77DFF] hover:text-white"
                }`}
                aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
                aria-expanded={menuOpen}
              >
                {menuOpen ? "✕" : "☰"}
              </button>
            </div>
          </div>

          {menuOpen && (
            <nav
              className={`mt-4 flex flex-col gap-1 border-t pt-4 lg:hidden ${
                darkMode ? "border-white/10" : "border-purple-100"
              }`}
            >
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`rounded-xl px-3 py-3 text-sm font-semibold transition ${
                    darkMode
                      ? "text-purple-100 hover:bg-white/10"
                      : "text-slate-800 hover:bg-purple-50"
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <label className="relative mt-2 block">
                <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm">
                  🔎
                </span>
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Pesquisar"
                  className={`w-full rounded-full border px-9 py-3 text-sm outline-none transition focus:border-[#7B2CBF] focus:ring-4 focus:ring-purple-100 ${
                    darkMode
                      ? "border-white/20 bg-white/10 text-white placeholder:text-purple-200"
                      : "border-purple-100 bg-white text-slate-900 placeholder:text-slate-400"
                  }`}
                />
              </label>
            </nav>
          )}
        </div>
      </header>

      <section
        id="inicio"
        className={`relative overflow-hidden ${
          darkMode ? "bg-[#1a0f28]" : "bg-[#f4ecff]"
        }`}
      >
        <div
          className={`absolute inset-0 ${
            darkMode
              ? "bg-gradient-to-br from-[#2a1540] via-[#3d2060] to-[#4a2868]"
              : "bg-gradient-to-br from-[#f7efff] via-[#efe4ff] to-[#e4d4ff]"
          }`}
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-4 pb-20 pt-10 sm:pb-24 sm:pt-14 lg:grid-cols-[1fr_1.05fr] lg:gap-6 lg:pb-28">
          <div className="relative z-10 max-w-xl">
            <h1
              className={`font-heading text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl ${
                darkMode ? "text-white" : "text-[#5b1f8f]"
              }`}
            >
              O Horizonte Lilás
            </h1>
            <p
              className={`mt-4 text-lg font-medium leading-8 sm:text-xl ${
                darkMode ? "text-purple-100" : "text-[#6b3a9a]"
              }`}
            >
              informação, respeito e acolhimento constroem um futuro melhor.
            </p>
            <p
              className={`mt-5 text-base leading-7 sm:text-[17px] ${
                darkMode ? "text-purple-200" : "text-[#5a3d78]"
              }`}
            >
              Conscientização, apoio para jovens e pesquisas científicas. Aqui
              você encontra informações confiáveis sobre respeito, igualdade,
              saúde, segurança e cidadania, incentivando a prevenção da violência
              e a construção de um ambiente escolar mais acolhedor e informado.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href="#ciencia"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#7B2CBF] px-6 py-3.5 text-center font-bold text-white shadow-lg shadow-purple-300/40 transition hover:-translate-y-0.5 hover:bg-[#6823a3]"
              >
                <span aria-hidden>📖</span>
                Saiba Mais
              </a>
              <a
                href="#apoio"
                className={`inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#7B2CBF] px-6 py-3.5 text-center font-bold transition hover:-translate-y-0.5 ${
                  darkMode
                    ? "bg-transparent text-purple-100 hover:bg-white/10"
                    : "bg-white text-[#7B2CBF] hover:bg-purple-50"
                }`}
              >
                <span aria-hidden>▶</span>
                Como Podemos Ajudar
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] sm:aspect-[16/11] lg:rounded-[2.5rem]">
              <Image
                src="/hero-youth.jpg"
                alt="Jovens olhando juntos para o horizonte ao pôr do sol"
                fill
                priority
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 52vw"
              />
            </div>
          </div>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 leading-none">
          <svg
            viewBox="0 0 1440 90"
            preserveAspectRatio="none"
            className={`block h-14 w-full sm:h-16 lg:h-20 ${
              darkMode ? "text-[#12081c]" : "text-white"
            }`}
            aria-hidden
          >
            <path
              fill="currentColor"
              d="M0,48 C240,96 480,0 720,32 C960,64 1200,96 1440,40 L1440,90 L0,90 Z"
            />
          </svg>
        </div>
      </section>

      <section
        className={`px-4 py-10 sm:py-12 ${
          darkMode ? "bg-[#12081c]" : "bg-white"
        }`}
      >
        <div className="mx-auto grid max-w-7xl gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
          {pillars.map((pillar) => (
            <article key={pillar.title} className="text-center lg:text-left">
              <div className="mx-auto grid size-14 place-items-center rounded-2xl bg-[#7B2CBF] text-2xl font-bold text-white shadow-md shadow-purple-200/50 lg:mx-0">
                {pillar.icon}
              </div>
              <h3
                className={`font-heading mt-4 text-lg font-bold ${
                  darkMode ? "text-white" : "text-[#4d1a7a]"
                }`}
              >
                {pillar.title}
              </h3>
              <p
                className={`mt-2 text-sm leading-6 ${
                  darkMode ? "text-purple-200" : "text-slate-600"
                }`}
              >
                {pillar.before}
                {pillar.bold ? <strong>{pillar.bold}</strong> : null}
                {pillar.after}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="px-4 py-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-base font-bold text-[#9d4edd] sm:text-lg">Principais áreas</p>
              <h2
                className={`font-heading text-3xl font-bold ${
                  darkMode ? "text-white" : "text-[#2d0f4a]"
                }`}
              >
                Encontre apoio e informação rapidamente
              </h2>
            </div>
            {search && (
              <p className={darkMode ? "text-sm text-purple-200" : "text-sm text-slate-500"}>
                Mostrando resultados para “{search}”
              </p>
            )}
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredAreas.map((area) => (
              <a
                key={area.title}
                href={area.href}
                className={`group rounded-3xl border p-6 shadow-lg transition hover:-translate-y-2 ${
                  darkMode
                    ? "border-purple-800/50 bg-[#2a1a3d] shadow-purple-950/30 hover:bg-[#35204d]"
                    : "border-purple-100 bg-white shadow-purple-100/60 hover:bg-purple-50"
                }`}
              >
                <span className="grid size-14 place-items-center rounded-2xl bg-purple-100 text-3xl transition group-hover:bg-[#C77DFF]">
                  {area.icon}
                </span>
                <h3
                  className={`font-heading mt-5 text-xl font-bold ${
                    darkMode ? "text-white" : "text-[#4d1a7a]"
                  }`}
                >
                  {area.title}
                </h3>
                <p className={`mt-3 leading-7 ${darkMode ? "text-purple-100" : "text-slate-600"}`}>
                  {area.text}
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section
        id="ciencia"
        className={`px-4 py-16 ${darkMode ? "bg-[#1e1230]" : "bg-[#f7f0fb]"}`}
      >
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            eyebrow="Mulheres Brasileiras na Ciência"
            title="Referências que inspiram novas trajetórias"
            darkMode={darkMode}
          />
          <div className="grid gap-5 md:grid-cols-3">
            {scientists.map((scientist) => (
              <article
                key={scientist.name}
                className={`rounded-3xl p-6 shadow-lg ${
                  darkMode
                    ? "bg-[#2a1a3d] shadow-purple-950/30"
                    : "bg-white shadow-purple-100"
                }`}
              >
                <div className="relative size-24 overflow-hidden rounded-full ring-4 ring-[#C77DFF]/40">
                  <Image
                    src={scientist.image}
                    alt={`Foto de ${scientist.name}`}
                    fill
                    className="object-cover object-center"
                    sizes="96px"
                  />
                </div>
                <h3
                  className={`font-heading mt-5 text-xl font-bold ${
                    darkMode ? "text-white" : "text-[#2d0f4a]"
                  }`}
                >
                  {scientist.name}
                </h3>
                <p className="mt-1 font-semibold text-[#C77DFF]">
                  {scientist.area}
                </p>
                <p className={`mt-4 leading-7 ${darkMode ? "text-purple-100" : "text-slate-600"}`}>
                  {scientist.text}
                </p>
                <button
                  className={`mt-5 rounded-full px-5 py-3 font-bold transition ${
                    darkMode
                      ? "bg-purple-900/60 text-purple-100 hover:bg-[#C77DFF] hover:text-white"
                      : "bg-purple-100 text-[#7B2CBF] hover:bg-[#C77DFF] hover:text-white"
                  }`}
                >
                  Saiba mais
                </button>
              </article>
            ))}
          </div>
          <div
            className={`mt-8 rounded-3xl p-6 shadow-lg ${
              darkMode
                ? "bg-[#2a1a3d] shadow-purple-950/30"
                : "bg-white shadow-purple-100"
            }`}
          >
            <div className="flex items-center justify-between gap-4">
              <h3
                className={`font-heading text-2xl font-bold ${
                  darkMode ? "text-white" : "text-[#2d0f4a]"
                }`}
              >
                Quiz rápido
              </h3>
              <span
                className={`text-sm font-bold ${
                  darkMode ? "text-purple-200" : "text-slate-600"
                }`}
              >
                {quizIndex + 1}/{quizzes.length}
              </span>
            </div>

            <p
              className={`mt-5 max-w-2xl text-left text-base font-semibold leading-snug sm:text-lg ${
                darkMode ? "text-purple-100" : "text-slate-700"
              }`}
            >
              {currentQuiz.question}
            </p>

            <div className="mt-10 space-y-6 sm:mt-12">
              <div className="flex flex-col gap-3 lg:hidden">
                {currentQuiz.options.map((answer, index) => (
                  <button
                    key={answer}
                    type="button"
                    onClick={() => setQuizAnswer(index)}
                    className={`w-full rounded-2xl border px-4 py-3 text-center text-sm font-semibold transition ${
                      quizAnswer === index
                        ? index === currentQuiz.correctIndex
                          ? darkMode
                            ? "border-green-400 bg-green-900/40 text-green-100"
                            : "border-green-500 bg-green-50 text-green-800"
                          : darkMode
                            ? "border-red-400 bg-red-900/40 text-red-100"
                            : "border-red-400 bg-red-50 text-red-800"
                        : darkMode
                          ? "border-purple-700 bg-[#1e1230] text-purple-100 hover:bg-[#35204d]"
                          : "border-purple-100 text-slate-800 hover:bg-purple-50"
                    }`}
                  >
                    {answer}
                  </button>
                ))}
              </div>

              <div className="flex items-center justify-between gap-3 lg:justify-center">
                <button
                  type="button"
                  onClick={() => changeQuiz("prev")}
                  className={`grid size-10 shrink-0 place-items-center rounded-full text-lg font-bold transition sm:size-11 ${
                    darkMode
                      ? "bg-purple-900/60 text-purple-100 hover:bg-[#7B2CBF]"
                      : "bg-purple-100 text-[#7B2CBF] hover:bg-[#C77DFF] hover:text-white"
                  }`}
                  aria-label="Quiz anterior"
                >
                  ←
                </button>

                <div className="hidden flex-1 flex-nowrap items-center justify-center gap-3 lg:flex">
                  {currentQuiz.options.map((answer, index) => (
                    <button
                      key={answer}
                      type="button"
                      onClick={() => setQuizAnswer(index)}
                      className={`rounded-2xl border px-4 py-3 text-center text-sm font-semibold transition ${
                        quizAnswer === index
                          ? index === currentQuiz.correctIndex
                            ? darkMode
                              ? "border-green-400 bg-green-900/40 text-green-100"
                              : "border-green-500 bg-green-50 text-green-800"
                            : darkMode
                              ? "border-red-400 bg-red-900/40 text-red-100"
                              : "border-red-400 bg-red-50 text-red-800"
                          : darkMode
                            ? "border-purple-700 bg-[#1e1230] text-purple-100 hover:bg-[#35204d]"
                            : "border-purple-100 text-slate-800 hover:bg-purple-50"
                      }`}
                    >
                      {answer}
                    </button>
                  ))}
                </div>

                <span
                  className={`text-sm font-bold lg:hidden ${
                    darkMode ? "text-purple-200" : "text-slate-600"
                  }`}
                >
                  {quizIndex + 1}/{quizzes.length}
                </span>

                <button
                  type="button"
                  onClick={() => changeQuiz("next")}
                  className={`grid size-10 shrink-0 place-items-center rounded-full text-lg font-bold transition sm:size-11 ${
                    darkMode
                      ? "bg-purple-900/60 text-purple-100 hover:bg-[#7B2CBF]"
                      : "bg-purple-100 text-[#7B2CBF] hover:bg-[#C77DFF] hover:text-white"
                  }`}
                  aria-label="Próximo quiz"
                >
                  →
                </button>
              </div>
            </div>

            {quizAnswer !== null && (
              <p className="mt-5 text-center font-bold text-[#C77DFF]">
                {quizAnswer === currentQuiz.correctIndex
                  ? currentQuiz.correctMsg
                  : currentQuiz.wrongMsg}
              </p>
            )}
          </div>
        </div>
      </section>

      <section id="saude" className="px-4 py-16">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            eyebrow="Saúde Sexual"
            title="Conteúdo direto, cuidadoso e sem tabu"
            darkMode={darkMode}
          />
          <div className="grid gap-5 md:grid-cols-2">
            {healthBlocks.map((block) => (
              <article
                key={block.title}
                className={`rounded-3xl border p-6 shadow-lg ${
                  darkMode
                    ? "border-purple-800/50 bg-[#2a1a3d] shadow-purple-950/30"
                    : "border-purple-100 bg-white shadow-purple-100/70"
                }`}
              >
                <div className="mb-4 flex size-12 items-center justify-center rounded-2xl bg-purple-100 text-2xl">
                  ❤️
                </div>
                <h3
                  className={`font-heading text-xl font-bold ${
                    darkMode ? "text-white" : "text-[#2d0f4a]"
                  }`}
                >
                  {block.title}
                </h3>
                <p className={`mt-3 leading-7 ${darkMode ? "text-purple-100" : "text-slate-600"}`}>
                  {block.text}
                </p>
                <details
                  className={`mt-4 rounded-2xl p-4 ${
                    darkMode ? "bg-[#1e1230]" : "bg-slate-50"
                  }`}
                >
                  <summary className="cursor-pointer font-bold text-[#C77DFF]">
                    Pergunta frequente
                  </summary>
                  <p className={`mt-2 ${darkMode ? "text-purple-100" : "text-slate-600"}`}>
                    {block.faq}
                  </p>
                </details>
                <Link
                  href={block.href}
                  className="mt-5 inline-block rounded-full bg-[#7B2CBF] px-5 py-3 font-bold text-white transition hover:bg-[#6823a3]"
                >
                  Aprofundar conteúdo
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="seguranca"
        className={`px-4 py-16 ${darkMode ? "bg-[#1e1230]" : "bg-[#f7f0fb]"}`}
      >
        <div className="mx-auto max-w-7xl">
          <div className="rounded-[2rem] bg-[#32104f] p-6 text-white md:p-10">
            <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="font-bold text-[#C77DFF]">Segurança e Apoio</p>
                <h2 className="font-heading mt-2 text-3xl font-bold">
                  Ajuda precisa ser fácil de encontrar
                </h2>
              </div>
              <a
                href="#apoio"
                className="rounded-full bg-[var(--help)] px-7 py-4 text-center font-heading font-bold text-white shadow-lg shadow-green-900/20 transition hover:scale-105"
              >
                Preciso de ajuda
              </a>
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {supportCards.map((card) => (
                <article key={card} className="rounded-3xl bg-white/10 p-5">
                  <p className="text-2xl">🛡️</p>
                  <h3 className="mt-3 font-bold">{card}</h3>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="conscientizacao" className="px-4 py-16">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            eyebrow="Conscientização Masculina"
            title="Perguntas importantes para conversas melhores"
            darkMode={darkMode}
          />
          <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="rounded-3xl bg-gradient-to-br from-[#7B2CBF] to-[#C77DFF] p-8 text-white">
              <h3 className="font-heading text-2xl font-bold">
                Respeito também se aprende
              </h3>
              <p className="mt-4 leading-7 text-purple-50">
                A seção estimula atitudes responsáveis, escuta, empatia e
                intervenção segura diante de situações de violência.
              </p>
              <div className="mt-8 rounded-2xl bg-white/15 p-5">
                <p className="font-bold text-white">Vídeos e campanhas educativas</p>
                <p className="mt-2 text-sm text-purple-50">
                  Espaço preparado para incorporar campanhas da escola,
                  instituições públicas e organizações confiáveis.
                </p>
              </div>
            </div>
            <div className="space-y-4">
              {awarenessQuestions.map((item) => (
                <details
                  key={item.question}
                  className={`rounded-3xl border p-5 shadow-lg ${
                    darkMode
                      ? "border-purple-800/50 bg-[#2a1a3d] shadow-purple-950/30"
                      : "border-purple-100 bg-white shadow-purple-100/60"
                  }`}
                >
                  <summary
                    className={`cursor-pointer font-heading text-lg font-bold ${
                      darkMode ? "text-white" : "text-[#4d1a7a]"
                    }`}
                  >
                    {item.question}
                  </summary>
                  <p className={`mt-3 leading-7 ${darkMode ? "text-purple-100" : "text-slate-600"}`}>
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id="apoio"
        className={`px-4 py-16 ${darkMode ? "bg-[#1e1230]" : "bg-[#f7f0fb]"}`}
      >
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            eyebrow="Rede de Apoio"
            title="Serviços, canais de denúncia e contatos de emergência"
            darkMode={darkMode}
          />
          <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
            <div
              className={`relative min-h-80 overflow-hidden rounded-[2rem] p-6 shadow-lg ${
                darkMode
                  ? "bg-[#2a1a3d] shadow-purple-950/30"
                  : "bg-white shadow-purple-100"
              }`}
            >
              <div className="absolute left-10 top-10 size-28 rounded-full bg-purple-200" />
              <div className="absolute right-12 top-20 size-20 rounded-full bg-[#C77DFF]" />
              <div className="absolute bottom-10 left-1/2 size-32 -translate-x-1/2 rounded-full bg-purple-100" />
              <div className="relative z-10 flex h-full flex-col justify-between">
                <p
                  className={`font-heading text-2xl font-bold ${
                    darkMode ? "text-white" : "text-[#4d1a7a]"
                  }`}
                >
                  Mapa de apoio
                </p>
                <div
                  className={`rounded-3xl p-5 backdrop-blur ${
                    darkMode ? "bg-[#1e1230]/90" : "bg-white/80"
                  }`}
                >
                  <p className={`font-bold ${darkMode ? "text-white" : "text-[#2d0f4a]"}`}>
                    Serviços próximos à escola
                  </p>
                  <p className={`mt-2 ${darkMode ? "text-purple-100" : "text-slate-600"}`}>
                    Espaço visual para marcar CRAS, UBS, delegacias, conselho
                    tutelar, orientação escolar e serviços parceiros.
                  </p>
                </div>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {supportServices.map(([phone, description, hours]) => (
                <article
                  key={phone}
                  className={`rounded-3xl p-6 shadow-lg ${
                    darkMode
                      ? "bg-[#2a1a3d] shadow-purple-950/30"
                      : "bg-white shadow-purple-100"
                  }`}
                >
                  <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#C77DFF]">
                    {phone}
                  </p>
                  <h3
                    className={`font-heading mt-3 text-xl font-bold ${
                      darkMode ? "text-white" : "text-[#2d0f4a]"
                    }`}
                  >
                    {description}
                  </h3>
                  <p className={`mt-3 ${darkMode ? "text-purple-100" : "text-slate-600"}`}>
                    Atendimento: {hours}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <footer
        className={`border-t px-4 py-8 ${
          darkMode ? "border-white/10" : "border-purple-100"
        }`}
      >
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-4 text-center text-sm">
          <div
            className={`space-y-1 ${
              darkMode ? "text-purple-200" : "text-slate-600"
            }`}
          >
            <p className="lg:whitespace-nowrap">
              Projeto Horizonte, um projeto de alunos do ensino médio para conscientização, apoio para jovens e pesquisas científicas.
            </p>
            <p>
              Apoiado por alunos da Engenharia de Software da Universidade de
              Brasília.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}

function SectionTitle({
  eyebrow,
  title,
  darkMode = false,
}: {
  eyebrow: string;
  title: string;
  darkMode?: boolean;
}) {
  return (
    <div className="mb-8 max-w-3xl">
      <p className="font-heading text-base font-bold text-[#C77DFF] sm:text-lg">
        {eyebrow}
      </p>
      <h2
        className={`font-heading mt-2 text-3xl font-bold sm:text-4xl ${
          darkMode ? "text-white" : "text-[#2d0f4a]"
        }`}
      >
        {title}
      </h2>
    </div>
  );
}
