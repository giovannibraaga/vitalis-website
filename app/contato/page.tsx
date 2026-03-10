import { ContactForm } from "@/components/site/contact-form";
import { PageShell } from "@/components/site/page-shell";
import { SectionTag } from "@/components/site/section-tag";
import { SimplePageHero } from "@/components/site/simple-page-hero";

export default function ContatoPage() {
  return (
    <PageShell softBackground>
      <SimplePageHero
        tag="Contato"
        title="Fale com a equipe da Vitalis."
        description="Use o formulário para tirar dúvidas, solicitar demonstração ou conversar sobre parceria. Retornaremos pelo e-mail informado."
      />

      <section className="mx-auto max-w-[1120px] px-5 pb-16 lg:px-0">
        <div className="mx-auto grid max-w-[980px] gap-6 md:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] md:items-start">
          <article className="rounded-[28px] border border-[#d6e1f0] bg-[linear-gradient(180deg,#ffffff_0%,#f3f8ff_100%)] px-7 py-8 text-center">
            <SectionTag>Canal direto</SectionTag>
            <h2 className="mt-6 font-[family:var(--font-sora)] text-[28px] font-bold leading-tight text-[#10324c]">
              Vamos entender sua necessidade e responder com contexto.
            </h2>
            <div className="mt-6 space-y-4 text-[16px] leading-7 text-[#54708a]">
              <p>
                A Vitalis atende pacientes, cuidadores, clínicas, equipes de
                saúde e parceiros que precisam organizar jornadas de medicação
                com mais clareza.
              </p>
              <p>
                Compartilhe o contexto da sua rotina, operação ou necessidade e
                retornaremos com a orientação adequada.
              </p>
            </div>
          </article>

          <ContactForm />
        </div>
      </section>
    </PageShell>
  );
}
