import type { Metadata } from "next";
import { Geist_Mono, Noto_Sans_Thai } from "next/font/google";
import "./globals.css";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const notoSansThai = Noto_Sans_Thai({
  variable: "--font-sans-th",
  // Next จัดการโหลดฟอนต์ให้เอง (ไม่มี backend)
  subsets: ["thai", "latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "SolarPro Engineering | รับติดตั้งโซลาร์เซลล์ครบวงจร",
  description:
    "บริการออกแบบและติดตั้งระบบโซลาร์เซลล์สำหรับบ้าน โรงงาน และอาคารพาณิชย์ โดยทีมวิศวกรมืออาชีพ พร้อมรับประกันอุปกรณ์และงานติดตั้ง",
  applicationName: "SolarPro Engineering",
  openGraph: {
    title: "SolarPro Engineering | รับติดตั้งโซลาร์เซลล์ครบวงจร",
    description:
      "ประเมินหน้างาน ออกแบบระบบ ติดตั้งมาตรฐาน พร้อมดูแลหลังการขาย สำหรับบ้านและโรงงาน",
    type: "website",
    locale: "th_TH",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th" className="scroll-smooth">
      <body
        className={`${notoSansThai.variable} ${geistMono.variable} antialiased font-sans`}
      >
        {children}
      </body>
    </html>
  );
}
