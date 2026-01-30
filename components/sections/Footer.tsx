import { Container } from "@/components/ui/Container";

const footerLinks = [
  { href: "#about", label: "เกี่ยวกับเรา" },
  { href: "#services", label: "บริการ" },
  { href: "#projects", label: "ผลงาน" },
  { href: "#pricing", label: "แพ็กเกจ" },
  { href: "#contact", label: "ติดต่อ" },
];

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-slate-200 bg-white dark:border-white/10 dark:bg-slate-950">
      <Container className="py-10">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="text-base font-semibold text-slate-900 dark:text-white">
              SolarPro Engineering
            </div>
            <div className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">
              บริษัทรับติดตั้งโซลาร์เซลล์ครบวงจร เน้นมาตรฐานงานวิศวกรรม ความปลอดภัย และการดูแลหลังการขาย
            </div>
          </div>

          <div>
            <div className="text-sm font-semibold text-slate-900 dark:text-white">
              ข้อมูลบริษัท
            </div>
            <div className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">
              เลขที่ 99/99 ถนนตัวอย่าง แขวง/ตำบลตัวอย่าง เขต/อำเภอตัวอย่าง กรุงเทพมหานคร 10XXX
              <br />
              โทร: 08X-XXX-XXXX
              <br />
              LINE: @solarpro
            </div>
          </div>

          <div>
            <div className="text-sm font-semibold text-slate-900 dark:text-white">
              เมนู
            </div>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-2">
              {footerLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="text-sm font-semibold text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-slate-200 pt-6 text-xs text-slate-500 dark:border-white/10 dark:text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <div>© {year} SolarPro Engineering. All rights reserved.</div>
          <div>ออกแบบเพื่อใช้งานเป็น Sale Page บน Vercel (ไม่มี backend / ไม่มีฐานข้อมูล)</div>
        </div>
      </Container>
    </footer>
  );
}

