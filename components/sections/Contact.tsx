import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ContactForm } from "@/components/sections/ContactForm";

export function Contact() {
  return (
    <section id="contact" className="border-t border-slate-200 bg-slate-50 dark:border-white/10 dark:bg-slate-900/30">
      <Container className="py-14 sm:py-18 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Contact"
              title="ติดต่อเราเพื่อขอประเมินหน้างานและใบเสนอราคา"
              description="ฝากข้อมูลไว้ได้เลย ทีมงานจะติดต่อกลับเพื่อสอบถามรายละเอียด เพิ่มเติม และนัดหมายตามความสะดวก"
            />

            <div className="mt-8 space-y-4">
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/5">
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-300">
                  โทรศัพท์
                </div>
                <div className="mt-1 text-lg font-semibold text-slate-900 dark:text-white">
                  <a href="tel:0899999999">08X-XXX-XXXX</a>
                </div>
                <div className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                  เวลาทำการ: จันทร์–เสาร์ 09:00–18:00 น.
                </div>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/5">
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-300">
                  LINE
                </div>
                <div className="mt-1 text-lg font-semibold text-slate-900 dark:text-white">
                  <a href="https://line.me/R/ti/p/@solarpro" target="_blank" rel="noreferrer">
                    @solarpro
                  </a>
                </div>
                <div className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                  ส่งรูปหลังคา/พื้นที่ติดตั้ง และบิลค่าไฟล่าสุดเพื่อประเมินเร็วขึ้น
                </div>
                <div className="mt-4">
                  <ButtonLink href="https://line.me/R/ti/p/@solarpro" variant="secondary">
                    แอดไลน์เพื่อคุยทันที
                  </ButtonLink>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm dark:border-white/10 dark:bg-white/5">
              <div className="text-sm font-semibold text-slate-900 dark:text-white">
                แบบฟอร์มติดต่อ
              </div>
              <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">
                ระบุข้อมูลให้ครบเพื่อให้ทีมประเมินและตอบกลับได้รวดเร็ว
              </p>
              <div className="mt-6">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

