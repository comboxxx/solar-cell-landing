import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const highlights = [
  {
    title: "ประสบการณ์งานติดตั้งหลายรูปแบบ",
    desc: "บ้านพักอาศัย โรงงาน อาคารสำนักงาน และไซต์งานที่มีข้อจำกัดด้านโครงสร้าง",
  },
  {
    title: "ออกแบบโดยยึดข้อมูลจริง",
    desc: "วิเคราะห์โหลดไฟ พฤติกรรมการใช้ไฟ และพื้นที่ติดตั้ง เพื่อให้ได้ขนาดระบบที่เหมาะสม",
  },
  {
    title: "เอกสารและมาตรฐานตรวจรับ",
    desc: "จัดทำเอกสารสเปกอุปกรณ์ แบบติดตั้ง และรายการตรวจรับงาน เพื่อความโปร่งใส",
  },
  {
    title: "ดูแลหลังการขายอย่างเป็นระบบ",
    desc: "ให้คำแนะนำการใช้งานและการบำรุงรักษา พร้อมช่องทางติดต่อที่ตอบกลับได้จริง",
  },
];

export function About() {
  return (
    <section id="about" className="border-t border-slate-200 bg-white dark:border-white/10 dark:bg-slate-950">
      <Container className="py-14 sm:py-18 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="About Us"
              title={
                <>
                  บริษัทติดตั้งโซลาร์เซลล์ที่เน้นมาตรฐานงานวิศวกรรม
                  <span className="block text-slate-600 dark:text-slate-300">
                    เพื่อผลลัพธ์ที่คุ้มค่าและปลอดภัยในระยะยาว
                  </span>
                </>
              }
              description={
                <>
                  SolarPro Engineering ให้บริการ “สำรวจ-ออกแบบ-ติดตั้ง-ดูแลหลังการขาย” ครบวงจร
                  เราให้ความสำคัญกับความถูกต้องของแบบ ระบบป้องกัน และคุณภาพงานติดตั้ง เพื่อให้คุณมั่นใจได้ว่า
                  ระบบผลิตไฟทำงานเสถียรและตรวจสอบได้
                </>
              }
            />

            <dl className="mt-8 grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-white/5">
                <dt className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  ทีมงานหน้างาน
                </dt>
                <dd className="mt-1 text-2xl font-semibold text-slate-900 dark:text-white">
                  พร้อมเข้าพื้นที่
                </dd>
                <dd className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  จัดคิวงานและแผนติดตั้งชัดเจน
                </dd>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-white/5">
                <dt className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  รับประกันอุปกรณ์
                </dt>
                <dd className="mt-1 text-2xl font-semibold text-slate-900 dark:text-white">
                  ตามมาตรฐานผู้ผลิต
                </dd>
                <dd className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  พร้อมเอกสารและเงื่อนไขชัดเจน
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-7">
            <div className="grid gap-4 sm:grid-cols-2">
              {highlights.map((h) => (
                <div
                  key={h.title}
                  className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/5"
                >
                  <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                    {h.title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">
                    {h.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-3xl border border-slate-200 bg-gradient-to-br from-emerald-50 via-white to-sky-50 p-6 dark:border-white/10 dark:from-emerald-400/10 dark:via-white/5 dark:to-sky-400/10">
              <div className="text-sm font-semibold text-slate-900 dark:text-white">
                จุดยืนของเรา
              </div>
              <p className="mt-2 text-sm leading-7 text-slate-700 dark:text-slate-200">
                “ทำระบบโซลาร์เซลล์ให้เหมือนงานวิศวกรรมจริง” ทุกไซต์งานต้องมีแบบ/สเปก/รายการตรวจรับ
                เพื่อให้ลูกค้าตรวจสอบได้ และทีมงานดูแลต่อได้ในระยะยาว
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

