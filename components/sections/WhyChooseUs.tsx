import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { IconShieldCheck, IconSun } from "@/components/ui/Icon";

const reasons = [
  {
    title: "คุณภาพงานติดตั้งที่ตรวจสอบได้",
    desc: "ยึดหลักงานวิศวกรรม เดินสายเป็นระบบ ทำป้ายกำกับ และมีรายการตรวจรับเพื่อความโปร่งใส",
  },
  {
    title: "มาตรฐานความปลอดภัยเป็นอันดับแรก",
    desc: "ออกแบบอุปกรณ์ป้องกัน จุดตัดต่อ และระบบกราวด์ให้เหมาะกับไซต์งาน ลดความเสี่ยงและเพิ่มความเสถียร",
  },
  {
    title: "อุปกรณ์มีรับประกันและสเปกชัดเจน",
    desc: "เลือกอุปกรณ์คุณภาพ พร้อมแจ้งรุ่น/สเปก/เงื่อนไขรับประกันอย่างตรงไปตรงมา",
  },
  {
    title: "คำแนะนำที่ตรงกับการใช้งานจริง",
    desc: "ไม่ขายเกินความจำเป็น แนะนำขนาดระบบที่เหมาะกับโหลดไฟ งบประมาณ และเป้าหมายการประหยัด",
  },
];

const standards = [
  "จัดทำแบบและสรุปอุปกรณ์ก่อนเริ่มงาน",
  "เดินสายและจัดระเบียบภายในตู้ไฟให้ตรวจสอบง่าย",
  "ทดสอบการทำงานและตรวจรับตามรายการ",
  "ส่งมอบเอกสารรับประกันและคู่มือการใช้งาน",
];

export function WhyChooseUs() {
  return (
    <section className="border-t border-slate-200 bg-white dark:border-white/10 dark:bg-slate-950">
      <Container className="py-14 sm:py-18 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Why Choose Us"
              title="เหตุผลที่ลูกค้าเลือก SolarPro Engineering"
              description="เราวางมาตรฐานงานติดตั้งให้เหมือนงานระบบไฟฟ้าในโรงงาน: มีแบบ มีรายการตรวจรับ และมีเอกสารส่งมอบที่ชัดเจน"
            />

            <div className="mt-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 dark:border-white/10 dark:bg-white/5">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-200">
                  <IconShieldCheck className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-white">
                    มาตรฐานงานและความปลอดภัย
                  </div>
                  <div className="text-sm text-slate-600 dark:text-slate-300">
                    เน้นความเสถียรและการตรวจสอบได้ในระยะยาว
                  </div>
                </div>
              </div>

              <ul className="mt-5 space-y-2 text-sm text-slate-700 dark:text-slate-200">
                {standards.map((s) => (
                  <li key={s} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="grid gap-4 sm:grid-cols-2">
              {reasons.map((r) => (
                <div
                  key={r.title}
                  className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/5"
                >
                  <div className="flex items-start gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-sky-50 text-sky-700 dark:bg-sky-400/10 dark:text-sky-200">
                      <IconSun className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                        {r.title}
                      </h3>
                      <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">
                        {r.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-3xl border border-slate-200 bg-gradient-to-r from-emerald-50 via-white to-sky-50 p-6 dark:border-white/10 dark:from-emerald-400/10 dark:via-white/5 dark:to-sky-400/10">
              <div className="grid gap-4 md:grid-cols-3">
                <div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-white">
                    โฟกัสผลลัพธ์ที่วัดได้
                  </div>
                  <p className="mt-2 text-sm leading-7 text-slate-700 dark:text-slate-200">
                    เราออกแบบให้ระบบทำงานสอดคล้องกับช่วงเวลาการใช้ไฟ เพื่อให้การประหยัดเกิดขึ้นจริง และช่วยคุณคำนวณความคุ้มค่าได้ง่ายขึ้น
                  </p>
                </div>
                <div className="md:col-span-2 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl bg-white p-4 shadow-sm dark:bg-white/5">
                    <div className="text-xs font-semibold text-slate-500 dark:text-slate-300">
                      ก่อนเริ่มงาน
                    </div>
                    <div className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                      สรุปสเปก + แผนงาน
                    </div>
                    <div className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                      ลดความคลาดเคลื่อนและควบคุมคุณภาพได้
                    </div>
                  </div>
                  <div className="rounded-2xl bg-white p-4 shadow-sm dark:bg-white/5">
                    <div className="text-xs font-semibold text-slate-500 dark:text-slate-300">
                      หลังส่งมอบ
                    </div>
                    <div className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                      คู่มือ + ช่องทางดูแล
                    </div>
                    <div className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                      ให้คุณใช้งานได้มั่นใจในระยะยาว
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

