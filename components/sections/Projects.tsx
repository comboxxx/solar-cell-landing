import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const projects = [
  {
    title: "โซลาร์รูฟท็อปบ้านพักอาศัย 5 kW (ตัวอย่าง)",
    location: "นนทบุรี",
    tags: ["ออนกริด", "หลังคากระเบื้อง", "ออกแบบตามเงาบัง"],
    imageSrc: "/projects/placeholder-01.jpg",
  },
  {
    title: "ระบบโรงงาน 50 kW (ตัวอย่าง)",
    location: "สมุทรปราการ",
    tags: ["ออนกริด", "เดินงานไม่กระทบการผลิต", "ตู้ไฟมาตรฐาน"],
    imageSrc: "/projects/placeholder-02.jpg",
  },
  {
    title: "ระบบไฮบริด + แบตเตอรี่ 10 kW (ตัวอย่าง)",
    location: "ชลบุรี",
    tags: ["ไฮบริด", "สำรองไฟบางส่วน", "เหมาะกับโหลดสำคัญ"],
    imageSrc: "/projects/placeholder-03.jpg",
  },
  {
    title: "โซลาร์อาคารสำนักงาน 15 kW (ตัวอย่าง)",
    location: "กรุงเทพฯ",
    tags: ["ออนกริด", "พื้นที่จำกัด", "เดินสายเป็นระเบียบ"],
    imageSrc: "/projects/placeholder-04.jpg",
  },
  {
    title: "ระบบโรงงาน 100 kW (ตัวอย่าง)",
    location: "อยุธยา",
    tags: ["ออนกริด", "แบ่งโซนอินเวอร์เตอร์", "แผนตรวจรับชัดเจน"],
    imageSrc: "/projects/placeholder-05.jpg",
  },
  {
    title: "โซลาร์บ้านพักอาศัย 3 kW (ตัวอย่าง)",
    location: "ปทุมธานี",
    tags: ["ออนกริด", "งบเริ่มต้น", "เหมาะกับใช้ไฟกลางวัน"],
    imageSrc: "/projects/placeholder-06.jpg",
  },
];

export function Projects() {
  return (
    <section id="projects" className="border-t border-slate-200 bg-slate-50 dark:border-white/10 dark:bg-slate-900/30">
      <Container className="py-14 sm:py-18 lg:py-20">
        <SectionHeading
          eyebrow="Project Showcase"
          title="ผลงานติดตั้ง (ตัวอย่าง)"
          description="แกลเลอรีนี้ใช้ภาพ placeholder เพื่อเป็นตัวอย่างการจัดวางหน้าเว็บ คุณสามารถเปลี่ยนเป็นรูปหน้างานจริงได้ภายหลัง"
          align="center"
        />

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <article
              key={p.title}
              className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-white/10 dark:bg-white/5"
            >
              <div className="relative">
                {/* รูปตัวอย่าง: ผู้ใช้สามารถเปลี่ยนเป็นรูปผลงานจริงได้ใน `public/projects/` */}
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src={p.imageSrc}
                    alt={`รูปผลงาน: ${p.title}`}
                    fill
                    sizes="(min-width: 1024px) 33vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/45 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4">
                  <div className="text-sm font-semibold text-white">{p.location}</div>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                  {p.title}
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 dark:bg-white/10 dark:text-slate-200"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 rounded-3xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-white/5">
          <div className="grid gap-4 md:grid-cols-3">
            <div>
              <div className="text-sm font-semibold text-slate-900 dark:text-white">
                อยากดูผลงานจริงเพิ่มเติม?
              </div>
              <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">
                ส่งทำเลและขนาดระบบที่สนใจมาได้เลย เราจะคัดเคสที่ใกล้เคียง พร้อมสรุปแนวทางออกแบบให้ดูอย่างชัดเจน
              </p>
            </div>
            <div className="md:col-span-2 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-700 dark:bg-white/5 dark:text-slate-200">
                <div className="font-semibold text-slate-900 dark:text-white">บ้านพักอาศัย</div>
                <div className="mt-1">เน้นความสวยงาม ความปลอดภัย และจุดติดตั้งที่เหมาะกับหลังคา</div>
              </div>
              <div className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-700 dark:bg-white/5 dark:text-slate-200">
                <div className="font-semibold text-slate-900 dark:text-white">โรงงาน/ธุรกิจ</div>
                <div className="mt-1">เน้นแผนงานไม่กระทบการผลิต และระบบป้องกันที่ตรวจสอบได้</div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

