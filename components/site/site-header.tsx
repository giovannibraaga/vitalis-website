import Link from "next/link";
import { BrandMark } from "./brand-mark";

const navItems = [
  { href: "/#como-funciona", label: "Como funciona" },
  { href: "/#beneficios", label: "Benefícios" },
  { href: "/#funcionalidades", label: "Funcionalidades" },
  { href: "/#faq", label: "FAQ" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-[rgba(20,91,183,0.08)] bg-[rgba(244,248,255,0.86)] backdrop-blur-md">
      <div className="mx-auto flex max-w-[1120px] items-center justify-between px-5 py-5 lg:px-0">
        <BrandMark />
        <nav className="hidden items-center gap-5 text-[15px] font-bold text-[#54708a] md:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-[#0d4fb0]">
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/contato"
          className="inline-flex rounded-full border border-[#d6e1f0] bg-white px-5 py-2.5 text-[15px] font-extrabold text-[#0d4fb0] shadow-sm hover:-translate-y-0.5 hover:shadow-md"
        >
          Começar agora
        </Link>
      </div>
    </header>
  );
}
