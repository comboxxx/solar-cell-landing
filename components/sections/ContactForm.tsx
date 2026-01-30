"use client";

import { useMemo, useState } from "react";

type FormState = {
  name: string;
  phone: string;
  line: string;
  message: string;
};

const defaultState: FormState = {
  name: "",
  phone: "",
  line: "",
  message: "",
};

function buildMailto(state: FormState) {
  const subject = `ขอประเมินหน้างาน/ใบเสนอราคา - ${state.name || "ลูกค้าใหม่"}`;
  const bodyLines = [
    "สวัสดีทีม SolarPro Engineering",
    "",
    "ข้อมูลผู้ติดต่อ",
    `- ชื่อ: ${state.name || "-"}`,
    `- เบอร์โทร: ${state.phone || "-"}`,
    `- LINE: ${state.line || "-"}`,
    "",
    "รายละเอียดที่ต้องการ",
    state.message || "-",
    "",
    "ขอบคุณครับ/ค่ะ",
  ];

  const params = new URLSearchParams({
    subject,
    body: bodyLines.join("\n"),
  });

  // เปลี่ยนเป็นอีเมลบริษัทจริงได้ที่นี่
  return `mailto:sales@yourcompany.com?${params.toString()}`;
}

export function ContactForm() {
  const [state, setState] = useState<FormState>(defaultState);
  const [submitted, setSubmitted] = useState(false);

  const mailtoHref = useMemo(() => buildMailto(state), [state]);

  return (
    <form
      className="grid gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
        window.location.href = mailtoHref;
      }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1">
          <span className="text-sm font-semibold text-slate-900 dark:text-white">
            ชื่อ-นามสกุล
          </span>
          <input
            value={state.name}
            onChange={(e) => setState((s) => ({ ...s, name: e.target.value }))}
            className="h-11 rounded-2xl border border-slate-200 bg-white px-4 text-sm text-slate-900 shadow-sm outline-none transition focus:border-emerald-300 focus:ring-4 focus:ring-emerald-100 dark:border-white/10 dark:bg-white/5 dark:text-white dark:focus:border-emerald-400/40 dark:focus:ring-emerald-400/10"
            placeholder="เช่น คุณสมชาย ใจดี"
          />
        </label>

        <label className="grid gap-1">
          <span className="text-sm font-semibold text-slate-900 dark:text-white">
            เบอร์โทร
          </span>
          <input
            value={state.phone}
            onChange={(e) => setState((s) => ({ ...s, phone: e.target.value }))}
            className="h-11 rounded-2xl border border-slate-200 bg-white px-4 text-sm text-slate-900 shadow-sm outline-none transition focus:border-emerald-300 focus:ring-4 focus:ring-emerald-100 dark:border-white/10 dark:bg-white/5 dark:text-white dark:focus:border-emerald-400/40 dark:focus:ring-emerald-400/10"
            inputMode="tel"
            placeholder="เช่น 08X-XXX-XXXX"
          />
        </label>
      </div>

      <label className="grid gap-1">
        <span className="text-sm font-semibold text-slate-900 dark:text-white">
          LINE ID (ถ้ามี)
        </span>
        <input
          value={state.line}
          onChange={(e) => setState((s) => ({ ...s, line: e.target.value }))}
          className="h-11 rounded-2xl border border-slate-200 bg-white px-4 text-sm text-slate-900 shadow-sm outline-none transition focus:border-emerald-300 focus:ring-4 focus:ring-emerald-100 dark:border-white/10 dark:bg-white/5 dark:text-white dark:focus:border-emerald-400/40 dark:focus:ring-emerald-400/10"
          placeholder="เช่น @solarpro"
        />
      </label>

      <label className="grid gap-1">
        <span className="text-sm font-semibold text-slate-900 dark:text-white">
          รายละเอียดที่ต้องการ
        </span>
        <textarea
          value={state.message}
          onChange={(e) => setState((s) => ({ ...s, message: e.target.value }))}
          className="min-h-28 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-emerald-300 focus:ring-4 focus:ring-emerald-100 dark:border-white/10 dark:bg-white/5 dark:text-white dark:focus:border-emerald-400/40 dark:focus:ring-emerald-400/10"
          placeholder="เช่น บ้าน 2 ชั้น ใช้ไฟกลางวันเยอะ สนใจระบบ 5 kW ขอเข้าประเมินหน้างานและใบเสนอราคา"
        />
      </label>

      <button
        type="submit"
        className="inline-flex h-11 items-center justify-center rounded-full bg-emerald-600 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
      >
        ส่งข้อมูลเพื่อให้ทีมติดต่อกลับ
      </button>

      <div className="text-xs text-slate-500 dark:text-slate-400">
        หมายเหตุ: ฟอร์มนี้ไม่มี backend เมื่อกดส่งจะเปิดอีเมล (mailto) เพื่อส่งข้อมูลถึงทีมขาย
        คุณสามารถปรับให้ส่งไปยัง LINE OA หรือบริการฟอร์มภายนอกได้ภายหลัง
      </div>

      {submitted ? (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900 dark:border-emerald-400/30 dark:bg-emerald-400/10 dark:text-emerald-100">
          หากหน้าต่างอีเมลไม่เปิดอัตโนมัติ กรุณาคลิกลิงก์นี้:{" "}
          <a className="font-semibold underline" href={mailtoHref}>
            ส่งอีเมล
          </a>
        </div>
      ) : null}
    </form>
  );
}

