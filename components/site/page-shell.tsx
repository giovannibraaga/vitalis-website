import { ReactNode } from "react";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

export function PageShell({
  children,
  softBackground = false,
}: {
  children: ReactNode;
  softBackground?: boolean;
}) {
  return (
    <main
      className={`relative min-h-screen overflow-hidden ${
        softBackground ? "bg-[#f4f8ff]" : "bg-[#edf4ff]"
      } text-[#10324c]`}
    >
      <div className="pointer-events-none absolute -left-24 top-[220px] h-[220px] w-[220px] rounded-full bg-[#82deaf]/25 blur-[44px]" />
      <div className="pointer-events-none absolute -right-16 top-0 h-[240px] w-[240px] rounded-full bg-[#87befc]/30 blur-[44px]" />
      <SiteHeader />
      {children}
      <SiteFooter />
    </main>
  );
}
