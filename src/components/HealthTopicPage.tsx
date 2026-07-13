import Link from "next/link";
import type { HealthTopic } from "@/data/health-topics";
import { healthTopics } from "@/data/health-topics";

type HealthTopicPageProps = {
  topic: HealthTopic;
};

export function HealthTopicPage({ topic }: HealthTopicPageProps) {
  const otherTopics = healthTopics.filter((item) => item.slug !== topic.slug);

  return (
    <main className="min-h-screen bg-white text-[#1a0a2e]">
      <header className="sticky top-0 z-50 border-b border-purple-100 bg-white/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-4 py-4">
          <Link
            href="/"
            className="font-heading text-lg font-bold text-[#2d0f4a] transition hover:text-[#7B2CBF]"
          >
            Horizonte Lilás
          </Link>
          <Link
            href="/#saude"
            className="rounded-full bg-purple-100 px-4 py-2 text-sm font-semibold text-[#7B2CBF] transition hover:bg-[#C77DFF] hover:text-white"
          >
            ← Voltar para Saúde Sexual
          </Link>
        </div>
      </header>

      <article className="px-4 py-10 sm:py-14">
        <div className="mx-auto max-w-4xl">
          <p className="font-heading text-base font-bold text-[#C77DFF] sm:text-lg">
            Saúde Sexual
          </p>
          <h1 className="font-heading mt-2 text-4xl font-extrabold text-[#2d0f4a] sm:text-5xl">
            {topic.title}
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-700">{topic.intro}</p>

          <div className="mt-10 space-y-6">
            {topic.sections.map((section) => (
              <section
                key={section.title}
                className="rounded-3xl border border-purple-100 bg-[#f7f0fb] p-6 shadow-lg shadow-purple-100/60"
              >
                <h2 className="font-heading text-2xl font-bold text-[#2d0f4a]">
                  {section.title}
                </h2>
                <p className="mt-3 leading-7 text-slate-700">{section.content}</p>
                {section.bullets && (
                  <ul className="mt-4 space-y-2">
                    {section.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex gap-3 leading-7 text-slate-700"
                      >
                        <span className="mt-2 size-2 shrink-0 rounded-full bg-[#7B2CBF]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <section className="mt-10 rounded-3xl bg-gradient-to-br from-[#7B2CBF] to-[#C77DFF] p-6 text-white sm:p-8">
            <h2 className="font-heading text-2xl font-bold">Dicas importantes</h2>
            <ul className="mt-4 space-y-3">
              {topic.tips.map((tip) => (
                <li key={tip} className="flex gap-3 leading-7 text-purple-50">
                  <span className="text-lg">✦</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-10">
            <h2 className="font-heading text-2xl font-bold text-[#2d0f4a]">
              Perguntas frequentes
            </h2>
            <div className="mt-5 space-y-4">
              {topic.faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="rounded-3xl border border-purple-100 bg-white p-5 shadow-lg shadow-purple-100/60"
                >
                  <summary className="cursor-pointer font-heading text-lg font-bold text-[#4d1a7a]">
                    {faq.question}
                  </summary>
                  <p className="mt-3 leading-7 text-slate-600">{faq.answer}</p>
                </details>
              ))}
            </div>
          </section>

          <section className="mt-12">
            <h2 className="font-heading text-xl font-bold text-[#2d0f4a]">
              Continue explorando
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {otherTopics.map((item) => (
                <Link
                  key={item.slug}
                  href={`/saude/${item.slug}`}
                  className="rounded-2xl border border-purple-100 bg-white px-4 py-4 font-semibold text-[#7B2CBF] shadow-md shadow-purple-100/60 transition hover:-translate-y-1 hover:bg-purple-50"
                >
                  {item.title}
                </Link>
              ))}
            </div>
          </section>
        </div>
      </article>
    </main>
  );
}
