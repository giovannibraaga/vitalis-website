import Link from "next/link";
import { SectionTag } from "@/components/site/section-tag";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";

const steps = [
  {
    title: "Cadastrar medicamentos",
    description:
      "Informe nome, dosagem, horários e observações de cada remédio.",
  },
  {
    title: "Receber lembretes",
    description:
      "Seja avisado no momento certo para evitar atrasos e esquecimentos.",
  },
  {
    title: "Confirmar cada toma",
    description:
      "Marque com um toque o que já foi tomado em cada horário.",
  },
  {
    title: "Acompanhar adesão",
    description: "Visualize histórico, constância e pendências do tratamento.",
  },
];

const benefits = [
  {
    title: "Redução de esquecimentos",
    description: "Lembretes claros e visíveis para apoiar a rotina diária.",
  },
  {
    title: "Plantão para familiares",
    description: "Cuidadores têm visão central da rotina e do progresso.",
  },
  {
    title: "Suporte para profissionais",
    description: "Relatórios ajudam a levar mais contexto para consultas.",
  },
  {
    title: "Continuidade do tratamento",
    description:
      "Acompanhamento visual evita desorganização do dia a dia.",
  },
  {
    title: "Experiência segura",
    description:
      "Dados de saúde com foco em privacidade e comunicação simples.",
  },
];

const features = [
  {
    title: "Alertas visuais e sonoros",
    description:
      "Combine lembretes por horário com destaque na rotina do paciente.",
  },
  {
    title: "Cadastro de medicamentos",
    description:
      "Cadastre nome, dosagem, frequência e observações em poucos passos.",
  },
  {
    title: "Dashboard diário",
    description:
      "Painel de prioridade mostra o que falta e o que foi confirmado.",
  },
  {
    title: "Histórico de tomas",
    description:
      "Registro dos horários para acompanhamento rápido e seguro.",
  },
  {
    title: "Perfil para cuidador",
    description:
      "Organize uma rotina compartilhada com mais controle e menos ruído.",
  },
];

const audiencePoints = [
  "Pacientes crônicos com rotinas de remédios recorrentes.",
  "Idosos que precisam de reforço visual para não esquecer doses.",
  "Familiares e cuidadores que acompanham a administração.",
  "Profissionais que precisam revisar consistência do tratamento.",
];

const testimonials = [
  {
    quote:
      '"Agora consigo lembrar dos horários sem confusão. O histórico de tomas me ajudou a manter o tratamento em dia."',
    author: "Helena, 62 anos",
  },
  {
    quote:
      '"Cuido dos remédios da minha mãe e o app facilitou muito a organização da rotina."',
    author: "Paulo, 39 anos (cuidador)",
  },
  {
    quote:
      '"Levei o relatório de adesão para consulta e ficou mais fácil ajustar horários e dosagens com meu médico."',
    author: "Renata, 47 anos",
  },
];

const faqs = [
  "O app substitui prescrição médica?",
  "Meus dados ficam seguros?",
  "Quem pode usar a plataforma?",
  "Funciona em celular e tablet?",
];

function InfoCard({
  index,
  title,
  description,
}: {
  index?: number;
  title: string;
  description: string;
}) {
  return (
    <article className="rounded-2xl border border-[#d6e1f0] bg-white p-4 shadow-[0_1px_0_rgba(255,255,255,0.7)]">
      {typeof index === "number" ? (
        <div className="mb-4 flex h-[34px] w-[34px] items-center justify-center rounded-[10px] bg-[#dff0ff] text-base font-extrabold text-[#0d4fb0]">
          {index + 1}
        </div>
      ) : null}
      <h3 className="font-[family:var(--font-sora)] text-base font-bold leading-6 text-[#10324c]">
        {title}
      </h3>
      <p className="mt-2 text-[15px] leading-[1.5] text-[#54708a]">
        {description}
      </p>
    </article>
  );
}

function PhoneMockup() {
  return (
    <div className="relative mx-auto w-full max-w-[360px] md:mx-0">
      <div className="absolute left-1/2 top-5 h-[88%] w-[58%] -translate-x-1/2 rotate-[8deg] rounded-[34px] bg-[#d9e9ff]/55 blur-2xl" />
      <div className="relative ml-auto w-[248px] -rotate-[7deg] rounded-[34px] bg-[#12253a] p-2 shadow-[0_18px_40px_rgba(18,56,96,0.12)]">
        <div className="absolute left-1/2 top-[6px] h-4 w-24 -translate-x-1/2 rounded-b-[11px] bg-[#0e1e2f]" />
        <div className="overflow-hidden rounded-[26px] bg-[#f8fbff] px-4 pb-4 pt-4">
          <div className="flex items-center justify-between text-[10px] font-extrabold text-[#54708a]">
            <span>09:41</span>
            <span>LTE</span>
          </div>
          <h3 className="mt-5 text-2xl font-bold text-[#10324c]">Olá, Marina</h3>
          <p className="mt-1 text-[11px] text-[#54708a]">
            Seus horários e tomas de hoje
          </p>

          <div className="mt-4 rounded-2xl border border-[#bfdcff] bg-[linear-gradient(152deg,#dff0ff_0%,#edf4ff_100%)] p-3">
            <p className="text-[11px] text-[#10324c]">Adesão da semana</p>
            <p className="mt-1 font-[family:var(--font-sora)] text-[15px] font-bold text-[#0d4fb0]">
              86% concluído
            </p>
            <p className="mt-2 text-[11px] leading-[1.5] text-[#54708a]">
              2 lembretes pendentes para hoje à noite
            </p>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2">
            {[
              ["Próximo", "14:00"],
              ["Ativos", "6 ativos"],
              ["Confirmados", "5/7 hoje"],
              ["Atrasos", "1 dose"],
            ].map(([label, value]) => (
              <div
                key={label}
                className="rounded-xl border border-[#d8e3f2] bg-white px-2.5 py-2"
              >
                <p className="text-[10px] font-bold text-[#54708a]">{label}</p>
                <p className="mt-1 text-[13px] font-extrabold text-[#10324c]">
                  {value}
                </p>
              </div>
            ))}
          </div>

          <button
            type="button"
            className="mt-6 w-full rounded-xl bg-[linear-gradient(169deg,#1f9d67_0%,#27b67a_100%)] py-2.5 text-[11px] font-extrabold text-white shadow-[0_10px_22px_rgba(31,157,103,0.25)]"
          >
            Confirmar toma
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <main className="relative overflow-hidden bg-[#f4f8ff] text-[#10324c]">
      <div className="pointer-events-none absolute -left-24 top-[720px] h-[280px] w-[280px] rounded-full bg-[#82deaf]/35 blur-[44px]" />
      <div className="pointer-events-none absolute -right-20 top-[-70px] h-[300px] w-[300px] rounded-full bg-[#87befc]/35 blur-[44px]" />

      <SiteHeader />

      <section className="mx-auto grid max-w-[1120px] gap-12 px-5 pb-20 pt-16 md:grid-cols-[minmax(0,591px)_minmax(280px,484px)] md:items-center lg:px-0 lg:pt-14">
        <div>
          <SectionTag>HealthTech para adesão medicamentosa</SectionTag>
          <h1 className="mt-5 max-w-[563px] font-[family:var(--font-sora)] text-4xl font-bold leading-[1.15] text-[#10324c] md:text-[48px] md:leading-[1.15]">
            Organize seus medicamentos e reduza esquecimentos no dia a dia.
          </h1>
          <p className="mt-4 max-w-[524px] text-lg leading-[1.5] text-[#54708a]">
            A Vitalis ajuda pacientes, cuidadores e familiares a cadastrar
            medicamentos, horários e doses, com lembretes claros e histórico de
            tomas em linguagem simples e confiável.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/contato"
              className="inline-flex items-center justify-center rounded-full bg-[linear-gradient(161deg,#1565d8_0%,#0e78df_100%)] px-6 py-4 text-[15px] font-extrabold text-white shadow-[0_10px_22px_rgba(22,103,215,0.28)] hover:-translate-y-0.5"
            >
              Começar agora
            </Link>
            <Link
              href="/#beneficios"
              className="inline-flex items-center justify-center rounded-full border border-[#d6e1f0] bg-white px-6 py-4 text-[15px] font-extrabold text-[#0d4fb0] hover:border-[#b9d6ff]"
            >
              Saiba mais
            </Link>
          </div>
          <div className="mt-5 flex flex-wrap gap-2.5">
            {[
              "Foco em pacientes crônicos e idosos",
              "Dados sensíveis protegidos",
              "Interface simples para cuidadores",
            ].map((item) => (
              <span
                key={item}
                className="rounded-full border border-[#d6e1f0] bg-white px-3 py-1.5 text-[12px] text-[#10324c]"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
        <PhoneMockup />
      </section>

      <section
        id="como-funciona"
        className="border-y border-[rgba(18,86,182,0.08)] bg-[linear-gradient(180deg,#f9fbff_0%,#f0f6ff_100%)]"
      >
        <div className="mx-auto max-w-[1120px] px-5 py-20 lg:px-0">
          <SectionTag>Como funciona</SectionTag>
          <h2 className="mt-6 font-[family:var(--font-sora)] text-[32px] font-bold leading-tight text-[#10324c] md:text-[36px]">
            Uma jornada clara em quatro passos
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {steps.map((step, index) => (
              <InfoCard
                key={step.title}
                index={index}
                title={step.title}
                description={step.description}
              />
            ))}
          </div>
        </div>
      </section>

      <section
        id="beneficios"
        className="bg-[radial-gradient(circle_at_top_left,rgba(229,241,255,0.95),rgba(229,241,255,0)_24%),linear-gradient(180deg,#edf3fb_0%,#d6dcdf_100%)]"
      >
        <div className="mx-auto max-w-[1120px] px-5 py-20 lg:px-0">
          <SectionTag>Benefícios</SectionTag>
          <h2 className="mt-6 max-w-[430px] font-[family:var(--font-sora)] text-[32px] font-bold leading-tight text-[#10324c] md:text-[36px]">
            Mais adesão ao tratamento com menos esforço
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {benefits.slice(0, 4).map((item) => (
              <InfoCard
                key={item.title}
                title={item.title}
                description={item.description}
              />
            ))}
            <div className="md:col-span-2 xl:col-span-1">
              <InfoCard
                title={benefits[4].title}
                description={benefits[4].description}
              />
            </div>
          </div>
        </div>
      </section>

      <section
        id="funcionalidades"
        className="bg-[linear-gradient(180deg,#edf4ff_0%,#eff5ff_100%)]"
      >
        <div className="mx-auto max-w-[1120px] px-5 py-20 lg:px-0">
          <SectionTag>Funcionalidades</SectionTag>
          <h2 className="mt-6 max-w-[520px] font-[family:var(--font-sora)] text-[32px] font-bold leading-tight text-[#10324c] md:text-[36px]">
            MVP claro e viável para saúde digital
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {features.slice(0, 4).map((item) => (
              <InfoCard
                key={item.title}
                title={item.title}
                description={item.description}
              />
            ))}
            <div className="md:col-span-2 xl:col-span-1">
              <InfoCard
                title={features[4].title}
                description={features[4].description}
              />
            </div>
          </div>

          <div className="mt-12 grid gap-6 rounded-[28px] bg-transparent md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
            <div>
              <SectionTag>Personas</SectionTag>
              <h3 className="mt-6 max-w-[360px] font-[family:var(--font-sora)] text-[26px] font-bold leading-tight text-[#10324c]">
                Projetado para ser seguro, transparente e confiável
              </h3>
              <p className="mt-4 max-w-[500px] text-[15px] leading-6 text-[#54708a]">
                A experiência prioriza clareza na rotina e reduz espaço para
                confusão, criando um ambiente acolhedor para quem precisa manter
                o tratamento com regularidade.
              </p>
              <div className="mt-5 max-w-[480px] rounded-2xl border border-[#e4d7a3] bg-[#fff4c5] px-4 py-3 text-[14px] leading-6 text-[#7a6527]">
                Organize a jornada segura do tratamento, sem trocar o vínculo
                com a prescrição médica.
              </div>
            </div>

            <div className="grid gap-3">
              {audiencePoints.map((point) => (
                <article
                  key={point}
                  className="rounded-2xl border border-[#d6e1f0] bg-[rgba(255,255,255,0.72)] px-5 py-4"
                >
                  <p className="text-[15px] leading-6 text-[#54708a]">{point}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-[1120px] px-5 py-20 lg:px-0">
          <SectionTag>Depoimentos</SectionTag>
          <h2 className="mt-6 font-[family:var(--font-sora)] text-[32px] font-bold leading-tight text-[#10324c] md:text-[36px]">
            Depoimentos de usuários
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {testimonials.map((item) => (
              <article
                key={item.author}
                className="rounded-2xl border border-[#d6e1f0] bg-white px-5 py-6"
              >
                <p className="text-base leading-6 text-[#54708a]">{item.quote}</p>
                <p className="mt-4 text-[15px] font-bold text-[#10324c]">
                  {item.author}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="faq">
        <div className="mx-auto max-w-[900px] px-5 py-10 lg:px-0">
          <SectionTag>FAQ</SectionTag>
          <h2 className="mt-6 font-[family:var(--font-sora)] text-[32px] font-bold leading-tight text-[#10324c] md:text-[36px]">
            Perguntas frequentes
          </h2>
          <div className="mt-8 space-y-3">
            {faqs.map((question) => (
              <div
                key={question}
                className="rounded-2xl border border-[#d6e1f0] bg-white px-4 py-4 text-base font-extrabold text-[#10324c]"
              >
                {question}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="cta" className="px-5 py-16 lg:px-0">
        <div className="mx-auto max-w-[1120px] rounded-[28px] bg-[linear-gradient(168deg,#0f5ac0_4%,#0f7bcf_61%,#209d69_96%)] px-8 py-11 text-center text-white shadow-[0_20px_38px_rgba(16,84,158,0.33)] md:px-16">
          <h2 className="mx-auto max-w-[600px] font-[family:var(--font-sora)] text-[30px] font-bold leading-tight md:text-[35px]">
            Mantenha seu tratamento em dia com simplicidade e segurança.
          </h2>
          <p className="mx-auto mt-4 max-w-[560px] text-base text-white/90">
            Organize medicamentos, horários e histórico de tomas em um só lugar.
          </p>
          <Link
            href="/contato"
            className="mt-6 inline-flex rounded-full bg-white px-7 py-4 text-[15px] font-extrabold text-[#0f5ac0] hover:-translate-y-0.5"
          >
            Criar conta gratuita
          </Link>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
