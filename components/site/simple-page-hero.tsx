import { ReactNode } from "react";
import { SectionTag } from "./section-tag";

export function SimplePageHero({
  tag,
  title,
  description,
  children,
}: {
  tag: string;
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <section className="mx-auto max-w-[1120px] px-5 pb-14 pt-14 lg:px-0">
      <div className="mx-auto max-w-[760px] rounded-[32px] border border-[rgba(20,91,183,0.08)] bg-[linear-gradient(180deg,rgba(255,255,255,0.9),rgba(240,246,255,0.82))] px-7 py-8 text-center shadow-[0_18px_40px_rgba(18,56,96,0.08)] md:px-10 md:py-10">
        <SectionTag>{tag}</SectionTag>
        <h1 className="mt-6 font-[family:var(--font-sora)] text-[34px] font-bold leading-tight text-[#10324c] md:text-[48px]">
          {title}
        </h1>
        <p className="mx-auto mt-4 max-w-[640px] text-lg leading-8 text-[#54708a]">
          {description}
        </p>
        {children ? <div className="mt-8">{children}</div> : null}
      </div>
    </section>
  );
}
