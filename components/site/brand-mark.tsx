import Link from "next/link";

export function BrandMark({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} className="flex items-center gap-2.5">
      <div className="flex h-8 w-8 items-center justify-center rounded-[11px] bg-[linear-gradient(145deg,#1565d8_6%,#1f9d67_94%)] font-[family:var(--font-sora)] text-sm font-bold text-white">
        V
      </div>
      <span className="font-[family:var(--font-sora)] text-base font-bold text-[#10324c]">
        Vitalis
      </span>
    </Link>
  );
}
