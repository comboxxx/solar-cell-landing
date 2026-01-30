import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";

const links = [
  { href: "#about", label: "เกี่ยวกับเรา" },
  { href: "#services", label: "บริการ" },
  { href: "#projects", label: "ผลงาน" },
  { href: "#pricing", label: "แพ็กเกจ" },
  { href: "#contact", label: "ติดต่อ" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/70 backdrop-blur dark:border-white/10 dark:bg-slate-950/40">
      <Container className="flex h-16 items-center justify-between">
        <a
          href="#top"
          className="inline-flex items-center gap-2 font-semibold tracking-tight text-slate-900 dark:text-white"
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-sky-600 text-white">
            SP
          </span>
          <span className="hidden sm:inline">
            SolarPro <span className="text-slate-500 dark:text-slate-300">Engineering</span>
          </span>
        </a>

        <nav className="hidden items-center gap-5 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-semibold text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ButtonLink href="#contact" variant="secondary" className="hidden sm:inline-flex">
            ขอประเมินหน้างาน
          </ButtonLink>
          <ButtonLink href="#contact">รับใบเสนอราคา</ButtonLink>
        </div>
      </Container>
    </header>
  );
}

