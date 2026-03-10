import Link from "next/link";
import { PageShell } from "@/components/site/page-shell";
import { SectionTag } from "@/components/site/section-tag";
import { SimplePageHero } from "@/components/site/simple-page-hero";

const pillars = [
  {
    title: "Clareza na rotina",
    description:
      "Interfaces simples para quem precisa confiar no próximo passo sem fricção desnecessária.",
  },
  {
    title: "Segurança da informação",
    description:
      "Tratamos dados sensíveis com responsabilidade e comunicação transparente.",
  },
  {
    title: "Apoio ao cuidado",
    description:
      "A plataforma aproxima pacientes, familiares e cuidadores em uma jornada organizada.",
  },
];

export default function SobrePage() {
  return (
    <PageShell softBackground>
      <SimplePageHero
        tag="Sobre"
        title="Vitalis é uma HealthTech feita para rotinas de tratamento mais claras."
        description="Criamos experiências digitais para ajudar pacientes, idosos, familiares e cuidadores a organizar medicamentos com menos esquecimentos, menos ruído e mais confiança."
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href="/contato"
            className="inline-flex items-center justify-center rounded-full bg-[linear-gradient(161deg,#1565d8_0%,#0e78df_100%)] px-6 py-4 text-[15px] font-extrabold text-white shadow-[0_10px_22px_rgba(22,103,215,0.28)] hover:-translate-y-0.5"
          >
            Falar com a Vitalis
          </Link>
          <Link
            href="/#funcionalidades"
            className="inline-flex items-center justify-center rounded-full border border-[#d6e1f0] bg-white px-6 py-4 text-[15px] font-extrabold text-[#0d4fb0] hover:border-[#b9d6ff]"
          >
            Ver funcionalidades
          </Link>
        </div>
      </SimplePageHero>

      <section className="mx-auto max-w-[1120px] px-5 pb-16 lg:px-0">
        <div className="mx-auto grid max-w-[980px] gap-6 md:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          <article className="rounded-[28px] border border-[#d6e1f0] bg-white px-7 py-8 text-center">
            <SectionTag>Missão</SectionTag>
            <h2 className="mt-6 font-[family:var(--font-sora)] text-[32px] font-bold leading-tight text-[#10324c]">
              Transformar a adesão ao tratamento em uma jornada possível.
            </h2>
            <p className="mt-4 text-[16px] leading-7 text-[#54708a]">
              A Vitalis nasce para reduzir esquecimentos, melhorar o acompanhamento
              de rotinas e oferecer uma experiência mais acolhedora para quem
              depende de medicação recorrente. Em vez de excesso de complexidade,
              priorizamos orientação prática, visual e confiável.
            </p>
            <p className="mt-4 text-[16px] leading-7 text-[#54708a]">
              Nosso foco é apoiar o cuidado contínuo sem substituir orientações
              clínicas. A tecnologia entra para organizar, lembrar e registrar.
            </p>
          </article>

          <article className="rounded-[28px] border border-[#d6e1f0] bg-[linear-gradient(180deg,#ffffff_0%,#f3f8ff_100%)] px-7 py-8 text-center">
            <SectionTag>Visão</SectionTag>
            <h2 className="mt-6 font-[family:var(--font-sora)] text-[28px] font-bold leading-tight text-[#10324c]">
              Saúde digital com linguagem simples, transparência e vínculo humano.
            </h2>
            <p className="mt-4 text-[16px] leading-7 text-[#54708a]">
              Queremos que pacientes e cuidadores encontrem na Vitalis um apoio
              diário que respeita limites, preserva contexto e incentiva o
              tratamento consistente.
            </p>
          </article>
        </div>

        <div className="mx-auto mt-6 grid max-w-[980px] gap-4 md:grid-cols-3">
          {pillars.map((pillar) => (
            <article
              key={pillar.title}
              className="rounded-2xl border border-[#d6e1f0] bg-white px-5 py-6 text-center"
            >
              <h3 className="font-[family:var(--font-sora)] text-[20px] font-bold text-[#10324c]">
                {pillar.title}
              </h3>
              <p className="mt-3 text-[15px] leading-6 text-[#54708a]">
                {pillar.description}
              </p>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
