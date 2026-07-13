"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { healthBlocks } from "@/data/health-topics";
import { scientists } from "@/data/scientists";
import { securityBlocks } from "@/data/security-topics";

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
        className={`relative overflow-hidden px-4 py-12 sm:py-16 ${
          darkMode ? "bg-[#1a0f28]" : "bg-white"
        }`}
      >
        <div
          className={`absolute inset-0 -z-10 ${
            darkMode
              ? "bg-[radial-gradient(circle_at_top_left,#3d2060,transparent_45%),radial-gradient(circle_at_bottom_right,#2a1840,transparent_35%)]"
              : "bg-[radial-gradient(circle_at_top_left,#ead4ff,transparent_35%),radial-gradient(circle_at_bottom_right,#f4e8ff,transparent_30%)]"
          }`}
        />
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <h1
              className={`font-heading max-w-4xl text-3xl font-extrabold leading-tight sm:text-4xl md:text-5xl lg:text-6xl ${
                darkMode ? "text-white" : "text-[#2d0f4a]"
              }`}
            >
              Informação que protege. Respeito que transforma.
            </h1>
            <p
              className={`mt-6 max-w-2xl text-lg leading-8 ${
                darkMode ? "text-purple-100" : "text-slate-700"
              }`}
            >
              O Horizonte Lilás reúne informações confiáveis sobre respeito,
              igualdade, saúde, segurança e cidadania, incentivando a prevenção
              da violência e a construção de um ambiente escolar mais acolhedor.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href="#ciencia"
                className="rounded-full bg-[#7B2CBF] px-7 py-4 text-center font-bold text-white shadow-xl shadow-purple-300/50 transition hover:-translate-y-1 hover:bg-[#6823a3]"
              >
                Conheça o Projeto
              </a>
              <a
                href="#apoio"
                className={`rounded-full border-2 border-[#7B2CBF] px-7 py-4 text-center font-bold transition hover:-translate-y-1 ${
                  darkMode
                    ? "bg-transparent text-purple-100 hover:bg-white/10"
                    : "bg-white text-[#7B2CBF] hover:bg-purple-50"
                }`}
              >
                Rede de Apoio
              </a>
            </div>
          </div>

          <div
            className={`rounded-[2rem] border p-5 shadow-2xl ${
              darkMode
                ? "border-purple-800/50 bg-[#2a1a3d] shadow-purple-950/40"
                : "border-purple-100 bg-white shadow-purple-200/60"
            }`}
          >
            <div className="rounded-[1.5rem] bg-gradient-to-br from-[#7B2CBF] to-[#C77DFF] p-6 text-white">
              <p className="text-sm font-semibold uppercase tracking-[0.3em]">
                Ambiente escolar
              </p>
              <h2 className="font-heading mt-4 text-3xl font-bold">
                Jovem, acessível e confiável
              </h2>
              <p className="mt-4 leading-7 text-purple-50">
                Além de informar, aproximamos jovens de temas essenciais com
                linguagem acessível, quizzes e orientações práticas para agir
                com empatia e responsabilidade no dia a dia escolar.
              </p>
              <div className="mt-8 grid grid-cols-3 gap-3">
                {["Respeito", "Saúde", "Apoio"].map((item) => (
                  <div key={item} className="rounded-2xl bg-white/15 p-4">
                    <p className="text-2xl">✦</p>
                    <p className="mt-2 text-sm font-bold">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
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
          <p
            className={`mb-8 w-full text-base leading-8 sm:text-lg ${
              darkMode ? "text-purple-100" : "text-slate-700"
            }`}
          >
            Jaqueline Goes de Jesus, Sônia Guimarães e Nise da Silveira
            representam a força das mulheres brasileiras na ciência. Mesmo em
            épocas e áreas diferentes, todas desafiaram limites, produziram
            conhecimento e utilizaram suas descobertas para transformar vidas e
            contribuir para uma sociedade mais justa e consciente.
          </p>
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
                  {scientist.shortText}
                </p>
                <Link
                  href={`/ciencia/${scientist.slug}`}
                  className={`mt-5 inline-block rounded-full px-5 py-3 font-bold transition ${
                    darkMode
                      ? "bg-purple-900/60 text-purple-100 hover:bg-[#C77DFF] hover:text-white"
                      : "bg-purple-100 text-[#7B2CBF] hover:bg-[#C77DFF] hover:text-white"
                  }`}
                >
                  Saiba mais
                </Link>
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
              <Link
                href="/seguranca/passo-a-passo-apoio"
                className="rounded-full bg-[var(--help)] px-7 py-4 text-center font-heading font-bold text-white shadow-lg shadow-green-900/20 transition hover:scale-105"
              >
                Preciso de ajuda
              </Link>
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {securityBlocks.map((card) => (
                <Link
                  key={card.href}
                  href={card.href}
                  className="rounded-3xl bg-white/10 p-5 transition hover:-translate-y-1 hover:bg-white/20"
                >
                  <p className="text-2xl">🛡️</p>
                  <h3 className="mt-3 font-bold">{card.title}</h3>
                </Link>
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
                A verdadeira masculinidade inspira, não intimida.
              </h3>
              <p className="mt-4 leading-7 text-purple-50">
                Ser homem não é impor medo, esconder sentimentos ou provar
                superioridade. A verdadeira masculinidade está no respeito, na
                empatia, na responsabilidade e na coragem de fazer o que é certo.
              </p>
              <div className="mt-8 rounded-2xl bg-white/15 p-5">
                <p className="leading-7 text-purple-50">
                  Combater a desigualdade e a violência não é responsabilidade
                  apenas de quem sofre com elas. Homens também podem fazer parte
                  da mudança ao se posicionarem contra atitudes machistas,
                  comentários ofensivos e qualquer forma de desrespeito. Defender
                  o respeito, apoiar quem precisa e incentivar a igualdade são
                  formas de contribuir para uma sociedade mais segura e justa. O
                  silêncio fortalece o problema; a coragem de agir fortalece a
                  mudança.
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
              <Link
                href="/conscientizacao/respeito-tambem-e-forca"
                className={`flex items-center justify-between gap-4 rounded-3xl border p-5 shadow-lg transition hover:-translate-y-1 ${
                  darkMode
                    ? "border-purple-800/50 bg-[#2a1a3d] shadow-purple-950/30 hover:bg-[#35204d]"
                    : "border-purple-100 bg-white shadow-purple-100/60 hover:bg-purple-50"
                }`}
              >
                <div>
                  <h3
                    className={`font-heading text-lg font-bold ${
                      darkMode ? "text-white" : "text-[#4d1a7a]"
                    }`}
                  >
                    Respeito também é uma forma de força
                  </h3>
                  <p
                    className={`mt-2 text-sm leading-6 ${
                      darkMode ? "text-purple-200" : "text-slate-600"
                    }`}
                  >
                    Conteúdo completo sobre masculinidade saudável, emoções,
                    respeito e igualdade.
                  </p>
                </div>
                <span
                  className={`grid size-11 shrink-0 place-items-center rounded-full text-lg font-bold ${
                    darkMode
                      ? "bg-purple-900/60 text-purple-100"
                      : "bg-purple-100 text-[#7B2CBF]"
                  }`}
                >
                  →
                </span>
              </Link>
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

          <Link
            href="/apoio/redes-de-apoio"
            className={`mt-6 flex items-center justify-between gap-4 rounded-3xl border p-5 shadow-lg transition hover:-translate-y-1 ${
              darkMode
                ? "border-purple-800/50 bg-[#2a1a3d] shadow-purple-950/30 hover:bg-[#35204d]"
                : "border-purple-100 bg-white shadow-purple-100/60 hover:bg-purple-50"
            }`}
          >
            <div>
              <h3
                className={`font-heading text-lg font-bold ${
                  darkMode ? "text-white" : "text-[#4d1a7a]"
                }`}
              >
                Redes de Apoio
              </h3>
              <p
                className={`mt-2 text-sm leading-6 ${
                  darkMode ? "text-purple-200" : "text-slate-600"
                }`}
              >
                Conteúdo completo sobre pessoas de confiança, escola, serviços
                especializados e canais de ajuda.
              </p>
            </div>
            <span
              className={`grid size-11 shrink-0 place-items-center rounded-full text-lg font-bold ${
                darkMode
                  ? "bg-purple-900/60 text-purple-100"
                  : "bg-purple-100 text-[#7B2CBF]"
              }`}
            >
              →
            </span>
          </Link>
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
