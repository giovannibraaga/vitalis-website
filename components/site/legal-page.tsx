import { ReactNode } from "react";
import { PageShell } from "./page-shell";
import { SectionTag } from "./section-tag";

type LegalSection = {
  title: string;
  content: ReactNode;
};

export function LegalPage({
  tag,
  title,
  intro,
  sections,
}: {
  tag: string;
  title: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <PageShell softBackground>
      <section className="mx-auto max-w-[1120px] px-5 pb-16 pt-14 lg:px-0">
        <div className="mx-auto max-w-[820px] rounded-[32px] border border-[rgba(20,91,183,0.08)] bg-white/90 px-7 py-8 text-center shadow-[0_18px_40px_rgba(18,56,96,0.08)] md:px-10 md:py-10">
          <SectionTag>{tag}</SectionTag>
          <h1 className="mt-6 font-[family:var(--font-sora)] text-[34px] font-bold leading-tight text-[#10324c] md:text-[46px]">
            {title}
          </h1>
          <p className="mt-4 text-lg leading-8 text-[#54708a]">{intro}</p>
        </div>

        <div className="mx-auto mt-8 grid max-w-[820px] gap-4">
          {sections.map((section) => (
            <article
              key={section.title}
              className="rounded-[24px] border border-[#d6e1f0] bg-white px-7 py-6 text-center"
            >
              <h2 className="font-[family:var(--font-sora)] text-[24px] font-bold text-[#10324c]">
                {section.title}
              </h2>
              <div className="mt-4 space-y-4 text-[16px] leading-7 text-[#54708a]">
                {section.content}
              </div>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
