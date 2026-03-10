import { ReactNode } from "react";

export function SectionTag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex w-fit rounded-full border border-[#b9d6ff] bg-[#d9e9ff] px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#54708a]">
      {children}
    </span>
  );
}
