import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "兔宇宙娛樂有限公司｜新媒體製作與創作者孵化",
  description:
    "兔宇宙娛樂有限公司｜以品牌級策略與製作流程，協助素人建立可長期成長的創作者品牌，並提供直播技術與一站式後台回覆營運系統。",
  icons: [{ rel: "icon", url: "/favicon.ico" }],
};

export const viewport: Viewport = {
  themeColor: "#09090b",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-Hant">
      <body>{children}</body>
    </html>
  );
}
