import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/ButtonLink";

type PackageItem = {
  name: string;
  priceNote: string;
  bestFor: string;
  features: string[];
  highlight?: boolean;
};

const packages: PackageItem[] = [
  {
    name: "แพ็กเกจบ้านเริ่มต้น (ออนกริด)",
    priceNote: "เริ่มต้นประมาณ 89,000 บาท*",
    bestFor: "บ้านที่ใช้ไฟช่วงกลางวัน ต้องการเริ่มลดค่าไฟอย่างคุ้มค่า",
    features: [
      "สำรวจหน้างานและประเมินความคุ้มค่าเบื้องต้น",
      "ออกแบบระบบตามพื้นที่และโหลดไฟ",
      "ติดตั้งงานมาตรฐาน พร้อมตรวจรับและส่งมอบเอกสาร",
      "รับประกันงานติดตั้ง (ตามเงื่อนไข)",
    ],
  },
  {
    name: "แพ็กเกจคุ้มค่าที่สุด (ออนกริด)",
    priceNote: "เริ่มต้นประมาณ 149,000 บาท*",
    bestFor: "บ้าน/ออฟฟิศขนาดกลางที่ต้องการผลลัพธ์ชัดเจนและรองรับการขยายในอนาคต",
    features: [
      "ออกแบบให้เหมาะกับช่วงเวลาการใช้ไฟเพื่อลดค่าไฟจริง",
      "เลือกอุปกรณ์คุณภาพ พร้อมระบุรุ่น/สเปกชัดเจน",
      "จัดระเบียบตู้ไฟและป้ายกำกับ ตรวจสอบง่าย",
      "แนะนำแผนดูแลและตรวจเช็กตามรอบ",
    ],
    highlight: true,
  },
  {
    name: "แพ็กเกจโรงงาน/ธุรกิจ",
    priceNote: "เริ่มต้นประมาณ 590,000 บาท*",
    bestFor: "โรงงานหรือธุรกิจที่มีโหลดช่วงกลางวัน ต้องการลดต้นทุนพลังงานอย่างจริงจัง",
    features: [
      "สำรวจหน้างานและวางแผนงานไม่กระทบการผลิต",
      "ออกแบบระบบกราวด์/ป้องกันไฟฟ้าเหมาะกับไซต์งาน",
      "เอกสารตรวจรับและสรุปงานส่งมอบ",
      "ดูแลหลังการขายตามแพ็กเกจและ SLA ที่ตกลง",
    ],
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="border-t border-slate-200 bg-white dark:border-white/10 dark:bg-slate-950">
      <Container className="py-14 sm:py-18 lg:py-20">
        <SectionHeading
          eyebrow="Pricing / Package"
          title="ตัวอย่างแพ็กเกจและงบประมาณเบื้องต้น"
          description="ราคาและสเปกขึ้นอยู่กับพื้นที่ติดตั้ง ขนาดระบบ โหลดไฟ และความซับซ้อนของหน้างาน เราแนะนำให้ประเมินหน้างานก่อนเพื่อความแม่นยำ"
          align="center"
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {packages.map((p) => (
            <div
              key={p.name}
              className={`rounded-3xl border p-7 shadow-sm ${
                p.highlight
                  ? "border-emerald-200 bg-gradient-to-b from-emerald-50 via-white to-sky-50"
                  : "border-slate-200 bg-white"
              } dark:border-white/10 dark:bg-white/5`}
            >
              {p.highlight ? (
                <div className="inline-flex items-center rounded-full bg-emerald-600 px-3 py-1 text-xs font-semibold text-white">
                  แนะนำ
                </div>
              ) : null}
              <h3 className="mt-3 text-lg font-semibold text-slate-900 dark:text-white">
                {p.name}
              </h3>
              <div className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">
                {p.priceNote}
              </div>
              <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
                <span className="font-semibold text-slate-900 dark:text-white">เหมาะสำหรับ:</span>{" "}
                {p.bestFor}
              </p>
              <ul className="mt-5 space-y-2 text-sm text-slate-700 dark:text-slate-200">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-7">
                <ButtonLink href="#contact" className="w-full justify-center">
                  ขอใบเสนอราคา
                </ButtonLink>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-3xl border border-slate-200 bg-slate-50 p-6 dark:border-white/10 dark:bg-white/5">
          <div className="grid gap-4 md:grid-cols-3">
            <div>
              <div className="text-sm font-semibold text-slate-900 dark:text-white">
                สิ่งที่มีผลต่อราคา
              </div>
              <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">
                เพื่อให้คุณตัดสินใจได้ง่าย เรามักสรุปตัวแปรสำคัญให้เห็นก่อนเสนอราคาเสมอ
              </p>
            </div>
            <ul className="md:col-span-2 grid gap-3 sm:grid-cols-2 text-sm text-slate-700 dark:text-slate-200">
              <li className="rounded-2xl bg-white p-4 shadow-sm dark:bg-white/5">
                <div className="font-semibold text-slate-900 dark:text-white">พื้นที่และโครงสร้าง</div>
                <div className="mt-1 text-slate-600 dark:text-slate-300">
                  ประเภทหลังคา ความแข็งแรง จุดยึด และความยากในการเดินสาย
                </div>
              </li>
              <li className="rounded-2xl bg-white p-4 shadow-sm dark:bg-white/5">
                <div className="font-semibold text-slate-900 dark:text-white">รูปแบบการใช้ไฟ</div>
                <div className="mt-1 text-slate-600 dark:text-slate-300">
                  ใช้ไฟกลางวัน/กลางคืน ขนาดโหลด และความต้องการสำรองไฟ
                </div>
              </li>
              <li className="rounded-2xl bg-white p-4 shadow-sm dark:bg-white/5">
                <div className="font-semibold text-slate-900 dark:text-white">อุปกรณ์และแบรนด์</div>
                <div className="mt-1 text-slate-600 dark:text-slate-300">
                  แผง อินเวอร์เตอร์ อุปกรณ์ป้องกัน และเงื่อนไขรับประกัน
                </div>
              </li>
              <li className="rounded-2xl bg-white p-4 shadow-sm dark:bg-white/5">
                <div className="font-semibold text-slate-900 dark:text-white">ความซับซ้อนของหน้างาน</div>
                <div className="mt-1 text-slate-600 dark:text-slate-300">
                  ระยะทางเดินสาย การทำงานบนที่สูง และข้อจำกัดด้านเวลา/คิวงาน
                </div>
              </li>
            </ul>
          </div>
          <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
            *ตัวเลขเป็นตัวอย่างเพื่อใช้ทำ Sale Page เท่านั้น กรุณาประเมินหน้างานเพื่อยืนยันราคาและสเปกจริง
          </p>
        </div>
      </Container>
    </section>
  );
}

