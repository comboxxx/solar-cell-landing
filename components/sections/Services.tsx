import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { IconFactory, IconGrid, IconHome } from "@/components/ui/Icon";

const services = [
  {
    title: "ติดตั้งโซลาร์เซลล์สำหรับบ้าน",
    desc: "ลดค่าไฟรายเดือน เหมาะกับบ้านที่ใช้ไฟช่วงกลางวัน เช่น แอร์ ปั๊มน้ำ เครื่องทำน้ำอุ่น",
    points: [
      "ออกแบบตามโหลดไฟและทิศทางหลังคา",
      "เดินระบบไฟและอุปกรณ์ป้องกันครบถ้วน",
      "แนะนำการใช้งานและดูแลรักษา",
    ],
    Icon: IconHome,
  },
  {
    title: "ติดตั้งโซลาร์เซลล์สำหรับโรงงาน/ธุรกิจ",
    desc: "เพิ่มประสิทธิภาพต้นทุนพลังงาน เหมาะกับโรงงานที่มีโหลดต่อเนื่องช่วงกลางวัน",
    points: [
      "สำรวจหน้างานและวางแผนงานไม่กระทบการผลิต",
      "ออกแบบระบบป้องกันและกราวด์ตามมาตรฐาน",
      "รายงานสรุปผลและเอกสารตรวจรับงาน",
    ],
    Icon: IconFactory,
  },
  {
    title: "ระบบออนกริด / ออฟกริด / ไฮบริด",
    desc: "เลือกสถาปัตยกรรมระบบให้เหมาะกับรูปแบบการใช้ไฟ ความเสถียร และงบประมาณ",
    points: [
      "ออนกริด: คุ้มค่า เหมาะกับพื้นที่ไฟฟ้าเสถียร",
      "ออฟกริด/ไฮบริด: รองรับแบตเตอรี่และไฟสำรอง",
      "ออกแบบจุดตัดต่อและความปลอดภัยเป็นหลัก",
    ],
    Icon: IconGrid,
  },
];

export function Services() {
  return (
    <section id="services" className="border-t border-slate-200 bg-slate-50 dark:border-white/10 dark:bg-slate-900/30">
      <Container className="py-14 sm:py-18 lg:py-20">
        <SectionHeading
          eyebrow="Services"
          title="บริการติดตั้งโซลาร์เซลล์ครบวงจร"
          description="เราให้คำแนะนำแบบตรงไปตรงมา เลือกแนวทางที่เหมาะกับรูปแบบการใช้ไฟและเป้าหมายของคุณ พร้อมงานติดตั้งที่ตรวจสอบได้"
          align="center"
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {services.map((s) => (
            <div
              key={s.title}
              className="group rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition-colors hover:border-emerald-200 dark:border-white/10 dark:bg-white/5 dark:hover:border-emerald-400/30"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-200">
                  <s.Icon className="h-6 w-6" />
                </div>
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-300">
                  ออกแบบ + ติดตั้ง + ตรวจรับ
                </div>
              </div>

              <h3 className="mt-5 text-lg font-semibold tracking-tight text-slate-900 dark:text-white">
                {s.title}
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">
                {s.desc}
              </p>

              <ul className="mt-5 space-y-2 text-sm text-slate-700 dark:text-slate-200">
                {s.points.map((p) => (
                  <li key={p} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-3xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-white/5">
          <div className="grid gap-4 md:grid-cols-3">
            <div>
              <div className="text-sm font-semibold text-slate-900 dark:text-white">
                ขั้นตอนการทำงานแบบโปร่งใส
              </div>
              <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">
                ทุกงานมีการสรุปความต้องการ ประเมินหน้างาน ออกแบบระบบ เสนอราคา ติดตั้ง ตรวจรับ และส่งมอบเอกสาร
              </p>
            </div>
            <ol className="md:col-span-2 grid gap-3 sm:grid-cols-2 text-sm text-slate-700 dark:text-slate-200">
              <li className="rounded-2xl bg-slate-50 p-4 dark:bg-white/5">
                <div className="font-semibold">1) ประเมินหน้างาน</div>
                <div className="mt-1 text-slate-600 dark:text-slate-300">
                  เช็กพื้นที่ติดตั้ง ทิศทาง แสง เงาบัง และจุดเดินสายไฟ
                </div>
              </li>
              <li className="rounded-2xl bg-slate-50 p-4 dark:bg-white/5">
                <div className="font-semibold">2) ออกแบบระบบ</div>
                <div className="mt-1 text-slate-600 dark:text-slate-300">
                  วิเคราะห์โหลดไฟ เลือกอุปกรณ์ และวางแนวทางป้องกันไฟฟ้า
                </div>
              </li>
              <li className="rounded-2xl bg-slate-50 p-4 dark:bg-white/5">
                <div className="font-semibold">3) ติดตั้งและตรวจรับ</div>
                <div className="mt-1 text-slate-600 dark:text-slate-300">
                  ติดตั้งตามแบบ พร้อมรายการตรวจรับและทดสอบการทำงาน
                </div>
              </li>
              <li className="rounded-2xl bg-slate-50 p-4 dark:bg-white/5">
                <div className="font-semibold">4) ส่งมอบและดูแล</div>
                <div className="mt-1 text-slate-600 dark:text-slate-300">
                  ส่งเอกสาร รับประกัน และช่องทางติดต่อบริการหลังการขาย
                </div>
              </li>
            </ol>
          </div>
        </div>
      </Container>
    </section>
  );
}

