import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { IconBolt, IconShieldCheck, IconSun } from "@/components/ui/Icon";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-white via-white to-slate-50 dark:from-slate-950 dark:via-slate-950 dark:to-slate-900" />
      <div className="absolute -top-32 left-1/2 -z-10 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-emerald-400/30 via-sky-400/25 to-white/0 blur-3xl dark:from-emerald-400/20 dark:via-sky-400/15" />

      <Container className="grid gap-10 py-12 sm:py-16 lg:grid-cols-12 lg:items-center lg:gap-12 lg:py-20">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800 dark:border-white/10 dark:bg-white/5 dark:text-emerald-200">
            <span className="inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            ทีมวิศวกรดูแลครบตั้งแต่สำรวจหน้างานจนถึงบริการหลังติดตั้ง
          </div>

          <h1 className="mt-5 text-pretty text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
            SolarPro Engineering
            <span className="block text-pretty text-2xl font-semibold text-slate-600 sm:text-3xl dark:text-slate-300">
              รับติดตั้งโซลาร์เซลล์ครบวงจร สำหรับบ้านและโรงงาน
            </span>
          </h1>

          <p className="mt-4 max-w-xl text-pretty text-base leading-7 text-slate-600 sm:text-lg dark:text-slate-300">
            เราออกแบบระบบให้ “คุ้มค่าและปลอดภัย” บนมาตรฐานงานวิศวกรรม เลือกใช้อุปกรณ์คุณภาพ
            พร้อมเอกสารประกอบ และแผนการดูแลหลังการขายที่ชัดเจน เพื่อให้คุณมั่นใจได้ว่าการลงทุนวัดผลได้จริง
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <ButtonLink href="#contact" className="sm:w-auto">
              ติดต่อทีมที่ปรึกษา
            </ButtonLink>
            <ButtonLink href="#pricing" variant="secondary" className="sm:w-auto">
              ดูแพ็กเกจตัวอย่าง
            </ButtonLink>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white/70 p-4 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/5">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-200">
                  <IconSun className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-white">
                    ออกแบบตรงการใช้งาน
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-300">
                    ประเมินโหลดไฟและพื้นที่จริง
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white/70 p-4 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/5">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-sky-700 dark:bg-sky-400/10 dark:text-sky-200">
                  <IconShieldCheck className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-white">
                    มาตรฐานความปลอดภัย
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-300">
                    งานติดตั้งเป็นระบบ ตรวจรับได้
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white/70 p-4 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/5">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-200">
                  <IconBolt className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-white">
                    คุ้มค่าในระยะยาว
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-300">
                    แนะนำขนาดระบบตามงบ
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white/70 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/5">
            <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/10 via-sky-500/10 to-transparent" />
            <div className="p-6 sm:p-8">
              <div className="text-sm font-semibold text-slate-900 dark:text-white">
                ประเมินหน้างานฟรี (พื้นที่กรุงเทพฯ และปริมณฑล*)
              </div>
              <div className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                นัดหมายและวิเคราะห์ความคุ้มค่าเบื้องต้น พร้อมสรุปข้อเสนอที่เข้าใจง่าย
              </div>

              <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-white/10 dark:bg-slate-950/30">
                {/* รูปตัวอย่าง: ผู้ใช้สามารถเปลี่ยนเป็นรูปทีมงาน/หน้างานจริงได้ในภายหลัง */}
                <Image
                  src="/hero/solar-cell-hero.jpg"
                  alt="ภาพประกอบงานติดตั้งโซลาร์เซลล์ (ตัวอย่าง)"
                  width={900}
                  height={720}
                  className="h-auto w-full"
                  priority
                />
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-700 dark:bg-white/5 dark:text-slate-200">
                  <div className="font-semibold text-slate-900 dark:text-white">
                    เอกสารครบถ้วน
                  </div>
                  <div className="mt-1">
                    สเปกอุปกรณ์, แบบติดตั้ง, แผนงาน และเงื่อนไขรับประกัน
                  </div>
                </div>
                <div className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-700 dark:bg-white/5 dark:text-slate-200">
                  <div className="font-semibold text-slate-900 dark:text-white">
                    ดูแลหลังการขาย
                  </div>
                  <div className="mt-1">
                    แนะนำการใช้งาน + ตรวจเช็กตามรอบ (ตามแพ็กเกจ)
                  </div>
                </div>
              </div>

              <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
                *เงื่อนไขพื้นที่และระยะเวลานัดหมายขึ้นกับคิวงานและความพร้อมของทีม
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

