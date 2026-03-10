import Link from "next/link";
import { BrandMark } from "./brand-mark";

const footerGroups = [
  {
    title: "Institucional",
    links: [
      { href: "/sobre", label: "Sobre" },
      { href: "/contato", label: "Contato" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/politica-de-privacidade", label: "Política de privacidade" },
      { href: "/termos-de-uso", label: "Termos de uso" },
      { href: "/lgpd", label: "LGPD" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-[rgba(20,87,179,0.12)] bg-[#f6faff]">
      <div className="mx-auto grid max-w-[1120px] gap-10 px-5 py-10 md:grid-cols-[minmax(0,1.4fr)_repeat(2,minmax(0,1fr))] lg:px-0">
        <div>
          <BrandMark />
          <p className="mt-4 max-w-[260px] text-[15px] leading-6 text-[#54708a]">
            HealthTech para organização de medicamentos e adesão ao tratamento.
          </p>
        </div>

        {footerGroups.map((group) => (
          <div key={group.title}>
            <h3 className="font-[family:var(--font-sora)] text-[15px] font-bold text-[#10324c]">
              {group.title}
            </h3>
            <div className="mt-4 space-y-2 text-[15px] text-[#54708a]">
              {group.links.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="block w-fit hover:text-[#0d4fb0]"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </footer>
  );
}
